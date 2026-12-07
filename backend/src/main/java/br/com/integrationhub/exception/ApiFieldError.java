package br.com.integrationhub.exception;

public record ApiFieldError(
        String field,
        String message
) {
}
