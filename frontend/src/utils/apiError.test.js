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

  it('preserva mensagens seguras de erros 5xx com código padronizado', async () => {
    const error = await createApiError({
      status: 503,
      json: vi.fn().mockResolvedValue({
        code: 'DATABASE_UNAVAILABLE',
        message: 'O banco de dados está temporariamente indisponível.',
      }),
    }, 'Falha local')

    expect(error).toMatchObject({
      status: 503,
      code: 'DATABASE_UNAVAILABLE',
      message: 'O banco de dados está temporariamente indisponível.',
    })
  })

  it('não expõe mensagens técnicas de erros 5xx legados', async () => {
    const error = await createApiError({
      status: 500,
      json: vi.fn().mockResolvedValue({ message: 'ORA-17002: conexão recusada em host interno' }),
    }, 'Não foi possível concluir a operação.')

    expect(error).toMatchObject({
      status: 500,
      message: 'Não foi possível concluir a operação.',
    })
    expect(error.message).not.toContain('ORA-17002')
  })

  it('mantém apenas campo e mensagem nos erros de validação', async () => {
    const error = await createApiError({
      status: 400,
      json: vi.fn().mockResolvedValue({
        code: 'VALIDATION_ERROR',
        message: 'Existem dados inválidos na requisição.',
        fieldErrors: [
          { field: 'username', message: 'Obrigatório', rejectedValue: 'valor secreto' },
          { field: 42, message: 'Inválido' },
          null,
        ],
      }),
    }, 'Falha local')

    expect(error.fieldErrors).toEqual([{ field: 'username', message: 'Obrigatório' }])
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
