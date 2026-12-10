import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthApiService } from './core/auth/auth-api.service';
import { LoginComponent } from './features/login/pages/login.component';
import { SetupComponent } from './features/login/pages/setup.component';
import { routes } from './app.routes';
import { RouterTestingHarness } from '@angular/router/testing';

describe('navegação e títulos do setup', () => {
  let api: {
    environments: ReturnType<typeof vi.fn>;
    setupStatus: ReturnType<typeof vi.fn>;
    createInitialAdmin: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    api = {
      environments: vi.fn(() => of([{ id: 'cloud', name: 'Oracle Cloud' }])),
      setupStatus: vi.fn(() => of({ available: true })),
      createInitialAdmin: vi.fn(() => of(undefined)),
    };
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        { provide: AuthApiService, useValue: api },
      ],
    });
  });

  it('abre diretamente a rota setup, revalida o ambiente e atualiza o título', async () => {
    const harness = await RouterTestingHarness.create();

    const setup = await harness.navigateByUrl('/setup?environment=cloud', SetupComponent);

    expect(api.setupStatus).toHaveBeenCalledWith('cloud');
    expect(setup.status()).toBe('available');
    expect(document.title).toBe('Configuração inicial | Integration Hub');
  });

  it('retorna ao login após criação e conflito, preservando o ambiente e título correspondente', async () => {
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);
    let setup = await harness.navigateByUrl('/setup?environment=cloud', SetupComponent);
    setup.form.setValue({
      username: 'admin',
      name: 'Administrador',
      email: '',
      password: 'senha-forte-de-teste-123',
      confirmPassword: 'senha-forte-de-teste-123',
      setupToken: 's'.repeat(32),
    });

    setup.submit();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(router.url).toBe('/login?environment=cloud');
    expect(document.title).toBe('Login | Integration Hub');
    expect(harness.routeNativeElement?.textContent).toContain(
      'Administrador criado. Agora você já pode entrar com as credenciais definidas.',
    );
    expect(api.setupStatus).toHaveBeenCalledTimes(2);

    api.createInitialAdmin.mockReturnValueOnce(throwError(() => ({ status: 409 })));
    setup = await harness.navigateByUrl('/setup?environment=cloud', SetupComponent);
    setup.form.setValue({
      username: 'admin',
      name: 'Administrador',
      email: '',
      password: 'senha-forte-de-teste-123',
      confirmPassword: 'senha-forte-de-teste-123',
      setupToken: 's'.repeat(32),
    });
    setup.submit();
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(router.url).toBe('/login?environment=cloud');
    expect(document.title).toBe('Login | Integration Hub');
    expect(harness.routeNativeElement?.textContent).toContain(
      'A configuração inicial deste ambiente já foi concluída. Utilize a tela de login para acessar o sistema.',
    );
    expect(harness.routeNativeElement?.textContent).not.toContain('Administrador criado.');
    expect(api.setupStatus).toHaveBeenCalledTimes(4);
    expect(api.environments).toHaveBeenCalledTimes(2);
    expect(harness.routeDebugElement?.componentInstance).toBeInstanceOf(LoginComponent);
  });
});
