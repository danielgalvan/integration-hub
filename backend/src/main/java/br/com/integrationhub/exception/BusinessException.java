package br.com.integrationhub.exception;

public abstract class BusinessException extends RuntimeException {

    private final ApiErrorCode code;

    protected BusinessException(ApiErrorCode code, String safeMessage) {
        super(safeMessage);
        this.code = code;
    }

    public ApiErrorCode code() {
        return code;
    }
}
