import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApiError, safeFetch, throwApiError } from './apiError'

function response(status, body) {
  return { status, json: vi.fn().mockResolvedValue(body) }
}

describe('apiError', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('usa mensagem pública controlada para um código conhecido', async () => {
    const error = await createApiError(response(400, {
      code: 'VALIDATION_ERROR',
      message: 'SQL interno select * from accounts; token=secret',
    }), 'Falha local')

    expect(error).toMatchObject({
      status: 400,
      code: 'VALIDATION_ERROR',
      message: 'Existem dados inválidos na requisição.',
    })
    expect(error.message).not.toContain('accounts')
    expect(error.message).not.toContain('token=secret')
  })

  it('preserva mensagens de negócio conhecidas e validadas pelo catálogo', async () => {
    const error = await createApiError(response(409, {
      code: 'LAST_ACTIVE_ADMIN',
      message: 'Não é possível realizar esta operação. O ambiente deve possuir pelo menos um administrador ativo.',
    }), 'Falha local')

    expect(error.message).toBe('Não é possível realizar esta operação. O ambiente deve possuir pelo menos um administrador ativo.')
  })

  it('substitui mensagem técnica de HTTP 500 mesmo quando o código é conhecido', async () => {
    const error = await createApiError(response(500, {
      code: 'INTERNAL_ERROR',
      message: 'SQLException at com.internal.Repository: select * from users; password=secret',
    }), 'Falha contextual')

    expect(error).toMatchObject({ status: 500, code: 'INTERNAL_ERROR', message: 'Erro interno do servidor.' })
    expect(JSON.stringify(error)).not.toMatch(/SQLException|Repository|select \*|password=secret/)
  })

  it.each([
    ['DATABASE_ERROR', 500, 'Não foi possível concluir a operação no banco de dados.'],
    ['ENDPOINT_EXECUTION_ERROR', 500, 'Não foi possível executar o endpoint solicitado.'],
    ['DATABASE_UNAVAILABLE', 503, 'O ambiente selecionado está temporariamente indisponível.'],
    ['SERVICE_UNAVAILABLE', 503, 'O serviço está temporariamente indisponível.'],
    ['BAD_GATEWAY', 502, 'Não foi possível comunicar com um serviço dependente.'],
    ['GATEWAY_TIMEOUT', 504, 'O serviço demorou para responder. Tente novamente.'],
  ])('usa a mensagem pública para %s e HTTP %i', async (code, status, message) => {
    const error = await createApiError(response(status, {
      code,
      message: 'ORA-17866 em jdbc:thin, senha=secret, stack trace privado',
    }), 'Falha local')

    expect(error).toMatchObject({ status, code, message })
    expect(JSON.stringify(error)).not.toMatch(/ORA-17866|jdbc:thin|senha=secret|stack trace/)
  })

  it('preserva código desconhecido válido, mas usa mensagem segura pelo status', async () => {
    const error = await createApiError(response(500, {
      code: 'FUTURE_SERVER_FAILURE',
      message: 'ORA-01017: internal.host.local select * from users',
    }))

    expect(error).toMatchObject({
      status: 500,
      code: 'FUTURE_SERVER_FAILURE',
      message: 'Erro interno do servidor.',
    })
    expect(error.message).not.toMatch(/ORA-01017|internal\.host|select \*/)
  })

  it('não aplica um código conhecido quando o status não corresponde', async () => {
    const error = await createApiError(response(503, {
      code: 'INVALID_CREDENTIALS',
      message: 'senha=secret',
    }), 'Fallback contextual')

    expect(error).toMatchObject({
      status: 503,
      code: 'INVALID_CREDENTIALS',
      message: 'O serviço está temporariamente indisponível.',
    })
  })

  it.each([
    ['', undefined],
    [42, undefined],
    ['bad-code', undefined],
  ])('descarta código vazio ou estruturalmente inválido: %s', async (code) => {
    const error = await createApiError(response(400, { code, message: 'detalhe técnico' }), 'Fallback seguro')

    expect(error).toMatchObject({ status: 400, message: 'Fallback seguro' })
    expect(error).not.toHaveProperty('code')
    expect(error.hasApiErrorCode).toBe(true)
  })

  it('mantém compatibilidade com resposta legada que contém mensagem conhecida', async () => {
    const error = await createApiError(response(400, { message: 'Ambiente inválido' }), 'Falha local')

    expect(error).toMatchObject({ status: 400, message: 'Ambiente inválido' })
    expect(error).not.toHaveProperty('code')
    expect(error.hasApiErrorCode).toBe(false)
  })

  it('usa fallback seguro para mensagem legada 4xx desconhecida ou técnica', async () => {
    const error = await createApiError(response(400, {
      message: 'org.hibernate.ConstraintViolationException at com.internal.UserService token=secret',
    }), 'Não foi possível salvar o usuário.')

    expect(error).toMatchObject({ status: 400, message: 'Não foi possível salvar o usuário.' })
    expect(error.message).not.toMatch(/hibernate|ConstraintViolation|UserService|token=secret/)
  })

  it('preserva mensagem legada conhecida de setup concluído', async () => {
    const message = 'A configuração inicial já foi concluída'
    const error = await createApiError(response(409, { message }), 'Falha local')

    expect(error).toMatchObject({ status: 409, message })
    expect(error).not.toHaveProperty('code')
  })

  it('preserva a mensagem legada segura de token de setup inválido', async () => {
    const error = await createApiError(response(400, { message: 'Token inválido.' }), 'Falha local')

    expect(error).toMatchObject({ status: 400, message: 'Token inválido.' })
    expect(error).not.toHaveProperty('code')
  })

  it('preserva apenas erros de campo conhecidos e descarta valores e propriedades extras', async () => {
    const error = await createApiError(response(400, {
      code: 'VALIDATION_ERROR',
      message: 'Existem dados inválidos na requisição.',
      fieldErrors: [
        { field: 'username', message: 'Usuário é obrigatório', rejectedValue: 'secret-user' },
        { field: 'password', message: 'Senha é obrigatória', value: 'secret-password' },
        { field: 'password', message: 'A senha deve possuir no mínimo 15 caracteres', value: 'secret-password' },
        { field: 'token', message: 'Token de configuração inválido', raw: 'secret-token' },
        { field: 'sql', message: 'ORA-01017 select * from users' },
        { field: '<img src=x>', message: 'Nome é obrigatório' },
        { field: 'name', message: '<b>internal class</b>' },
        null,
      ],
    }), 'Falha local')

    expect(error.fieldErrors).toEqual([
      { field: 'username', message: 'Usuário é obrigatório' },
      { field: 'password', message: 'Senha é obrigatória' },
      { field: 'password', message: 'A senha deve possuir no mínimo 15 caracteres' },
      { field: 'token', message: 'Token de configuração inválido' },
    ])
    expect(JSON.stringify(error.fieldErrors)).not.toMatch(/secret|ORA|select|<b>|rejectedValue|raw/)
  })

  it('descarta erros de campo em códigos desconhecidos ou respostas não 400', async () => {
    const unknown = await createApiError(response(400, {
      code: 'FUTURE_VALIDATION',
      message: 'technical',
      fieldErrors: [{ field: 'name', message: 'Nome é obrigatório' }],
    }), 'Fallback')
    const server = await createApiError(response(500, {
      code: 'INTERNAL_ERROR',
      fieldErrors: [{ field: 'name', message: 'Nome é obrigatório' }],
    }), 'Fallback')

    expect(unknown).not.toHaveProperty('fieldErrors')
    expect(server).not.toHaveProperty('fieldErrors')
  })

  it.each([
    ['HTML', vi.fn().mockRejectedValue(new SyntaxError('Unexpected token <'))],
    ['sem corpo', vi.fn().mockRejectedValue(new Error('body unavailable'))],
    ['estrutura inesperada', vi.fn().mockResolvedValue(['internal details'])],
    ['JSON escalar', vi.fn().mockResolvedValue('ORA-01017')],
    ['objeto sem campos reconhecidos', vi.fn().mockResolvedValue({ stack: 'private stack' })],
  ])('usa mensagem genérica para %s em erro 500', async (_caseName, json) => {
    const error = await createApiError({ status: 500, json })

    expect(error).toMatchObject({ status: 500, message: 'Erro interno do servidor.' })
    expect(JSON.stringify(error)).not.toMatch(/ORA|private stack|internal details/)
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

  it('throwApiError rejeita com erro normalizado e mantém status/código', async () => {
    await expect(throwApiError(response(403, {
      code: 'ACCESS_DENIED',
      message: 'Acesso ao recurso negado.',
    }), 'Falha local')).rejects.toMatchObject({
      status: 403,
      code: 'ACCESS_DENIED',
      message: 'Acesso não autorizado.',
    })
  })
})
