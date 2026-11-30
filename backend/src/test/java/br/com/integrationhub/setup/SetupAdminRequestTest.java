package br.com.integrationhub.setup;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SetupAdminRequestTest {

    @Test
    void naoIncluiSenhaOuTokenNoToString() {
        SetupAdminRequest request = new SetupAdminRequest(
                "tenant-a",
                "admin",
                "Administrador",
                null,
                "senha-super-secreta",
                "token-super-secreto"
        );

        String representation = request.toString();

        assertFalse(representation.contains("senha-super-secreta"));
        assertFalse(representation.contains("token-super-secreto"));
        assertTrue(representation.contains("[REDACTED]"));
    }
}
