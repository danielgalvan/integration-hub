import { FormControl } from '@angular/forms';
import { describe, expect, it } from 'vitest';
import {
  PASSWORD_MAXIMUM_LENGTH,
  PASSWORD_MAXIMUM_UTF8_BYTES,
  PASSWORD_MINIMUM_LENGTH,
  passwordPolicyValidator,
} from './password-policy';

describe('passwordPolicyValidator', () => {
  it('rejeita ausência, espaços em branco e menos de 15 pontos de código', () => {
    expect(passwordPolicyValidator(new FormControl(''))).toEqual({ required: true });
    expect(passwordPolicyValidator(new FormControl(' '.repeat(15)))).toEqual({ required: true });
    expect(passwordPolicyValidator(new FormControl('a'.repeat(14)))).toMatchObject({
      passwordTooShort: { requiredLength: PASSWORD_MINIMUM_LENGTH, actualLength: 14 },
    });
  });

  it('aceita a senha mínima e mede pontos de código Unicode', () => {
    expect(passwordPolicyValidator(new FormControl('a'.repeat(15)))).toBeNull();
    expect(passwordPolicyValidator(new FormControl('😀'.repeat(18)))).toBeNull();
    expect(PASSWORD_MAXIMUM_UTF8_BYTES).toBe(72);
  });

  it('rejeita mais de 128 pontos de código ou mais de 72 bytes UTF-8', () => {
    expect(passwordPolicyValidator(new FormControl('a'.repeat(129)))).toMatchObject({
      passwordTooLong: { maximumLength: PASSWORD_MAXIMUM_LENGTH, actualLength: 129 },
    });
    expect(passwordPolicyValidator(new FormControl('😀'.repeat(19)))).toMatchObject({
      passwordTooLong: { maximumUtf8Bytes: PASSWORD_MAXIMUM_UTF8_BYTES, actualUtf8Bytes: 76 },
    });
  });
});
