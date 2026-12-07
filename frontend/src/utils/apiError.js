export async function createApiError(response, fallbackMessage) {
  const payload = await response.json().catch(() => null)
  const message = typeof payload?.message === 'string' && payload.message.trim()
    ? payload.message
    : fallbackMessage
  const error = new Error(message)
  error.status = response.status

  if (typeof payload?.code === 'string') {
    error.code = payload.code
  }

  if (Array.isArray(payload?.fieldErrors)) {
    error.fieldErrors = payload.fieldErrors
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
