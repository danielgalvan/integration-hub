package br.com.integrationhub.exception;

import org.junit.jupiter.api.Test;
import org.springframework.dao.DataAccessResourceFailureException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.server.ResponseStatusException;

import java.sql.SQLException;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;

class GlobalExceptionHandlerTest {

    private final GlobalExceptionHandler handler =
            new GlobalExceptionHandler(new ApiErrorFactory());

    @Test
    void businessValidationReturnsBadRequestAndStableCode() {
        ResponseEntity<ApiError> response = handler.handleBusinessException(
                new BusinessValidationException(
                        ApiErrorCode.INVALID_REQUEST,
                        "SQL inválido"),
                request("/api/endpoints"));

        assertError(response, HttpStatus.BAD_REQUEST,
                "INVALID_REQUEST", "SQL inválido", "/api/endpoints");
    }

    @Test
    void lastActiveAdminConflictHasSpecificCodeAndMessage() {
        String message = "Não é possível realizar esta operação. O ambiente deve possuir pelo menos um administrador ativo.";
        ResponseEntity<ApiError> response = handler.handleBusinessException(
                new BusinessConflictException(ApiErrorCode.LAST_ACTIVE_ADMIN, message),
                request("/api/users/1"));

        assertError(response, HttpStatus.CONFLICT,
                "LAST_ACTIVE_ADMIN", message, "/api/users/1");
    }

    @Test
    void setupConflictHasSpecificCode() {
        ResponseEntity<ApiError> response = handler.handleBusinessException(
                new BusinessConflictException(
                        ApiErrorCode.SETUP_ALREADY_COMPLETED,
                        "A configuração inicial já foi concluída"),
                request("/api/setup/admin"));

        assertError(response, HttpStatus.CONFLICT,
                "SETUP_ALREADY_COMPLETED",
                "A configuração inicial já foi concluída",
                "/api/setup/admin");
    }

    @Test
    void invalidCredentialsUseGenericAuthenticationMessage() {
        ResponseEntity<ApiError> response = handler.handleBusinessException(
                new BusinessAuthenticationException(
                        ApiErrorCode.INVALID_CREDENTIALS,
                        "Usuário ou senha inválidos"),
                request("/api/auth/login"));

        assertError(response, HttpStatus.UNAUTHORIZED,
                "INVALID_CREDENTIALS", "Usuário ou senha inválidos",
                "/api/auth/login");
    }

    @Test
    void setupAuthorizationFailureUsesSafeCode() {
        ResponseEntity<ApiError> response = handler.handleBusinessException(
                new BusinessAuthorizationException(
                        ApiErrorCode.SETUP_NOT_AUTHORIZED,
                        "Configuração inicial não autorizada"),
                request("/api/setup/admin"));

        assertError(response, HttpStatus.FORBIDDEN,
                "SETUP_NOT_AUTHORIZED", "Configuração inicial não autorizada",
                "/api/setup/admin");
    }

    @Test
    void missingResourceReturnsNotFound() {
        ResponseEntity<ApiError> response = handler.handleBusinessException(
                new ResourceNotFoundException("Execução não encontrada."),
                request("/api/admin/executions/99"));

        assertError(response, HttpStatus.NOT_FOUND,
                "RESOURCE_NOT_FOUND", "Execução não encontrada.",
                "/api/admin/executions/99");
    }

    @Test
    void typeMismatchDoesNotEchoRejectedValue() {
        var exception = new MethodArgumentTypeMismatchException(
                "super-secreto-123", Long.class, "integrationId", null,
                new IllegalArgumentException("conversion failed"));
        ResponseEntity<ApiError> response =
                handler.handleMethodArgumentTypeMismatchException(
                        exception, request("/api/integrations"));

        assertError(response, HttpStatus.BAD_REQUEST,
                "INVALID_PARAMETER",
                "O parâmetro possui um valor ou formato inválido.",
                "/api/integrations");
        assertEquals("integrationId", response.getBody().fieldErrors().getFirst().field());
        assertEquals(false, response.getBody().toString().contains("super-secreto-123"));
    }

    @Test
    void missingRequestParameterReturnsBadRequest() {
        var exception = new MissingServletRequestParameterException("integrationId", "Long");
        ResponseEntity<ApiError> response =
                handler.handleMissingServletRequestParameterException(
                        exception, request("/api/endpoints"));

        assertError(response, HttpStatus.BAD_REQUEST,
                "MISSING_PARAMETER", "Parâmetro obrigatório não informado.",
                "/api/endpoints");
    }

