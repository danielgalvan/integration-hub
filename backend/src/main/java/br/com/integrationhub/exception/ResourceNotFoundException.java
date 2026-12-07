package br.com.integrationhub.exception;

public class ResourceNotFoundException extends BusinessException {

    public ResourceNotFoundException(String safeMessage) {
        super(ApiErrorCode.RESOURCE_NOT_FOUND, safeMessage);
    }
}
