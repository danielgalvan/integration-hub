export async function createApiError(response, fallbackMessage) {
  const payload = await response.json().catch(() => null)
  const code = typeof payload?.code === 'string' && payload.code.trim()
    ? payload.code
    : undefined
  const message = response.status >= 500 && !code
    ? fallbackMessage
    : typeof payload?.message === 'string' && payload.message.trim()
    ? payload.message
    : fallbackMessage
  const error = new Error(message)
  error.status = response.status

  if (code) {
    error.code = code
  }

  if (Array.isArray(payload?.fieldErrors)) {
    error.fieldErrors = payload.fieldErrors.flatMap((fieldError) => (
      typeof fieldError?.field === 'string' && typeof fieldError?.message === 'string'
        ? [{ field: fieldError.field, message: fieldError.message }]
        : []
    ))
  }

  return error
}

export async function throwApiError(response, fallbackMessage) {
  throw await createApiError(response, fallbackMessage)
}

export function createNetworkError(message) {
  const error = new Error(message)
  error.status = 0
  error.code = 'NETWORK_ERROR'
  return error
}

export async function safeFetch(url, options, networkErrorMessage) {
  try {
    return await fetch(url, options)
  } catch {
    throw createNetworkError(networkErrorMessage)
  }
}
