import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import SetupPage from './SetupPage'

const setupService = vi.hoisted(() => ({
  createInitialAdmin: vi.fn(),
  getSetupStatus: vi.fn(),
}))

vi.mock('../services/setupService', () => setupService)

describe('SetupPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    setupService.getSetupStatus.mockResolvedValue(true)
    setupService.createInitialAdmin.mockResolvedValue()
  })

  it('revalida o estado do ambiente antes de mostrar o formulário', async () => {
    render(
      <SetupPage
        environment="tenant-a"
        onBack={vi.fn()}
        onSuccess={vi.fn()}
      />,
    )

    expect(await screen.findByLabelText('Token de configuração'))
      .toBeInTheDocument()
    expect(setupService.getSetupStatus).toHaveBeenCalledWith('tenant-a')
  })

  it('retorna ao login se o ambiente já tiver sido inicializado', async () => {
    setupService.getSetupStatus.mockResolvedValue(false)
    const onBack = vi.fn()

    render(
      <SetupPage
        environment="tenant-a"
        onBack={onBack}
        onSuccess={vi.fn()}
      />,
    )

    await waitFor(() => expect(onBack).toHaveBeenCalledWith('tenant-a'))
  })

  it('mantém erro de rede distinto de setup indisponível e permite tentar de novo', async () => {
    setupService.getSetupStatus
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce(true)

    render(
      <SetupPage
        environment="tenant-a"
        onBack={vi.fn()}
        onSuccess={vi.fn()}
      />,
    )

    const retryButton = await screen.findByRole('button', {
      name: 'Tentar novamente',
    })
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Não foi possível verificar o estado da instalação.',
    )
    fireEvent.click(retryButton)

    expect(await screen.findByLabelText('Token de configuração'))
      .toBeInTheDocument()
    expect(setupService.getSetupStatus).toHaveBeenCalledTimes(2)
  })

  it('valida senha curta no cliente sem enviar dados sensíveis', async () => {
    render(
      <SetupPage
        environment="tenant-a"
        onBack={vi.fn()}
        onSuccess={vi.fn()}
      />,
    )

    await screen.findByLabelText('Token de configuração')
    fireEvent.change(screen.getByLabelText('Usuário'), {
      target: { value: 'admin' },
    })
    fireEvent.change(screen.getByLabelText('Nome'), {
      target: { value: 'Administrador' },
    })
    fireEvent.change(screen.getByLabelText('Senha'), {
      target: { value: '12345' },
    })
    fireEvent.change(screen.getByLabelText('Token de configuração'), {
      target: { value: 'setup-token-value' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Criar administrador' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'A senha deve possuir no mínimo 6 caracteres.',
    )
    expect(setupService.createInitialAdmin).not.toHaveBeenCalled()
  })

  it('cria administrador e limpa senha e token antes de avisar sucesso', async () => {
    const onSuccess = vi.fn()
    render(
      <SetupPage
        environment="tenant-a"
        onBack={vi.fn()}
        onSuccess={onSuccess}
      />,
    )

    await screen.findByLabelText('Token de configuração')
    fireEvent.change(screen.getByLabelText('Usuário'), {
      target: { value: ' admin ' },
    })
    fireEvent.change(screen.getByLabelText('Nome'), {
      target: { value: ' Administrador ' },
    })
    fireEvent.change(screen.getByLabelText('E-mail (opcional)'), {
      target: { value: 'admin@example.test' },
    })
    fireEvent.change(screen.getByLabelText('Senha'), {
      target: { value: 'senha-secreta' },
    })
    fireEvent.change(screen.getByLabelText('Token de configuração'), {
      target: { value: 'token-secreto' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Criar administrador' }))

    await waitFor(() => expect(setupService.createInitialAdmin).toHaveBeenCalledWith({
      environment: 'tenant-a',
      username: 'admin',
      name: 'Administrador',
      email: 'admin@example.test',
      password: 'senha-secreta',
      setupToken: 'token-secreto',
    }))
    await waitFor(() => expect(onSuccess).toHaveBeenCalledWith('tenant-a'))
    expect(screen.getByLabelText('Senha')).toHaveValue('')
    expect(screen.getByLabelText('Token de configuração')).toHaveValue('')
  })
})
