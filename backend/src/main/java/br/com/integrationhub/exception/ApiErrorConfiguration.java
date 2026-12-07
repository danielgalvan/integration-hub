package br.com.integrationhub.exception;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import tools.jackson.databind.json.JsonMapper;

@Configuration(proxyBeanMethods = false)
public class ApiErrorConfiguration {

    @Bean
    ApiErrorFactory apiErrorFactory() {
        return new ApiErrorFactory();
    }

    @Bean
    ApiErrorResponseWriter apiErrorResponseWriter(
            ApiErrorFactory errorFactory,
            JsonMapper objectMapper
    ) {
        return new ApiErrorResponseWriter(errorFactory, objectMapper);
    }
}
