package br.com.integrationhub.setup;

import br.com.integrationhub.security.PasswordPolicy;
import br.com.integrationhub.security.validation.ValidPassword;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record SetupAdminRequest(

        @NotBlank(message = "Ambiente é obrigatório")
        @Size(max = 100, message = "Ambiente inválido")
        String environment,

        @NotBlank(message = "Usuário é obrigatório")
        @Size(max = 100, message = "Usuário deve possuir no máximo 100 caracteres")
        String username,

        @NotBlank(message = "Nome é obrigatório")
        @Size(max = 200, message = "Nome deve possuir no máximo 200 caracteres")
        String name,

        @Email(message = "E-mail inválido")
        @Size(max = 200, message = "E-mail deve possuir no máximo 200 caracteres")
        String email,

        @ValidPassword(
                requiredMessage = "Senha é obrigatória",
                minimumLengthMessage = "A senha deve possuir no mínimo "
                        + PasswordPolicy.MINIMUM_LENGTH + " caracteres",
                maximumLengthMessage = "A senha deve possuir no máximo "
                        + PasswordPolicy.MAXIMUM_LENGTH + " caracteres e "
                        + PasswordPolicy.MAXIMUM_UTF8_BYTES + " bytes em UTF-8"
        )
        @Size(max = 128, message = "Senha deve possuir no máximo 128 caracteres")
        String password,

        @NotBlank(message = "Token de configuração é obrigatório")
        @Size(max = 512, message = "Token de configuração inválido")
        String setupToken

) {

    @Override
    public String toString() {
        return "SetupAdminRequest[environment=" + environment
                + ", username=" + username
                + ", name=" + name
                + ", email=" + email
                + ", password=[REDACTED]"
                + ", setupToken=[REDACTED]]";
    }
}
