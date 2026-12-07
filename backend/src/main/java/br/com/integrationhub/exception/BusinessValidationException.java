package br.com.integrationhub.exception;

public class BusinessValidationException extends BusinessException {

    public BusinessValidationException(ApiErrorCode code, String safeMessage) {
        super(code, safeMessage);
    }
}
