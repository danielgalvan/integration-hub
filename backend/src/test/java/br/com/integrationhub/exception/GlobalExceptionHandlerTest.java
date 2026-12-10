package br.com.integrationhub.exception;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.ConstraintViolationException;
import jakarta.validation.Validation;
import jakarta.validation.constraints.NotBlank;
import br.com.integrationhub.security.validation.ValidPassword;
import org.junit.jupiter.api.Test;
import org.springframework.dao.DataAccessResourceFailureException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.method.annotation.HandlerMethodValidationException;
import org.springframework.validation.method.MethodValidationResult;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.server.ResponseStatusException;

import java.sql.SQLException;
import java.lang.reflect.Method;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertFalse;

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
    void unknownBusinessExceptionDoesNotExposeItsMessage() {
        ResponseEntity<ApiError> response = handler.handleBusinessException(
                new UnknownBusinessException(
                        "ORA-01017 jdbc:thin internal-host password=secret"),
                request("/api/internal"));

        assertError(response, HttpStatus.INTERNAL_SERVER_ERROR,
                "INTERNAL_ERROR", "Erro interno do servidor.", "/api/internal");
        assertFalse(response.getBody().toString().contains("ORA-01017"));
        assertFalse(response.getBody().toString().contains("password=secret"));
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
    void responseStatusExceptionPreservesHttpStatusesAndUsesSafeMessages() {
        Map<HttpStatus, ApiErrorCode> cases = Map.ofEntries(
                Map.entry(HttpStatus.BAD_REQUEST, ApiErrorCode.INVALID_REQUEST),
                Map.entry(HttpStatus.UNAUTHORIZED, ApiErrorCode.AUTHENTICATION_REQUIRED),
                Map.entry(HttpStatus.FORBIDDEN, ApiErrorCode.ACCESS_DENIED),
                Map.entry(HttpStatus.NOT_FOUND, ApiErrorCode.RESOURCE_NOT_FOUND),
                Map.entry(HttpStatus.METHOD_NOT_ALLOWED, ApiErrorCode.METHOD_NOT_ALLOWED),
                Map.entry(HttpStatus.CONFLICT, ApiErrorCode.RESOURCE_CONFLICT),
                Map.entry(HttpStatus.UNSUPPORTED_MEDIA_TYPE, ApiErrorCode.UNSUPPORTED_MEDIA_TYPE),
                Map.entry(HttpStatus.TOO_MANY_REQUESTS, ApiErrorCode.TOO_MANY_REQUESTS),
                Map.entry(HttpStatus.INTERNAL_SERVER_ERROR, ApiErrorCode.INTERNAL_ERROR),
                Map.entry(HttpStatus.BAD_GATEWAY, ApiErrorCode.BAD_GATEWAY),
                Map.entry(HttpStatus.SERVICE_UNAVAILABLE, ApiErrorCode.SERVICE_UNAVAILABLE),
                Map.entry(HttpStatus.GATEWAY_TIMEOUT, ApiErrorCode.GATEWAY_TIMEOUT)
        );

        cases.forEach((status, code) -> {
            String secretReason = "ORA-01017 private token=secret";
            ResponseEntity<ApiError> response = handler.handleResponseStatusException(
                    new ResponseStatusException(status, secretReason), request("/api/status"));

            assertEquals(status.value(), response.getStatusCode().value());
            assertEquals(status.value(), response.getBody().status());
            assertEquals(code.name(), response.getBody().code());
            assertFalse(response.getBody().message().contains(secretReason));
            assertFalse(response.getBody().toString().contains("ORA-01017"));
            assertNull(response.getBody().fieldErrors());
        });
    }

    @Test
    void responseStatusExceptionPreservesRelevantHeadersAndDropsOtherHeaders() {
        TestResponseStatusException exception = new TestResponseStatusException(
                HttpStatus.METHOD_NOT_ALLOWED, "internal class and stack details");
        exception.getHeaders().setAllow(Set.of(HttpMethod.GET, HttpMethod.POST));
        exception.getHeaders().set(HttpHeaders.RETRY_AFTER, "120");
        exception.getHeaders().set(HttpHeaders.WWW_AUTHENTICATE, "Bearer");
        exception.getHeaders().setAccept(List.of(MediaType.APPLICATION_JSON));
        exception.getHeaders().set("X-Internal-Secret", "secret-value");

        ResponseEntity<ApiError> response = handler.handleResponseStatusException(
                exception,
                request("/api/users/17"));

        assertEquals(Set.of(HttpMethod.GET, HttpMethod.POST), response.getHeaders().getAllow());
        assertEquals("120", response.getHeaders().getFirst(HttpHeaders.RETRY_AFTER));
        assertEquals("Bearer", response.getHeaders().getFirst(HttpHeaders.WWW_AUTHENTICATE));
        assertEquals(List.of(MediaType.APPLICATION_JSON), response.getHeaders().getAccept());
        assertNull(response.getHeaders().get("X-Internal-Secret"));
        assertFalse(response.getBody().toString().contains("internal class"));
        assertFalse(response.getBody().toString().contains("stack details"));
    }

    @Test
    void responseStatusExceptionPreservesUnmappedValidStatus() {
        int status = 418;
        ResponseEntity<ApiError> response = handler.handleResponseStatusException(
                new ResponseStatusException(HttpStatusCode.valueOf(status), "private reason"),
                request("/api/custom-status"));

        assertEquals(status, response.getStatusCode().value());
        assertEquals(status, response.getBody().status());
        assertEquals(ApiErrorCode.INVALID_REQUEST.name(), response.getBody().code());
        assertEquals("Requisição inválida.", response.getBody().message());
        assertFalse(response.getBody().toString().contains("private reason"));
    }

    @Test
    void handlerMethodValidationOfInputReturns400() {
        HandlerMethodValidationException exception = handlerMethodValidation(false);

        ResponseEntity<ApiError> response = handler.handleHandlerMethodValidationException(
                exception, request("/api/users"));

        assertError(response, HttpStatus.BAD_REQUEST, "VALIDATION_ERROR",
                "Existem dados inválidos na requisição.", "/api/users");
        assertNull(response.getBody().fieldErrors());
    }

    @Test
    void handlerMethodValidationOfReturnValueReturnsSafe500WithoutFieldErrors() {
        HandlerMethodValidationException exception = handlerMethodValidation(true);

        ResponseEntity<ApiError> response = handler.handleHandlerMethodValidationException(
                exception, request("/api/users"));

        assertError(response, HttpStatus.INTERNAL_SERVER_ERROR, "INTERNAL_ERROR",
                "Erro interno do servidor.", "/api/users");
        assertNull(response.getBody().fieldErrors());
    }

    @Test
    void constraintViolationOnControllerInputReturnsSanitized400() {
        InputValidationController target = new InputValidationController();
        var method = method(InputValidationController.class, "accept", String.class);
        Set<ConstraintViolation<InputValidationController>> violations = validateParameters(
                target, method, "");
        ConstraintViolationException exception = new ConstraintViolationException(violations);

        ResponseEntity<ApiError> response = handler.handleConstraintViolationException(
                exception, request("/api/auth/login"));

        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        assertEquals(ApiErrorCode.VALIDATION_ERROR.name(), response.getBody().code());
        assertEquals("password", response.getBody().fieldErrors().getFirst().field());
        assertEquals("Senha é obrigatória", response.getBody().fieldErrors().getFirst().message());
    }

    @Test
    void passwordPolicyErrorsRemainSafeValidationMessages() {
        PasswordValidationController target = new PasswordValidationController();
        var method = method(PasswordValidationController.class, "accept", String.class);

        Set<ConstraintViolation<PasswordValidationController>> shortPassword =
                validateParameters(target, method, "a".repeat(14));
        ResponseEntity<ApiError> shortResponse = handler.handleConstraintViolationException(
                new ConstraintViolationException(shortPassword), request("/api/setup/admin"));
        assertEquals(
                "A senha deve possuir no mínimo 15 caracteres",
                shortResponse.getBody().fieldErrors().getFirst().message()
        );

        Set<ConstraintViolation<PasswordValidationController>> longPassword =
                validateParameters(target, method, "😀".repeat(19));
        ResponseEntity<ApiError> longResponse = handler.handleConstraintViolationException(
                new ConstraintViolationException(longPassword), request("/api/setup/admin"));
        assertEquals(
                "A senha deve possuir no máximo 128 caracteres e 72 bytes em UTF-8",
                longResponse.getBody().fieldErrors().getFirst().message()
        );
    }

    @Test
    void constraintViolationOnReturnValueOrNonControllerIsSafe500() {
        InputValidationController controller = new InputValidationController();
        var returnMethod = method(InputValidationController.class, "returnInvalid");
        Set<ConstraintViolation<InputValidationController>> returnViolations = validateReturnValue(
                controller, returnMethod, "");
        InputValidationService service = new InputValidationService();
        var serviceMethod = method(InputValidationService.class, "accept", String.class);
        Set<ConstraintViolation<InputValidationService>> serviceViolations = validateParameters(
                service, serviceMethod, "");

        ResponseEntity<ApiError> returnResponse = handler.handleConstraintViolationException(
                new ConstraintViolationException(returnViolations), request("/api/auth"));
        ResponseEntity<ApiError> serviceResponse = handler.handleConstraintViolationException(
                new ConstraintViolationException(serviceViolations), request("/api/auth"));

        for (ResponseEntity<ApiError> response : List.of(returnResponse, serviceResponse)) {
            assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, response.getStatusCode());
            assertEquals(ApiErrorCode.INTERNAL_ERROR.name(), response.getBody().code());
            assertEquals("Erro interno do servidor.", response.getBody().message());
            assertNull(response.getBody().fieldErrors());
        }
    }

    @Test
    void unknownConstraintMessagesAreReplacedWithSafeText() {
        InputValidationController target = new InputValidationController();
        var method = method(InputValidationController.class, "unsafeMessage", String.class);
        Set<ConstraintViolation<InputValidationController>> violations = validateParameters(
                target, method, "");

        ResponseEntity<ApiError> response = handler.handleConstraintViolationException(
                new ConstraintViolationException(violations), request("/api/users"));

        assertEquals("O valor informado é inválido.",
                response.getBody().fieldErrors().getFirst().message());
        assertFalse(response.getBody().toString().contains("SQLException"));
        assertFalse(response.getBody().toString().contains("token=secret"));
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

    private HandlerMethodValidationException handlerMethodValidation(boolean returnValue) {
        MethodValidationResult result = new MethodValidationResult() {
            @Override
            public Object getTarget() {
                return this;
            }

            @Override
            public java.lang.reflect.Method getMethod() {
                try {
                    return InputValidationController.class
                            .getDeclaredMethod("accept", String.class);
                } catch (NoSuchMethodException exception) {
                    throw new IllegalStateException(exception);
                }
            }

            @Override
            public boolean isForReturnValue() {
                return returnValue;
            }

            @Override
            public List<org.springframework.validation.method.ParameterValidationResult>
            getParameterValidationResults() {
                return List.of();
            }

            @Override
            public List<org.springframework.context.MessageSourceResolvable>
            getCrossParameterValidationResults() {
                return List.of();
            }
        };
        return new HandlerMethodValidationException(result);
    }

    @RestController
    static class InputValidationController {
        public void accept(@NotBlank(message = "Senha é obrigatória") String password) {
        }

        @NotBlank(message = "Nome é obrigatório")
        public String returnInvalid() {
            return "";
        }

        public void unsafeMessage(
                @NotBlank(message = "SQLException: select * from users token=secret")
                String value
        ) {
        }
    }

    @RestController
    static class PasswordValidationController {
        public void accept(
                @ValidPassword(
                        requiredMessage = "Senha é obrigatória",
                        minimumLengthMessage = "A senha deve possuir no mínimo 15 caracteres",
                        maximumLengthMessage = "A senha deve possuir no máximo 128 caracteres e 72 bytes em UTF-8"
                ) String password
        ) {
        }
    }

    static class InputValidationService {
        public void accept(@NotBlank(message = "password=secret") String value) {
        }
    }

    private static class UnknownBusinessException extends BusinessException {
        private UnknownBusinessException(String message) {
            super(ApiErrorCode.DATABASE_ERROR, message);
        }
    }

    private static class TestResponseStatusException extends ResponseStatusException {
        private final HttpHeaders headers = new HttpHeaders();

        private TestResponseStatusException(HttpStatus status, String reason) {
            super(status, reason);
        }

        @Override
        public HttpHeaders getHeaders() {
            return headers;
        }
    }

    private Method method(Class<?> type, String name, Class<?>... parameters) {
        try {
            return type.getDeclaredMethod(name, parameters);
        } catch (NoSuchMethodException exception) {
            throw new IllegalStateException(exception);
        }
    }

    private <T> Set<ConstraintViolation<T>> validateParameters(
            T target,
            java.lang.reflect.Method method,
            Object... values
    ) {
        try (var factory = Validation.buildDefaultValidatorFactory()) {
            return factory.getValidator().forExecutables()
                    .validateParameters(target, method, values);
        }
    }

    private <T> Set<ConstraintViolation<T>> validateReturnValue(
            T target,
            java.lang.reflect.Method method,
            Object value
    ) {
        try (var factory = Validation.buildDefaultValidatorFactory()) {
            return factory.getValidator().forExecutables()
                    .validateReturnValue(target, method, value);
        }
    }
}
