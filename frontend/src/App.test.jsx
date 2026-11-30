
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'
import App from './App'

const authService = vi.hoisted(() => ({
  changePassword: vi.fn(),
  getAuthenticatedUser: vi.fn(),
  login: vi.fn(),
}))

const authStorage = vi.hoisted(() => ({
  clearAuth: vi.fn(),
  getEnvironment: vi.fn(),
  getEnvironmentName: vi.fn(),
  getRole: vi.fn(),
  getToken: vi.fn(),
  isPasswordChangeRequired: vi.fn(),
  saveAuth: vi.fn(),
  setPasswordChangeRequired: vi.fn(),
}))

vi.mock('./services/authService', () => authService)
vi.mock('./utils/authStorage', () => authStorage)

vi.mock('./pages/LoginPage', () => ({
  default: ({ onLogin, onOpenSetup, initialEnvironment, setupMessage }) => (
    <div>
      <button
        type="button"
        onClick={() =>
          onLogin({
            username: 'admin',
            password: 'senha',
            environment: 'development',
            environmentName: 'Desenvolvimento Local',
          })
        }
      >
        Fazer login
      </button>
      <button type="button" onClick={() => onOpenSetup?.('development')}>
        Setup inicial
      </button>
      <span>{initialEnvironment}</span>
      {setupMessage && <p role="status">{setupMessage}</p>}
    </div>
  ),
}))

vi.mock('./pages/SetupPage', () => ({
  default: ({ environment, onBack, onSuccess, onConflict }) => (
    <section>
      <h1>Setup {environment}</h1>
      <button type="button" onClick={() => onSuccess(environment)}>
        Concluir setup
      </button>
      <button type="button" onClick={() => onConflict(environment)}>
        Simular conflito do setup
      </button>
      <button type="button" onClick={() => onBack(environment)}>
        Voltar ao login
      </button>
    </section>
  ),
}))

vi.mock('./pages/ChangePasswordPage', () => ({
  default: ({ onChangePassword }) => (
    <button
      type="button"
      onClick={() => onChangePassword('nova-senha')}
    >
      Alterar senha obrigatória
    </button>
  ),
}))

vi.mock('./components/layout/Header', () => ({
  default: ({ title = 'Integrações', onLogout }) => (
    <header>
      <h1>{title}</h1>

      <button
        type="button"
        onClick={onLogout}
      >
        Sair
      </button>
    </header>
  ),
}))

vi.mock('./components/layout/Sidebar', () => ({
  default: ({
    role,
    environmentName,
    onOpenIntegrations,
    onOpenExecutions,
    onOpenUsers,
  }) => (
    <nav aria-label="Menu principal">
      <span>{environmentName}</span>

      <button
        type="button"
        onClick={onOpenIntegrations}
      >
        Integrações
      </button>

      {role === 'A' && (
        <>
          <button
            type="button"
            onClick={onOpenExecutions}
          >
            Histórico de execuções
          </button>

          <button
            type="button"
            onClick={onOpenUsers}
          >
            Usuários
          </button>
        </>
      )}
    </nav>
  ),
}))

vi.mock('./pages/IntegrationsPage', () => ({
  default: ({ onOpenEndpoints }) => (
    <div>
      <div>Integrações protegidas</div>

      <button
        type="button"
        onClick={() =>
          onOpenEndpoints({
            id: 1,
            name: 'Integração de teste',
          })
        }
      >
        Abrir endpoints
      </button>
    </div>
  ),
}))

vi.mock('./pages/EndpointsPage', () => ({
  default: ({ integration, onBack }) => (
    <div>
      <div>Endpoints protegidos</div>
      <span>{integration?.name}</span>

      <button
        type="button"
        onClick={onBack}
      >
        Voltar para integrações
      </button>
    </div>
  ),
}))

vi.mock('./pages/ExecutionsPage', () => ({
  default: ({ role }) => (
    <div>
      <div>Histórico protegido</div>
      <span>Perfil: {role}</span>
    </div>
  ),
}))

