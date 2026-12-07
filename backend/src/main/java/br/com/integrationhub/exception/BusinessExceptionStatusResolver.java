package br.com.integrationhub.exception;

import org.springframework.http.HttpStatus;

/** Resolves business failures to the HTTP status shared by API and audit. */
public final class BusinessExceptionStatusResolver {

    private BusinessExceptionStatusResolver() {
    }

    public static HttpStatus resolve(BusinessException exception) {
        if (exception instanceof BusinessValidationException) {
            return HttpStatus.BAD_REQUEST;
        }
        if (exception instanceof BusinessAuthenticationException) {
            return HttpStatus.UNAUTHORIZED;
        }
        if (exception instanceof BusinessAuthorizationException) {
            return HttpStatus.FORBIDDEN;
        }
        if (exception instanceof ResourceNotFoundException) {
            return HttpStatus.NOT_FOUND;
        }
        if (exception instanceof BusinessConflictException) {
            return HttpStatus.CONFLICT;
        }
        return HttpStatus.INTERNAL_SERVER_ERROR;
    }
}
