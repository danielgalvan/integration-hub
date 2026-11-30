import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { SKIP_AUTH } from './auth.interceptor';
import { AuthApiService } from './auth-api.service';

describe('AuthApiService', () => {
  let api: AuthApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    api = TestBed.inject(AuthApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads available environments', () => {
    api.environments().subscribe();
    const request = http.expectOne('/api/environments');
    expect(request.request.method).toBe('GET');
    request.flush([{ id: 'cloud', name: 'Oracle Cloud' }]);
  });

  it('sends username, password, and selected environment to login', () => {
    api.login('admin', 'secret', 'cloud').subscribe();
    const request = http.expectOne('/api/auth/login');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ username: 'admin', password: 'secret', environment: 'cloud' });
    request.flush({ token: 'jwt', tokenType: 'Bearer', expiresIn: 3600, passwordChangeRequired: false });
  });

  it('loads the authenticated user', () => {
    api.me().subscribe();
    const request = http.expectOne('/api/auth/me');
    expect(request.request.method).toBe('GET');
    request.flush({ id: 1, username: 'admin', name: 'Administrador', role: 'A' });
  });

  it('sends the new password to the password endpoint', () => {
    api.changePassword('new-secret').subscribe();
    const request = http.expectOne('/api/auth/password');
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({ newPassword: 'new-secret' });
    request.flush(null);
  });

  it('checks setup status with the selected environment and no authentication', () => {
    api.setupStatus('cloud').subscribe();
    const request = http.expectOne('/api/setup/status?environment=cloud');
    expect(request.request.method).toBe('GET');
    expect(request.request.context.get(SKIP_AUTH)).toBe(true);
    request.flush({ available: true });
  });

  it('sends only setup form fields without role or status', () => {
    const body = {
      environment: 'cloud',
      username: 'admin',
      name: 'Administrador',
      email: '',
      password: 'secret-password',
      setupToken: 'setup-secret',
    };
    api.createInitialAdmin(body).subscribe();
    const request = http.expectOne('/api/setup/admin');
    expect(request.request.method).toBe('POST');
    expect(request.request.context.get(SKIP_AUTH)).toBe(true);
    expect(request.request.body).toEqual(body);
    expect(request.request.body).not.toHaveProperty('role');
    expect(request.request.body).not.toHaveProperty('status');
    request.flush(null, { status: 201, statusText: 'Created' });
  });
});