vi.mock('./pages/UsersPage', () => ({
  default: () => (
    <div>Usuários protegidos</div>
  ),
}))

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    authStorage.getToken.mockReturnValue(null)
    authStorage.getRole.mockReturnValue(null)
    authStorage.getEnvironment.mockReturnValue(null)
    authStorage.getEnvironmentName.mockReturnValue(null)
    authStorage.isPasswordChangeRequired.mockReturnValue(false)

    authService.getAuthenticatedUser.mockResolvedValue({
      name: 'Administrador',
      role: 'A',
    })
  })

  afterEach(() => {
    window.history.replaceState({}, '', '/')
    document.title = 'Integration Hub'
  })

  it('armazena sessão e libera a área administrativa após login', async () => {
    authService.login.mockResolvedValue({
      token: 'header.eyJyb2xlIjoiQSJ9.signature',
      passwordChangeRequired: false,
    })

    render(<App />)

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Fazer login',
      }),
    )

    await waitFor(() =>
      expect(authStorage.saveAuth).toHaveBeenCalledWith({
        token: 'header.eyJyb2xlIjoiQSJ9.signature',
        role: 'A',
        environment: 'development',
        environmentName: 'Desenvolvimento Local',
        passwordChangeRequired: false,
      }),
    )

    expect(
      await screen.findByText('Integrações protegidas'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Desenvolvimento Local'),
    ).toBeInTheDocument()
  })

  it('navega para setup e retorna ao login com o ambiente selecionado após sucesso', async () => {
    render(<App />)

    expect(document.title).toBe('Login | Integration Hub')

    fireEvent.click(screen.getByRole('button', { name: 'Setup inicial' }))
    expect(await screen.findByRole('heading', { name: 'Setup development' }))
      .toBeInTheDocument()
    expect(document.title).toBe('Configuração inicial | Integration Hub')
    expect(window.location.pathname).toBe('/setup')
    expect(window.location.search).toBe('?environment=development')

    fireEvent.click(screen.getByRole('button', { name: 'Concluir setup' }))

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Administrador criado. Agora você já pode entrar com as credenciais definidas.',
    )
    expect(window.location.pathname).toBe('/')
    expect(window.location.search).toBe('?environment=development')
    expect(screen.getByText('development')).toBeInTheDocument()
    expect(document.title).toBe('Login | Integration Hub')
  })

  it('retorna ao login com mensagem e ambiente preservado após conflito de setup', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Setup inicial' }))
    await screen.findByRole('heading', { name: 'Setup development' })

    fireEvent.click(screen.getByRole('button', { name: 'Simular conflito do setup' }))

    expect(await screen.findByRole('status')).toHaveTextContent(
      'A configuração inicial deste ambiente já foi concluída. Utilize a tela de login para acessar o sistema.',
    )
    expect(window.location.pathname).toBe('/')
    expect(window.location.search).toBe('?environment=development')
    expect(document.title).toBe('Login | Integration Hub')
  })

  it('abre setup em rota direta com ambiente selecionado na URL', () => {
    window.history.replaceState({}, '', '/setup?environment=cloud')

    render(<App />)

    expect(screen.getByRole('heading', { name: 'Setup cloud' }))
      .toBeInTheDocument()
    expect(document.title).toBe('Configuração inicial | Integration Hub')
  })

  it('restaura o nome do ambiente salvo na sessão', () => {
    authStorage.getToken.mockReturnValue('jwt-token')
    authStorage.getEnvironment.mockReturnValue('cloud')
    authStorage.getEnvironmentName.mockReturnValue('Oracle Cloud')

    render(<App />)

    expect(
      screen.getByText('Oracle Cloud'),
    ).toBeInTheDocument()
  })

  it('exige a troca de senha quando indicada no login', async () => {
    authService.login.mockResolvedValue({
      token: 'header.eyJyb2xlIjoiQSJ9.signature',
      passwordChangeRequired: true,
    })

    render(<App />)

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Fazer login',
      }),
    )

    expect(
      await screen.findByRole('button', {
        name: 'Alterar senha obrigatória',
      }),
    ).toBeInTheDocument()
  })

  it('encerra a exigência de troca após alterar a senha', async () => {
    authStorage.getToken.mockReturnValue('jwt-token')
    authStorage.isPasswordChangeRequired.mockReturnValue(true)
    authService.changePassword.mockResolvedValue()

    render(<App />)

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Alterar senha obrigatória',
      }),
    )

    await waitFor(() =>
      expect(authService.changePassword).toHaveBeenCalledWith(
        'jwt-token',
        'nova-senha',
      ),
    )

    expect(
      authStorage.setPasswordChangeRequired,
    ).toHaveBeenCalledWith(false)

    expect(
      screen.getByText('Integrações protegidas'),
    ).toBeInTheDocument()
  })

  it('abre usuários somente para administrador', () => {
    authStorage.getToken.mockReturnValue('jwt-token')
    authStorage.getRole.mockReturnValue('A')

    render(<App />)

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Usuários',
      }),
    )

    expect(
      screen.getByText('Usuários protegidos'),
    ).toBeInTheDocument()
  })

  it('remove a sessão ao receber evento de não autorizado', async () => {
    authStorage.getToken.mockReturnValue('jwt-token')

    render(<App />)

    window.dispatchEvent(
      new Event('ihub:unauthorized'),
    )

    expect(
      await screen.findByRole('button', {
        name: 'Fazer login',
      }),
    ).toBeInTheDocument()

    expect(
      authStorage.clearAuth,
    ).toHaveBeenCalledOnce()
  })

  it('carrega os dados do usuário autenticado após restaurar a sessão', async () => {
    authStorage.getToken.mockReturnValue('jwt-token')

    authService.getAuthenticatedUser.mockResolvedValue({
      name: 'Daniel Galvan',
      role: 'A',
    })

    render(<App />)

    await waitFor(() =>
      expect(
        authService.getAuthenticatedUser,
      ).toHaveBeenCalledOnce(),
    )
  })

  describe('Histórico de execuções', () => {
    it('exibe o menu de histórico para administrador', () => {
      authStorage.getToken.mockReturnValue('jwt-token')
      authStorage.getRole.mockReturnValue('A')

      render(<App />)

      expect(
        screen.getByRole('button', {
          name: 'Histórico de execuções',
        }),
      ).toBeInTheDocument()
    })

    it('abre a página de histórico ao clicar no menu', () => {
      authStorage.getToken.mockReturnValue('jwt-token')
      authStorage.getRole.mockReturnValue('A')

      render(<App />)

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Histórico de execuções',
        }),
      )

      expect(
        screen.getByText('Histórico protegido'),
      ).toBeInTheDocument()

      expect(
        screen.getByText('Perfil: A'),
      ).toBeInTheDocument()

      expect(
        screen.queryByText('Integrações protegidas'),
      ).not.toBeInTheDocument()
    })

    it('retorna do histórico para integrações', () => {
      authStorage.getToken.mockReturnValue('jwt-token')
      authStorage.getRole.mockReturnValue('A')

      render(<App />)

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Histórico de execuções',
        }),
      )

      expect(
        screen.getByText('Histórico protegido'),
      ).toBeInTheDocument()

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Integrações',
        }),
      )

      expect(
        screen.getByText('Integrações protegidas'),
      ).toBeInTheDocument()

      expect(
        screen.queryByText('Histórico protegido'),
      ).not.toBeInTheDocument()
    })

    it('permite navegar do histórico para usuários', () => {
      authStorage.getToken.mockReturnValue('jwt-token')
      authStorage.getRole.mockReturnValue('A')

      render(<App />)

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Histórico de execuções',
        }),
      )

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Usuários',
        }),
      )

      expect(
        screen.getByText('Usuários protegidos'),
      ).toBeInTheDocument()

      expect(
        screen.queryByText('Histórico protegido'),
      ).not.toBeInTheDocument()
    })

    it('preserva a navegação de integrações para endpoints', () => {
      authStorage.getToken.mockReturnValue('jwt-token')
      authStorage.getRole.mockReturnValue('A')

      render(<App />)

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Abrir endpoints',
        }),
      )

      expect(
        screen.getByText('Endpoints protegidos'),
      ).toBeInTheDocument()

      expect(
        screen.getByText('Integração de teste'),
      ).toBeInTheDocument()

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Histórico de execuções',
        }),
      )

      expect(
        screen.getByText('Histórico protegido'),
      ).toBeInTheDocument()

      expect(
        screen.queryByText('Endpoints protegidos'),
      ).not.toBeInTheDocument()
    })

    it.each(['C', 'U', null])(
      'não permite acessar o histórico para o perfil %s',
      (role) => {
        authStorage.getToken.mockReturnValue('jwt-token')
        authStorage.getRole.mockReturnValue(role)

        render(<App />)

        expect(
          screen.queryByRole('button', {
            name: 'Histórico de execuções',
          }),
        ).not.toBeInTheDocument()

        expect(
          screen.queryByText('Histórico protegido'),
        ).not.toBeInTheDocument()

        expect(
          screen.getByText('Integrações protegidas'),
        ).toBeInTheDocument()
      },
    )

    it('não exibe o histórico após encerrar a sessão', async () => {
      authStorage.getToken.mockReturnValue('jwt-token')
      authStorage.getRole.mockReturnValue('A')

      render(<App />)

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Histórico de execuções',
        }),
      )

      expect(
        screen.getByText('Histórico protegido'),
      ).toBeInTheDocument()

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Sair',
        }),
      )

      expect(
        screen.getByRole('button', {
          name: 'Fazer login',
        }),
      ).toBeInTheDocument()

      expect(
        screen.queryByText('Histórico protegido'),
      ).not.toBeInTheDocument()

      expect(
        authStorage.clearAuth,
      ).toHaveBeenCalledOnce()
    })
  })

  describe('Cabeçalho dinâmico', () => {
    it('exibe Integrações como título inicial', () => {
      authStorage.getToken.mockReturnValue('jwt-token')
      authStorage.getRole.mockReturnValue('A')

      render(<App />)

      expect(
        screen.getByRole('heading', {
          level: 1,
          name: 'Integrações',
        }),
      ).toBeInTheDocument()
    })

    it('altera o título ao abrir os endpoints', () => {
      authStorage.getToken.mockReturnValue('jwt-token')
      authStorage.getRole.mockReturnValue('A')

      render(<App />)

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Abrir endpoints',
        }),
      )

      expect(
        screen.getByRole('heading', {
          level: 1,
          name: 'Endpoints',
        }),
      ).toBeInTheDocument()

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Voltar para integrações',
        }),
      )

      expect(
        screen.getByRole('heading', {
          level: 1,
          name: 'Integrações',
        }),
      ).toBeInTheDocument()
    })

    it('altera o título ao abrir o histórico de execuções', () => {
      authStorage.getToken.mockReturnValue('jwt-token')
      authStorage.getRole.mockReturnValue('A')

      render(<App />)

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Histórico de execuções',
        }),
      )

      expect(
        screen.getByRole('heading', {
          level: 1,
          name: 'Histórico de execuções',
        }),
      ).toBeInTheDocument()

      expect(
        screen.queryByRole('heading', {
          level: 1,
          name: 'Integrações',
        }),
      ).not.toBeInTheDocument()
    })

    it('altera o título ao abrir usuários', () => {
      authStorage.getToken.mockReturnValue('jwt-token')
      authStorage.getRole.mockReturnValue('A')

      render(<App />)

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Usuários',
        }),
      )

      expect(
        screen.getByRole('heading', {
          level: 1,
          name: 'Usuários',
        }),
      ).toBeInTheDocument()
    })

    it('atualiza o título ao navegar entre páginas', () => {
      authStorage.getToken.mockReturnValue('jwt-token')
      authStorage.getRole.mockReturnValue('A')

      render(<App />)

      const expectTitle = (title) => {
        expect(
          screen.getByRole('heading', {
            level: 1,
            name: title,
          }),
        ).toBeInTheDocument()
        expect(document.title).toBe(`${title} | Integration Hub`)
      }

      expectTitle('Integrações')

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Abrir endpoints',
        }),
      )
      expectTitle('Endpoints')

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Histórico de execuções',
        }),
      )
      expectTitle('Histórico de execuções')

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Usuários',
        }),
      )
      expectTitle('Usuários')

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Integrações',
        }),
      )
      expectTitle('Integrações')
    })
  })
})
