package br.com.integrationhub.exception;

import com.fasterxml.jackson.annotation.JsonInclude;

import java.time.LocalDateTime;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record ApiError(
        LocalDateTime timestamp,
        int status,
        String error,
        String message,
        String path,
        String code,
        List<ApiFieldError> fieldErrors
) {
    public ApiError {
        if (fieldErrors != null) {
            fieldErrors = fieldErrors.isEmpty() ? null : List.copyOf(fieldErrors);
        }
    }
}
