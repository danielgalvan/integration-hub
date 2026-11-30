import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import LoginPage from './LoginPage'

const environmentService = vi.hoisted(() => ({
  getEnvironments: vi.fn(),
}))

const setupService = vi.hoisted(() => ({
  getSetupStatus: vi.fn(),
}))

vi.mock('../services/environmentService', () => environmentService)
vi.mock('../services/setupService', () => setupService)

const environments = [
  { id: 'development', name: 'Desenvolvimento Local' },
  { id: 'cloud', name: 'Oracle Cloud' },
]

async function renderLoadedLogin(onLogin = vi.fn(), props = {}) {
  render(<LoginPage onLogin={onLogin} {...props} />)

  await screen.findByRole('option', {
    name: 'Desenvolvimento Local',
  })

  return onLogin
}

describe('LoginPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    environmentService.getEnvironments.mockResolvedValue(environments)
    setupService.getSetupStatus.mockResolvedValue(false)
  })

  it('carrega os ambientes e seleciona o primeiro automaticamente', async () => {
    await renderLoadedLogin()

    expect(screen.getByLabelText('Ambiente')).toHaveValue(
      'development',
    )
    expect(screen.getByRole('option', {
      name: 'Oracle Cloud',
    })).toBeInTheDocument()
  })

  it('mantém o formulário desabilitado enquanto carrega os ambientes', () => {
    environmentService.getEnvironments.mockReturnValue(
      new Promise(() => {}),
    )

    render(<LoginPage onLogin={vi.fn()} />)

    expect(screen.getByLabelText('Usuário')).toBeDisabled()
    expect(screen.getByRole('button', {
      name: 'Entrar',
    })).toBeDisabled()
  })

  it('valida usuário e senha antes de enviar', async () => {
    const onLogin = await renderLoadedLogin()

    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Informe usuário e senha.',
    )
    expect(onLogin).not.toHaveBeenCalled()
  })

  it('envia as credenciais com o primeiro ambiente por padrão', async () => {
    const onLogin = vi.fn().mockResolvedValue()
    await renderLoadedLogin(onLogin)

    fireEvent.change(screen.getByLabelText('Usuário'), {
      target: { value: ' admin ' },
    })
    fireEvent.change(screen.getByLabelText('Senha'), {
      target: { value: 'senha' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }))

    await waitFor(() => expect(onLogin).toHaveBeenCalledWith({
      username: 'admin',
      password: 'senha',
      environment: 'development',
      environmentName: 'Desenvolvimento Local',
    }))
  })

  it('envia o ambiente escolhido pelo usuário', async () => {
    const onLogin = vi.fn().mockResolvedValue()
    await renderLoadedLogin(onLogin)

    fireEvent.change(screen.getByLabelText('Usuário'), {
      target: { value: 'admin' },
    })
    fireEvent.change(screen.getByLabelText('Senha'), {
      target: { value: 'senha' },
    })
    fireEvent.change(screen.getByLabelText('Ambiente'), {
      target: { value: 'cloud' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }))

    await waitFor(() => expect(onLogin).toHaveBeenCalledWith({
      username: 'admin',
      password: 'senha',
      environment: 'cloud',
      environmentName: 'Oracle Cloud',
    }))
  })

  it('exibe o erro retornado pelo login', async () => {
    const onLogin = vi.fn().mockRejectedValue(
      new Error('Usuário ou senha inválidos.'),
    )
    await renderLoadedLogin(onLogin)

    fireEvent.change(screen.getByLabelText('Usuário'), {
      target: { value: 'admin' },
    })
    fireEvent.change(screen.getByLabelText('Senha'), {
      target: { value: 'incorreta' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(await screen.findByText(
      'Usuário ou senha inválidos.',
    )).toBeInTheDocument()
  })

  it('informa erro e impede o login quando não carrega ambientes', async () => {
    environmentService.getEnvironments.mockRejectedValue(
      new Error('Não foi possível carregar os ambientes.'),
    )

    render(<LoginPage onLogin={vi.fn()} />)

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível carregar os ambientes.',
    )
    expect(screen.getByRole('button', {
      name: 'Entrar',
    })).toBeDisabled()
  })

  it('exibe a configuração inicial somente quando o backend a autoriza', async () => {
    setupService.getSetupStatus.mockResolvedValue(true)
    const onOpenSetup = vi.fn()

    await renderLoadedLogin(vi.fn(), { onOpenSetup })

    const setupButton = await screen.findByRole('button', {
      name: 'Configurar primeiro administrador',
    })
    fireEvent.click(setupButton)

    expect(onOpenSetup).toHaveBeenCalledWith('development')
    expect(setupService.getSetupStatus).toHaveBeenCalledWith('development')
  })

  it('não exibe configuração quando a instalação já foi inicializada', async () => {
    setupService.getSetupStatus.mockResolvedValue(false)

    await renderLoadedLogin(vi.fn(), { onOpenSetup: vi.fn() })

    await waitFor(() => expect(setupService.getSetupStatus).toHaveBeenCalled())
    expect(screen.queryByRole('button', {
      name: 'Configurar primeiro administrador',
    })).not.toBeInTheDocument()
  })

  it('distingue falha de rede da indisponibilidade do setup', async () => {
    setupService.getSetupStatus.mockRejectedValue(new Error('offline'))

    await renderLoadedLogin(vi.fn(), { onOpenSetup: vi.fn() })

    expect(await screen.findByText(
      'Não foi possível verificar se a configuração inicial está disponível.',
    )).toBeInTheDocument()
    expect(screen.queryByRole('button', {
      name: 'Configurar primeiro administrador',
    })).not.toBeInTheDocument()
  })

  it('exibe conflito de setup ao retornar ao login e consulta novamente a disponibilidade', async () => {
    const message = 'A configuração inicial deste ambiente já foi concluída. Utilize a tela de login para acessar o sistema.'

    await renderLoadedLogin(vi.fn(), {
      initialEnvironment: 'cloud',
      onOpenSetup: vi.fn(),
      setupMessage: message,
    })

    expect(screen.getByText(message)).toBeInTheDocument()
    expect(setupService.getSetupStatus).toHaveBeenCalledWith('cloud')
  })

  it('ignora uma resposta antiga quando o ambiente muda durante a consulta', async () => {
    let resolveDevelopment
    setupService.getSetupStatus.mockImplementation((environment) => {
      if (environment === 'development') {
        return new Promise((resolve) => {
          resolveDevelopment = resolve
        })
      }
      return Promise.resolve(false)
    })

    await renderLoadedLogin(vi.fn(), { onOpenSetup: vi.fn() })
    fireEvent.change(screen.getByLabelText('Ambiente'), {
      target: { value: 'cloud' },
    })

    await waitFor(() => expect(setupService.getSetupStatus)
      .toHaveBeenCalledWith('cloud'))
    await act(async () => resolveDevelopment(true))

    await waitFor(() => expect(screen.queryByRole('button', {
      name: 'Configurar primeiro administrador',
    })).not.toBeInTheDocument())
  })
})

