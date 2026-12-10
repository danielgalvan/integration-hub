import { describe, expect, it } from 'vitest'
import { passwordPolicyViolation } from './passwordPolicy'

describe('passwordPolicyViolation', () => {
  it('aceita passphrase de 15 caracteres com espaços e símbolos', () => {
    expect(passwordPolicyViolation('minha senha! segura')).toBeNull()
  })

  it('conta caracteres Unicode completos', () => {
    expect(passwordPolicyViolation('😀'.repeat(20))).toBe('too-long')
  })

  it('rejeita senhas curtas ou grandes para BCrypt', () => {
    expect(passwordPolicyViolation('senha-curta')).toBe('too-short')
    expect(passwordPolicyViolation('a'.repeat(73))).toBe('too-long')
  })
})
