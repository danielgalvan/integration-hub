import { TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';
import { BehaviorSubject, of, Subject, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthApiService } from '../../../core/auth/auth-api.service';
import { SetupComponent } from './setup.component';

@Component({ standalone: true, selector: 'ihub-login-route-test-stub', template: '' })
class LoginRouteTestStub {}

describe('SetupComponent', () => {
  let api: {
    setupStatus: ReturnType<typeof vi.fn>;
    createInitialAdmin: ReturnType<typeof vi.fn>;
  };
  let routeParams: BehaviorSubject<ReturnType<typeof convertToParamMap>>;

  beforeEach(() => {
    api = {
      setupStatus: vi.fn(() => of({ available: true })),
      createInitialAdmin: vi.fn(() => of(undefined)),
    };
    routeParams = new BehaviorSubject(convertToParamMap({ environment: 'cloud' }));
    TestBed.configureTestingModule({
      imports: [SetupComponent],
      providers: [
        provideRouter([{ path: 'login', component: LoginRouteTestStub }]),
        { provide: AuthApiService, useValue: api },
        { provide: ActivatedRoute, useValue: { queryParamMap: routeParams.asObservable() } },
      ],
    });
  });

  function createFixture() {
    const fixture = TestBed.createComponent(SetupComponent);
    fixture.detectChanges();
    return fixture;
  }

  function fillValidForm(component: SetupComponent): void {
    component.form.setValue({
      username: ' admin ',
      name: ' Administrador ',
      email: 'admin@example.com',
      password: 'senha-forte-de-teste-123',
      confirmPassword: 'senha-forte-de-teste-123',
      setupToken: 's'.repeat(32),
    });
  }

  it('revalidates setup availability for the environment in the route', () => {
    const fixture = createFixture();

    expect(api.setupStatus).toHaveBeenCalledWith('cloud');
    expect(fixture.componentInstance.status()).toBe('available');
    expect(fixture.nativeElement.querySelector('form')).not.toBeNull();

    fixture.destroy();
  });

  it('exige confirmação e revalida igualdade quando qualquer senha muda', () => {
    const fixture = createFixture();
    const component = fixture.componentInstance;
    fillValidForm(component);

    expect(component.form.controls.confirmPassword.valid).toBe(true);
    expect(component.form.hasError('passwordMismatch')).toBe(false);

    component.form.controls.password.setValue('senha-b');
    expect(component.form.hasError('passwordMismatch')).toBe(true);
    component.form.controls.confirmPassword.setValue('senha-b');
    expect(component.form.hasError('passwordMismatch')).toBe(false);

    component.form.controls.confirmPassword.setValue('senha-divergente');
    expect(component.form.hasError('passwordMismatch')).toBe(true);
    component.submit();
    expect(api.createInitialAdmin).not.toHaveBeenCalled();
    fixture.destroy();
  });

  it('valida a política de senha mínima e o limite de bytes UTF-8', () => {
    const fixture = createFixture();
    const password = fixture.componentInstance.form.controls.password;

    password.setValue('a'.repeat(14));
    expect(password.hasError('passwordTooShort')).toBe(true);
    password.setValue('😀'.repeat(19));
    expect(password.hasError('passwordTooLong')).toBe(true);
    password.setValue('senha-forte-de-teste-123');
    expect(password.valid).toBe(true);
    fixture.destroy();
  });

  it('valida a confirmação como obrigatória e compara sem remover espaços', () => {
    const fixture = createFixture();
    const component = fixture.componentInstance;
    fillValidForm(component);
    component.form.controls.confirmPassword.setValue('');
    expect(component.form.controls.confirmPassword.hasError('required')).toBe(true);

    component.form.controls.confirmPassword.setValue('senha-forte-de-teste-123 ');
    expect(component.form.hasError('passwordMismatch')).toBe(true);
    component.form.controls.confirmPassword.markAsTouched();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('As senhas informadas não coincidem.');
    fixture.destroy();
  });

  it('mantém senhas e token ocultos e alterna cada campo independentemente', () => {
    const fixture = createFixture();
    const component = fixture.componentInstance;
    fillValidForm(component);
    fixture.detectChanges();
    const password = fixture.nativeElement.querySelector('#setup-password') as HTMLInputElement;
    const confirmation = fixture.nativeElement.querySelector('#setup-confirm-password') as HTMLInputElement;
    const token = fixture.nativeElement.querySelector('input[name="ihub-setup-token"]') as HTMLInputElement;

    expect(password.type).toBe('password');
    expect(confirmation.type).toBe('password');
    expect(token.type).toBe('password');

    fixture.nativeElement.querySelector('[aria-label="Mostrar senha"]').click();
    fixture.detectChanges();
    expect(password.type).toBe('text');
    expect(password.value).toBe('senha-forte-de-teste-123');
    expect(confirmation.type).toBe('password');

    fixture.nativeElement.querySelector('[aria-label="Mostrar confirmação de senha"]').click();
    fixture.detectChanges();
    expect(confirmation.type).toBe('text');
    expect(confirmation.value).toBe('senha-forte-de-teste-123');
    expect(api.createInitialAdmin).not.toHaveBeenCalled();
    fixture.destroy();
  });

  it('valida token obrigatório e limites de 32 a 512 caracteres', () => {
    const fixture = createFixture();
    const component = fixture.componentInstance;
    fillValidForm(component);

    component.form.controls.setupToken.setValue('');
    expect(component.form.controls.setupToken.hasError('required')).toBe(true);
    component.form.controls.setupToken.setValue('x'.repeat(31));
    expect(component.form.controls.setupToken.hasError('minlength')).toBe(true);
    component.form.controls.setupToken.setValue('x'.repeat(32));
    expect(component.form.controls.setupToken.valid).toBe(true);
    component.form.controls.setupToken.setValue('x'.repeat(512));
    expect(component.form.controls.setupToken.valid).toBe(true);
    component.form.controls.setupToken.setValue('x'.repeat(513));
    expect(component.form.controls.setupToken.hasError('maxlength')).toBe(true);
    fixture.destroy();
  });

  it('envia o valor exato do token e não inclui a confirmação no payload', () => {
    const fixture = createFixture();
    const component = fixture.componentInstance;
    const token = ` ${'x'.repeat(30)} `;
    fillValidForm(component);
    component.form.controls.setupToken.setValue(token);

    component.submit();

    expect(api.createInitialAdmin).toHaveBeenCalledWith(expect.objectContaining({ setupToken: token }));
    expect(api.createInitialAdmin.mock.calls[0][0]).not.toHaveProperty('confirmPassword');
    fixture.destroy();
  });

  it('ignores a stale environment response and clears secrets when the route environment changes', () => {
    const staleResponse = new Subject<{ available: boolean }>();
    api.setupStatus.mockImplementation((environment: string) =>
      environment === 'cloud' ? staleResponse : of({ available: true }),
    );
    const fixture = createFixture();
    const component = fixture.componentInstance;
    component.form.controls.password.setValue('senha-forte-de-teste-123');
    component.form.controls.confirmPassword.setValue('senha-forte-de-teste-123');
    component.form.controls.setupToken.setValue('s'.repeat(32));

    routeParams.next(convertToParamMap({ environment: 'dev' }));
    staleResponse.next({ available: false });

    expect(api.setupStatus).toHaveBeenNthCalledWith(1, 'cloud');
    expect(api.setupStatus).toHaveBeenNthCalledWith(2, 'dev');
    expect(component.environment()).toBe('dev');
    expect(component.status()).toBe('available');
    expect(component.form.controls.password.value).toBe('');
    expect(component.form.controls.confirmPassword.value).toBe('');
    expect(component.form.controls.setupToken.value).toBe('');
    fixture.destroy();
  });

  it('redirects to login when setup is already unavailable', () => {
    api.setupStatus.mockReturnValue(of({ available: false }));
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const fixture = createFixture();

    expect(fixture.componentInstance.status()).toBe('unavailable');
    expect(navigate).toHaveBeenCalledWith(['/login'], {
      queryParams: { environment: 'cloud' },
      state: { setupUnavailable: true },
    });

    fixture.destroy();
  });

  it('keeps status check failures distinct and retries the selected environment', () => {
    api.setupStatus
      .mockReturnValueOnce(throwError(() => new Error('offline')))
      .mockReturnValueOnce(of({ available: true }));
    const fixture = createFixture();
    const component = fixture.componentInstance;

    expect(component.status()).toBe('error');
    expect(fixture.nativeElement.textContent).toContain('Não foi possível verificar o estado da instalação');

    component.retry();

    expect(api.setupStatus).toHaveBeenCalledTimes(2);
    expect(api.setupStatus).toHaveBeenLastCalledWith('cloud');
    expect(component.status()).toBe('available');
    fixture.destroy();
  });

  it('does not submit incomplete or whitespace-only required values', () => {
    const fixture = createFixture();
    const component = fixture.componentInstance;
    component.form.setValue({
      username: '   ',
      name: 'Administrador',
      email: '',
      password: 'senha-forte-de-teste-123',
      confirmPassword: 'senha-forte-de-teste-123',
      setupToken: 's'.repeat(32),
    });

    component.submit();

    expect(api.createInitialAdmin).not.toHaveBeenCalled();
    expect(component.form.controls.username.touched).toBe(true);
    fixture.destroy();
  });

  it('creates only the first-admin fields, clears secrets, and returns to login', () => {
    const fixture = createFixture();
    const component = fixture.componentInstance;
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    fillValidForm(component);

    component.submit();

    expect(api.createInitialAdmin).toHaveBeenCalledWith({
      environment: 'cloud',
      username: 'admin',
      name: 'Administrador',
      email: 'admin@example.com',
      password: 'senha-forte-de-teste-123',
      setupToken: 's'.repeat(32),
    });
    expect(api.createInitialAdmin.mock.calls[0][0]).not.toHaveProperty('role');
    expect(api.createInitialAdmin.mock.calls[0][0]).not.toHaveProperty('status');
    expect(api.createInitialAdmin.mock.calls[0][0]).not.toHaveProperty('confirmPassword');
    expect(component.form.controls.password.value).toBe('');
    expect(component.form.controls.confirmPassword.value).toBe('');
    expect(component.form.controls.setupToken.value).toBe('');
    expect(component.showPassword()).toBe(false);
    expect(component.showConfirmPassword()).toBe(false);
    expect(navigate).toHaveBeenCalledWith(['/login'], {
      queryParams: { environment: 'cloud' },
      state: { setupSuccess: true },
    });

    fixture.destroy();
  });

  it('returns to login and clears secrets if another request completes setup first', () => {
    api.createInitialAdmin.mockReturnValue(throwError(() => ({ status: 409 })));
    const fixture = createFixture();
    const component = fixture.componentInstance;
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    fillValidForm(component);

    component.submit();

    expect(component.form.controls.password.value).toBe('');
    expect(component.form.controls.setupToken.value).toBe('');
    expect(navigate).toHaveBeenCalledWith(['/login'], {
      queryParams: { environment: 'cloud' },
      state: { setupConflict: true },
    });
    fixture.destroy();
  });

  it('não trata código de conflito malformado como resposta legada de setup', () => {
    api.createInitialAdmin.mockReturnValue(throwError(() => ({
      status: 409,
      error: { code: 'invalid-code', message: 'detalhe não confiável' },
    })));
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const fixture = createFixture();
    const component = fixture.componentInstance;
    fillValidForm(component);

    component.submit();

    expect(navigate).not.toHaveBeenCalled();
    expect(component.form.controls.password.value).toBe('senha-forte-de-teste-123');
    fixture.destroy();
  });

  it('redireciona quando o erro informa SETUP_ALREADY_COMPLETED', () => {
    api.createInitialAdmin.mockReturnValue(throwError(() => ({
      status: 409,
      error: { code: 'SETUP_ALREADY_COMPLETED', message: 'Setup já concluído.' },
    })));
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const fixture = createFixture();
    const component = fixture.componentInstance;
    fillValidForm(component);

    component.submit();

    expect(navigate).toHaveBeenCalledWith(['/login'], {
      queryParams: { environment: 'cloud' },
      state: { setupConflict: true },
    });
    expect(component.form.controls.password.value).toBe('');
    expect(component.form.controls.setupToken.value).toBe('');
    fixture.destroy();
  });

  it('não interpreta SETUP_ALREADY_COMPLETED quando o status não é HTTP 409', () => {
    api.createInitialAdmin.mockReturnValue(throwError(() => ({
      status: 503,
      error: { code: 'SETUP_ALREADY_COMPLETED', message: 'detalhe não confiável' },
    })));
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const fixture = createFixture();
    const component = fixture.componentInstance;
    fillValidForm(component);

    component.submit();

    expect(navigate).not.toHaveBeenCalled();
    expect(component.form.controls.password.value).not.toBe('');
    expect(component.form.controls.setupToken.value).not.toBe('');
    expect(component.error()).toBe('Não foi possível concluir a configuração inicial. Tente novamente.');
    fixture.destroy();
  });

  it('mantém no formulário um HTTP 409 com outro código de negócio', () => {
    const conflictMessage = 'Conflito ao processar a operação.';
    api.createInitialAdmin.mockReturnValue(throwError(() => ({
      status: 409,
      error: { code: 'RESOURCE_CONFLICT', message: conflictMessage },
    })));
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const fixture = createFixture();
    const component = fixture.componentInstance;
    fillValidForm(component);

    component.submit();

    expect(navigate).not.toHaveBeenCalled();
    expect(component.error()).toBe(conflictMessage);
    expect(component.form.controls.password.value).toBe('senha-forte-de-teste-123');
    expect(component.form.controls.setupToken.value).toBe('s'.repeat(32));
    fixture.destroy();
  });

  it('shows submission errors without losing the form values', () => {
    api.createInitialAdmin.mockReturnValue(throwError(() => ({
      status: 400,
      error: { message: 'Token inválido.' },
    })));
    const fixture = createFixture();
    const component = fixture.componentInstance;
    fillValidForm(component);

    component.submit();

    expect(component.error()).toBe('Token inválido.');
    expect(component.loading()).toBe(false);
    expect(component.form.controls.password.value).toBe('senha-forte-de-teste-123');
    expect(component.form.controls.confirmPassword.value).toBe('senha-forte-de-teste-123');
    expect(component.form.controls.setupToken.value).toBe('s'.repeat(32));
    fixture.destroy();
  });

  it('mantém erros 403 corrigíveis, sanitiza erros 500 e encerra loading', () => {
    const fixture = createFixture();
    const component = fixture.componentInstance;
    fillValidForm(component);
    api.createInitialAdmin.mockReturnValueOnce(throwError(() => ({
      status: 403,
      error: { message: 'mensagem sensível' },
    })));

    component.submit();
    expect(component.error()).toBe('A configuração inicial não foi autorizada. Verifique o token configurado.');
    expect(component.loading()).toBe(false);
    expect(component.form.controls.setupToken.value).toBe('s'.repeat(32));

    api.createInitialAdmin.mockReturnValueOnce(throwError(() => ({
      status: 500,
      error: { message: 'stack trace privado' },
    })));
    component.submit();
    expect(component.error()).toBe('Não foi possível concluir a configuração inicial. Tente novamente.');
    expect(component.error()).not.toContain('stack trace');
    expect(component.loading()).toBe(false);
    fixture.destroy();
  });

  it('impede submissões duplicadas durante o processamento', () => {
    const pending = new Subject<void>();
    api.createInitialAdmin.mockReturnValue(pending);
    const fixture = createFixture();
    const component = fixture.componentInstance;
    fillValidForm(component);

    component.submit();
    component.submit();

    expect(api.createInitialAdmin).toHaveBeenCalledTimes(1);
    expect(component.loading()).toBe(true);
    pending.next();
    expect(component.loading()).toBe(false);
    fixture.destroy();
  });

  it('usa o ambiente da requisição ao retornar após um conflito', () => {
    const pending = new Subject<void>();
    api.createInitialAdmin.mockReturnValue(pending);
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const fixture = createFixture();
    const component = fixture.componentInstance;
    fillValidForm(component);

    component.submit();
    routeParams.next(convertToParamMap({ environment: 'dev' }));
    pending.error({ status: 409 });

    expect(navigate).toHaveBeenCalledWith(['/login'], {
      queryParams: { environment: 'cloud' },
      state: { setupConflict: true },
    });
    expect(component.form.controls.confirmPassword.value).toBe('');
    fixture.destroy();
  });
});
