package br.com.integrationhub.user;

import br.com.integrationhub.config.BootstrapAdminProperties;
import br.com.integrationhub.config.DataSourceProperties;
import br.com.integrationhub.config.EnvironmentContext;
import br.com.integrationhub.user.bootstrap.AdminUserBootstrap;
import br.com.integrationhub.user.service.UserService;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.boot.test.system.CapturedOutput;
import org.springframework.boot.test.system.OutputCaptureExtension;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;

import java.sql.SQLRecoverableException;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.nullable;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(OutputCaptureExtension.class)
class AdminUserBootstrapTest {

    @AfterEach
    void clearEnvironmentContext() {
        EnvironmentContext.clear();
    }

    @Test
    void deveIgnorarAmbientesDesabilitadosSemConsultarOBanco() {
        UserService userService = mock(UserService.class);
        BootstrapAdminProperties properties = globalProperties(false);
        properties.getEnvironments().put(
                "local",
                override(false, null, null, null, null)
        );

        createBootstrap(
                userService,
                properties,
                connections("local", "cloud")
        ).run();

        verify(userService, never()).count();
        verify(userService, never()).createFirstAdministrator(
                anyString(), anyString(), nullable(String.class),
                anyString(), anyBoolean()
        );
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveManterCompatibilidadeComConfiguracaoGlobalLegada() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L);
        BootstrapAdminProperties properties = globalProperties(
                true,
                "admin-global",
                "Administrador Global",
                "global@example.test",
                "senha-global-validada"
        );

        createBootstrap(
                userService,
                properties,
                connections("local")
        ).run();

