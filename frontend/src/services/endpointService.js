import { apiFetch } from '../utils/api'
import { throwApiError } from '../utils/apiError'

export async function getEndpointsByIntegration(
  integrationId,
) {
  const response = await apiFetch(
    `/api/endpoints/integration/${integrationId}`,
  )

  if (!response.ok) {
    await throwApiError(response, 'Não foi possível carregar os endpoints da integração.')
  }

  return response.json()
}

export async function createEndpoint(endpoint) {
  const response = await apiFetch(
    '/api/endpoints',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(endpoint),
    },
  )

  if (!response.ok) {
    await throwApiError(response, 'Não foi possível cadastrar o endpoint.')
  }

  return response.json()
}

export async function updateEndpoint(
  id,
  endpoint,
) {
  const response = await apiFetch(
    `/api/endpoints/${id}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(endpoint),
    },
  )

  if (!response.ok) {
    await throwApiError(response, 'Não foi possível atualizar o endpoint.')
  }

  return response.json()
}

export async function deleteEndpoint(id) {
  const response = await apiFetch(
    `/api/endpoints/${id}`,
    {
      method: 'DELETE',
    },
  )

  if (!response.ok) {
    await throwApiError(response, 'Não foi possível excluir o endpoint.')
  }
}

export async function executeEndpoint(
  integration,
  endpoint,
  parameters = {},
  apiKey = '',
) {
  const basePath =
    integration.basePath.replace(/\/$/, '')

  const endpointPath =
    endpoint.path.replace(/^\//, '')

  const query = new URLSearchParams()

  Object.entries(parameters).forEach(
    ([name, value]) => {
      if (
        value !== undefined &&
        value !== null &&
        value !== ''
      ) {
        query.append(name, value)
      }
    },
  )

  const queryString = query.toString()

  const path =
    `${basePath}/${endpointPath}` +
    (queryString ? `?${queryString}` : '')

  const headers = {}

  if (
    integration.authType === 'API_KEY' &&
    apiKey
  ) {
    headers['X-API-Key'] = apiKey
  }

  const startedAt = performance.now()

  const response = await apiFetch(path, {
      method: 'GET',
      headers,
      handleUnauthorized: false,
      networkErrorMessage: 'Não foi possível executar o endpoint.',
    })

    const duration = Math.round(
      performance.now() - startedAt,
    )

    const contentType =
      response.headers.get('content-type')

    let data

    if (
      contentType?.includes(
        'application/json',
      )
    ) {
      data = await response.json()
    } else {
      data = await response.text()
    }

  const result = {
    success: response.ok,
    status: response.status,
    statusText: response.statusText,
    url: path,
    duration,
    data,
  }

  if (data && typeof data === 'object') {
    if (typeof data.code === 'string') result.code = data.code
    if (typeof data.message === 'string') result.message = data.message
    if (Array.isArray(data.fieldErrors)) result.fieldErrors = data.fieldErrors
  }

  return result
}
