import { apiFetch } from '../utils/api'
import { throwApiError } from '../utils/apiError'

async function handleResponse(response, fallbackMessage) {
  if (!response.ok) {
    await throwApiError(response, fallbackMessage)
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export async function getUsers() {
  const response = await apiFetch('/api/users')

  return handleResponse(response, 'Não foi possível carregar os usuários.')
}

export async function createUser(user) {
  const response = await apiFetch(
    '/api/users',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    },
  )

  return handleResponse(response, 'Não foi possível criar o usuário.')
}

export async function updateUser(
  id,
  user,
) {
  const response = await apiFetch(
    `/api/users/${id}`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    },
  )

  return handleResponse(response, 'Não foi possível atualizar o usuário.')
}

export async function deleteUser(id) {
  const response = await apiFetch(
    `/api/users/${id}`,
    {
      method: 'DELETE',
    },
  )

  return handleResponse(response, 'Não foi possível excluir o usuário.')
}

export async function resetUserPassword(id) {
  const response = await apiFetch(
    `/api/users/${id}/reset-password`,
    {
      method: 'POST',
    },
  )

  return handleResponse(response, 'Não foi possível resetar a senha.')
}
