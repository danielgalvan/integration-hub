package br.com.integrationhub.security;

import br.com.integrationhub.auth.ChangePasswordRequest;
import br.com.integrationhub.auth.LoginRequest;
import br.com.integrationhub.auth.LoginResponse;
import br.com.integrationhub.integration.model.ApiKeyResponse;
import br.com.integrationhub.integration.model.IntegrationCredentialApiKeyResponse;
import br.com.integrationhub.user.dto.UserResetPasswordResponse;
import br.com.integrationhub.user.model.User;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SensitiveValueToStringTest {

    @Test
    void dtoStringsDoNotExposeCredentialsOrPasswordHashes() {
        assertRedacted(new LoginRequest("admin", "login-secret", "cloud"), "login-secret");
        assertRedacted(new ChangePasswordRequest("new-password-secret"), "new-password-secret");
        assertRedacted(new LoginResponse("jwt-secret", "Bearer", 3600, false), "jwt-secret");
        assertRedacted(new ApiKeyResponse("api-key-secret"), "api-key-secret");
        assertRedacted(new IntegrationCredentialApiKeyResponse("api-key-secret"), "api-key-secret");
        assertRedacted(new UserResetPasswordResponse("temporary-password-secret"),
                "temporary-password-secret");
        assertRedacted(new User(1L, "admin", "Admin", null, "bcrypt-hash-secret",
                "A", "A", "N", null, null), "bcrypt-hash-secret");
    }

    private void assertRedacted(Object value, String secret) {
        String representation = value.toString();
        assertFalse(representation.contains(secret));
        assertTrue(representation.contains("[REDACTED]"));
    }
}
