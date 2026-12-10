import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import SetupPage from './SetupPage'

const setupService = vi.hoisted(() => ({
  createInitialAdmin: vi.fn(),
  getSetupStatus: vi.fn(),
}))

vi.mock('../services/setupService', () => setupService)

const DEFAULT_ENVIRONMENT = 'tenant-a'
const VALID_TOKEN = 't'.repeat(32)

function renderSetup(props = {}) {
  const onBack = vi.fn()
  const onSuccess = vi.fn()
  const onConflict = vi.fn()
  const rendered = render(
    <SetupPage
      environment={DEFAULT_ENVIRONMENT}
      onBack={onBack}
      onSuccess={onSuccess}
      onConflict={onConflict}
      {...props}
    />,
  )
  return { ...rendered, onBack, onSuccess, onConflict }
}

async function waitForSetupForm() {
  await screen.findByLabelText('Token de configuração')
}

function fillSetupFields({
  username = 'admin',
  name = 'Administrador',
  email = 'admin@example.test',
  password = 'senha-segura-para-admin',
  confirmPassword = password,
  setupToken = VALID_TOKEN,
} = {}) {
  fireEvent.change(screen.getByLabelText('Usuário'), { target: { value: username } })
  fireEvent.change(screen.getByLabelText('Nome'), { target: { value: name } })
  fireEvent.change(screen.getByLabelText('E-mail (opcional)'), { target: { value: email } })
  fireEvent.change(screen.getByLabelText('Senha'), { target: { value: password } })
  fireEvent.change(screen.getByLabelText('Confirmar senha'), { target: { value: confirmPassword } })
  fireEvent.change(screen.getByLabelText('Token de configuração'), { target: { value: setupToken } })
}

function submitSetup() {
  fireEvent.submit(screen.getByLabelText('Usuário').closest('form'))
}

