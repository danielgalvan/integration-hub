package br.com.integrationhub.integration.model;

public record IntegrationCredentialApiKeyResponse(
        String apiKey
) {

    @Override
    public String toString() {
        return "IntegrationCredentialApiKeyResponse[apiKey=[REDACTED]]";
    }
}
