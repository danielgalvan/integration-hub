import { HttpErrorResponse } from '@angular/common/http';
import { ApiErrorResponse, ApiFieldError } from '../models/api-error.models';

interface ApiErrorDefinition {
  status: number;
  message: string;
  messages?: readonly string[];
}

const API_ERROR_CATALOG: Readonly<Record<string, ApiErrorDefinition>> = Object.freeze({
  VALIDATION_ERROR: { status: 400, message: 'Existem dados inválidos na requisição.' },
  INVALID_REQUEST: {
    status: 400,
    message: 'Requisição inválida.',
    messages: [
      'Usuário é obrigatório',
      'Data inicial não pode ser posterior à data final',
      'SQL do endpoint não informado',
      'SQL do endpoint não pode conter ponto e vírgula',
      'SQL do endpoint não pode conter comentários',
      'Endpoints GET permitem apenas comandos SELECT',
      'Endpoints GET não permitem SELECT FOR UPDATE',
      'legacyApiKeyActive deve ser S ou N',
      'basePath é obrigatório',
      'basePath deve iniciar com /api/',
      'basePath não deve terminar com /',
      'basePath não deve conter espaços',
    ],
  },
  INVALID_JSON: { status: 400, message: 'O corpo da requisição contém um JSON inválido.' },
  INVALID_PARAMETER: {
    status: 400,
    message: 'O parâmetro possui um valor ou formato inválido.',
    messages: [
      'Token inválido.',
      'ID da execução inválido',
      'ID da integração inválido',
      'ID do endpoint inválido',
      'Status da execução inválido',
      'Número da página inválido',
      'Tamanho da página deve estar entre 1 e 100',
    ],
  },
  MISSING_PARAMETER: { status: 400, message: 'Parâmetro obrigatório não informado.' },
  INVALID_ENVIRONMENT: { status: 400, message: 'Ambiente inválido' },
  INVALID_PASSWORD: {
    status: 400,
    message: 'A senha informada não atende à política de segurança.',
    messages: [
      'Nova senha é obrigatória',
      'A nova senha deve possuir no mínimo 15 caracteres',
      'A nova senha deve possuir no máximo 128 caracteres',
      'A nova senha deve possuir no máximo 128 caracteres e 72 bytes em UTF-8',
      'Senha é obrigatória',
      'A senha deve possuir no mínimo 15 caracteres',
      'A senha deve possuir no máximo 128 caracteres',
      'A senha deve possuir no máximo 128 caracteres e 72 bytes em UTF-8',
    ],
  },
  AUTHENTICATION_REQUIRED: { status: 401, message: 'Autenticação necessária.' },
  INVALID_CREDENTIALS: {
    status: 401,
    message: 'Usuário ou senha inválidos',
    messages: ['Usuário ou senha inválidos.'],
  },
  INVALID_TOKEN: { status: 401, message: 'Token inválido. Faça login novamente.' },
  TOKEN_EXPIRED: { status: 401, message: 'Token expirado. Faça login novamente.' },
  INVALID_API_KEY: { status: 401, message: 'API Key inválida' },
  ACCESS_DENIED: { status: 403, message: 'Acesso não autorizado.', messages: ['Acesso negado'] },
  SETUP_NOT_AUTHORIZED: {
    status: 403,
    message: 'A configuração inicial não foi autorizada. Verifique o token configurado.',
    messages: ['Configuração inicial não autorizada'],
  },
  RESOURCE_NOT_FOUND: {
    status: 404,
    message: 'Recurso não encontrado.',
    messages: [
      'Integração não encontrada.',
      'Endpoint não encontrado.',
      'Usuário não encontrado',
      'Usuário não encontrado.',
      'Execução não encontrada.',
      'Credencial não encontrada.',
    ],
  },
  METHOD_NOT_ALLOWED: { status: 405, message: 'Método HTTP não permitido.' },
  RESOURCE_CONFLICT: {
    status: 409,
    message: 'Conflito ao processar a operação.',
    messages: [
      'A integração não está configurada para utilizar API Key',
      'A integração possui endpoints vinculados',
    ],
  },
  DUPLICATE_USERNAME: { status: 409, message: 'Usuário já cadastrado' },
  DUPLICATE_EMAIL: { status: 409, message: 'E-mail já cadastrado' },
  LAST_ACTIVE_ADMIN: {
    status: 409,
    message: 'Não é possível realizar esta operação. O ambiente deve possuir pelo menos um administrador ativo.',
    messages: ['O ambiente deve possuir pelo menos um administrador ativo.'],
  },
  SETUP_ALREADY_COMPLETED: {
    status: 409,
    message: 'A configuração inicial já foi concluída',
    messages: ['A configuração inicial já foi concluída.'],
  },
  UNSUPPORTED_MEDIA_TYPE: {
    status: 415,
    message: 'O tipo de conteúdo da requisição não é suportado.',
  },
  TOO_MANY_REQUESTS: { status: 429, message: 'Muitas requisições. Tente novamente mais tarde.' },
  DATABASE_ERROR: {
    status: 500,
    message: 'Não foi possível concluir a operação no banco de dados.',
  },
  ENDPOINT_EXECUTION_ERROR: {
    status: 500,
    message: 'Não foi possível executar o endpoint solicitado.',
  },
  INTERNAL_ERROR: { status: 500, message: 'Erro interno do servidor.' },
  BAD_GATEWAY: {
    status: 502,
    message: 'Não foi possível comunicar com um serviço dependente.',
  },
  DATABASE_UNAVAILABLE: {
    status: 503,
    message: 'O ambiente selecionado está temporariamente indisponível.',
  },
  SERVICE_UNAVAILABLE: { status: 503, message: 'O serviço está temporariamente indisponível.' },
  GATEWAY_TIMEOUT: { status: 504, message: 'O serviço demorou para responder. Tente novamente.' },
});

