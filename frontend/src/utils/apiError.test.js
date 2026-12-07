import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApiError, safeFetch, throwApiError } from './apiError'

describe('apiError', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('preserva status, código, mensagem e erros de campo do backend', async () => {
    const fieldErrors = [{ field: 'username', message: 'Usuário é obrigatório' }]
    const error = await createApiError({
      status: 400,
      json: vi.fn().mockResolvedValue({
        code: 'VALIDATION_ERROR',
        message: 'Existem dados inválidos na requisição.',
        fieldErrors,
      }),
    }, 'Falha local')

    expect(error).toMatchObject({
      status: 400,
      code: 'VALIDATION_ERROR',
      message: 'Existem dados inválidos na requisição.',
      fieldErrors,
    })
  })

  it('mantém compatibilidade com erros antigos sem código', async () => {
    const error = await createApiError({
      status: 409,
      json: vi.fn().mockResolvedValue({ message: 'Conflito legado.' }),
    }, 'Falha local')

    expect(error).toMatchObject({ status: 409, message: 'Conflito legado.' })
    expect(error).not.toHaveProperty('code')
  })

  it('usa uma mensagem segura quando o corpo não contém JSON válido', async () => {
    const error = await createApiError({
      status: 503,
      json: vi.fn().mockRejectedValue(new Error('mensagem interna')),
    }, 'Não foi possível conectar ao servidor.')

    expect(error).toMatchObject({
      status: 503,
      message: 'Não foi possível conectar ao servidor.',
    })
    expect(error.message).not.toContain('mensagem interna')
  })

  it('normaliza falhas de rede sem expor a mensagem técnica original', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('socket detail')))

    await expect(safeFetch('/api/resource', {}, 'Não foi possível concluir a operação.'))
      .rejects.toMatchObject({
        status: 0,
        code: 'NETWORK_ERROR',
        message: 'Não foi possível concluir a operação.',
      })
  })

  it('throwApiError rejeita com o erro estruturado', async () => {
    await expect(throwApiError({
      status: 403,
      json: vi.fn().mockResolvedValue({ code: 'ACCESS_DENIED', message: 'Acesso negado.' }),
    }, 'Falha local')).rejects.toMatchObject({ status: 403, code: 'ACCESS_DENIED' })
  })
})