describe('SetupPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    setupService.getSetupStatus.mockResolvedValue(true)
    setupService.createInitialAdmin.mockResolvedValue()
  })

  it('revalida o estado do ambiente antes de mostrar o formulário', async () => {
    renderSetup()

    await waitForSetupForm()
    expect(setupService.getSetupStatus).toHaveBeenCalledWith(DEFAULT_ENVIRONMENT)
  })

  it('retorna ao login se o ambiente já tiver sido inicializado', async () => {
    setupService.getSetupStatus.mockResolvedValue(false)
    const { onBack } = renderSetup()

    await waitFor(() => expect(onBack).toHaveBeenCalledWith(DEFAULT_ENVIRONMENT))
  })

  it('descarta a resposta de disponibilidade do ambiente anterior', async () => {
    let resolvePreviousStatus
    setupService.getSetupStatus.mockImplementation((environment) => {
      if (environment === DEFAULT_ENVIRONMENT) {
        return new Promise((resolve) => {
          resolvePreviousStatus = resolve
        })
      }
      return Promise.resolve(true)
    })
    const props = {
      environment: DEFAULT_ENVIRONMENT,
      onBack: vi.fn(),
      onSuccess: vi.fn(),
      onConflict: vi.fn(),
    }
    const rendered = render(<SetupPage {...props} />)
    rendered.rerender(<SetupPage {...props} environment="cloud" />)

    await waitForSetupForm()
    await act(async () => resolvePreviousStatus(false))

    expect(props.onBack).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Criar administrador' })).toBeDisabled()
    expect(setupService.getSetupStatus).toHaveBeenNthCalledWith(1, DEFAULT_ENVIRONMENT)
    expect(setupService.getSetupStatus).toHaveBeenNthCalledWith(2, 'cloud')
  })

  it('mantém erro de rede distinto de setup indisponível e permite tentar de novo', async () => {
    setupService.getSetupStatus
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce(true)
    renderSetup()

    const retryButton = await screen.findByRole('button', { name: 'Tentar novamente' })
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Não foi possível verificar o estado da instalação.',
    )
    fireEvent.click(retryButton)

    await waitForSetupForm()
    expect(setupService.getSetupStatus).toHaveBeenCalledTimes(2)
  })

  it('valida senha curta sem enviar os dados ao backend', async () => {
    renderSetup()
    await waitForSetupForm()
    fillSetupFields({ password: '12345', confirmPassword: '12345' })

    submitSetup()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'A senha deve possuir no mínimo 15 caracteres.',
    )
    expect(setupService.createInitialAdmin).not.toHaveBeenCalled()
  })

  it('exige a confirmação de senha', async () => {
    renderSetup()
    await waitForSetupForm()
    fillSetupFields({ confirmPassword: '' })

    const confirmation = screen.getByLabelText('Confirmar senha')
    fireEvent.blur(confirmation)

    expect(confirmation).toBeRequired()
    expect(screen.getByRole('button', { name: 'Criar administrador' })).toBeDisabled()
    expect(screen.getByText('Confirme sua senha.')).toBeInTheDocument()
    expect(setupService.createInitialAdmin).not.toHaveBeenCalled()
  })

  it('revalida a confirmação quando a senha ou a confirmação muda', async () => {
    renderSetup()
    await waitForSetupForm()
    fillSetupFields({ password: 'senha-a', confirmPassword: 'senha-a' })
    const button = screen.getByRole('button', { name: 'Criar administrador' })
    expect(button).toBeEnabled()

    fireEvent.change(screen.getByLabelText('Senha'), { target: { value: 'senha-b' } })
    fireEvent.blur(screen.getByLabelText('Confirmar senha'))
    expect(button).toBeDisabled()
    expect(screen.getByText('As senhas informadas não coincidem.')).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText('Confirmar senha'), { target: { value: 'senha-b' } })
    expect(button).toBeEnabled()
    expect(screen.queryByText('As senhas informadas não coincidem.')).not.toBeInTheDocument()
  })

  it('compara senhas exatamente, sem remover espaços', async () => {
    renderSetup()
    await waitForSetupForm()
    fillSetupFields({ password: 'senha ', confirmPassword: 'senha' })
    fireEvent.blur(screen.getByLabelText('Confirmar senha'))

    expect(screen.getByRole('button', { name: 'Criar administrador' })).toBeDisabled()
    expect(screen.getByText('As senhas informadas não coincidem.')).toBeInTheDocument()
  })

  it('mantém ambos os campos de senha ocultos por padrão', async () => {
    renderSetup()
    await waitForSetupForm()

    expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password')
    expect(screen.getByLabelText('Confirmar senha')).toHaveAttribute('type', 'password')
    expect(screen.getByLabelText('Token de configuração')).toHaveAttribute('type', 'password')
  })

  it('alterna a visibilidade de cada senha de forma independente e preserva os valores', async () => {
    renderSetup()
    await waitForSetupForm()
    fillSetupFields()

    fireEvent.click(screen.getByRole('button', { name: 'Mostrar senha' }))
    expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'text')
    expect(screen.getByLabelText('Senha')).toHaveValue('senha-segura-para-admin')
    expect(screen.getByLabelText('Confirmar senha')).toHaveAttribute('type', 'password')

    fireEvent.click(screen.getByRole('button', { name: 'Mostrar confirmação de senha' }))
    expect(screen.getByLabelText('Confirmar senha')).toHaveAttribute('type', 'text')
    expect(screen.getByLabelText('Confirmar senha')).toHaveValue('senha-segura-para-admin')

    fireEvent.click(screen.getByRole('button', { name: 'Ocultar senha' }))
    expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password')
    expect(screen.getByLabelText('Confirmar senha')).toHaveAttribute('type', 'text')
  })

  it('usa controles type=button para não submeter o formulário ao alternar visibilidade', async () => {
    renderSetup()
    await waitForSetupForm()
    fillSetupFields()

    const toggle = screen.getByRole('button', { name: 'Mostrar senha' })
    expect(toggle).toHaveAttribute('type', 'button')
    fireEvent.click(toggle)

    expect(setupService.createInitialAdmin).not.toHaveBeenCalled()
  })

  it('valida token obrigatório e comprimento mínimo de 32 caracteres', async () => {
    renderSetup()
    await waitForSetupForm()
    fillSetupFields({ setupToken: '' })
    const token = screen.getByLabelText('Token de configuração')
    fireEvent.blur(token)

    expect(token).toBeRequired()
    expect(screen.getByRole('button', { name: 'Criar administrador' })).toBeDisabled()
    expect(screen.getByRole('alert')).toHaveTextContent(
      'O token de configuração deve possuir no mínimo 32 caracteres.',
    )
    expect(setupService.createInitialAdmin).not.toHaveBeenCalled()
  })

  it('rejeita token de 31 caracteres e aceita token de exatamente 32', async () => {
    const { onSuccess } = renderSetup()
    await waitForSetupForm()
    fillSetupFields({ setupToken: 'x'.repeat(31) })
    const token = screen.getByLabelText('Token de configuração')
    fireEvent.blur(token)

    expect(screen.getByRole('button', { name: 'Criar administrador' })).toBeDisabled()
    expect(screen.getByRole('alert')).toHaveTextContent('no mínimo 32 caracteres')
    expect(setupService.createInitialAdmin).not.toHaveBeenCalled()

    fireEvent.change(token, { target: { value: ' x'.padEnd(32, 'x') } })
    expect(screen.getByRole('button', { name: 'Criar administrador' })).toBeEnabled()
    submitSetup()

    await waitFor(() => expect(setupService.createInitialAdmin).toHaveBeenCalledWith(
      expect.objectContaining({ setupToken: ' x'.padEnd(32, 'x') }),
    ))
    expect(onSuccess).toHaveBeenCalledWith(DEFAULT_ENVIRONMENT)
  })

  it('aceita token de 512 caracteres e rejeita token acima do máximo', async () => {
    const firstRender = renderSetup()
    const { onSuccess } = firstRender
    await waitForSetupForm()
    const token = screen.getByLabelText('Token de configuração')
    const maxToken = 'x'.repeat(512)
    fillSetupFields({ setupToken: maxToken })

    expect(token).toHaveAttribute('maxLength', '512')
    expect(screen.getByRole('button', { name: 'Criar administrador' })).toBeEnabled()
    submitSetup()
    await waitFor(() => expect(setupService.createInitialAdmin).toHaveBeenCalledWith(
      expect.objectContaining({ setupToken: maxToken }),
    ))
    expect(onSuccess).toHaveBeenCalledWith(DEFAULT_ENVIRONMENT)

    firstRender.unmount()
    setupService.createInitialAdmin.mockClear()
    renderSetup()
    await waitForSetupForm()
    fillSetupFields({ setupToken: 'x'.repeat(513) })
    expect(screen.getByRole('button', { name: 'Criar administrador' })).toBeDisabled()
    expect(setupService.createInitialAdmin).not.toHaveBeenCalled()
  })

  it('envia exatamente o token e não envia confirmação de senha', async () => {
    const { onSuccess } = renderSetup()
    await waitForSetupForm()
    const token = ` ${'x'.repeat(30)} `
    fillSetupFields({
      username: ' admin ',
      name: ' Administrador ',
      password: 'senha-segura-para-admin',
      confirmPassword: 'senha-segura-para-admin',
      setupToken: token,
    })

    submitSetup()

    await waitFor(() => expect(setupService.createInitialAdmin).toHaveBeenCalledWith({
      environment: DEFAULT_ENVIRONMENT,
      username: 'admin',
      name: 'Administrador',
      email: 'admin@example.test',
      password: 'senha-segura-para-admin',
      setupToken: token,
    }))
    expect(setupService.createInitialAdmin.mock.calls[0][0]).not.toHaveProperty('confirmPassword')
    expect(setupService.createInitialAdmin.mock.calls[0][0]).not.toHaveProperty('confirmation')
    expect(onSuccess).toHaveBeenCalledWith(DEFAULT_ENVIRONMENT)
  })

  it('cria administrador e limpa senha, confirmação, token e visibilidade antes do sucesso', async () => {
    const { onSuccess } = renderSetup()
    await waitForSetupForm()
    fillSetupFields()
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar senha' }))
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar confirmação de senha' }))

    submitSetup()

    await waitFor(() => expect(onSuccess).toHaveBeenCalledWith(DEFAULT_ENVIRONMENT))
    expect(screen.getByLabelText('Senha')).toHaveValue('')
    expect(screen.getByLabelText('Confirmar senha')).toHaveValue('')
    expect(screen.getByLabelText('Token de configuração')).toHaveValue('')
    expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password')
    expect(screen.getByLabelText('Confirmar senha')).toHaveAttribute('type', 'password')
  })

  it('retorna ao login em HTTP 409, limpa os campos e não informa sucesso', async () => {
    const conflict = Object.assign(new Error('Texto variável do backend'), {
      status: 409,
      code: 'SETUP_ALREADY_COMPLETED',
    })
    setupService.createInitialAdmin.mockRejectedValue(conflict)
    const { onBack, onSuccess, onConflict } = renderSetup()
    await waitForSetupForm()
    fillSetupFields()
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar senha' }))
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar confirmação de senha' }))

    submitSetup()

    await waitFor(() => expect(onConflict).toHaveBeenCalledWith(DEFAULT_ENVIRONMENT))
    expect(onBack).not.toHaveBeenCalled()
    expect(onSuccess).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Senha')).toHaveValue('')
    expect(screen.getByLabelText('Confirmar senha')).toHaveValue('')
    expect(screen.getByLabelText('Token de configuração')).toHaveValue('')
    expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password')
    expect(screen.getByLabelText('Confirmar senha')).toHaveAttribute('type', 'password')
  })

  it('não trata outros conflitos HTTP 409 como setup concluído', async () => {
    setupService.createInitialAdmin.mockRejectedValue(Object.assign(
      new Error('Conflito ao processar a operação.'),
      { status: 409, code: 'RESOURCE_CONFLICT' },
    ))
    const { onBack, onSuccess, onConflict } = renderSetup()
    await waitForSetupForm()
    fillSetupFields()

    submitSetup()

    expect(await screen.findByRole('alert')).toHaveTextContent('Conflito ao processar a operação.')
    expect(onBack).not.toHaveBeenCalled()
    expect(onConflict).not.toHaveBeenCalled()
    expect(onSuccess).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Token de configuração')).toHaveValue(VALID_TOKEN)
  })

  it('não interpreta SETUP_ALREADY_COMPLETED quando o status não é HTTP 409', async () => {
    setupService.createInitialAdmin.mockRejectedValue(Object.assign(
      new Error('O serviço está temporariamente indisponível.'),
      { status: 503, code: 'SETUP_ALREADY_COMPLETED' },
    ))
    const { onBack, onSuccess, onConflict } = renderSetup()
    await waitForSetupForm()
    fillSetupFields()

    submitSetup()

    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível concluir a configuração inicial. Tente novamente.')
    expect(onBack).not.toHaveBeenCalled()
    expect(onConflict).not.toHaveBeenCalled()
    expect(onSuccess).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Senha')).toHaveValue('senha-segura-para-admin')
    expect(screen.getByLabelText('Token de configuração')).toHaveValue(VALID_TOKEN)
  })

  it('não trata código de erro malformado como conflito legado de setup', async () => {
    setupService.createInitialAdmin.mockRejectedValue(Object.assign(
      new Error('Não foi possível concluir a configuração inicial. Tente novamente.'),
      { status: 409, hasApiErrorCode: true },
    ))
    const { onBack, onSuccess, onConflict } = renderSetup()
    await waitForSetupForm()
    fillSetupFields()

    submitSetup()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível concluir a configuração inicial. Tente novamente.',
    )
    expect(onBack).not.toHaveBeenCalled()
    expect(onConflict).not.toHaveBeenCalled()
    expect(onSuccess).not.toHaveBeenCalled()
  })

  it('mantém 403 corrigível na tela e permite nova tentativa', async () => {
    const forbidden = Object.assign(new Error('não exibir detalhes da configuração'), { status: 403 })
    setupService.createInitialAdmin
      .mockRejectedValueOnce(forbidden)
      .mockResolvedValueOnce()
    const { onBack, onSuccess, onConflict } = renderSetup()
    await waitForSetupForm()
    fillSetupFields()

    submitSetup()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'A configuração inicial não foi autorizada. Verifique o token configurado.',
    )
    expect(onBack).not.toHaveBeenCalled()
    expect(onConflict).not.toHaveBeenCalled()
    expect(onSuccess).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Token de configuração')).toHaveValue(VALID_TOKEN)
    expect(screen.getByRole('button', { name: 'Criar administrador' })).toBeEnabled()

    submitSetup()
    await waitFor(() => expect(onSuccess).toHaveBeenCalledWith(DEFAULT_ENVIRONMENT))
    expect(setupService.createInitialAdmin).toHaveBeenCalledTimes(2)
  })

  it('preserva mensagens de validação HTTP 400, mas não expõe detalhes de HTTP 500', async () => {
    const badRequest = Object.assign(new Error('E-mail inválido.'), { status: 400 })
    setupService.createInitialAdmin.mockRejectedValueOnce(badRequest)
    renderSetup()
    await waitForSetupForm()
    fillSetupFields()

    submitSetup()
    expect(await screen.findByRole('alert')).toHaveTextContent('E-mail inválido.')

    const internal = Object.assign(new Error('stack trace com dados internos'), { status: 500 })
    setupService.createInitialAdmin.mockRejectedValueOnce(internal)
    submitSetup()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível concluir a configuração inicial. Tente novamente.',
    )
    expect(screen.queryByText('stack trace com dados internos')).not.toBeInTheDocument()
  })

  it('apresenta falha de comunicação com mensagem segura e encerra o processamento', async () => {
    setupService.createInitialAdmin.mockRejectedValue(new TypeError('Failed to fetch'))
    renderSetup()
    await waitForSetupForm()
    fillSetupFields()

    submitSetup()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível concluir a configuração inicial. Tente novamente.',
    )
    expect(screen.getByRole('button', { name: 'Criar administrador' })).toBeEnabled()
  })

  it('impede submissões duplicadas enquanto a requisição está pendente', async () => {
    let resolveCreation
    setupService.createInitialAdmin.mockReturnValue(new Promise((resolve) => {
      resolveCreation = resolve
    }))
    const { onSuccess } = renderSetup()
    await waitForSetupForm()
    fillSetupFields()

    submitSetup()
    submitSetup()

    expect(setupService.createInitialAdmin).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: 'Criando administrador...' })).toBeDisabled()
    await act(async () => resolveCreation())
    expect(onSuccess).toHaveBeenCalledTimes(1)
  })

  it('limpa campos sensíveis e restaura os controles ocultos ao trocar ambiente', async () => {
    const props = {
      environment: DEFAULT_ENVIRONMENT,
      onBack: vi.fn(),
      onSuccess: vi.fn(),
      onConflict: vi.fn(),
    }
    const rendered = render(<SetupPage {...props} />)
    await waitForSetupForm()
    fillSetupFields()
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar senha' }))
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar confirmação de senha' }))

    rendered.rerender(<SetupPage {...props} environment="cloud" />)

    expect(await screen.findByLabelText('Token de configuração')).toHaveValue('')
    expect(screen.getByLabelText('Senha')).toHaveValue('')
    expect(screen.getByLabelText('Confirmar senha')).toHaveValue('')
    expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password')
    expect(screen.getByLabelText('Confirmar senha')).toHaveAttribute('type', 'password')
    expect(setupService.getSetupStatus).toHaveBeenLastCalledWith('cloud')
  })

  it('associa o resultado de criação ao ambiente enviado, mesmo após trocar o ambiente', async () => {
    let resolveCreation
    setupService.createInitialAdmin.mockReturnValue(new Promise((resolve) => {
      resolveCreation = resolve
    }))
    const props = {
      environment: DEFAULT_ENVIRONMENT,
      onBack: vi.fn(),
      onSuccess: vi.fn(),
      onConflict: vi.fn(),
    }
    const rendered = render(<SetupPage {...props} />)
    await waitForSetupForm()
    fillSetupFields()
    submitSetup()
    expect(setupService.createInitialAdmin).toHaveBeenCalledWith(
      expect.objectContaining({ environment: DEFAULT_ENVIRONMENT }),
    )

    rendered.rerender(<SetupPage {...props} environment="cloud" />)
    await act(async () => resolveCreation())

    expect(props.onSuccess).toHaveBeenCalledWith(DEFAULT_ENVIRONMENT)
  })

  it('ignora resposta de criação recebida após sair da tela', async () => {
    let resolveCreation
    setupService.createInitialAdmin.mockReturnValue(new Promise((resolve) => {
      resolveCreation = resolve
    }))
    const { unmount, onSuccess, onConflict } = renderSetup()
    await waitForSetupForm()
    fillSetupFields()
    submitSetup()
    unmount()

    await act(async () => resolveCreation())

    expect(onSuccess).not.toHaveBeenCalled()
    expect(onConflict).not.toHaveBeenCalled()
  })
})