const GENERIC_MESSAGES_BY_STATUS: Readonly<Record<number, string>> = Object.freeze({
  400: 'Confira os dados informados e tente novamente.',
  401: 'Autenticação necessária.',
  403: 'Acesso não autorizado.',
  404: 'Recurso não encontrado.',
  405: 'Método HTTP não permitido.',
  409: 'Conflito ao processar a operação.',
  415: 'O tipo de conteúdo da requisição não é suportado.',
  429: 'Muitas requisições. Tente novamente mais tarde.',
  500: 'Erro interno do servidor.',
  502: 'Não foi possível comunicar com um serviço dependente.',
  503: 'O serviço está temporariamente indisponível.',
  504: 'O serviço demorou para responder. Tente novamente.',
});

const HTTP_ERROR_NAMES: Readonly<Record<number, string>> = Object.freeze({
  400: 'Bad Request',
  401: 'Unauthorized',
  403: 'Forbidden',
  404: 'Not Found',
  405: 'Method Not Allowed',
  409: 'Conflict',
  415: 'Unsupported Media Type',
  429: 'Too Many Requests',
  500: 'Internal Server Error',
  502: 'Bad Gateway',
  503: 'Service Unavailable',
  504: 'Gateway Timeout',
});

const VALIDATION_CODES = new Set([
  'VALIDATION_ERROR',
  'INVALID_REQUEST',
  'INVALID_JSON',
  'INVALID_PARAMETER',
  'MISSING_PARAMETER',
]);
const SAFE_FIELD_NAME = /^[A-Za-z][A-Za-z0-9_.\x5B\x5D-]{0,127}$/;
const SAFE_VALIDATION_MESSAGES = new Set([
  'Usuário é obrigatório',
  'Senha é obrigatória',
  'Ambiente é obrigatório',
  'Ambiente inválido',
  'Usuário deve possuir no máximo 100 caracteres',
  'Nome é obrigatório',
  'Nome deve possuir no máximo 200 caracteres',
  'E-mail inválido',
  'E-mail deve possuir no máximo 200 caracteres',
  'Tipo de usuário é obrigatório',
  'Tipo de usuário deve ser A, C ou U',
  'Situação é obrigatória',
  'Situação deve ser A ou I',
  'Token de configuração é obrigatório',
  'Token de configuração inválido',
  'Senha deve possuir no máximo 128 caracteres',
  'Nova senha é obrigatória',
  'A nova senha deve possuir no mínimo 15 caracteres',
  'A nova senha deve possuir no máximo 128 caracteres',
  'A nova senha deve possuir no máximo 128 caracteres e 72 bytes em UTF-8',
  'A senha deve possuir no mínimo 15 caracteres',
  'A senha deve possuir no máximo 128 caracteres',
  'A senha deve possuir no máximo 128 caracteres e 72 bytes em UTF-8',
  'nome do parâmetro é obrigatório',
  'nome do parâmetro é inválido',
  'tipo do parâmetro é obrigatório',
  'tipo de parâmetro não suportado',
  'integrationId é obrigatório',
  'name é obrigatório',
  'basePath é obrigatório',
  'path é obrigatório',
  'path deve iniciar com /',
  'method é obrigatório',
  'a V1 suporta apenas o método GET',
  'sqlText é obrigatório',
  'active é obrigatório',
  'active deve ser S ou N',
  'authType deve ser NONE ou API_KEY',
  'legacyApiKeyActive deve ser S ou N',
  'O parâmetro possui um valor ou formato inválido.',
  'Parâmetro obrigatório não informado.',
  'O valor informado é inválido.',
]);

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;
}

