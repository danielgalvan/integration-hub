import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthUser, Environment, LoginResponse } from '../models/auth.models';
import { InitialAdminRequest, InitialSetupStatus } from '../models/setup.models';
import { SKIP_AUTH, SKIP_AUTH_REDIRECT } from './auth.interceptor';

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  private readonly http = inject(HttpClient);

  environments(): Observable<Environment[]> {
    return this.http.get<Environment[]>('/api/environments');
  }

  login(username: string, password: string, environment: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('/api/auth/login', { username, password, environment });
  }

  me(): Observable<AuthUser> {
    return this.http.get<AuthUser>('/api/auth/me');
  }

  changePassword(newPassword: string): Observable<void> {
    return this.http.put<void>('/api/auth/password', { newPassword });
  }

  setupStatus(environment: string): Observable<InitialSetupStatus> {
    const query = new URLSearchParams({ environment });
    return this.http.get<InitialSetupStatus>(
      `/api/setup/status?${query.toString()}`,
      { context: this.anonymousSetupContext() },
    );
  }

  createInitialAdmin(request: InitialAdminRequest): Observable<void> {
    return this.http.post<void>(
      '/api/setup/admin',
      request,
      { context: this.anonymousSetupContext() },
    );
  }

  private anonymousSetupContext(): HttpContext {
    return new HttpContext()
      .set(SKIP_AUTH, true)
      .set(SKIP_AUTH_REDIRECT, true);
  }
}
