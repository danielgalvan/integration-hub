package br.com.integrationhub.security;

import br.com.integrationhub.exception.BusinessValidationException;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class PasswordPolicyTest {

    @Test
    void deveAceitarSenhaNoLimiteMinimo() {
        String password = "123456789012345";
        assertTrue(PasswordPolicy.violationFor(password).isEmpty());
        PasswordPolicy.validateNewPassword(password);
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
    void deveRejeitarSenhaMenorQueQuinzeCaracteres() {
        assertEquals(
                PasswordPolicy.Violation.TOO_SHORT,
                PasswordPolicy.violationFor("senha-curta").orElseThrow()
        );

        BusinessValidationException exception = assertThrows(
                BusinessValidationException.class,
                () -> PasswordPolicy.validateNewPassword("senha-curta")
        );
        assertEquals(
                "A nova senha deve possuir no mínimo 15 caracteres",
                exception.getMessage()
        );
    }

    @Test
    void deveAceitarEspacosESimbolosSemNormalizar() {
        assertTrue(PasswordPolicy.violationFor("minha senha! segura").isEmpty());
        assertTrue(PasswordPolicy.violationFor("áéíóú ç ! 12345").isEmpty());
    }

    @Test
    void deveRejeitarSenhaAcimaDoLimiteDeBytesDoBcrypt() {
        assertEquals(PasswordPolicy.Violation.TOO_LONG,
                PasswordPolicy.violationFor("a".repeat(73)).orElseThrow());
        assertTrue(PasswordPolicy.violationFor("😀".repeat(15)).isEmpty());
        assertEquals(PasswordPolicy.Violation.TOO_LONG,
                PasswordPolicy.violationFor("😀".repeat(19)).orElseThrow());
    }

    @Test
    void deveRejeitarMaisDeCentoEVinteEOitoCaracteres() {
        assertEquals(PasswordPolicy.Violation.TOO_LONG,
                PasswordPolicy.violationFor("a".repeat(129)).orElseThrow());
    }
}
