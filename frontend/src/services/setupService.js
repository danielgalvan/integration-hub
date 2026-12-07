import { safeFetch, throwApiError } from '../utils/apiError'

export async function getSetupStatus(environment, options = {}) {
  const query = new URLSearchParams({ environment })
  const response = await safeFetch(
    `/api/setup/status?${query.toString()}`,
    { signal: options.signal },
    'Não foi possível verificar a configuração inicial.',
  )

  if (!response.ok) {
    await throwApiError(response, 'Não foi possível verificar a configuração inicial.')
  }

  const status = await response.json()
  return status?.available === true
}

export async function createInitialAdmin(data) {
  const response = await safeFetch('/api/setup/admin', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      environment: data.environment,
      username: data.username,
      name: data.name,
      email: data.email,
      password: data.password,
      setupToken: data.setupToken,
    }),
  }, 'Não foi possível concluir a configuração inicial.')

  if (!response.ok) {
    await throwApiError(response, 'Não foi possível concluir a configuração inicial.')
  }
}
