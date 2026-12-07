package br.com.integrationhub.exception;

public class BusinessAuthenticationException extends BusinessException {

    public BusinessAuthenticationException(ApiErrorCode code, String safeMessage) {
        super(code, safeMessage);
    }
}
