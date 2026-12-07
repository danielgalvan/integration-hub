import {
  clearAuth,
  getToken,
} from './authStorage'
import { safeFetch } from './apiError'

const API_URL = ''

export async function apiFetch(path, options = {}) {
  const token = getToken()
  const {
    handleUnauthorized = true,
    networkErrorMessage = 'Não foi possível conectar ao servidor.',
    ...fetchOptions
  } = options

  const headers = {
    ...(fetchOptions.headers || {}),
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await safeFetch(
    `${API_URL}${path}`,
    { ...fetchOptions, headers },
    networkErrorMessage,
  )

  if (response.status === 401 && handleUnauthorized) {
    clearAuth()

    window.dispatchEvent(
      new Event('ihub:unauthorized'),
    )
  }

  return response
}
