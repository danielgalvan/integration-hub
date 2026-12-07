import { safeFetch, throwApiError } from '../utils/apiError'

const API_URL = ''

export async function getEnvironments() {
  const response = await safeFetch(
    `${API_URL}/api/environments`,
    undefined,
    'Não foi possível carregar os ambientes.',
  )

  if (!response.ok) {
    await throwApiError(response, 'Não foi possível carregar os ambientes.')
  }

  return response.json()
}
