import { useCallback, useEffect, useRef, useState } from 'react'
import {
  createInitialAdmin,
  getSetupStatus,
} from '../services/setupService'
import {
  PASSWORD_MAXIMUM_LENGTH,
  PASSWORD_MAXIMUM_UTF8_BYTES,
  PASSWORD_MINIMUM_LENGTH,
  passwordPolicyViolation,
} from '../utils/passwordPolicy'
import './LoginPage.css'

const SETUP_CONFLICT_MESSAGE =
  'A configuração inicial deste ambiente já foi concluída. Utilize a tela de login para acessar o sistema.'

function VisibilityIcon({ visible }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {visible && <path d="m4 4 16 16" />}
    </svg>
  )
}

function submissionErrorMessage(error) {
  if (error?.status === 400) {
    return error.message || 'Confira os dados informados e tente novamente.'
  }
  if (error?.status === 409 && error?.code === 'RESOURCE_CONFLICT') {
    return error.message || 'Não foi possível concluir a configuração inicial.'
  }
  if (error?.status === 403) {
    return 'A configuração inicial não foi autorizada. Verifique o token configurado.'
  }
  return 'Não foi possível concluir a configuração inicial. Tente novamente.'
}

function SetupPage({ environment, onBack, onSuccess, onConflict }) {
  const [statusCheck, setStatusCheck] = useState({
    environment: '',
    status: 'checking',
  })
  const [username, setUsername] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [setupToken, setSetupToken] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [confirmPasswordTouched, setConfirmPasswordTouched] = useState(false)
  const [setupTokenTouched, setSetupTokenTouched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [statusCheckAttempt, setStatusCheckAttempt] = useState(0)
  const mountedRef = useRef(false)
  const submittingRef = useRef(false)
  const previousEnvironmentRef = useRef(environment)
  const status = statusCheck.environment === environment
    ? statusCheck.status
    : 'checking'

  const clearSensitiveFields = useCallback(() => {
    setPassword('')
    setConfirmPassword('')
    setSetupToken('')
    setShowPassword(false)
    setShowConfirmPassword(false)
    setConfirmPasswordTouched(false)
    setSetupTokenTouched(false)
  }, [])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    if (previousEnvironmentRef.current === environment) return
    previousEnvironmentRef.current = environment
    clearSensitiveFields()
    setError('')
  }, [environment, clearSensitiveFields])

  useEffect(() => {
    if (!environment) {
      onBack('')
      return undefined
    }

    let active = true
    getSetupStatus(environment)
      .then((available) => {
        if (!active) return
        if (available) {
          setStatusCheck({ environment, status: 'available' })
        } else {
          onBack(environment)
        }
      })
      .catch(() => {
        if (active) {
          setStatusCheck({ environment, status: 'error' })
        }
      })

    return () => {
      active = false
    }
  }, [environment, onBack, statusCheckAttempt])

  async function handleSubmit(event) {
    event.preventDefault()
    if (status !== 'available' || loading || submittingRef.current) return

    const passwordViolation = passwordPolicyViolation(password)
    if (passwordViolation === 'required') {
      setError('A senha é obrigatória.')
      return
    }
    if (passwordViolation === 'too-short') {
      setError(`A senha deve possuir no mínimo ${PASSWORD_MINIMUM_LENGTH} caracteres.`)
      return
    }
    if (passwordViolation === 'too-long') {
      setError(`A senha deve possuir no máximo ${PASSWORD_MAXIMUM_LENGTH} caracteres e ${PASSWORD_MAXIMUM_UTF8_BYTES} bytes em UTF-8.`)
      return
    }
    if (!confirmPassword) {
      setConfirmPasswordTouched(true)
      setError('Confirme sua senha.')
      return
    }
    if (password !== confirmPassword) {
      setConfirmPasswordTouched(true)
      setError('As senhas informadas não coincidem.')
      return
    }
    if (setupToken.length < 32 || setupToken.length > 512) {
      setSetupTokenTouched(true)
      setError('O token de configuração deve possuir entre 32 e 512 caracteres.')
      return
    }

    const submittedEnvironment = environment
    submittingRef.current = true

    try {
      setLoading(true)
      setError('')
      await createInitialAdmin({
        environment: submittedEnvironment,
        username: username.trim(),
        name: name.trim(),
        email: email.trim(),
        password,
        setupToken,
      })
      if (!mountedRef.current) return
      clearSensitiveFields()
      onSuccess(submittedEnvironment)
    } catch (requestError) {
      if (!mountedRef.current) return
      const setupAlreadyCompleted = requestError?.status === 409
        && (requestError?.code === 'SETUP_ALREADY_COMPLETED'
          || (!requestError?.hasApiErrorCode && !requestError?.code))

      if (setupAlreadyCompleted) {
        clearSensitiveFields()
        if (onConflict) {
          onConflict(submittedEnvironment)
        } else {
          onBack(submittedEnvironment, SETUP_CONFLICT_MESSAGE)
        }
        return
      }
      if (submittedEnvironment !== environment) return
      setError(submissionErrorMessage(requestError))
    } finally {
      submittingRef.current = false
      if (mountedRef.current) setLoading(false)
    }
  }

  function handleBack() {
    clearSensitiveFields()
    onBack(environment)
  }

  const formDisabled = loading || status !== 'available'

  return (
    <div className="login-page">
      <section className="login-page__panel" aria-labelledby="setup-title">
        <div className="login-page__brand">
          <div className="login-page__logo" aria-hidden="true">IH</div>
          <div>
            <h1 className="login-page__title">Integration Hub</h1>
            <p className="login-page__subtitle">Configuração segura da instalação</p>
          </div>
        </div>

        <div className="login-page__content">
          <div className="login-page__heading">
            <h2 id="setup-title">Criar primeiro administrador</h2>
            <p>
              Defina as credenciais administrativas para o ambiente{' '}
              <strong>{environment || 'selecionado'}</strong>.
            </p>
          </div>

          {status === 'checking' && (
            <p className="login-page__setup-status" role="status">
              Verificando se a configuração inicial está disponível...
            </p>
          )}

          {status === 'error' && (
            <div className="login-page__error" role="alert">
              Não foi possível verificar o estado da instalação. Tente novamente ou volte ao login.
              <button
                className="setup-page__retry"
                type="button"
                onClick={() => {
                  setError('')
                  setStatusCheck({ environment, status: 'checking' })
                  setStatusCheckAttempt((attempt) => attempt + 1)
                }}
              >
                Tentar novamente
              </button>
            </div>
          )}

          {status === 'available' && (
            <form
              className="login-page__form"
              onSubmit={handleSubmit}
              autoComplete="off"
            >
              <div className="login-page__field">
                <label htmlFor="setup-username">Usuário</label>
                <input
                  id="setup-username"
                  name="ihub-setup-username"
                  type="text"
                  autoComplete="off"
                  maxLength={100}
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  required
                  disabled={formDisabled}
                />
              </div>

              <div className="login-page__field">
                <label htmlFor="setup-name">Nome</label>
                <input
                  id="setup-name"
                  name="ihub-setup-name"
                  type="text"
                  autoComplete="name"
                  maxLength={200}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  disabled={formDisabled}
                />
              </div>

              <div className="login-page__field">
                <label htmlFor="setup-email">E-mail (opcional)</label>
                <input
                  id="setup-email"
                  name="ihub-setup-email"
                  type="email"
                  autoComplete="email"
                  maxLength={200}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  disabled={formDisabled}
                />
              </div>

              <div className="login-page__field">
                <label htmlFor="setup-password">Senha</label>
                <div className="setup-page__password-control">
                  <input
                    id="setup-password"
                    name="ihub-setup-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    maxLength={PASSWORD_MAXIMUM_LENGTH}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    disabled={formDisabled}
                    aria-describedby="setup-password-hint"
                  />
                  <button
                    className="setup-page__visibility"
                    type="button"
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    aria-pressed={showPassword}
                    aria-controls="setup-password"
                    disabled={formDisabled}
                    onClick={() => setShowPassword((visible) => !visible)}
                  >
                    <VisibilityIcon visible={showPassword} />
                  </button>
                </div>
                <small className="setup-page__hint">
                  <span id="setup-password-hint">
                  Use ao menos {PASSWORD_MINIMUM_LENGTH} caracteres. O limite técnico do BCrypt é {PASSWORD_MAXIMUM_UTF8_BYTES} bytes em UTF-8.
                  </span>
                </small>
              </div>

              <div className="login-page__field">
                <label htmlFor="setup-confirm-password">Confirmar senha</label>
                <div className="setup-page__password-control">
                  <input
                    id="setup-confirm-password"
                    name="ihub-setup-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    maxLength={128}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    onBlur={() => setConfirmPasswordTouched(true)}
                    required
                    disabled={formDisabled}
                    aria-invalid={confirmPasswordTouched && Boolean(confirmPassword) && password !== confirmPassword}
                    aria-describedby="setup-confirm-password-hint"
                  />
                  <button
                    className="setup-page__visibility"
                    type="button"
                    aria-label={showConfirmPassword ? 'Ocultar confirmação de senha' : 'Mostrar confirmação de senha'}
                    aria-pressed={showConfirmPassword}
                    aria-controls="setup-confirm-password"
                    disabled={formDisabled}
                    onClick={() => setShowConfirmPassword((visible) => !visible)}
                  >
                    <VisibilityIcon visible={showConfirmPassword} />
                  </button>
                </div>
                <small id="setup-confirm-password-hint" className="setup-page__hint">
                  {confirmPasswordTouched && !confirmPassword
                    ? 'Confirme sua senha.'
                    : confirmPasswordTouched && password !== confirmPassword
                      ? 'As senhas informadas não coincidem.'
                      : 'Repita a senha informada acima.'}
                </small>
              </div>

              <div className="login-page__field">
                <label htmlFor="setup-token">Token de configuração</label>
                <input
                  id="setup-token"
                  name="ihub-setup-token"
                  type="password"
                  autoComplete="off"
                  minLength={32}
                  maxLength={512}
                  value={setupToken}
                  onChange={(event) => setSetupToken(event.target.value)}
                  onBlur={() => setSetupTokenTouched(true)}
                  required
                  disabled={formDisabled}
                  aria-describedby="setup-token-hint"
                />
                <small className="setup-page__hint">
                  <span id="setup-token-hint">
                    Informe o token configurado pelo administrador (32 a 512 caracteres).
                  </span>
                </small>
                {setupTokenTouched && setupToken.length < 32 && (
                  <small className="setup-page__field-error" role="alert">
                    O token de configuração deve possuir no mínimo 32 caracteres.
                  </small>
                )}
                {setupTokenTouched && setupToken.length > 512 && (
                  <small className="setup-page__field-error" role="alert">
                    O token de configuração deve possuir no máximo 512 caracteres.
                  </small>
                )}
              </div>

              {error && (
                <div className="login-page__error" role="alert">{error}</div>
              )}

              <button
                className="login-page__button"
                type="submit"
                disabled={
                  formDisabled
                  || !username.trim()
                  || !name.trim()
                  || !password
                  || !confirmPassword
                  || password !== confirmPassword
                  || setupToken.length < 32
                  || setupToken.length > 512
                }
              >
                {loading ? 'Criando administrador...' : 'Criar administrador'}
              </button>
            </form>
          )}

          <button
            className="setup-page__back"
            type="button"
            onClick={handleBack}
            disabled={loading}
          >
            Voltar ao login
          </button>
        </div>

        <div className="login-page__footer">Integration Hub</div>
      </section>
    </div>
  )
}

export default SetupPage
