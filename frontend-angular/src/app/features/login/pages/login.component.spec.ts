import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of, Subject, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthApiService } from '../../../core/auth/auth-api.service';
import { SessionService } from '../../../core/auth/session.service';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let api: {
    environments: ReturnType<typeof vi.fn>;
    login: ReturnType<typeof vi.fn>;
    setupStatus: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    sessionStorage.clear();
    api = {
      environments: vi.fn(() => of([{ id: 'cloud', name: 'Cloud' }])),
      login: vi.fn(() => of({ token: 'signed-token', tokenType: 'Bearer', expiresIn: 3600, passwordChangeRequired: false })),
      setupStatus: vi.fn(() => of({ available: false })),
    };
    TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        { provide: AuthApiService, useValue: api },
        provideRouter([]),
      ],
    });
  });

  it('loads environments and signs in with the selected environment', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    component.form.setValue({ environment: 'cloud', username: ' daniel ', password: 'secret' });
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    component.submit();

    expect(api.environments).toHaveBeenCalledOnce();
    expect(api.login).toHaveBeenCalledWith('daniel', 'secret', 'cloud');
    expect(TestBed.inject(SessionService).token()).toBe('signed-token');
    expect(navigate).toHaveBeenCalledWith('/integrations');
    fixture.destroy();
  });

  it('checks setup availability for the selected environment', () => {
    api.setupStatus.mockReturnValue(of({ available: true }));
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();

    expect(api.setupStatus).toHaveBeenCalledWith('cloud');
    expect(fixture.componentInstance.setupAvailability()).toBe('available');
    expect(fixture.nativeElement.querySelector('.setup-link')).not.toBeNull();
    fixture.destroy();
  });

  it('does not offer setup when the database already has users', () => {
    api.setupStatus.mockReturnValue(of({ available: false }));
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();

    expect(fixture.componentInstance.setupAvailability()).toBe('unavailable');
    expect(fixture.nativeElement.querySelector('.setup-link')).toBeNull();
    fixture.destroy();
  });

  it('shows a verification error rather than treating a failed request as empty', () => {
    api.setupStatus.mockReturnValue(throwError(() => new Error('offline')));
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();

    expect(fixture.componentInstance.setupAvailability()).toBe('error');
    expect(fixture.nativeElement.textContent).toContain('Não foi possível verificar');
    fixture.destroy();
  });

  it('switches to the newer environment check and ignores older responses', () => {
    const firstStatus = new Subject<{ available: boolean }>();
    api.environments.mockReturnValue(of([
      { id: 'dev', name: 'Desenvolvimento' },
      { id: 'cloud', name: 'Cloud' },
    ]));
    api.setupStatus.mockImplementation((environment: string) =>
      environment === 'dev' ? firstStatus : of({ available: false }),
    );
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;

    component.form.controls.environment.setValue('cloud');
    firstStatus.next({ available: true });

    expect(component.setupAvailability()).toBe('unavailable');
    expect(api.setupStatus).toHaveBeenCalledWith('cloud');
    fixture.destroy();
  });

  it('enables environment selection after loading and keeps it disabled when none are available', () => {
    const environments = new Subject<{ id: string; name: string }[]>();
    api.environments.mockReturnValue(environments);
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;

    expect(component.form.controls.environment.disabled).toBe(true);

    environments.next([{ id: 'cloud', name: 'Cloud' }]);

    expect(component.form.controls.environment.enabled).toBe(true);
    expect(component.form.controls.environment.value).toBe('cloud');

    fixture.destroy();

    const emptyEnvironments = new Subject<{ id: string; name: string }[]>();
    api.environments.mockReturnValue(emptyEnvironments);
    const emptyFixture = TestBed.createComponent(LoginComponent);
    emptyFixture.detectChanges();
    emptyEnvironments.next([]);

    expect(emptyFixture.componentInstance.form.controls.environment.disabled).toBe(true);
    expect(emptyFixture.componentInstance.error()).toBe('Nenhum ambiente está disponível para acesso.');
    emptyFixture.destroy();
  });

  it('informa que uma senha alterada exige novo login', () => {
    const router = TestBed.inject(Router);
    vi.spyOn(router, 'getCurrentNavigation').mockReturnValue({
      extras: { state: { passwordChanged: true } },
    } as never);
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Senha alterada. Entre novamente com a nova senha.');
    fixture.destroy();
  });

  it('shows a compact login form with environment after username and password', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();

    const labels = Array.from(
      fixture.nativeElement.querySelectorAll('mat-label'),
      (label: Element) => label.textContent?.trim(),
    );
    const submitButton = fixture.nativeElement.querySelector('button[type="submit"]');

    expect(labels).toEqual(['Usuário', 'Senha', 'Ambiente']);
    expect(fixture.nativeElement.querySelector('.login-intro')).toBeNull();
    expect(submitButton?.textContent?.trim()).toBe('Entrar');
    fixture.destroy();
  });

  it('does not send incomplete credentials and displays login errors', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    component.submit();
    expect(api.login).not.toHaveBeenCalled();
    expect(component.form.controls.username.touched).toBe(true);

    api.login.mockReturnValueOnce(throwError(() => ({ error: { message: 'Credenciais inválidas' } })));
    component.form.setValue({ environment: 'cloud', username: 'daniel', password: 'wrong' });
    component.submit();

    expect(component.error()).toBe('Credenciais inválidas');
    expect(component.loading()).toBe(false);
    fixture.destroy();
  });
});
