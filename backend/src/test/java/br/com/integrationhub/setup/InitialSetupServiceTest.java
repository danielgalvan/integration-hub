package br.com.integrationhub.setup;

import br.com.integrationhub.config.DataSourceProperties;
import br.com.integrationhub.config.EnvironmentContext;
import br.com.integrationhub.config.InitialSetupProperties;
import br.com.integrationhub.config.InitialSetupProperties.EnvironmentOverride;
import br.com.integrationhub.exception.ApiErrorCode;
import br.com.integrationhub.exception.BusinessAuthorizationException;
import br.com.integrationhub.exception.BusinessConflictException;
import br.com.integrationhub.exception.BusinessValidationException;
import br.com.integrationhub.user.service.UserService;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.dao.DataAccessResourceFailureException;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class InitialSetupServiceTest {

    private static final String GLOBAL_TOKEN = "A".repeat(44);

    private UserService userService;
    private DataSourceProperties dataSourceProperties;
    private InitialSetupProperties setupProperties;
    private InitialSetupService setupService;

    @BeforeEach
    void setUp() {
        userService = mock(UserService.class);
        dataSourceProperties = new DataSourceProperties();
        dataSourceProperties.setConnections(Map.of(
                "tenant-a", connection(),
                "tenant-b", connection()
        ));
        setupProperties = new InitialSetupProperties();
        setupProperties.setEnabled(true);
        setupProperties.setToken(GLOBAL_TOKEN);
        setupService = new InitialSetupService(
                userService,
                dataSourceProperties,
                setupProperties
        );
    }

    @AfterEach
    void clearEnvironmentContext() {
        EnvironmentContext.clear();
    }

    @Test
    void informaDisponibilidadeQuandoAmbienteConfiguradoEstaVazio() {
        when(userService.count()).thenReturn(0L);

        SetupStatusResponse response = setupService.status("tenant-a");

        assertTrue(response.available());
        verify(userService).count();
        assertNull(EnvironmentContext.get());
    }

    @Test
    void informaIndisponibilidadeQuandoJaExisteQualquerUsuario() {
        when(userService.count()).thenReturn(1L);

        SetupStatusResponse response = setupService.status("tenant-a");

        assertFalse(response.available());
    }

    @Test
    void setupDesabilitadoNaoConsultaOBanco() {
        setupProperties.setEnabled(false);

        assertFalse(setupService.status("tenant-a").available());
        verify(userService, never()).count();
    }

    @Test
    void falhaNaConsultaNaoEConvertidaEmAmbienteVazio() {
        when(userService.count()).thenThrow(
                new DataAccessResourceFailureException("database unavailable")
        );

        assertThrows(
                DataAccessResourceFailureException.class,
                () -> setupService.status("tenant-a")
        );
        assertNull(EnvironmentContext.get());
    }

    @Test
    void rejeitaAmbienteNaoConfiguradoSemConsultarOBanco() {
        BusinessValidationException exception = assertThrows(
                BusinessValidationException.class,
                () -> setupService.status("tenant-unknown")
        );

        assertEquals(ApiErrorCode.INVALID_ENVIRONMENT, exception.code());
        verify(userService, never()).count();
    }

    @Test
    void tokenEspecificoVazioNaoHabilitaTokenGlobalNoAmbiente() {
        EnvironmentOverride override = new EnvironmentOverride();
        override.setToken("");
        setupProperties.setEnvironments(Map.of("tenant-a", override));

        BusinessAuthorizationException exception = assertThrows(
                BusinessAuthorizationException.class,
                () -> setupService.createAdministrator(request("tenant-a", GLOBAL_TOKEN))
        );

        assertEquals(ApiErrorCode.SETUP_NOT_AUTHORIZED, exception.code());
        verify(userService, never()).createFirstAdministrator(
                anyString(), anyString(), anyString(), anyString(), anyBoolean()
        );
    }

    @Test
    void criaSomenteAdministradorAtivoESemTrocaObrigatoriaDeSenha() {
        when(userService.createFirstAdministrator(
                "admin", "Administradora", "admin@example.test", "senha-inicial", false
        )).thenReturn(true);

        setupService.createAdministrator(
                request("tenant-a", GLOBAL_TOKEN)
        );

        verify(userService).createFirstAdministrator(
                "admin", "Administradora", "admin@example.test", "senha-inicial", false
        );
        assertNull(EnvironmentContext.get());
    }

    @Test
    void tokenIncorretoRetornaErroGenericoEnaoAcessaBanco() {
        String submittedToken = "B".repeat(44);
        BusinessAuthorizationException exception = assertThrows(
                BusinessAuthorizationException.class,
                () -> setupService.createAdministrator(
                        request("tenant-a", submittedToken)
                )
        );

        assertEquals(ApiErrorCode.SETUP_NOT_AUTHORIZED, exception.code());
        assertFalse(exception.getMessage().contains(submittedToken));
        verify(userService, never()).createFirstAdministrator(
                anyString(), anyString(), anyString(), anyString(), anyBoolean()
        );
    }

    @Test
    void tokenDeUmAmbienteNaoAutorizaSetupEmOutro() {
        EnvironmentOverride override = new EnvironmentOverride();
        override.setToken("C".repeat(44));
        setupProperties.setEnvironments(Map.of("tenant-b", override));

        BusinessAuthorizationException exception = assertThrows(
                BusinessAuthorizationException.class,
                () -> setupService.createAdministrator(request("tenant-b", GLOBAL_TOKEN))
        );

        assertEquals(ApiErrorCode.SETUP_NOT_AUTHORIZED, exception.code());
    }

    @Test
    void previneCriacaoSeOutroProcessoFinalizouSetupDepoisDaConsulta() {
        when(userService.createFirstAdministrator(
                "admin", "Administradora", "admin@example.test", "senha-inicial", false
        )).thenReturn(false);

        BusinessConflictException exception = assertThrows(
                BusinessConflictException.class,
                () -> setupService.createAdministrator(
                        request("tenant-a", GLOBAL_TOKEN)
                )
        );

        assertEquals("A configuração inicial já foi concluída", exception.getMessage());
        assertEquals(ApiErrorCode.SETUP_ALREADY_COMPLETED, exception.code());
        assertNull(EnvironmentContext.get());
    }

    @Test
    void defineAmbienteAntesDeChamarOServicoTransacional() {
        when(userService.createFirstAdministrator(
                anyString(), anyString(), anyString(), anyString(), anyBoolean()
        )).thenAnswer(invocation -> {
            assertEquals("tenant-a", EnvironmentContext.get());
            return true;
        });

        setupService.createAdministrator(request("tenant-a", GLOBAL_TOKEN));

        assertNull(EnvironmentContext.get());
    }

    private SetupAdminRequest request(String environment, String token) {
        return new SetupAdminRequest(
                environment,
                "admin",
                "Administradora",
                "admin@example.test",
                "senha-inicial",
                token
        );
    }

    private DataSourceProperties.ConnectionProperties connection() {
        return new DataSourceProperties.ConnectionProperties();
    }
}
