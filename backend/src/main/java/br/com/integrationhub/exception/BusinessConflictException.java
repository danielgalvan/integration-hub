package br.com.integrationhub.exception;

public class BusinessConflictException extends BusinessException {

    public BusinessConflictException(ApiErrorCode code, String safeMessage) {
        super(code, safeMessage);
    }
}
