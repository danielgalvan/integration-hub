package br.com.integrationhub.exception;

import org.springframework.http.HttpStatus;

import java.time.LocalDateTime;
import java.util.List;

public class ApiErrorFactory {

    public ApiError create(
            HttpStatus status,
            ApiErrorCode code,
            String message,
            String path
    ) {
        return create(status, code, message, path, null);
    }

    public ApiError create(
            HttpStatus status,
            ApiErrorCode code,
            String message,
            String path,
            List<ApiFieldError> fieldErrors
    ) {
        return new ApiError(
                LocalDateTime.now(),
                status.value(),
                status.getReasonPhrase(),
                message,
                path,
                code.name(),
                fieldErrors
        );
    }
}
