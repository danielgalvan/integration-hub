import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, throwError } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { User } from '../models/user.models';
import { ConfirmationService } from '../../../shared/dialogs/confirmation.service';
import { SecretDialogComponent } from '../../../shared/dialogs/secret-dialog.component';
import { UsersComponent } from './users.component';
import { UsersApiService } from '../services/users-api.service';

const user: User = {
  id: 3,
  username: 'criador',
  name: 'Criador de APIs',
  email: 'criador@example.com',
  status: 'A',
  type: 'C',
  passwordChangeRequired: false,
};

describe('UsersComponent', () => {
  it('carrega os usuários e exibe o perfil e o estado da troca de senha', () => {
    const api = {
      users: vi.fn(() => of([user])),
      createUser: vi.fn(() => of({ user, temporaryPassword: 'temporary' })),
      updateUser: vi.fn(() => of(user)),
      resetPassword: vi.fn(() => of({ temporaryPassword: 'temporary' })),
      deleteUser: vi.fn(() => of(void 0)),
    };
    const dialog = { open: vi.fn() };
    const snack = { open: vi.fn() };
    const confirmation = { confirm: vi.fn(() => of(false)) };
    TestBed.configureTestingModule({
      imports: [UsersComponent],
      providers: [
        { provide: UsersApiService, useValue: api },
        { provide: MatDialog, useValue: { open: vi.fn() } },
        { provide: MatSnackBar, useValue: { open: vi.fn() } },
        { provide: ConfirmationService, useValue: { confirm: vi.fn(() => of(false)) } },
      ],
    });
    TestBed.overrideComponent(UsersComponent, {
      set: {
        providers: [
          { provide: MatDialog, useValue: dialog },
          { provide: MatSnackBar, useValue: snack },
          { provide: ConfirmationService, useValue: confirmation },
        ],
      },
    });

    const fixture = TestBed.createComponent(UsersComponent);
    fixture.detectChanges();

    expect(api.users).toHaveBeenCalledOnce();
    expect(fixture.nativeElement.textContent).toContain('criador');
    expect(fixture.nativeElement.textContent).toContain('Criador');
    expect(fixture.nativeElement.textContent).toContain('Concluída');
    fixture.destroy();
  });

  it('cadastra usuário, exibe a senha temporária uma vez e recarrega a lista', () => {
    const api = {
      users: vi.fn(() => of([])),
      createUser: vi.fn(() => of({ user, temporaryPassword: 'senha-temporaria' })),
      updateUser: vi.fn(() => of(user)),
      resetPassword: vi.fn(() => of({ temporaryPassword: 'senha-temporaria' })),
      deleteUser: vi.fn(() => of(void 0)),
    };
    const dialog = { open: vi.fn() };
    const snack = { open: vi.fn() };
    const confirmation = { confirm: vi.fn(() => of(false)) };
    TestBed.configureTestingModule({
      imports: [UsersComponent],
      providers: [
        { provide: UsersApiService, useValue: api },
        { provide: MatDialog, useValue: dialog },
        { provide: MatSnackBar, useValue: { open: vi.fn() } },
        { provide: ConfirmationService, useValue: { confirm: vi.fn(() => of(false)) } },
      ],
    });
    TestBed.overrideComponent(UsersComponent, {
      set: {
        providers: [
          { provide: MatDialog, useValue: dialog },
          { provide: MatSnackBar, useValue: snack },
          { provide: ConfirmationService, useValue: confirmation },
        ],
      },
    });

    const fixture = TestBed.createComponent(UsersComponent);
    const component = fixture.componentInstance;
    const value = {
      username: 'criador',
      name: 'Criador de APIs',
      type: 'C' as const,
    };

    component.newUser();
    component.save(value);

    expect(api.createUser).toHaveBeenCalledWith(value);
    expect(api.users).toHaveBeenCalledTimes(2);
    expect(dialog.open).toHaveBeenCalledWith(
      SecretDialogComponent,
      expect.objectContaining({
        data: expect.objectContaining({
          secret: 'senha-temporaria',
          title: 'Senha temporária',
        }),
      }),
    );
    expect(component.formOpen()).toBe(false);
    fixture.destroy();
  });

  it('identifica somente administradores ativos e impede excluir o último', () => {
    const inactiveAdmin: User = { ...user, id: 4, username: 'admin-inativo', status: 'I', type: 'A' };
    const activeAdmin: User = { ...user, id: 5, username: 'admin-ativo', status: 'A', type: 'A' };
    const api = {
      users: vi.fn(() => of([inactiveAdmin, activeAdmin])),
      createUser: vi.fn(() => of({ user, temporaryPassword: 'temporary' })),
      updateUser: vi.fn(() => of(user)),
      resetPassword: vi.fn(() => of({ temporaryPassword: 'temporary' })),
      deleteUser: vi.fn(() => of(void 0)),
    };
    const confirmation = { confirm: vi.fn(() => of(true)) };
    TestBed.configureTestingModule({
      imports: [UsersComponent],
      providers: [
        { provide: UsersApiService, useValue: api },
        { provide: MatDialog, useValue: { open: vi.fn() } },
        { provide: MatSnackBar, useValue: { open: vi.fn() } },
        { provide: ConfirmationService, useValue: confirmation },
      ],
    });

    const fixture = TestBed.createComponent(UsersComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.lastActiveAdministratorId()).toBe(5);
    component.removeUser(activeAdmin);
    expect(confirmation.confirm).not.toHaveBeenCalled();
    expect(api.deleteUser).not.toHaveBeenCalled();
    fixture.destroy();
  });

  it('recarrega a lista e mantém a mensagem ao receber conflito na atualização', () => {
    const conflictMessage = 'O ambiente deve possuir pelo menos um administrador ativo.';
    const api = {
      users: vi.fn().mockReturnValueOnce(of([user])).mockReturnValueOnce(of([user])),
      createUser: vi.fn(() => of({ user, temporaryPassword: 'temporary' })),
      updateUser: vi.fn(() => throwError(() => ({ status: 409, error: { code: 'LAST_ACTIVE_ADMIN', message: conflictMessage } }))),
      resetPassword: vi.fn(() => of({ temporaryPassword: 'temporary' })),
      deleteUser: vi.fn(() => of(void 0)),
    };
    TestBed.configureTestingModule({
      imports: [UsersComponent],
      providers: [
        { provide: UsersApiService, useValue: api },
        { provide: MatDialog, useValue: { open: vi.fn() } },
        { provide: MatSnackBar, useValue: { open: vi.fn() } },
        { provide: ConfirmationService, useValue: { confirm: vi.fn(() => of(false)) } },
      ],
    });

    const fixture = TestBed.createComponent(UsersComponent);
    const component = fixture.componentInstance;
    component.editUser(user);
    component.save({ name: 'Alterado' });

    expect(api.users).toHaveBeenCalledTimes(2);
    expect(component.items()).toEqual([user]);
    expect(component.formError()).toBe(conflictMessage);
    expect(component.formOpen()).toBe(true);
    fixture.destroy();
  });

  it('não recarrega a lista para outro conflito HTTP 409 codificado', () => {
    const conflictMessage = 'Conflito ao processar a operação.';
    const api = {
      users: vi.fn(() => of([user])),
      createUser: vi.fn(() => of({ user, temporaryPassword: 'temporary' })),
      updateUser: vi.fn(() => throwError(() => ({ status: 409, error: { code: 'RESOURCE_CONFLICT', message: conflictMessage } }))),
      resetPassword: vi.fn(() => of({ temporaryPassword: 'temporary' })),
      deleteUser: vi.fn(() => of(void 0)),
    };
    TestBed.configureTestingModule({
      imports: [UsersComponent],
      providers: [
        { provide: UsersApiService, useValue: api },
        { provide: MatDialog, useValue: { open: vi.fn() } },
        { provide: MatSnackBar, useValue: { open: vi.fn() } },
        { provide: ConfirmationService, useValue: { confirm: vi.fn(() => of(false)) } },
      ],
    });

    const fixture = TestBed.createComponent(UsersComponent);
    const component = fixture.componentInstance;
    component.editUser(user);
    component.save({ name: 'Alterado' });

    expect(api.users).toHaveBeenCalledOnce();
    expect(component.formError()).toBe(conflictMessage);
    fixture.destroy();
  });

  it('não interpreta LAST_ACTIVE_ADMIN quando o status não é HTTP 409', () => {
    const api = {
      users: vi.fn(() => of([user])),
      createUser: vi.fn(() => of({ user, temporaryPassword: 'temporary' })),
      updateUser: vi.fn(() => throwError(() => ({
        status: 503,
        error: { code: 'LAST_ACTIVE_ADMIN', message: 'detalhe não confiável' },
      }))),
      resetPassword: vi.fn(() => of({ temporaryPassword: 'temporary' })),
      deleteUser: vi.fn(() => of(void 0)),
    };
    TestBed.configureTestingModule({
      imports: [UsersComponent],
      providers: [
        { provide: UsersApiService, useValue: api },
        { provide: MatDialog, useValue: { open: vi.fn() } },
        { provide: MatSnackBar, useValue: { open: vi.fn() } },
        { provide: ConfirmationService, useValue: { confirm: vi.fn(() => of(false)) } },
      ],
    });

    const fixture = TestBed.createComponent(UsersComponent);
    const component = fixture.componentInstance;
    component.editUser(user);
    component.save({ name: 'Alterado' });

    expect(api.users).toHaveBeenCalledOnce();
    expect(component.formError()).toBe('O serviço está temporariamente indisponível.');
    fixture.destroy();
  });

  it('não recarrega usuários para um código 409 malformado', () => {
    const api = {
      users: vi.fn(() => of([user])),
      createUser: vi.fn(() => of({ user, temporaryPassword: 'temporary' })),
      updateUser: vi.fn(() => throwError(() => ({ status: 409, error: { code: 'invalid-code', message: 'detalhe' } }))),
      resetPassword: vi.fn(() => of({ temporaryPassword: 'temporary' })),
      deleteUser: vi.fn(() => of(void 0)),
    };
    TestBed.configureTestingModule({
      imports: [UsersComponent],
      providers: [
        { provide: UsersApiService, useValue: api },
        { provide: MatDialog, useValue: { open: vi.fn() } },
        { provide: MatSnackBar, useValue: { open: vi.fn() } },
        { provide: ConfirmationService, useValue: { confirm: vi.fn(() => of(false)) } },
      ],
    });

    const fixture = TestBed.createComponent(UsersComponent);
    const component = fixture.componentInstance;
    component.editUser(user);
    component.save({ name: 'Alterado' });

    expect(api.users).toHaveBeenCalledOnce();
    expect(component.formError()).toBe('Conflito ao processar a operação.');
    fixture.destroy();
  });

  it('recarrega a lista e mostra conflito ao excluir usuário', () => {
    const conflictMessage = 'O ambiente deve possuir pelo menos um administrador ativo.';
    const api = {
      users: vi.fn().mockReturnValueOnce(of([user])).mockReturnValueOnce(of([user])),
      createUser: vi.fn(() => of({ user, temporaryPassword: 'temporary' })),
      updateUser: vi.fn(() => of(user)),
      resetPassword: vi.fn(() => of({ temporaryPassword: 'temporary' })),
      deleteUser: vi.fn(() => throwError(() => ({ status: 409, error: { message: conflictMessage } }))),
    };
    TestBed.configureTestingModule({
      imports: [UsersComponent],
      providers: [
        { provide: UsersApiService, useValue: api },
        { provide: MatDialog, useValue: { open: vi.fn() } },
        { provide: MatSnackBar, useValue: { open: vi.fn() } },
        { provide: ConfirmationService, useValue: { confirm: vi.fn(() => of(true)) } },
      ],
    });

    const fixture = TestBed.createComponent(UsersComponent);
    fixture.componentInstance.removeUser(user);

    expect(api.users).toHaveBeenCalledTimes(2);
    expect(fixture.componentInstance.items()).toEqual([user]);
    expect(fixture.componentInstance.error()).toBe(conflictMessage);
    fixture.destroy();
  });
});
