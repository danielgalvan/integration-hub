package br.com.integrationhub.security;

import br.com.integrationhub.exception.ApiErrorCode;
import br.com.integrationhub.exception.BusinessValidationException;

import java.nio.charset.StandardCharsets;
import java.util.Optional;

public final class PasswordPolicy {

    public static final int MINIMUM_LENGTH = 15;
    public static final int MAXIMUM_LENGTH = 128;
    public static final int MAXIMUM_UTF8_BYTES = 72;

    private PasswordPolicy() {
    }

    public static Optional<Violation> violationFor(String password) {
        if (password == null || password.isBlank()) {
            return Optional.of(Violation.REQUIRED);
        }

        int characterCount = password.codePointCount(0, password.length());
        if (characterCount < MINIMUM_LENGTH) {
            return Optional.of(Violation.TOO_SHORT);
        }

        if (characterCount > MAXIMUM_LENGTH
                || password.getBytes(StandardCharsets.UTF_8).length
                > MAXIMUM_UTF8_BYTES) {
            return Optional.of(Violation.TOO_LONG);
        }

        return Optional.empty();
    }

    public static void validateNewPassword(String password) {
        violationFor(password).ifPresent(violation -> {
            String message = switch (violation) {
                case REQUIRED -> "Nova senha é obrigatória";
                case TOO_SHORT -> "A nova senha deve possuir no mínimo "
                        + MINIMUM_LENGTH + " caracteres";
                case TOO_LONG -> "A nova senha deve possuir no máximo "
                        + MAXIMUM_LENGTH + " caracteres e "
                        + MAXIMUM_UTF8_BYTES + " bytes em UTF-8";
            };
            throw new BusinessValidationException(
                    ApiErrorCode.INVALID_PASSWORD,
                    message
            );
        });
    }

    public enum Violation {
        REQUIRED,
        TOO_SHORT,
        TOO_LONG
    }
}
