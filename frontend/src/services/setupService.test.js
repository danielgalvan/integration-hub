import { afterEach, describe, expect, it, vi } from 'vitest'
import { createInitialAdmin, getSetupStatus } from './setupService'

function response(body, options = {}) {
  return {
    ok: options.ok ?? true,
    status: options.status ?? 200,
    json: vi.fn().mockResolvedValue(body),
  }
}

describe('setupService', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('consulta disponibilidade usando o ambiente na query string', async () => {
    const fetch = vi.fn().mockResolvedValue(response({ available: true }))
    vi.stubGlobal('fetch', fetch)

    await expect(getSetupStatus('tenant a')).resolves.toBe(true)
    expect(fetch).toHaveBeenCalledWith(
      '/api/setup/status?environment=tenant+a',
      { signal: undefined },
    )
  })

  it('distingue uma resposta indisponível de uma falha de rede', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
      response({ available: false }),
    ))

    await expect(getSetupStatus('tenant-a')).resolves.toBe(false)

    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    await expect(getSetupStatus('tenant-a')).rejects.toMatchObject({
      status: 0,
      code: 'NETWORK_ERROR',
      message: 'Não foi possível verificar a configuração inicial.',
    })
  })

  it('não informa disponibilidade se a resposta HTTP falhar', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
      response(null, { ok: false }),
    ))

    await expect(getSetupStatus('tenant-a')).rejects.toThrow(
      'Não foi possível verificar a configuração inicial.',
    )
  })

  it('envia somente campos permitidos no body de criação', async () => {
    const fetch = vi.fn().mockResolvedValue(response(null, { status: 201 }))
    vi.stubGlobal('fetch', fetch)
    const data = {
      environment: 'tenant-a',
      username: 'admin',
      name: 'Administrador',
      email: '',
      password: 'senha-secreta',
      confirmPassword: 'não deve ser enviado',
      setupToken: 'token-secreto',
      type: 'U',
      status: 'I',
    }

    await expect(createInitialAdmin(data)).resolves.toBeUndefined()

    expect(fetch).toHaveBeenCalledWith('/api/setup/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        environment: 'tenant-a',
        username: 'admin',
        name: 'Administrador',
        email: '',
        password: 'senha-secreta',
        setupToken: 'token-secreto',
      }),
    })
  })

  it('usa mensagem segura do backend sem inserir token ou senha na URL', async () => {
    const fetch = vi.fn().mockResolvedValue(response(
      { message: 'Configuração inicial não autorizada' },
      { ok: false, status: 403 },
    ))
    vi.stubGlobal('fetch', fetch)

    await expect(createInitialAdmin({
      environment: 'tenant-a',
      password: 'senha-secreta',
      setupToken: 'token-secreto',
    })).rejects.toThrow('Configuração inicial não autorizada')

    expect(fetch.mock.calls[0][0]).toBe('/api/setup/admin')
  })

  it('preserva o status HTTP do conflito para a tela de setup', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response(
      {
        code: 'SETUP_ALREADY_COMPLETED',
        message: 'A configuração inicial já foi concluída.',
      },
      { ok: false, status: 409 },
    )))

    await expect(createInitialAdmin({ environment: 'tenant-a' }))
      .rejects.toMatchObject({
        message: 'A configuração inicial já foi concluída.',
        status: 409,
        code: 'SETUP_ALREADY_COMPLETED',
      })
  })

  it('preserva status HTTP mesmo sem uma resposta JSON válida', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: vi.fn().mockRejectedValue(new Error('invalid JSON')),
    }))

    await expect(createInitialAdmin({ environment: 'tenant-a' }))
      .rejects.toMatchObject({ status: 500 })
  })
})
