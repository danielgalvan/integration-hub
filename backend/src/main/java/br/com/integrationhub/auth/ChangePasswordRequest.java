package br.com.integrationhub.auth;

import br.com.integrationhub.security.PasswordPolicy;
import br.com.integrationhub.security.validation.ValidPassword;
import jakarta.validation.constraints.Size;

public record ChangePasswordRequest(

        @ValidPassword(
                requiredMessage = "Nova senha é obrigatória",
                minimumLengthMessage = "A nova senha deve possuir no mínimo "
                        + PasswordPolicy.MINIMUM_LENGTH + " caracteres"
        )
        @Size(max = PasswordPolicy.MAXIMUM_LENGTH,
                message = "A nova senha deve possuir no máximo "
                        + PasswordPolicy.MAXIMUM_LENGTH + " caracteres")
        String newPassword

) {

    @Override
    public String toString() {
        return "ChangePasswordRequest[newPassword=[REDACTED]]";
    }
}
