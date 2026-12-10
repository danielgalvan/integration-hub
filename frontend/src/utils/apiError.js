const API_ERROR_CATALOG = Object.freeze({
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
      'A nova senha deve possuir no máximo 128 caracteres e 72 bytes em UTF-8',
      'Senha é obrigatória',
      'A senha deve possuir no mínimo 15 caracteres',
      'A senha deve possuir no máximo 128 caracteres e 72 bytes em UTF-8',
    ],
  },
  AUTHENTICATION_REQUIRED: { status: 401, message: 'Autenticação necessária.' },
  INVALID_CREDENTIALS: {
    status: 401,
    message: 'Usuário ou senha inválidos',
    messages: ['Usuário ou senha inválidos.'],
  },
  INVALID_TOKEN: {
    status: 401,
    message: 'Token inválido. Faça login novamente.',
  },
  TOKEN_EXPIRED: { status: 401, message: 'Token expirado. Faça login novamente.' },
  INVALID_API_KEY: { status: 401, message: 'API Key inválida' },
  ACCESS_DENIED: {
    status: 403,
    message: 'Acesso não autorizado.',
    messages: ['Acesso negado'],
  },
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
  BAD_GATEWAY: { status: 502, message: 'Não foi possível comunicar com um serviço dependente.' },
  DATABASE_UNAVAILABLE: {
    status: 503,
    message: 'O ambiente selecionado está temporariamente indisponível.',
  },
  SERVICE_UNAVAILABLE: { status: 503, message: 'O serviço está temporariamente indisponível.' },
  GATEWAY_TIMEOUT: { status: 504, message: 'O serviço demorou para responder. Tente novamente.' },
})

const SAFE_FIELD_NAME = /^[A-Za-z][A-Za-z0-9_.\x5B\x5D-]{0,127}$/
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
])

const GENERIC_MESSAGES_BY_STATUS = Object.freeze({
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
})

function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function normalizeCode(value) {
  return typeof value === 'string' && /^[A-Z][A-Z0-9_]{0,63}$/.test(value)
    ? value
    : undefined
}

function safeFieldErrors(value, status, code, allowLegacy) {
  if (status !== 400 || !Array.isArray(value)) return undefined
  if (code && !['VALIDATION_ERROR', 'INVALID_REQUEST', 'INVALID_JSON', 'INVALID_PARAMETER', 'MISSING_PARAMETER'].includes(code)) {
    return undefined
  }
  if (!code && !allowLegacy) {
    return undefined
  }

  const safeErrors = value.slice(0, 100).flatMap((item) => {
    if (!isRecord(item) || typeof item.field !== 'string' || typeof item.message !== 'string') {
      return []
    }
    const field = item.field.trim()
    const message = item.message.trim()
    if (!SAFE_FIELD_NAME.test(field) || !SAFE_VALIDATION_MESSAGES.has(message)) return []
    return [{ field, message }]
  })
  return safeErrors.length ? safeErrors : undefined
}

function safeLegacyMessage(status, message) {
  if (typeof message !== 'string' || !message.trim()) return undefined
  const normalized = message.trim()
  return Object.values(API_ERROR_CATALOG).some((entry) => (
    entry.status === status
      && (entry.message === normalized || entry.messages?.includes(normalized))
  ))
    ? normalized
    : undefined
}

function fallbackMessage(status, contextualFallback) {
  if (status >= 500) {
    return GENERIC_MESSAGES_BY_STATUS[status] || 'Não foi possível concluir a operação.'
  }
  return contextualFallback || GENERIC_MESSAGES_BY_STATUS[status] || 'Não foi possível concluir a requisição.'
}

async function readJson(response) {
  try {
    const payload = await response.json()
    return isRecord(payload) ? payload : null
  } catch {
    return null
  }
}

export async function createApiError(response, contextualFallback) {
  const status = Number.isInteger(response?.status) ? response.status : 0
  const payload = await readJson(response)
  const code = normalizeCode(payload?.code)
  const codeProvided = isRecord(payload) && Object.hasOwn(payload, 'code')
  const catalogEntry = code ? API_ERROR_CATALOG[code] : undefined
  const recognizedCode = catalogEntry?.status === status
  const legacyMessage = codeProvided ? undefined : safeLegacyMessage(status, payload?.message)
  const payloadMessage = typeof payload?.message === 'string'
    ? payload.message.trim()
    : undefined
  const message = status === 0
    ? contextualFallback || 'Não foi possível conectar ao servidor.'
    : recognizedCode
      ? (catalogEntry.messages?.includes(payloadMessage)
          ? payloadMessage
          : catalogEntry.message)
      : legacyMessage || fallbackMessage(status, contextualFallback)

  const error = new Error(message)
  error.status = status
  error.hasApiErrorCode = codeProvided
  if (status === 0) {
    error.code = 'NETWORK_ERROR'
  } else if (code) {
    error.code = code
  }

  const fieldErrors = safeFieldErrors(payload?.fieldErrors, status, code, !codeProvided)
  if (fieldErrors) error.fieldErrors = fieldErrors
  return error
}

export async function throwApiError(response, contextualFallback) {
  throw await createApiError(response, contextualFallback)
}

export function createNetworkError(message) {
  const error = new Error(message)
  error.status = 0
  error.code = 'NETWORK_ERROR'
  return error
}

export async function safeFetch(url, options, networkErrorMessage) {
  try {
    return await fetch(url, options)
  } catch {
    throw createNetworkError(networkErrorMessage)
  }
}
