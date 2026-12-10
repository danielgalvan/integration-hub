import { HttpErrorResponse, HttpHeaders, HttpRequest } from '@angular/common/http';
import { catchError, firstValueFrom, of, throwError } from 'rxjs';
import { describe, expect, it } from 'vitest';
import { apiErrorInterceptor } from './api-error.interceptor';
import { getApiErrorPayload, normalizeApiError } from './api-error';

describe('normalização de erros da API', () => {
  it.each([
    { status: 400, code: 'VALIDATION_ERROR', message: 'Existem dados inválidos na requisição.' },
    { status: 401, code: 'INVALID_CREDENTIALS', message: 'Usuário ou senha inválidos' },
    { status: 403, code: 'ACCESS_DENIED', message: 'Acesso não autorizado.' },
    { status: 404, code: 'RESOURCE_NOT_FOUND', message: 'Recurso não encontrado.' },
    { status: 405, code: 'METHOD_NOT_ALLOWED', message: 'Método HTTP não permitido.' },
    { status: 409, code: 'RESOURCE_CONFLICT', message: 'Conflito ao processar a operação.' },
    { status: 415, code: 'UNSUPPORTED_MEDIA_TYPE', message: 'O tipo de conteúdo da requisição não é suportado.' },
    { status: 429, code: 'TOO_MANY_REQUESTS', message: 'Muitas requisições. Tente novamente mais tarde.' },
    { status: 500, code: 'INTERNAL_ERROR', message: 'Erro interno do servidor.' },
    { status: 502, code: 'BAD_GATEWAY', message: 'Não foi possível comunicar com um serviço dependente.' },
    { status: 503, code: 'SERVICE_UNAVAILABLE', message: 'O serviço está temporariamente indisponível.' },
    { status: 504, code: 'GATEWAY_TIMEOUT', message: 'O serviço demorou para responder. Tente novamente.' },
  ])('usa mensagem pública de $code compatível com HTTP $status', ({ status, code, message }) => {
    const response = normalizeApiError(new HttpErrorResponse({
      status,
      statusText: 'Texto não confiável',
      error: {
        timestamp: '2026-12-06T20:00:00',
        status,
        error: 'SQLException com detalhes internos',
        code,
        message: 'ORA-01017: select * from users; password=fake-secret',
        path: '/api/resource',
      },
    }));

    expect(response).toMatchObject({ status, code, message });
    expect(response.error).not.toContain('SQLException');
    expect(JSON.stringify(response)).not.toMatch(/ORA-01017|select \*|password=fake-secret/);
  });

  it.each([
    {
      code: 'DATABASE_UNAVAILABLE',
      message: 'O ambiente selecionado está temporariamente indisponível.',
    },
    {
      code: 'SERVICE_UNAVAILABLE',
      message: 'O serviço está temporariamente indisponível.',
    },
  ])('distingue as mensagens públicas de 503 para $code', ({ code, message }) => {
    const response = normalizeApiError(new HttpErrorResponse({
      status: 503,
      error: { code, message: 'ORA-17866 jdbc:thin wallet details' },
    }));

    expect(response).toMatchObject({ status: 503, code, message });
    expect(response.message).not.toMatch(/ORA|jdbc|wallet/);
  });

  it('preserva a mensagem conhecida de último administrador com código e status correspondentes', () => {
    const response = normalizeApiError(new HttpErrorResponse({
      status: 409,
      error: { code: 'LAST_ACTIVE_ADMIN', message: 'mensagem arbitrária do backend' },
    }));

    expect(response).toMatchObject({
      status: 409,
      code: 'LAST_ACTIVE_ADMIN',
      message: 'Não é possível realizar esta operação. O ambiente deve possuir pelo menos um administrador ativo.',
    });
  });

  it('preserva mensagem legada conhecida de setup sem código', () => {
    const response = normalizeApiError(new HttpErrorResponse({
      status: 409,
      error: { message: 'A configuração inicial já foi concluída.' },
    }));

    expect(response).toMatchObject({ status: 409, message: 'A configuração inicial já foi concluída.' });
    expect(response).not.toHaveProperty('code');
    expect(response.codeProvided).toBe(false);
  });

  it('classifica HTTP 409 sem corpo como legado sem código', () => {
    expect(getApiErrorPayload({ status: 409 })).toMatchObject({
      status: 409,
      codeProvided: false,
      message: 'Conflito ao processar a operação.',
    });
  });

  it('não interpreta código desconhecido 409 como conflito de último administrador', () => {
    const response = normalizeApiError(new HttpErrorResponse({
      status: 409,
      error: {
        code: 'FUTURE_CONFLICT',
        message: 'O ambiente deve possuir pelo menos um administrador ativo.',
      },
    }));

    expect(response).toMatchObject({
      status: 409,
      code: 'FUTURE_CONFLICT',
      message: 'Conflito ao processar a operação.',
    });
  });

  it('não aplica código conhecido quando o status não corresponde', () => {
    const response = normalizeApiError(new HttpErrorResponse({
      status: 503,
      error: { code: 'INVALID_CREDENTIALS', message: 'senha=fake-secret' },
    }));

    expect(response).toMatchObject({
      status: 503,
      code: 'INVALID_CREDENTIALS',
      message: 'O serviço está temporariamente indisponível.',
    });
  });

  it('usa mensagem genérica para erro 500 sem código conhecido', () => {
    const response = normalizeApiError(new HttpErrorResponse({
      status: 500,
      error: {
        code: 'UNKNOWN_SERVER_FAILURE',
        message: 'ORA-12345 com.internal.Repository select * from users',
      },
    }));

    expect(response).toMatchObject({
      status: 500,
      code: 'UNKNOWN_SERVER_FAILURE',
      message: 'Erro interno do servidor.',
    });
    expect(JSON.stringify(response)).not.toMatch(/ORA-12345|Repository|select \*/);
  });

  it.each([
    '',
    'invalid-code',
    12,
  ])('descarta código malformado %s e não confia na mensagem legada', code => {
    const response = normalizeApiError(new HttpErrorResponse({
      status: 400,
      error: { code, message: 'ORA-01017: internal details' },
    }));

    expect(response).toMatchObject({ status: 400, message: 'Confira os dados informados e tente novamente.' });
    expect(response).not.toHaveProperty('code');
    expect(response.codeProvided).toBe(true);
    expect(response.message).not.toContain('ORA-01017');
  });

  it.each([
    { label: 'sem corpo', body: null },
    { label: 'HTML', body: '<html>internal host</html>' },
    { label: 'texto puro', body: 'ORA-01017 password=fake-secret' },
    { label: 'estrutura inesperada', body: ['internal stack trace'] },
  ])('usa fallback seguro para $label em HTTP 500', ({ body }) => {
    const response = normalizeApiError(new HttpErrorResponse({ status: 500, error: body }));

    expect(response).toMatchObject({ status: 500, message: 'Erro interno do servidor.' });
    expect(JSON.stringify(response)).not.toMatch(/internal host|ORA-01017|fake-secret|stack trace/);
  });

  it('mantém apenas erros de campo da lista segura e remove valores extras', () => {
    const response = normalizeApiError(new HttpErrorResponse({
      status: 400,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Existem dados inválidos na requisição.',
        fieldErrors: [
          { field: 'username', message: 'Usuário é obrigatório', rejectedValue: 'fake-user' },
          { field: 'password', message: 'Senha é obrigatória', value: 'fake-password' },
          { field: 'password', message: 'A senha deve possuir no mínimo 15 caracteres', value: 'fake-password' },
          { field: '<img src=x>', message: 'Nome é obrigatório' },
          { field: 'name', message: '<b>internal class</b>' },
          { field: 'sql', message: 'ORA-01017 select * from users' },
          null,
        ],
      },
    }));

    expect(response.fieldErrors).toEqual([
      { field: 'username', message: 'Usuário é obrigatório' },
      { field: 'password', message: 'Senha é obrigatória' },
      { field: 'password', message: 'A senha deve possuir no mínimo 15 caracteres' },
    ]);
    expect(JSON.stringify(response.fieldErrors)).not.toMatch(/fake-|ORA|select|<b>|rejectedValue|value/);
  });

  it('descarta fieldErrors para códigos desconhecidos e códigos malformados', () => {
    const unknown = normalizeApiError(new HttpErrorResponse({
      status: 400,
      error: {
        code: 'FUTURE_VALIDATION',
        fieldErrors: [{ field: 'name', message: 'Nome é obrigatório' }],
      },
    }));
    const malformed = normalizeApiError(new HttpErrorResponse({
      status: 400,
      error: {
        code: 'bad-code',
        fieldErrors: [{ field: 'name', message: 'Nome é obrigatório' }],
      },
    }));

    expect(unknown).not.toHaveProperty('fieldErrors');
    expect(malformed).not.toHaveProperty('fieldErrors');
  });

  it('normaliza falhas de comunicação sem expor mensagem técnica', () => {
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

  it('getApiErrorPayload sanitiza payloads consumidos pelas telas', () => {
    const response = getApiErrorPayload({
      status: 409,
      error: {
        code: 'FUTURE_CONFLICT',
        message: 'ORA-01017 internal details',
      },
    });

    expect(response).toMatchObject({
      status: 409,
      code: 'FUTURE_CONFLICT',
      message: 'Conflito ao processar a operação.',
    });
    expect(response?.message).not.toContain('ORA-01017');
  });
});

describe('apiErrorInterceptor', () => {
  it('republica HttpErrorResponse seguro e preserva metadados HTTP', async () => {
    const original = new HttpErrorResponse({
      status: 503,
      statusText: 'Service Unavailable',
      url: '/api/resource',
      headers: new HttpHeaders({ 'Retry-After': '60' }),
      error: {
        code: 'DATABASE_UNAVAILABLE',
        message: 'ORA-17866: wallet internals',
      },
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
    expect(result.headers.get('Retry-After')).toBe('60');
    expect(result.error).toMatchObject({
      code: 'DATABASE_UNAVAILABLE',
      message: 'O ambiente selecionado está temporariamente indisponível.',
    });
    expect(JSON.stringify(result.error)).not.toMatch(/ORA-17866|wallet internals/);
  });
});
