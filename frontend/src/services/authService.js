import { apiFetch } from '../utils/api'
import { safeFetch, throwApiError } from '../utils/apiError'

const API_URL = ''

export async function login(
  username,
  password,
  environment,
) {
  const response = await safeFetch(
    `${API_URL}/api/auth/login`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username,
        password,
        environment,
      }),
    },
    'Não foi possível realizar o login.',
  )

  if (!response.ok) {
    await throwApiError(response, 'Não foi possível realizar o login.')
  }

  return response.json()
}

export async function getAuthenticatedUser() {
  const response = await apiFetch(
    '/api/auth/me',
  )

  if (!response.ok) {
    await throwApiError(response, 'Não foi possível carregar os dados do usuário.')
  }

  return response.json()
}

export async function changePassword(
  token,
  newPassword,
) {
  const response = await apiFetch(
    '/api/auth/password',
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        newPassword,
      }),
    },
  )

  if (!response.ok) {
    await throwApiError(response, 'Não foi possível alterar a senha.')
  }
}
