import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import UsersPage from './UsersPage'

const userService = vi.hoisted(() => ({
  createUser: vi.fn(), deleteUser: vi.fn(), getUsers: vi.fn(), resetUserPassword: vi.fn(), updateUser: vi.fn(),
}))

vi.mock('../services/userService', () => userService)
vi.mock('../components/users/UserForm', () => ({
  default: ({ onSave, lastAdmin }) => (
    <div data-testid="user-form" data-last-admin={String(lastAdmin)}>
      <button type="button" onClick={() => onSave({ username: 'novo', name: 'Novo', email: null, type: 'U', status: 'A' })}>Salvar usuário</button>
    </div>
  ),
}))
vi.mock('../components/users/TemporaryPasswordDialog', () => ({
  default: ({ password }) => <div>Senha: {password}</div>,
}))

describe('UsersPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    userService.getUsers.mockResolvedValue([])
  })

  it('carrega e exibe usuários', async () => {
    userService.getUsers.mockResolvedValue([{ id: 1, username: 'admin', name: 'Admin', email: null, type: 'A', status: 'A', passwordChangeRequired: false }])
    render(<UsersPage />)

    expect(await screen.findByText('admin')).toBeInTheDocument()
    expect(screen.getByText('Administrador')).toBeInTheDocument()
  })

  it('cria usuário, recarrega a lista e mostra senha temporária', async () => {
    userService.createUser.mockResolvedValue({ temporaryPassword: 'Senha123' })
    render(<UsersPage />)
    await screen.findByText('Nenhum usuário cadastrado.')

    fireEvent.click(screen.getByRole('button', { name: '+ Novo usuário' }))
    fireEvent.click(screen.getByRole('button', { name: 'Salvar usuário' }))

    await waitFor(() => expect(userService.createUser).toHaveBeenCalled())
    expect(await screen.findByText('Senha: Senha123')).toBeInTheDocument()
    expect(userService.getUsers).toHaveBeenCalledTimes(2)
  })

  it('reseta a senha e apresenta a nova senha temporária', async () => {
    userService.getUsers.mockResolvedValue([
      {
        id: 1,
        username: 'admin',
        name: 'Admin',
        email: null,
        type: 'A',
        status: 'A',
        passwordChangeRequired: false,
      },
    ])
    userService.resetUserPassword.mockResolvedValue({
      temporaryPassword: 'NovaSenha123',
    })

    render(<UsersPage />)
    await screen.findByText('admin')
    fireEvent.click(
      screen.getByRole('button', { name: 'Resetar senha' }),
    )

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveTextContent('resetada')
    fireEvent.click(
      within(dialog).getByRole('button', {
        name: 'Resetar senha',
      }),
    )

    await waitFor(() => expect(
      userService.resetUserPassword,
    ).toHaveBeenCalledWith(1))
    expect(
      await screen.findByText('Senha: NovaSenha123'),
    ).toBeInTheDocument()
  })

  it('exclui o usuário após confirmação', async () => {
    userService.getUsers.mockResolvedValue([
      {
        id: 1,
        username: 'admin',
        name: 'Admin',
        email: null,
        type: 'U',
        status: 'A',
        passwordChangeRequired: false,
      },
    ])
    userService.deleteUser.mockResolvedValue()

    render(<UsersPage />)
    await screen.findByText('admin')
    fireEvent.click(
      screen.getByRole('button', { name: 'Excluir' }),
    )

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveTextContent('removido permanentemente')
    fireEvent.click(
      within(dialog).getByRole('button', {
        name: 'Excluir',
      }),
    )

    await waitFor(() => expect(
      userService.deleteUser,
    ).toHaveBeenCalledWith(1))
  })

  it('não executa a exclusão ao cancelar a confirmação', async () => {
    userService.getUsers.mockResolvedValue([
      {
        id: 1,
        username: 'admin',
        name: 'Admin',
        email: null,
        type: 'U',
        status: 'A',
        passwordChangeRequired: false,
      },
    ])

    render(<UsersPage />)
    await screen.findByText('admin')
    fireEvent.click(screen.getByRole('button', { name: 'Excluir' }))
    fireEvent.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'Cancelar',
      }),
    )

    expect(userService.deleteUser).not.toHaveBeenCalled()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('impede excluir o último administrador ativo e ainda permite abrir a edição', async () => {
    userService.getUsers.mockResolvedValue([
      { id: 1, username: 'admin', name: 'Admin', type: 'A', status: 'A' },
      { id: 2, username: 'admin-inativo', name: 'Admin inativo', type: 'A', status: 'I' },
    ])
    render(<UsersPage />)

    const deleteButtons = await screen.findAllByRole('button', { name: 'Excluir' })
    expect(deleteButtons[0]).toBeDisabled()
    expect(deleteButtons[0].title).toContain('pelo menos um administrador ativo')
    expect(deleteButtons[1]).toBeEnabled()

    fireEvent.click(within(screen.getByText('admin').closest('tr')).getByRole('button', { name: 'Editar' }))
    expect(screen.getByTestId('user-form')).toHaveAttribute('data-last-admin', 'true')
    expect(screen.getByRole('button', { name: 'Salvar usuário' })).toBeEnabled()
  })

  it('considera todos os administradores ativos e não conta os inativos', async () => {
    userService.getUsers.mockResolvedValue([
      { id: 1, username: 'admin', name: 'Admin', type: 'A', status: 'A' },
      { id: 2, username: 'admin2', name: 'Admin 2', type: 'A', status: 'A' },
      { id: 3, username: 'admin-inativo', name: 'Admin inativo', type: 'A', status: 'I' },
    ])
    render(<UsersPage />)

    const deleteButtons = await screen.findAllByRole('button', { name: 'Excluir' })
    expect(deleteButtons.every((button) => !button.disabled)).toBe(true)

    fireEvent.click(screen.getAllByRole('button', { name: 'Editar' })[0])
    expect(screen.getByTestId('user-form')).toHaveAttribute('data-last-admin', 'false')
  })

  it('atualiza a lista e mantém a mensagem quando a API rejeita uma atualização por conflito', async () => {
    const activeAdmin = { id: 1, username: 'admin', name: 'Admin', type: 'A', status: 'A' }
    const conflict = Object.assign(new Error('O ambiente deve possuir pelo menos um administrador ativo.'), {
      status: 409,
      code: 'LAST_ACTIVE_ADMIN',
    })
    userService.getUsers.mockResolvedValueOnce([activeAdmin]).mockResolvedValueOnce([activeAdmin])
    userService.updateUser.mockRejectedValue(conflict)
    render(<UsersPage />)
    await screen.findByText('admin')

    fireEvent.click(screen.getByRole('button', { name: 'Editar' }))
    fireEvent.click(screen.getByRole('button', { name: 'Salvar usuário' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('pelo menos um administrador ativo')
    await waitFor(() => expect(userService.getUsers).toHaveBeenCalledTimes(2))
  })

  it('atualiza a lista depois de conflito ao excluir usuário', async () => {
    const regular = { id: 3, username: 'usuario', name: 'Usuário', type: 'U', status: 'A' }
    const conflict = Object.assign(new Error('O ambiente deve possuir pelo menos um administrador ativo.'), { status: 409 })
    userService.getUsers.mockResolvedValueOnce([regular]).mockResolvedValueOnce([regular])
    userService.deleteUser.mockRejectedValue(conflict)
    render(<UsersPage />)
    await screen.findByText('usuario')
    fireEvent.click(screen.getByRole('button', { name: 'Excluir' }))
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Excluir' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('pelo menos um administrador ativo')
    await waitFor(() => expect(userService.getUsers).toHaveBeenCalledTimes(2))
  })

  it('não atualiza a lista por conflitos de username que não são de último administrador', async () => {
    const admin = { id: 1, username: 'admin', name: 'Admin', type: 'A', status: 'A' }
    const conflict = Object.assign(new Error('Usuário já cadastrado'), {
      status: 409,
      code: 'DUPLICATE_USERNAME',
    })
    userService.getUsers.mockResolvedValueOnce([admin])
    userService.updateUser.mockRejectedValue(conflict)
    render(<UsersPage />)
    await screen.findByText('admin')

    fireEvent.click(screen.getByRole('button', { name: 'Editar' }))
    fireEvent.click(screen.getByRole('button', { name: 'Salvar usuário' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Usuário já cadastrado')
    expect(userService.getUsers).toHaveBeenCalledTimes(1)
  })

  it('não interpreta LAST_ACTIVE_ADMIN quando o status não é HTTP 409', async () => {
    const admin = { id: 1, username: 'admin', name: 'Admin', type: 'A', status: 'A' }
    const error = Object.assign(new Error('O serviço está temporariamente indisponível.'), {
      status: 503,
      code: 'LAST_ACTIVE_ADMIN',
    })
    userService.getUsers.mockResolvedValueOnce([admin])
    userService.updateUser.mockRejectedValue(error)
    render(<UsersPage />)
    await screen.findByText('admin')

    fireEvent.click(screen.getByRole('button', { name: 'Editar' }))
    fireEvent.click(screen.getByRole('button', { name: 'Salvar usuário' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('O serviço está temporariamente indisponível.')
    expect(userService.getUsers).toHaveBeenCalledTimes(1)
  })

  it('não trata código malformado como conflito legado do último administrador', async () => {
    const admin = { id: 1, username: 'admin', name: 'Admin', type: 'A', status: 'A' }
    userService.getUsers.mockResolvedValueOnce([admin])
    userService.updateUser.mockRejectedValue(Object.assign(
      new Error('Conflito ao processar a operação.'),
      { status: 409, hasApiErrorCode: true },
    ))
    render(<UsersPage />)
    await screen.findByText('admin')

    fireEvent.click(screen.getByRole('button', { name: 'Editar' }))
    fireEvent.click(screen.getByRole('button', { name: 'Salvar usuário' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Conflito ao processar a operação.')
    expect(userService.getUsers).toHaveBeenCalledTimes(1)
  })
})

