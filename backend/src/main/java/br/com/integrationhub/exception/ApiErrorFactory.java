package br.com.integrationhub.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;

import java.time.LocalDateTime;
import java.util.List;

public class ApiErrorFactory {

    public ApiError create(
            HttpStatusCode status,
            ApiErrorCode code,
            String message,
            String path
    ) {
        return create(status, code, message, path, null);
    }

    public ApiError create(
            HttpStatusCode status,
            ApiErrorCode code,
            String message,
            String path,
            List<ApiFieldError> fieldErrors
    ) {
        return new ApiError(
                LocalDateTime.now(),
                status.value(),
                status instanceof HttpStatus knownStatus
                        ? knownStatus.getReasonPhrase()
                        : "HTTP Error",
                message,
                path,
                code.name(),
                fieldErrors
        );
    }
}
