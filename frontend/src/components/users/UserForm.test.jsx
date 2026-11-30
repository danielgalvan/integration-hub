import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import UserForm from './UserForm'

describe('UserForm', () => {
  it('valida campos obrigatórios antes de criar', () => {
    render(<UserForm saving={false} onSave={vi.fn()} onCancel={vi.fn()} />)
    fireEvent.click(screen.getByRole('button', { name: 'Criar usuário' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Usuário é obrigatório')
  })

  it('envia usuário novo normalizado sem status', () => {
    const onSave = vi.fn()
    render(<UserForm saving={false} onSave={onSave} onCancel={vi.fn()} />)

    fireEvent.change(screen.getByLabelText('Usuário'), { target: { value: ' novo.usuario ' } })
    fireEvent.change(screen.getByLabelText('Nome'), { target: { value: ' Novo Usuário ' } })
    fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: ' novo@example.com ' } })
    fireEvent.change(screen.getByLabelText('Perfil'), { target: { value: 'C' } })
    fireEvent.click(screen.getByRole('button', { name: 'Criar usuário' }))

    expect(onSave).toHaveBeenCalledWith({
      username: 'novo.usuario', name: 'Novo Usuário', email: 'novo@example.com', type: 'C',
    })
  })

  it('mantém perfil e status do último administrador protegidos, permitindo editar os demais dados', () => {
    const onSave = vi.fn()
    const user = {
      id: 1,
      username: 'admin',
      name: 'Administrador',
      email: 'admin@example.com',
      type: 'A',
      status: 'A',
    }
    render(<UserForm user={user} lastAdmin saving={false} onSave={onSave} onCancel={vi.fn()} />)

    expect(screen.getByLabelText('Perfil')).toBeDisabled()
    expect(screen.getByLabelText('Status')).toBeDisabled()
    expect(screen.getByText(/pelo menos um administrador ativo/i)).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText('Nome'), { target: { value: 'Novo nome' } })
    fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: 'novo@example.com' } })
    fireEvent.click(screen.getByRole('button', { name: 'Salvar alterações' }))

    expect(onSave).toHaveBeenCalledWith({
      username: 'admin',
      name: 'Novo nome',
      email: 'novo@example.com',
      type: 'A',
      status: 'A',
    })
  })
})

