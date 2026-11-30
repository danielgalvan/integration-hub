import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';
import { BehaviorSubject, of, Subject, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthApiService } from '../../../core/auth/auth-api.service';
import { SetupComponent } from './setup.component';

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
        provideRouter([]),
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
      password: 'secret1',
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

  it('ignores a stale environment response and clears secrets when the route environment changes', () => {
    const staleResponse = new Subject<{ available: boolean }>();
    api.setupStatus.mockImplementation((environment: string) =>
      environment === 'cloud' ? staleResponse : of({ available: true }),
    );
    const fixture = createFixture();
    const component = fixture.componentInstance;
    component.form.controls.password.setValue('secret1');
    component.form.controls.setupToken.setValue('s'.repeat(32));

    routeParams.next(convertToParamMap({ environment: 'dev' }));
    staleResponse.next({ available: false });

    expect(api.setupStatus).toHaveBeenNthCalledWith(1, 'cloud');
    expect(api.setupStatus).toHaveBeenNthCalledWith(2, 'dev');
    expect(component.environment()).toBe('dev');
    expect(component.status()).toBe('available');
    expect(component.form.controls.password.value).toBe('');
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
      password: 'secret1',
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
      password: 'secret1',
      setupToken: 's'.repeat(32),
    });
    expect(api.createInitialAdmin.mock.calls[0][0]).not.toHaveProperty('role');
    expect(api.createInitialAdmin.mock.calls[0][0]).not.toHaveProperty('status');
    expect(component.form.controls.password.value).toBe('');
    expect(component.form.controls.setupToken.value).toBe('');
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
      state: { setupUnavailable: true },
    });
    fixture.destroy();
  });

  it('shows submission errors without losing the form values', () => {
    api.createInitialAdmin.mockReturnValue(throwError(() => ({ error: { message: 'Token inválido.' } })));
    const fixture = createFixture();
    const component = fixture.componentInstance;
    fillValidForm(component);

    component.submit();

    expect(component.error()).toBe('Token inválido.');
    expect(component.loading()).toBe(false);
    expect(component.form.controls.password.value).toBe('secret1');
    expect(component.form.controls.setupToken.value).toBe('s'.repeat(32));
    fixture.destroy();
  });
});