function normalizeCode(value: unknown): string | undefined {
  return typeof value === 'string' && /^[A-Z][A-Z0-9_]{0,63}$/.test(value)
    ? value
    : undefined;
}

function hasOwn(record: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(record, key);
}

function safeFieldErrors(
  value: unknown,
  status: number,
  code: string | undefined,
  codeProvided: boolean,
): ApiFieldError[] | undefined {
  if (status !== 400 || !Array.isArray(value)) return undefined;
  if (code && !VALIDATION_CODES.has(code)) return undefined;
  if (!code && codeProvided) return undefined;

  const errors = value.slice(0, 100).flatMap(item => {
    const fieldError = asRecord(item);
    if (typeof fieldError?.['field'] !== 'string' || typeof fieldError['message'] !== 'string') {
      return [];
    }
    const field = fieldError['field'].trim();
    const message = fieldError['message'].trim();
    if (!SAFE_FIELD_NAME.test(field) || !SAFE_VALIDATION_MESSAGES.has(message)) return [];
    return [{ field, message }];
  });
  return errors.length ? errors : undefined;
}

function safeLegacyMessage(status: number, message: unknown): string | undefined {
  if (typeof message !== 'string' || !message.trim()) return undefined;
  const normalized = message.trim();
  return Object.values(API_ERROR_CATALOG).some(definition => (
    definition.status === status
    && (definition.message === normalized || definition.messages?.includes(normalized))
  )) ? normalized : undefined;
}

function fallbackMessage(status: number): string {
  return GENERIC_MESSAGES_BY_STATUS[status]
    ?? (status >= 500 ? 'Não foi possível concluir a operação.' : 'Não foi possível concluir a requisição.');
}

function normalizePayload(status: number, body: Record<string, unknown>): ApiErrorResponse {
  const codeProvided = hasOwn(body, 'code');
  const code = status === 0 ? undefined : normalizeCode(body['code']);
  const definition = code ? API_ERROR_CATALOG[code] : undefined;
  const recognizedCode = definition?.status === status;
  const payloadMessage = typeof body['message'] === 'string' ? body['message'].trim() : undefined;
  const legacyMessage = codeProvided ? undefined : safeLegacyMessage(status, body['message']);
  const knownAlternativeMessage = payloadMessage && definition?.messages?.includes(payloadMessage)
    ? payloadMessage
    : undefined;

  const message = status === 0
    ? 'Não foi possível conectar ao servidor.'
    : recognizedCode && definition
      ? (knownAlternativeMessage ?? definition.message)
      : legacyMessage ?? fallbackMessage(status);

  const payload: ApiErrorResponse = {
    status,
    error: status === 0 ? 'Network Error' : HTTP_ERROR_NAMES[status] ?? 'HTTP Error',
    message,
    codeProvided,
  };
  if (status === 0) {
    payload.code = 'NETWORK_ERROR';
  } else if (code) {
    payload.code = code;
  }
  if (typeof body['timestamp'] === 'string') payload.timestamp = body['timestamp'];
  if (typeof body['path'] === 'string') payload.path = body['path'];
  const fieldErrors = safeFieldErrors(body['fieldErrors'], status, code, codeProvided);
  if (fieldErrors) payload.fieldErrors = fieldErrors;
  return payload;
}

export function getApiErrorPayload(error: unknown): ApiErrorResponse | null {
  const outer = asRecord(error);
  if (!outer) return null;

  const body = asRecord(outer['error']);
  const status = typeof outer['status'] === 'number'
    ? outer['status']
    : typeof body?.['status'] === 'number'
      ? body['status']
      : 0;
  if (!body) {
    if (status === 0 && typeof outer['status'] !== 'number') return null;
    if (hasOwn(outer, 'error') && outer['error'] !== null && outer['error'] !== undefined) {
      return normalizePayload(status, { code: null });
    }
    return normalizePayload(status, {});
  }
  return normalizePayload(status, body);
}

export function normalizeApiError(error: HttpErrorResponse): ApiErrorResponse {
  return normalizePayload(error.status, asRecord(error.error) ?? {});
}
