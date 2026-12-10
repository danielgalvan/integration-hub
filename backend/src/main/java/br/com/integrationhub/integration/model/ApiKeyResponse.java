package br.com.integrationhub.integration.model;

public record ApiKeyResponse(
        String apiKey
) {

    @Override
    public String toString() {
        return "ApiKeyResponse[apiKey=[REDACTED]]";
    }
}
