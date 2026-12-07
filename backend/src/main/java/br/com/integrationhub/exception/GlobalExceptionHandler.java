package br.com.integrationhub.exception;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.ConstraintViolationException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.HttpMediaTypeNotSupportedException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.HandlerMethodValidationException;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.web.servlet.NoHandlerFoundException;
import org.springframework.web.servlet.resource.NoResourceFoundException;
import tools.jackson.core.JacksonException;
import tools.jackson.core.exc.StreamReadException;
import tools.jackson.databind.DatabindException;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger logger =
            LoggerFactory.getLogger(GlobalExceptionHandler.class);

    private static final String VALIDATION_MESSAGE =
            "Existem dados inválidos na requisição.";

    private final ApiErrorFactory errorFactory;

    public GlobalExceptionHandler() {
        this(new ApiErrorFactory());
    }

    public GlobalExceptionHandler(ApiErrorFactory errorFactory) {
        this.errorFactory = errorFactory;
    }

    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ApiError> handleBusinessException(
            BusinessException exception,
            HttpServletRequest request
    ) {
        HttpStatus status = statusFor(exception);
        logger.warn("Regra de negócio rejeitou {} com código {}",
                request.getRequestURI(), exception.code());
        return response(status, exception.code(), exception.getMessage(), request);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiError> handleMethodArgumentNotValidException(
            MethodArgumentNotValidException exception,
            HttpServletRequest request
    ) {
        List<ApiFieldError> errors = new ArrayList<>();
        exception.getBindingResult().getFieldErrors().forEach(error ->
                errors.add(new ApiFieldError(
                        error.getField(), safeValidationMessage(error.getDefaultMessage()))));
        exception.getBindingResult().getGlobalErrors().forEach(error ->
                errors.add(new ApiFieldError(
                        "request", safeValidationMessage(error.getDefaultMessage()))));
        return validationResponse(errors, request);
    }

    @ExceptionHandler(HandlerMethodValidationException.class)
    public ResponseEntity<ApiError> handleHandlerMethodValidationException(
            HandlerMethodValidationException exception,
            HttpServletRequest request
    ) {
        List<ApiFieldError> errors = new ArrayList<>();
        exception.getParameterValidationResults().forEach(result -> {
            String field = Objects.requireNonNullElse(
                    result.getMethodParameter().getParameterName(), "request");
            result.getResolvableErrors().forEach(error -> errors.add(
                    new ApiFieldError(field, safeValidationMessage(error.getDefaultMessage()))));
        });
        exception.getCrossParameterValidationResults().forEach(error -> errors.add(
                new ApiFieldError("request", safeValidationMessage(error.getDefaultMessage()))));
        return validationResponse(errors, request);
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ApiError> handleConstraintViolationException(
            ConstraintViolationException exception,
            HttpServletRequest request
    ) {
        List<ApiFieldError> errors = exception.getConstraintViolations().stream()
                .map(this::fieldError)
                .toList();
        return validationResponse(errors, request);
    }

    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<ApiError> handleMethodArgumentTypeMismatchException(
            MethodArgumentTypeMismatchException exception,
            HttpServletRequest request
    ) {
        ApiFieldError fieldError = new ApiFieldError(
                exception.getName(), "O parâmetro possui um valor ou formato inválido.");
        return validationResponse(List.of(fieldError), request, ApiErrorCode.INVALID_PARAMETER);
    }

    @ExceptionHandler(MissingServletRequestParameterException.class)
    public ResponseEntity<ApiError> handleMissingServletRequestParameterException(
            MissingServletRequestParameterException exception,
            HttpServletRequest request
    ) {
        ApiFieldError fieldError = new ApiFieldError(
                exception.getParameterName(), "Parâmetro obrigatório não informado.");
        return validationResponse(List.of(fieldError), request, ApiErrorCode.MISSING_PARAMETER);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiError> handleHttpMessageNotReadableException(
            HttpMessageNotReadableException exception,
            HttpServletRequest request
    ) {
        Throwable cause = exception.getMostSpecificCause();
        if (cause instanceof StreamReadException) {
            return response(HttpStatus.BAD_REQUEST, ApiErrorCode.INVALID_JSON,
                    "O corpo da requisição contém um JSON inválido.", request);
        }
        if (cause instanceof DatabindException mappingException) {
            String field = mappingException.getPath().stream()
                    .map(JacksonException.Reference::getPropertyName)
                    .filter(Objects::nonNull)
                    .reduce((first, last) -> last)
                    .orElse("request");
            return validationResponse(List.of(new ApiFieldError(
                    field, "O valor informado possui tipo ou formato inválido.")),
                    request, ApiErrorCode.INVALID_REQUEST);
        }
        return response(HttpStatus.BAD_REQUEST, ApiErrorCode.INVALID_JSON,
                "O corpo da requisição contém um JSON inválido.", request);
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    public ResponseEntity<ApiError> handleHttpRequestMethodNotSupportedException(
            HttpRequestMethodNotSupportedException exception,
            HttpServletRequest request
    ) {
        ResponseEntity.BodyBuilder builder = ResponseEntity.status(HttpStatus.METHOD_NOT_ALLOWED);
        if (exception.getSupportedHttpMethods() != null) {
            builder.allow(exception.getSupportedHttpMethods().toArray(
                    org.springframework.http.HttpMethod[]::new));
        }
        return builder.body(errorFactory.create(
                HttpStatus.METHOD_NOT_ALLOWED,
                ApiErrorCode.METHOD_NOT_ALLOWED,
                "Método HTTP não permitido.",
                request.getRequestURI()));
    }

    @ExceptionHandler(HttpMediaTypeNotSupportedException.class)
    public ResponseEntity<ApiError> handleUnsupportedMediaType(
            HttpMediaTypeNotSupportedException exception,
            HttpServletRequest request
    ) {
        ResponseEntity.BodyBuilder builder = ResponseEntity.status(HttpStatus.UNSUPPORTED_MEDIA_TYPE);
        if (!exception.getSupportedMediaTypes().isEmpty()) {
            builder.header(HttpHeaders.ACCEPT,
                    exception.getSupportedMediaTypes().stream()
                            .map(Object::toString)
                            .reduce((first, next) -> first + ", " + next)
                            .orElse(""));
        }
        return builder.body(errorFactory.create(
                HttpStatus.UNSUPPORTED_MEDIA_TYPE,
                ApiErrorCode.UNSUPPORTED_MEDIA_TYPE,
                "O tipo de conteúdo da requisição não é suportado.",
                request.getRequestURI()));
    }

    @ExceptionHandler({NoResourceFoundException.class, NoHandlerFoundException.class})
    public ResponseEntity<ApiError> handleNotFound(
            Exception exception,
            HttpServletRequest request
    ) {
        return response(HttpStatus.NOT_FOUND, ApiErrorCode.RESOURCE_NOT_FOUND,
                "Recurso não encontrado.", request);
    }

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<ApiError> handleResponseStatusException(
            ResponseStatusException exception,
            HttpServletRequest request
    ) {
        HttpStatus status = HttpStatus.resolve(exception.getStatusCode().value());
        if (status == null || status.is5xxServerError()) {
            return response(HttpStatus.INTERNAL_SERVER_ERROR, ApiErrorCode.INTERNAL_ERROR,
                    "Erro interno do servidor.", request);
        }
        ApiErrorCode code = codeFor(status);
        return response(status, code, defaultMessage(code), request);
    }

    @ExceptionHandler(DataAccessException.class)
    public ResponseEntity<ApiError> handleDataAccessException(
            DataAccessException exception,
            HttpServletRequest request
    ) {
        if (DatabaseErrorClassifier.isUnavailable(exception)) {
            logger.error("Banco de dados indisponível ao processar {} ({})",
                    request.getRequestURI(), exception.getClass().getSimpleName());
            return response(HttpStatus.SERVICE_UNAVAILABLE, ApiErrorCode.DATABASE_UNAVAILABLE,
                    "O ambiente selecionado está temporariamente indisponível.", request);
        }
        logger.error("Falha de banco ao processar {} ({})",
                request.getRequestURI(), exception.getClass().getSimpleName());
        if (Boolean.TRUE.equals(request.getAttribute("integrationHub.dynamicEndpoint"))) {
            return response(HttpStatus.INTERNAL_SERVER_ERROR,
                    ApiErrorCode.ENDPOINT_EXECUTION_ERROR,
                    "Não foi possível executar o endpoint solicitado.", request);
        }
        return response(HttpStatus.INTERNAL_SERVER_ERROR, ApiErrorCode.DATABASE_ERROR,
                "Não foi possível concluir a operação no banco de dados.", request);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiError> handleUnexpectedException(
            Exception exception,
            HttpServletRequest request
    ) {
        logger.error("Erro inesperado ao processar {} ({})",
                request.getRequestURI(), exception.getClass().getSimpleName());
        return response(HttpStatus.INTERNAL_SERVER_ERROR, ApiErrorCode.INTERNAL_ERROR,
                "Erro interno do servidor.", request);
    }

    private HttpStatus statusFor(BusinessException exception) {
        if (exception instanceof BusinessValidationException) {
            return HttpStatus.BAD_REQUEST;
        }
        if (exception instanceof ResourceNotFoundException) {
            return HttpStatus.NOT_FOUND;
        }
        if (exception instanceof BusinessConflictException) {
            return HttpStatus.CONFLICT;
        }
        if (exception instanceof BusinessAuthenticationException) {
            return HttpStatus.UNAUTHORIZED;
        }
        if (exception instanceof BusinessAuthorizationException) {
            return HttpStatus.FORBIDDEN;
        }
        return HttpStatus.INTERNAL_SERVER_ERROR;
    }

    private ResponseEntity<ApiError> validationResponse(
            List<ApiFieldError> errors,
            HttpServletRequest request
    ) {
        return validationResponse(errors, request, ApiErrorCode.VALIDATION_ERROR);
    }

    private ResponseEntity<ApiError> validationResponse(
            List<ApiFieldError> errors,
            HttpServletRequest request,
            ApiErrorCode code
    ) {
        List<ApiFieldError> safeErrors = errors == null ? List.of() : errors.stream()
                .filter(Objects::nonNull)
                .distinct()
                .toList();
        String message = code == ApiErrorCode.VALIDATION_ERROR || safeErrors.isEmpty()
                ? VALIDATION_MESSAGE
                : safeErrors.getFirst().message();
        return ResponseEntity.badRequest().body(errorFactory.create(
                HttpStatus.BAD_REQUEST,
                code,
                message,
                request.getRequestURI(),
                safeErrors));
    }

    private ResponseEntity<ApiError> response(
            HttpStatus status,
            ApiErrorCode code,
            String message,
            HttpServletRequest request
    ) {
        return ResponseEntity.status(status).body(errorFactory.create(
                status, code, message, request.getRequestURI()));
    }

    private ApiFieldError fieldError(ConstraintViolation<?> violation) {
        return new ApiFieldError(
                violation.getPropertyPath().toString(),
                safeValidationMessage(violation.getMessage()));
    }

    private String safeValidationMessage(String message) {
        return message == null || message.isBlank()
                ? VALIDATION_MESSAGE
                : message;
    }

    private ApiErrorCode codeFor(HttpStatus status) {
        return switch (status) {
            case BAD_REQUEST -> ApiErrorCode.INVALID_REQUEST;
            case UNAUTHORIZED -> ApiErrorCode.AUTHENTICATION_REQUIRED;
            case FORBIDDEN -> ApiErrorCode.ACCESS_DENIED;
            case NOT_FOUND -> ApiErrorCode.RESOURCE_NOT_FOUND;
            case METHOD_NOT_ALLOWED -> ApiErrorCode.METHOD_NOT_ALLOWED;
            case CONFLICT -> ApiErrorCode.RESOURCE_CONFLICT;
            case UNSUPPORTED_MEDIA_TYPE -> ApiErrorCode.UNSUPPORTED_MEDIA_TYPE;
            case SERVICE_UNAVAILABLE -> ApiErrorCode.DATABASE_UNAVAILABLE;
            default -> ApiErrorCode.INTERNAL_ERROR;
        };
    }

    private String defaultMessage(ApiErrorCode code) {
        return switch (code) {
            case INVALID_REQUEST -> "Requisição inválida.";
            case AUTHENTICATION_REQUIRED -> "Autenticação necessária.";
            case ACCESS_DENIED -> "Acesso não autorizado.";
            case RESOURCE_NOT_FOUND -> "Recurso não encontrado.";
            case METHOD_NOT_ALLOWED -> "Método HTTP não permitido.";
            case RESOURCE_CONFLICT -> "Conflito ao processar a operação.";
            case UNSUPPORTED_MEDIA_TYPE -> "O tipo de conteúdo da requisição não é suportado.";
            case DATABASE_UNAVAILABLE -> "O ambiente selecionado está temporariamente indisponível.";
            default -> "Erro interno do servidor.";
        };
    }
}
