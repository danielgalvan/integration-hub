package br.com.integrationhub.user;

import br.com.integrationhub.config.DataSourceProperties;
import br.com.integrationhub.config.EnvironmentContext;
import br.com.integrationhub.user.bootstrap.AdminUserBootstrap;
import br.com.integrationhub.user.service.UserService;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class AdminUserBootstrapTest {

    @AfterEach
    void clearEnvironmentContext() {
        EnvironmentContext.clear();
    }

    @Test
    void devePularSemConsultarBancoQuandoDesabilitado() {
        UserService userService = mock(UserService.class);
        AdminUserBootstrap bootstrap = createBootstrap(
                userService,
                false,
                Map.of()
        );

        bootstrap.run();

        verify(userService, never()).count();
        verify(userService, never()).create(
                "admin", "Administrador", "admin@example.com",
                "senha-bootstrap", "A", "A"
        );
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveCriarAdministradorAtivoQuandoInstalacaoEstiverVazia() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L);

        createBootstrap(userService, true, connections("cloud")).run();

        verify(userService).create(
                "admin",
                "Administrador",
                "admin@example.com",
                "senha-bootstrap",
                "A",
                "A"
        );
        assertNull(EnvironmentContext.get());
    }

    @Test
    void devePreservarUsuariosExistentesSemValidarSenhaOuAlterarDados() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(1L);

        createBootstrap(
                userService,
                true,
                connections("cloud"),
                "admin",
                "Administrador",
                "",
                ""
        ).run();

        verify(userService, never()).create(
                "admin", "Administrador", "", "", "A", "A"
        );
        verify(userService).count();
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveSerIdempotenteEmExecucoesSucessivas() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L, 1L);
        AdminUserBootstrap bootstrap = createBootstrap(
                userService,
                true,
                connections("cloud")
        );

        bootstrap.run();
        bootstrap.run();

        verify(userService, times(2)).count();
        verify(userService, times(1)).create(
                "admin", "Administrador", "admin@example.com",
                "senha-bootstrap", "A", "A"
        );
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveRejeitarSenhaAusenteSomenteQuandoCriacaoForNecessaria() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L);
        AdminUserBootstrap bootstrap = createBootstrap(
                userService,
                true,
                connections("cloud"),
                "admin",
                "Administrador",
                "",
                "  "
        );

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                bootstrap::run
        );

        assertEquals(1, exception.getSuppressed().length);
        verify(userService, never()).create(
                "admin", "Administrador", "", "  ", "A", "A"
        );
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveRejeitarUsernameOuNomeAusentesQuandoCriacaoForNecessaria() {
        for (String[] configuration : List.of(
                new String[]{"", "Administrador", "senha-bootstrap"},
                new String[]{"admin", "  ", "senha-bootstrap"}
        )) {
            UserService userService = mock(UserService.class);
            when(userService.count()).thenReturn(0L);

            assertThrows(
                    IllegalStateException.class,
                    () -> createBootstrap(
                            userService,
                            true,
                            connections("cloud"),
                            configuration[0],
                            configuration[1],
                            "",
                            configuration[2]
                    ).run()
            );

            verify(userService, never()).create(
                    configuration[0], configuration[1], "",
                    configuration[2], "A", "A"
            );
            assertNull(EnvironmentContext.get());
        }
    }

    @Test
    void deveFalharComBootstrapHabilitadoSemAmbientesConfigurados() {
        UserService userService = mock(UserService.class);

        assertThrows(
                IllegalStateException.class,
                () -> createBootstrap(userService, true, Map.of()).run()
        );

        verify(userService, never()).count();
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveProcessarCadaAmbienteIndependenteEManterOContextoIsolado() {
        UserService userService = mock(UserService.class);
        List<String> environmentsChecked = new ArrayList<>();
        List<String> environmentsCreated = new ArrayList<>();
        when(userService.count()).thenAnswer(invocation -> {
            String environment = EnvironmentContext.get();
            environmentsChecked.add(environment);
            return "development".equals(environment) ? 2L : 0L;
        });
        when(userService.create(
                "admin", "Administrador", "admin@example.com",
                "senha-bootstrap", "A", "A"
        )).thenAnswer(invocation -> {
            environmentsCreated.add(EnvironmentContext.get());
            return null;
        });
        AdminUserBootstrap bootstrap = createBootstrap(
                userService,
                true,
                connections("development", "cloud")
        );

        bootstrap.run();

        assertEquals(List.of("development", "cloud"), environmentsChecked);
        assertEquals(List.of("cloud"), environmentsCreated);
        verify(userService, times(1)).create(
                "admin", "Administrador", "admin@example.com",
                "senha-bootstrap", "A", "A"
        );
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveContinuarNosOutrosAmbientesEPropagarFalhasAoFinal() {
        UserService userService = mock(UserService.class);
        List<String> environmentsChecked = new ArrayList<>();
        when(userService.count()).thenAnswer(invocation -> {
            String environment = EnvironmentContext.get();
            environmentsChecked.add(environment);
            if ("development".equals(environment)) {
                throw new IllegalStateException("Falha de conexão");
            }
            return "cloud".equals(environment) ? 0L : 1L;
        });
        AdminUserBootstrap bootstrap = createBootstrap(
                userService,
                true,
                connections("development", "cloud", "qa")
        );

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                bootstrap::run
        );

        assertEquals(1, exception.getSuppressed().length);
        assertEquals(
                List.of("development", "cloud", "qa"),
                environmentsChecked
        );
        verify(userService, times(1)).create(
                "admin", "Administrador", "admin@example.com",
                "senha-bootstrap", "A", "A"
        );
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveLimparAmbienteQuandoConsultaOuCriacaoFalhar() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L);
        when(userService.create(
                "admin", "Administrador", "admin@example.com",
                "senha-bootstrap", "A", "A"
        )).thenThrow(new IllegalStateException("Falha ao persistir"));

        assertThrows(
                IllegalStateException.class,
                () -> createBootstrap(
                        userService,
                        true,
                        connections("cloud")
                ).run()
        );

        assertNull(EnvironmentContext.get());
    }

    private AdminUserBootstrap createBootstrap(
            UserService userService,
            boolean enabled,
            Map<String, DataSourceProperties.ConnectionProperties> connections
    ) {
        return createBootstrap(
                userService,
                enabled,
                connections,
                "admin",
                "Administrador",
                "admin@example.com",
                "senha-bootstrap"
        );
    }

    private AdminUserBootstrap createBootstrap(
            UserService userService,
            boolean enabled,
            Map<String, DataSourceProperties.ConnectionProperties> connections,
            String username,
            String name,
            String email,
            String password
    ) {
        DataSourceProperties dataSourceProperties =
                new DataSourceProperties();
        dataSourceProperties.setConnections(connections);

        return new AdminUserBootstrap(
                userService,
                dataSourceProperties,
                enabled,
                username,
                name,
                email,
                password
        );
    }

    private Map<String, DataSourceProperties.ConnectionProperties> connections(
            String... environments
    ) {
        Map<String, DataSourceProperties.ConnectionProperties> connections =
                new LinkedHashMap<>();
        for (String environment : environments) {
            connections.put(
                    environment,
                    new DataSourceProperties.ConnectionProperties()
            );
        }
        return connections;
    }
}
