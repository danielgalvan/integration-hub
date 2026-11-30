import { HttpContextToken, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { SessionService } from './session.service';

export const SKIP_AUTH_REDIRECT = new HttpContextToken<boolean>(() => false);
export const SKIP_AUTH = new HttpContextToken<boolean>(() => false);

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const session = inject(SessionService);
  const router = inject(Router);
  const token = session.token();
  const skipAuth = request.context.get(SKIP_AUTH);
  const authenticatedRequest = token && !skipAuth
    ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : request;

  return next(authenticatedRequest).pipe(
    catchError(error => {
      const shouldRedirectToLogin =
        error.status === 401
        && !request.url.endsWith('/api/auth/login')
        && !request.context.get(SKIP_AUTH_REDIRECT)
        && !skipAuth;

      if (shouldRedirectToLogin) {
        session.clear();
        void router.navigateByUrl('/login');
      }

      return throwError(() => error);
    }),
  );
};
