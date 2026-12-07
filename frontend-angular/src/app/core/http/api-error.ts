import { HttpErrorResponse } from '@angular/common/http';
import { ApiErrorResponse, ApiFieldError } from '../models/api-error.models';

const DEFAULT_REQUEST_ERROR = 'Não foi possível concluir a requisição.';
const DEFAULT_SERVER_ERROR = 'Erro interno do servidor.';
const DEFAULT_NETWORK_ERROR = 'Não foi possível conectar ao servidor.';

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;
}

function safeFieldErrors(value: unknown): ApiFieldError[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const errors = value.flatMap(item => {
    const fieldError = asRecord(item);
    if (
      typeof fieldError?.['field'] !== 'string'
      || typeof fieldError['message'] !== 'string'
    ) return [];
    return [{ field: fieldError['field'], message: fieldError['message'] }];
  });
  return errors.length ? errors : undefined;
}

export function getApiErrorPayload(error: unknown): ApiErrorResponse | null {
  const outer = asRecord(error);
  const body = asRecord(outer?.['error']);
  if (!body) return null;

  const status = typeof outer?.['status'] === 'number'
    ? outer['status']
    : typeof body['status'] === 'number'
      ? body['status']
      : 0;
  const payload: ApiErrorResponse = {
    status,
    error: typeof body['error'] === 'string' ? body['error'] : '',
    message: typeof body['message'] === 'string' ? body['message'] : '',
  };
  if (typeof body['timestamp'] === 'string') payload.timestamp = body['timestamp'];
  if (typeof body['path'] === 'string') payload.path = body['path'];
  if (typeof body['code'] === 'string' && body['code'].trim()) payload.code = body['code'];
  const fieldErrors = safeFieldErrors(body['fieldErrors']);
  if (fieldErrors) payload.fieldErrors = fieldErrors;
  return payload;
}

export function normalizeApiError(error: HttpErrorResponse): ApiErrorResponse {
  const body = asRecord(error.error) ?? {};
  const code = error.status === 0
    ? 'NETWORK_ERROR'
    : typeof body['code'] === 'string' && body['code'].trim()
      ? body['code']
      : undefined;
  const message = error.status === 0
    ? DEFAULT_NETWORK_ERROR
    : typeof body['message'] === 'string'
        && body['message'].trim()
        && (error.status < 500 || Boolean(code))
      ? body['message']
      : error.status >= 500
        ? DEFAULT_SERVER_ERROR
        : DEFAULT_REQUEST_ERROR;
  const errorName = error.status >= 500 && !code
    ? 'Internal Server Error'
    : typeof body['error'] === 'string'
      ? body['error']
      : error.statusText || 'Request Error';

  const payload: ApiErrorResponse = {
    status: error.status,
    error: errorName,
    message,
  };
  if (error.status === 0) {
    payload.code = 'NETWORK_ERROR';
  } else if (code) {
    payload.code = code;
  }
  if (typeof body['timestamp'] === 'string') payload.timestamp = body['timestamp'];
  if (typeof body['path'] === 'string') payload.path = body['path'];
  const fieldErrors = safeFieldErrors(body['fieldErrors']);
  if (fieldErrors) payload.fieldErrors = fieldErrors;
  return payload;
}