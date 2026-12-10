package br.com.integrationhub.security.validation;

import br.com.integrationhub.security.PasswordPolicy;
import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Documented
@Constraint(validatedBy = PasswordPolicyConstraintValidator.class)
@Target({
        ElementType.ANNOTATION_TYPE,
        ElementType.FIELD,
        ElementType.PARAMETER,
        ElementType.RECORD_COMPONENT,
        ElementType.TYPE_USE
})
@Retention(RetentionPolicy.RUNTIME)
public @interface ValidPassword {

    String message() default "Senha inválida";

    String requiredMessage() default "Nova senha é obrigatória";

    String minimumLengthMessage() default
            "A nova senha deve possuir no mínimo "
                    + PasswordPolicy.MINIMUM_LENGTH + " caracteres";

    String maximumLengthMessage() default
            "A nova senha deve possuir no máximo "
                    + PasswordPolicy.MAXIMUM_LENGTH + " caracteres e "
                    + PasswordPolicy.MAXIMUM_UTF8_BYTES + " bytes em UTF-8";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
