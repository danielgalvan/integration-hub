export const PASSWORD_MINIMUM_LENGTH = 15
export const PASSWORD_MAXIMUM_LENGTH = 128
export const PASSWORD_MAXIMUM_UTF8_BYTES = 72

export function passwordPolicyViolation(password) {
  if (typeof password !== 'string' || password.trim().length === 0) {
    return 'required'
  }

  const characterCount = Array.from(password).length
  if (characterCount < PASSWORD_MINIMUM_LENGTH) {
    return 'too-short'
  }

  if (
    characterCount > PASSWORD_MAXIMUM_LENGTH
    || new TextEncoder().encode(password).length > PASSWORD_MAXIMUM_UTF8_BYTES
  ) {
    return 'too-long'
  }

  return null
}