    @Test
    void responseStatusExceptionUsesSafeMappedMessageInsteadOfReason() {
        ResponseEntity<ApiError> response = handler.handleResponseStatusException(
                new ResponseStatusException(HttpStatus.NOT_FOUND, "internal-user-id-17"),
                request("/api/users/17"));

        assertError(response, HttpStatus.NOT_FOUND,
                "RESOURCE_NOT_FOUND", "Recurso não encontrado.", "/api/users/17");
        assertEquals(false, response.getBody().toString().contains("internal-user-id-17"));
    }

    @Test
    void unexpectedIllegalStateAndIllegalArgumentAreInternalErrors() {
        ResponseEntity<ApiError> illegalState = handler.handleUnexpectedException(
                new IllegalStateException("ORA-01017 private details"),
                request("/api/users"));
        ResponseEntity<ApiError> illegalArgument = handler.handleUnexpectedException(
                new IllegalArgumentException("internal bug details"),
                request("/api/users"));

        assertError(illegalState, HttpStatus.INTERNAL_SERVER_ERROR,
                "INTERNAL_ERROR", "Erro interno do servidor.", "/api/users");
        assertError(illegalArgument, HttpStatus.INTERNAL_SERVER_ERROR,
                "INTERNAL_ERROR", "Erro interno do servidor.", "/api/users");
        assertEquals(false, illegalState.getBody().toString().contains("ORA-01017"));
        assertEquals(false, illegalArgument.getBody().toString().contains("internal bug"));
    }

    @Test
    void databaseErrorsDefaultTo500AndHideDriverDetails() {
        ResponseEntity<ApiError> response = handler.handleDataAccessException(
                new DataAccessResourceFailureException("ORA-01017 user/pass"),
                request("/api/users"));

        assertError(response, HttpStatus.INTERNAL_SERVER_ERROR,
                "DATABASE_ERROR",
                "Não foi possível concluir a operação no banco de dados.",
                "/api/users");
        assertEquals(false, response.getBody().toString().contains("ORA-01017"));
    }

    @Test
    void reliableConnectionFailureReturns503() {
        var exception = new CannotGetJdbcConnectionException(
                "connection failed", new SQLException("secret jdbc details", "08001"));
        ResponseEntity<ApiError> response = handler.handleDataAccessException(
                exception, request("/api/users"));

        assertError(response, HttpStatus.SERVICE_UNAVAILABLE,
                "DATABASE_UNAVAILABLE",
                "O ambiente selecionado está temporariamente indisponível.",
                "/api/users");
        assertEquals(false, response.getBody().toString().contains("secret jdbc"));
    }

    @Test
    void dynamicEndpointDatabaseFailureUsesEndpointMessage() {
        MockHttpServletRequest request = request("/api/orders/search");
        request.setAttribute("integrationHub.dynamicEndpoint", true);
        ResponseEntity<ApiError> response = handler.handleDataAccessException(
                new DataAccessResourceFailureException("SQL and bind values"), request);

        assertError(response, HttpStatus.INTERNAL_SERVER_ERROR,
                "ENDPOINT_EXECUTION_ERROR",
                "Não foi possível executar o endpoint solicitado.",
                "/api/orders/search");
    }

    @Test
    void omitsFieldErrorsWhenThereAreNone() {
        ResponseEntity<ApiError> response = handler.handleBusinessException(
                new ResourceNotFoundException("Não encontrado."),
                request("/api/resource/1"));

        assertNull(response.getBody().fieldErrors());
    }

    private void assertError(
            ResponseEntity<ApiError> response,
            HttpStatus status,
            String code,
            String message,
            String path
    ) {
        assertEquals(status, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals(status.value(), response.getBody().status());
        assertEquals(status.getReasonPhrase(), response.getBody().error());
        assertEquals(code, response.getBody().code());
        assertEquals(message, response.getBody().message());
        assertEquals(path, response.getBody().path());
        assertNotNull(response.getBody().timestamp());
    }

    private MockHttpServletRequest request(String path) {
        MockHttpServletRequest request = new MockHttpServletRequest();
        request.setRequestURI(path);
        return request;
    }
}
