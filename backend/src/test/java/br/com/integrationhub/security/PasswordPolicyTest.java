package br.com.integrationhub.security;

import br.com.integrationhub.exception.BusinessValidationException;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class PasswordPolicyTest {

    @Test
    void deveAceitarSenhaNoLimiteMinimo() {
        assertTrue(PasswordPolicy.violationFor("123456").isEmpty());
        PasswordPolicy.validateNewPassword("123456");
    }

    @Test
    void deveRejeitarSenhaAusenteOuVazia() {
        assertEquals(
                PasswordPolicy.Violation.REQUIRED,
                PasswordPolicy.violationFor(null).orElseThrow()
        );
        assertEquals(
                PasswordPolicy.Violation.REQUIRED,
                PasswordPolicy.violationFor("   ").orElseThrow()
        );

        BusinessValidationException exception = assertThrows(
                BusinessValidationException.class,
                () -> PasswordPolicy.validateNewPassword("")
        );
        assertEquals("Nova senha é obrigatória", exception.getMessage());
    }

    @Test
    void deveRejeitarSenhaMenorQueSeisCaracteres() {
        assertEquals(
                PasswordPolicy.Violation.TOO_SHORT,
                PasswordPolicy.violationFor("12345").orElseThrow()
        );

        BusinessValidationException exception = assertThrows(
                BusinessValidationException.class,
                () -> PasswordPolicy.validateNewPassword("12345")
        );
        assertEquals(
                "A nova senha deve possuir no mínimo 6 caracteres",
                exception.getMessage()
        );
    }
}
