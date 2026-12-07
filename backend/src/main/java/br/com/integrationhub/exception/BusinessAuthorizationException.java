package br.com.integrationhub.exception;

public class BusinessAuthorizationException extends BusinessException {

    public BusinessAuthorizationException(ApiErrorCode code, String safeMessage) {
        super(code, safeMessage);
    }
}
