import { HttpErrorResponse, HttpRequest } from '@angular/common/http';
import { catchError, firstValueFrom, of, throwError } from 'rxjs';
import { describe, expect, it } from 'vitest';
import { apiErrorInterceptor } from './api-error.interceptor';
import { normalizeApiError } from './api-error';

describe('apiErrorInterceptor', () => {
  it.each([
    [400, 'VALIDATION_ERROR'],
    [401, 'INVALID_CREDENTIALS'],
    [403, 'ACCESS_DENIED'],
    [404, 'RESOURCE_NOT_FOUND'],
    [409, 'LAST_ACTIVE_ADMIN'],
    [500, 'INTERNAL_ERROR'],
    [503, 'DATABASE_UNAVAILABLE'],
  ])('preserva status, código, mensagem e erros de campo para HTTP %s', (status, code) => {
    const original = new HttpErrorResponse({
      status,
      statusText: 'HTTP Error',
      url: '/api/resource',
      error: {
        timestamp: '2026-12-06T20:00:00',
        status,
        error: 'HTTP Error',
        code,
        message: 'Mensagem segura da API.',
        path: '/api/resource',
        fieldErrors: [{ field: 'name', message: 'Nome inválido.', rejectedValue: 'secret' }],
      },
    });

    expect(normalizeApiError(original)).toEqual({
      timestamp: '2026-12-06T20:00:00',
      status,
      error: 'HTTP Error',
      code,
      message: 'Mensagem segura da API.',
      path: '/api/resource',
      fieldErrors: [{ field: 'name', message: 'Nome inválido.' }],
    });
  });

  it('mantém compatibilidade com respostas antigas sem código', () => {
    const response = normalizeApiError(new HttpErrorResponse({
      status: 409,
      statusText: 'Conflict',
      error: { message: 'Conflito legado.' },
    }));

    expect(response).toMatchObject({
      status: 409,
      error: 'Conflict',
      message: 'Conflito legado.',
    });
    expect(response).not.toHaveProperty('code');
  });

  it('usa mensagem segura para resposta antiga 500 com conteúdo técnico', () => {
    const response = normalizeApiError(new HttpErrorResponse({
      status: 500,
      statusText: 'Internal Server Error',
      error: { error: 'SQLException', message: 'ORA-12345: senha secreta' },
    }));

    expect(response).toMatchObject({
      status: 500,
      error: 'Internal Server Error',
      message: 'Erro interno do servidor.',
    });
    expect(JSON.stringify(response)).not.toContain('ORA-12345');
    expect(JSON.stringify(response)).not.toContain('senha secreta');
  });

  it('normaliza corpo não JSON sem expor o conteúdo recebido', () => {
    const response = normalizeApiError(new HttpErrorResponse({
      status: 400,
      statusText: 'Bad Request',
      error: 'conteúdo privado',
    }));

    expect(response).toMatchObject({
      status: 400,
      message: 'Não foi possível concluir a requisição.',
    });
    expect(JSON.stringify(response)).not.toContain('conteúdo privado');
  });

  it('normaliza falhas de comunicação', () => {
    const response = normalizeApiError(new HttpErrorResponse({
      status: 0,
      statusText: 'Unknown Error',
      error: new ProgressEvent('error'),
    }));

    expect(response).toMatchObject({
      status: 0,
      code: 'NETWORK_ERROR',
      message: 'Não foi possível conectar ao servidor.',
    });
  });

  it('republica HttpErrorResponse com corpo seguro e preserva o status', async () => {
    const original = new HttpErrorResponse({
      status: 503,
      statusText: 'Service Unavailable',
      url: '/api/resource',
      error: { code: 'DATABASE_UNAVAILABLE', message: 'Ambiente indisponível.' },
    });
    const request = new HttpRequest('GET', '/api/resource');

    const result = await firstValueFrom(
      apiErrorInterceptor(request, () => throwError(() => original)).pipe(
        catchError(error => of(error)),
      ),
    );

    expect(result).toBeInstanceOf(HttpErrorResponse);
    expect(result.status).toBe(503);
    expect(result.url).toBe('/api/resource');
    expect(result.error).toMatchObject({
      code: 'DATABASE_UNAVAILABLE',
      message: 'Ambiente indisponível.',
    });
  });
});