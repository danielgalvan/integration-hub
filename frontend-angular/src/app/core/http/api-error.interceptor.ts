import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { normalizeApiError } from './api-error';

export const apiErrorInterceptor: HttpInterceptorFn = (request, next) => next(request).pipe(
  catchError(error => {
    if (!(error instanceof HttpErrorResponse)) return throwError(() => error);
    return throwError(() => new HttpErrorResponse({
      error: normalizeApiError(error),
      headers: error.headers,
      status: error.status,
      statusText: error.statusText,
      url: error.url ?? undefined,
    }));
  }),
);