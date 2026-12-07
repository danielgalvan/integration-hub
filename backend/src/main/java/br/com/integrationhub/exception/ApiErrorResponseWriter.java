package br.com.integrationhub.exception;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import tools.jackson.databind.json.JsonMapper;

import java.io.IOException;

public class ApiErrorResponseWriter {

    private final ApiErrorFactory errorFactory;
    private final JsonMapper objectMapper;

    public ApiErrorResponseWriter(
            ApiErrorFactory errorFactory,
            JsonMapper objectMapper
    ) {
        this.errorFactory = errorFactory;
        this.objectMapper = objectMapper;
    }

    public void write(
            HttpServletRequest request,
            HttpServletResponse response,
            HttpStatus status,
            ApiErrorCode code,
            String message
    ) throws IOException {
        response.setStatus(status.value());
        response.setCharacterEncoding("UTF-8");
        response.setContentType("application/json");
        objectMapper.writeValue(
                response.getOutputStream(),
                errorFactory.create(
                        status,
                        code,
                        message,
                        request.getRequestURI()
                )
        );
    }
}
