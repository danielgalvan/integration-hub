package br.com.integrationhub.security;

import br.com.integrationhub.exception.ApiErrorCode;
import br.com.integrationhub.exception.BusinessValidationException;

import java.util.Optional;

public final class PasswordPolicy {

    public static final int MINIMUM_LENGTH = 6;

    private PasswordPolicy() {
    }

    public static Optional<Violation> violationFor(String password) {
        if (password == null || password.isBlank()) {
            return Optional.of(Violation.REQUIRED);
        }

        if (password.length() < MINIMUM_LENGTH) {
            return Optional.of(Violation.TOO_SHORT);
        }

        return Optional.empty();
    }

    public static void validateNewPassword(String password) {
        violationFor(password).ifPresent(violation -> {
            String message = switch (violation) {
                case REQUIRED -> "Nova senha é obrigatória";
                case TOO_SHORT -> "A nova senha deve possuir no mínimo "
                        + MINIMUM_LENGTH + " caracteres";
            };
            throw new BusinessValidationException(
                    ApiErrorCode.INVALID_PASSWORD,
                    message
            );
        });
    }

    public enum Violation {
        REQUIRED,
        TOO_SHORT
    }
}
