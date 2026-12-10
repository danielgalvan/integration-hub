import { AbstractControl, ValidationErrors } from '@angular/forms';

export const PASSWORD_MINIMUM_LENGTH = 15;
export const PASSWORD_MAXIMUM_LENGTH = 128;
export const PASSWORD_MAXIMUM_UTF8_BYTES = 72;

export function passwordPolicyValidator(control: AbstractControl): ValidationErrors | null {
  const password: unknown = control.value;
  if (typeof password !== 'string' || password.trim().length === 0) {
    return { required: true };
  }

  const characterCount = Array.from(password).length;
  if (characterCount < PASSWORD_MINIMUM_LENGTH) {
    return {
      passwordTooShort: {
        requiredLength: PASSWORD_MINIMUM_LENGTH,
        actualLength: characterCount,
      },
    };
  }

  const byteCount = new TextEncoder().encode(password).length;
  if (characterCount > PASSWORD_MAXIMUM_LENGTH || byteCount > PASSWORD_MAXIMUM_UTF8_BYTES) {
    return {
      passwordTooLong: {
        maximumLength: PASSWORD_MAXIMUM_LENGTH,
        maximumUtf8Bytes: PASSWORD_MAXIMUM_UTF8_BYTES,
        actualLength: characterCount,
        actualUtf8Bytes: byteCount,
      },
    };
  }

  return null;
}
