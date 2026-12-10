package br.com.integrationhub.security.validation;

import br.com.integrationhub.security.PasswordPolicy;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class PasswordPolicyConstraintValidator
        implements ConstraintValidator<ValidPassword, String> {

    private String requiredMessage;
    private String minimumLengthMessage;
    private String maximumLengthMessage;

    @Override
    public void initialize(ValidPassword annotation) {
        requiredMessage = annotation.requiredMessage();
        minimumLengthMessage = annotation.minimumLengthMessage();
        maximumLengthMessage = annotation.maximumLengthMessage();
    }

    @Override
    public boolean isValid(
            String password,
            ConstraintValidatorContext context
    ) {
        var violation = PasswordPolicy.violationFor(password);
        if (violation.isEmpty()) {
            return true;
        }

        String message = switch (violation.get()) {
            case REQUIRED -> requiredMessage;
            case TOO_SHORT -> minimumLengthMessage;
            case TOO_LONG -> maximumLengthMessage;
        };
        context.disableDefaultConstraintViolation();
        context.buildConstraintViolationWithTemplate(message)
                .addConstraintViolation();
        return false;
    }
}
