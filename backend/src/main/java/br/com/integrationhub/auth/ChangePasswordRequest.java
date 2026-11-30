package br.com.integrationhub.auth;

import br.com.integrationhub.security.PasswordPolicy;
import br.com.integrationhub.security.validation.ValidPassword;

public record ChangePasswordRequest(

        @ValidPassword(
                requiredMessage = "Nova senha é obrigatória",
                minimumLengthMessage = "A nova senha deve possuir no mínimo "
                        + PasswordPolicy.MINIMUM_LENGTH + " caracteres"
        )
        String newPassword

) {
}
