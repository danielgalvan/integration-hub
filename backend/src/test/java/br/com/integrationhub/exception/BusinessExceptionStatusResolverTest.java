package br.com.integrationhub.exception;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;

import static org.junit.jupiter.api.Assertions.assertEquals;

class BusinessExceptionStatusResolverTest {

    @Test
    void resolvesEveryBusinessExceptionSubtypeToItsEstablishedStatus() {
        assertEquals(HttpStatus.BAD_REQUEST, BusinessExceptionStatusResolver.resolve(
                new BusinessValidationException(ApiErrorCode.INVALID_REQUEST, "invalid")));
        assertEquals(HttpStatus.UNAUTHORIZED, BusinessExceptionStatusResolver.resolve(
                new BusinessAuthenticationException(ApiErrorCode.INVALID_CREDENTIALS, "invalid")));
        assertEquals(HttpStatus.FORBIDDEN, BusinessExceptionStatusResolver.resolve(
                new BusinessAuthorizationException(ApiErrorCode.ACCESS_DENIED, "denied")));
        assertEquals(HttpStatus.NOT_FOUND, BusinessExceptionStatusResolver.resolve(
                new ResourceNotFoundException("missing")));
        assertEquals(HttpStatus.CONFLICT, BusinessExceptionStatusResolver.resolve(
                new BusinessConflictException(ApiErrorCode.RESOURCE_CONFLICT, "conflict")));
    }

    @Test
    void unknownBusinessExceptionFallsBackToInternalServerError() {
        BusinessException unknown = new BusinessException(
                ApiErrorCode.INTERNAL_ERROR, "internal") {
        };

        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR,
                BusinessExceptionStatusResolver.resolve(unknown));
    }
}