        verify(userService).createFirstAdministrator(
                "admin-global",
                "Administrador Global",
                "global@example.test",
                "senha-global-validada",
                true
        );
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveHabilitarAmbienteIndividualMesmoComGlobalDesabilitado() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L);
        BootstrapAdminProperties properties = globalProperties(
                false,
                "global-admin",
                "Administrador Global",
                "global@example.test",
                "senha-global-validada"
        );
        properties.getEnvironments().put(
                "tenant-local",
                override(
                        true,
                        "local-admin",
                        "Administrador Local",
                        "local@example.test",
                        "senha-local-validada"
                )
        );

        createBootstrap(
                userService,
                properties,
                connections("tenant-local")
        ).run();

        verify(userService).createFirstAdministrator(
                "local-admin",
                "Administrador Local",
                "local@example.test",
                "senha-local-validada",
                true
        );
    }

    @Test
    void habilitacaoGlobalPodeSerDesativadaParaUmAmbienteSemConsulta() {
        UserService userService = mock(UserService.class);
        BootstrapAdminProperties properties = globalProperties(
                true,
                "admin-global",
                "Administrador Global",
                "global@example.test",
                "senha-global-validada"
        );
        properties.getEnvironments().put(
                "cloud",
                override(false, null, null, null, null)
        );

        createBootstrap(
                userService,
                properties,
                connections("cloud")
        ).run();

        verify(userService, never()).count();
        verify(userService, never()).createFirstAdministrator(
                anyString(), anyString(), nullable(String.class),
                anyString(), anyBoolean()
        );
    }

    @Test
    void deveAplicarFallbackGlobalCampoAumCampoQuandoOverrideForOmitido() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L);
        BootstrapAdminProperties properties = globalProperties(
                false,
                "admin-global",
                "Administrador Global",
                "global@example.test",
                "senha-global-validada"
        );
        properties.getEnvironments().put(
                "cloud",
                override(true, "admin-cloud", null, null, null)
        );

        createBootstrap(
                userService,
                properties,
                connections("cloud")
        ).run();

        verify(userService).createFirstAdministrator(
                "admin-cloud",
                "Administrador Global",
                "global@example.test",
                "senha-global-validada",
                true
        );
    }

    @Test
    void deveUsarCredenciaisDiferentesParaCadaAmbiente() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L, 0L);
        List<CreatedAdmin> createdAdmins = new ArrayList<>();
        doAnswer(invocation -> {
            createdAdmins.add(new CreatedAdmin(
                    EnvironmentContext.get(),
                    invocation.getArgument(0),
                    invocation.getArgument(3)
            ));
            return true;
        }).when(userService).createFirstAdministrator(
                anyString(), anyString(), nullable(String.class),
                anyString(), anyBoolean()
        );

        BootstrapAdminProperties properties = globalProperties(false);
        properties.getEnvironments().put(
                "tenant-a",
                override(true, "admin-a", "Admin A", null, "senha-tenant-a-segura")
        );
        properties.getEnvironments().put(
                "tenant-b",
                override(true, "admin-b", "Admin B", null, "senha-tenant-b-segura")
        );

        createBootstrap(
                userService,
                properties,
                connections("tenant-a", "tenant-b")
        ).run();

        assertEquals(
                List.of(
                        new CreatedAdmin("tenant-a", "admin-a", "senha-tenant-a-segura"),
                        new CreatedAdmin("tenant-b", "admin-b", "senha-tenant-b-segura")
                ),
                createdAdmins
        );
    }

    @Test
    void senhaEspecificaVaziaNaoDeveUsarSenhaGlobal() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L);
        BootstrapAdminProperties properties = globalProperties(
                false,
                "admin-global",
                "Administrador Global",
                "global@example.test",
                "senha-global-validada"
        );
        properties.getEnvironments().put(
                "cloud",
                override(true, null, null, null, "")
        );

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> createBootstrap(
                        userService,
                        properties,
                        connections("cloud")
                ).run()
        );

        String failure = exception.getSuppressed()[0].getMessage();
        assertTrue(failure.contains(
                "integration-hub.bootstrap.admin.environments.cloud.password"
        ));
        assertFalse(failure.contains("senha-global-validada"));
        verify(userService, never()).createFirstAdministrator(
                anyString(), anyString(), nullable(String.class),
                anyString(), anyBoolean()
        );
    }

    @Test
    void deveRejeitarSenhaInicialQueNaoAtendeAPoliticaSemExporOValor() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L);
        BootstrapAdminProperties properties = globalProperties(
                true,
                "admin",
                "Administrador",
                "",
                "12345"
        );

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> createBootstrap(
                        userService,
                        properties,
                        connections("cloud")
                ).run()
        );

        String failure = exception.getSuppressed()[0].getMessage();
        assertTrue(failure.contains("integration-hub.bootstrap.admin.password"));
        assertTrue(failure.contains("no mínimo 15 caracteres"));
        assertFalse(failure.contains("12345"));
        verify(userService, never()).createFirstAdministrator(
                anyString(), anyString(), nullable(String.class),
                anyString(), anyBoolean()
        );
    }

    @Test
    void deveRejeitarSenhaInicialQueExcedeLimiteUtf8SemExporOValor() {
        String password = "😀".repeat(25);
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L);
        BootstrapAdminProperties properties = globalProperties(
                true,
                "admin",
                "Administrador",
                "",
                password
        );

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> createBootstrap(
                        userService,
                        properties,
                        connections("cloud")
                ).run()
        );

        String failure = exception.getSuppressed()[0].getMessage();
        assertTrue(failure.contains("72 bytes em UTF-8"));
        assertFalse(failure.contains(password));
        verify(userService, never()).createFirstAdministrator(
                anyString(), anyString(), nullable(String.class),
                anyString(), anyBoolean()
        );
    }

    @Test
    void deveRejeitarSenhaInicialAusenteOuEmBranco() {
        for (String password : List.of("", "   ")) {
            UserService userService = mock(UserService.class);
            when(userService.count()).thenReturn(0L);
            BootstrapAdminProperties properties = globalProperties(
                    true,
                    "admin",
                    "Administrador",
                    "",
                    password
            );

            IllegalStateException exception = assertThrows(
                    IllegalStateException.class,
                    () -> createBootstrap(
                            userService,
                            properties,
                            connections("cloud")
                    ).run()
            );

            assertTrue(exception.getSuppressed()[0].getMessage()
                    .contains("password"));
            verify(userService, never()).createFirstAdministrator(
                    anyString(), anyString(), nullable(String.class),
                    anyString(), anyBoolean()
            );
        }
    }

    @Test
    void deveRejeitarUsernameOuNomeAusentesQuandoCriacaoForNecessaria() {
        for (String[] identity : List.of(
                new String[]{"", "Administrador"},
                new String[]{"admin", "   "}
        )) {
            UserService userService = mock(UserService.class);
            when(userService.count()).thenReturn(0L);
            BootstrapAdminProperties properties = globalProperties(
                    true,
                    identity[0],
                    identity[1],
                    "",
                    "senha-temporaria-bootstrap-valida"
            );

            IllegalStateException exception = assertThrows(
                    IllegalStateException.class,
                    () -> createBootstrap(
                            userService,
                            properties,
                            connections("cloud")
                    ).run()
            );

            assertTrue(exception.getSuppressed()[0].getMessage()
                    .contains(identity[0].isBlank() ? ".username" : ".name"));
            verify(userService, never()).createFirstAdministrator(
                    anyString(), anyString(), nullable(String.class),
                    anyString(), anyBoolean()
            );
            assertNull(EnvironmentContext.get());
        }
    }

    @Test
    void deveFalharComBootstrapGlobalHabilitadoSemAmbientesConfigurados() {
        UserService userService = mock(UserService.class);

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> createBootstrap(
                        userService,
                        globalProperties(true),
                        Map.of()
                ).run()
        );

        assertTrue(exception.getMessage()
                .contains("nenhum ambiente Oracle configurado"));
        verify(userService, never()).count();
        assertNull(EnvironmentContext.get());
    }

    @Test
    void naoDeveValidarSenhaNemAlterarUsuariosExistentes() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(1L);
        BootstrapAdminProperties properties = globalProperties(
                true,
                "",
                "",
                "",
                ""
        );

        createBootstrap(
                userService,
                properties,
                connections("cloud")
        ).run();

        verify(userService).count();
        verify(userService, never()).createFirstAdministrator(
                anyString(), anyString(), nullable(String.class),
                anyString(), anyBoolean()
        );
    }

    @Test
    void deveSerIdempotenteEmReinicializacoes() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L, 1L);
        AdminUserBootstrap bootstrap = createBootstrap(
                userService,
                globalProperties(
                        true,
                        "admin",
                        "Administrador",
                        "",
                        "senha-temporaria-bootstrap-valida"
                ),
                connections("cloud")
        );

        bootstrap.run();
        bootstrap.run();

        verify(userService, times(2)).count();
        verify(userService, times(1)).createFirstAdministrator(
                "admin", "Administrador", "", "senha-temporaria-bootstrap-valida", true
        );
    }

    @Test
    void deveIgnorarCriacaoQuandoSetupConcorrenteGanhaAInicializacao() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L);
        when(userService.createFirstAdministrator(
                "admin", "Administrador", "", "senha-temporaria-bootstrap-valida", true
        )).thenReturn(false);

        createBootstrap(
                userService,
                globalProperties(true),
                connections("cloud")
        ).run();

        verify(userService).createFirstAdministrator(
                "admin", "Administrador", "", "senha-temporaria-bootstrap-valida", true
        );
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveClassificarFalhaDeConexaoEProcessarProximosAmbientes() {
        UserService userService = mock(UserService.class);
        List<String> environmentsChecked = new ArrayList<>();
        when(userService.count()).thenAnswer(invocation -> {
            String environment = EnvironmentContext.get();
            environmentsChecked.add(environment);
            if ("broken".equals(environment)) {
                throw new CannotGetJdbcConnectionException(
                        "message-with-sensitive-data",
                        new SQLRecoverableException(
                                "nested-sensitive-data",
                                "08001",
                                17002
                        )
                );
            }
            return 1L;
        });
        BootstrapAdminProperties properties = globalProperties(
                true,
                "admin",
                "Administrador",
                "",
                "senha-temporaria-bootstrap-valida"
        );

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> createBootstrap(
                        userService,
                        properties,
                        connections("broken", "available")
                ).run()
        );

        assertEquals(List.of("broken", "available"), environmentsChecked);
        assertEquals(1, exception.getSuppressed().length);
        String failure = exception.getSuppressed()[0].getMessage();
        assertTrue(failure.contains("ambiente 'broken'"));
        assertTrue(failure.contains("etapa=consulta de usuários"));
        assertTrue(failure.contains("categoria=conexão"));
        assertTrue(failure.contains("causa-raiz=SQLRecoverableException"));
        assertTrue(failure.contains("SQLState=08001"));
        assertTrue(failure.contains("códigoFornecedor=17002"));
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveConsolidarTodasAsFalhasDeAmbiente() {
        UserService userService = mock(UserService.class);
        List<String> environmentsChecked = new ArrayList<>();
        when(userService.count()).thenAnswer(invocation -> {
            environmentsChecked.add(EnvironmentContext.get());
            throw new IllegalStateException("private-database-detail");
        });

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> createBootstrap(
                        userService,
                        globalProperties(true),
                        connections("local", "cloud")
                ).run()
        );

        assertEquals(List.of("local", "cloud"), environmentsChecked);
        assertEquals(2, exception.getSuppressed().length);
        assertTrue(exception.getSuppressed()[0].getMessage()
                .contains("ambiente 'local'"));
        assertTrue(exception.getSuppressed()[1].getMessage()
                .contains("ambiente 'cloud'"));
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveClassificarFalhaDeConsultaSemPropagarMensagemOriginal() {
        String sensitiveMessage =
                "password-secret hash-secret token-secret db-credential-secret";
        UserService userService = mock(UserService.class);
        when(userService.count()).thenThrow(
                new IllegalStateException(sensitiveMessage)
        );

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> createBootstrap(
                        userService,
                        globalProperties(true),
                        connections("cloud")
                ).run()
        );

        String failure = exception.getSuppressed()[0].getMessage();
        assertTrue(failure.contains("etapa=consulta de usuários"));
        assertTrue(failure.contains("categoria=consulta"));
        assertFalse(exception.toString().contains(sensitiveMessage));
        assertFalse(failure.contains("password-secret"));
        assertFalse(failure.contains("hash-secret"));
        assertFalse(failure.contains("token-secret"));
        assertFalse(failure.contains("db-credential-secret"));
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveClassificarFalhaDePersistenciaSemPropagarCausaBruta() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L);
        when(userService.createFirstAdministrator(
                "admin", "Administrador", "", "senha-temporaria-bootstrap-valida", true
        )).thenThrow(new DataIntegrityViolationException(
                "sensitive-database-detail"
        ));

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> createBootstrap(
                        userService,
                        globalProperties(true),
                        connections("cloud")
                ).run()
        );

        String failure = exception.getSuppressed()[0].getMessage();
        assertTrue(failure.contains("etapa=persistência do administrador"));
        assertTrue(failure.contains("categoria=persistência"));
        assertFalse(exception.toString().contains("sensitive-database-detail"));
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveInformarFalhaDeConfiguracaoSemExporValores() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(0L);
        BootstrapAdminProperties properties = globalProperties(
                true,
                "admin",
                "Administrador",
                "",
                "secret-password-value"
        );
        properties.getEnvironments().put(
                "cloud",
                override(true, null, null, null, "")
        );

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> createBootstrap(
                        userService,
                        properties,
                        connections("cloud")
                ).run()
        );

        String failure = exception.getSuppressed()[0].getMessage();
        assertTrue(failure.contains("etapa=configuração"));
        assertTrue(failure.contains("environments.cloud.password"));
        assertFalse(failure.contains("secret-password-value"));
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveOcultarMensagensDeFalhaDosLogsECausasPropagadas(
            CapturedOutput output
    ) {
        String sensitiveMessage =
                "password-secret hash-secret token-secret db-credential-secret";
        UserService userService = mock(UserService.class);
        when(userService.count()).thenThrow(
                new IllegalStateException(sensitiveMessage)
        );

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> createBootstrap(
                        userService,
                        globalProperties(true),
                        connections("cloud")
                ).run()
        );

        assertFalse(output.getAll().contains("password-secret"));
        assertFalse(output.getAll().contains("hash-secret"));
        assertFalse(output.getAll().contains("token-secret"));
        assertFalse(output.getAll().contains("db-credential-secret"));
        assertFalse(exception.toString().contains(sensitiveMessage));
        assertNull(EnvironmentContext.get());
    }

    @Test
    void deveFalharQuandoOverrideReferenciaAmbienteNaoConfigurado() {
        UserService userService = mock(UserService.class);
        when(userService.count()).thenReturn(1L);
        BootstrapAdminProperties properties = globalProperties(true);
        properties.getEnvironments().put(
                "missing-environment",
                override(false, null, null, null, null)
        );

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> createBootstrap(
                        userService,
                        properties,
                        connections("configured")
                ).run()
        );

        assertEquals(1, exception.getSuppressed().length);
        assertTrue(exception.getSuppressed()[0].getMessage()
                .contains("missing-environment"));
        verify(userService).count();
    }

    @Test
    void deveLimparContextoAposSucessoOuFalha() {
        UserService successfulUserService = mock(UserService.class);
        when(successfulUserService.count()).thenReturn(0L);
        createBootstrap(
                successfulUserService,
                globalProperties(true),
                connections("cloud")
        ).run();
        assertNull(EnvironmentContext.get());

        UserService failingUserService = mock(UserService.class);
        when(failingUserService.count()).thenReturn(0L);
        when(failingUserService.createFirstAdministrator(
                "admin", "Administrador", "", "senha-temporaria-bootstrap-valida", true
        )).thenThrow(new IllegalStateException("private-detail"));
        assertThrows(
                IllegalStateException.class,
                () -> createBootstrap(
                        failingUserService,
                        globalProperties(true),
                        connections("cloud")
                ).run()
        );
        assertNull(EnvironmentContext.get());
    }

    private AdminUserBootstrap createBootstrap(
            UserService userService,
            BootstrapAdminProperties properties,
            Map<String, DataSourceProperties.ConnectionProperties> connections
    ) {
        DataSourceProperties dataSourceProperties =
                new DataSourceProperties();
        dataSourceProperties.setConnections(connections);
        return new AdminUserBootstrap(
                userService,
                dataSourceProperties,
                properties
        );
    }

    private BootstrapAdminProperties globalProperties(boolean enabled) {
        return globalProperties(
                enabled,
                "admin",
                "Administrador",
                "",
                "senha-temporaria-bootstrap-valida"
        );
    }

    private BootstrapAdminProperties globalProperties(
            boolean enabled,
            String username,
            String name,
            String email,
            String password
    ) {
        BootstrapAdminProperties properties =
                new BootstrapAdminProperties();
        properties.setEnabled(enabled);
        properties.setUsername(username);
        properties.setName(name);
        properties.setEmail(email);
        properties.setPassword(password);
        return properties;
    }

    private BootstrapAdminProperties.EnvironmentOverride override(
            Boolean enabled,
            String username,
            String name,
            String email,
            String password
    ) {
        BootstrapAdminProperties.EnvironmentOverride override =
                new BootstrapAdminProperties.EnvironmentOverride();
        override.setEnabled(enabled);
        override.setUsername(username);
        override.setName(name);
        override.setEmail(email);
        override.setPassword(password);
        return override;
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

    private record CreatedAdmin(
            String environment,
            String username,
            String password
    ) {
    }
}
