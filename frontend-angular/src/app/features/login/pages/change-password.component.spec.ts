import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { AuthApiService } from '../../../core/auth/auth-api.service';
import { SessionService } from '../../../core/auth/session.service';
import { ChangePasswordComponent } from './change-password.component';

const validPassword = 'senha-longa-e-segura-123';

function configure(api: { changePassword: ReturnType<typeof vi.fn> }, session: object) {
  TestBed.configureTestingModule({
    imports: [ChangePasswordComponent],
    providers: [
      provideRouter([]),
      { provide: AuthApiService, useValue: api },
      { provide: SessionService, useValue: session },
    ],
  });
}

describe('ChangePasswordComponent', () => {
  it('valida a senha, encerra a sessão revogada e retorna ao login', () => {
    const api = { changePassword: vi.fn(() => of(void 0)) };
    const session = { environment: vi.fn(() => 'cloud'), clear: vi.fn() };
    configure(api, session);

    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const fixture = TestBed.createComponent(ChangePasswordComponent);
    const component = fixture.componentInstance;
    component.form.setValue({ password: validPassword, confirmation: validPassword });

    component.submit();

    expect(api.changePassword).toHaveBeenCalledWith(validPassword);
    expect(session.clear).toHaveBeenCalledOnce();
    expect(navigate).toHaveBeenCalledWith(['/login'], {
      queryParams: { environment: 'cloud' },
      state: { passwordChanged: true },
    });
    fixture.destroy();
  });

  it.each([
    { label: 'menos de 15 caracteres', password: 'senha-curta' },
    { label: 'mais de 72 bytes UTF-8', password: '😀'.repeat(19) },
  ])('não envia senha com $label', ({ password }) => {
    const api = { changePassword: vi.fn(() => of(void 0)) };
    configure(api, { environment: vi.fn(() => 'cloud'), clear: vi.fn() });
    const fixture = TestBed.createComponent(ChangePasswordComponent);
    const component = fixture.componentInstance;
    component.form.setValue({ password, confirmation: password });

    component.submit();

    expect(api.changePassword).not.toHaveBeenCalled();
    expect(component.form.controls.password.invalid).toBe(true);
    fixture.destroy();
  });

  it('não envia senhas diferentes e apresenta uma mensagem de erro', () => {
    const api = { changePassword: vi.fn(() => of(void 0)) };
    configure(api, { environment: vi.fn(() => 'cloud'), clear: vi.fn() });
    const fixture = TestBed.createComponent(ChangePasswordComponent);
    const component = fixture.componentInstance;
    component.form.setValue({ password: validPassword, confirmation: 'outra-senha-longa-123' });

    component.submit();

    expect(api.changePassword).not.toHaveBeenCalled();
    expect(component.error()).toBe('As senhas não conferem.');
    fixture.destroy();
  });
});
