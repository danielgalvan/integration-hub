import { useEffect, useState } from 'react'
import {
  createInitialAdmin,
  getSetupStatus,
} from '../services/setupService'
import './LoginPage.css'

function SetupPage({ environment, onBack, onSuccess }) {
  const [statusCheck, setStatusCheck] = useState({
    environment: '',
    status: 'checking',
  })
  const [username, setUsername] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [setupToken, setSetupToken] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [statusCheckAttempt, setStatusCheckAttempt] = useState(0)
  const status = statusCheck.environment === environment
    ? statusCheck.status
    : 'checking'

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
    if (status !== 'available' || loading) return

    if (password.length < 6) {
      setError('A senha deve possuir no mínimo 6 caracteres.')
      return
    }

    try {
      setLoading(true)
      setError('')
      await createInitialAdmin({
        environment,
        username: username.trim(),
        name: name.trim(),
        email: email.trim(),
        password,
        setupToken,
      })
      clearSensitiveFields()
      onSuccess(environment)
    } catch (requestError) {
      setError(
        requestError?.message
          || 'Não foi possível concluir a configuração inicial.',
      )
    } finally {
      setLoading(false)
    }
  }

  function clearSensitiveFields() {
    setPassword('')
    setSetupToken('')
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
                <input
                  id="setup-password"
                  name="ihub-setup-password"
                  type="password"
                  autoComplete="new-password"
                  minLength={6}
                  maxLength={128}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  disabled={formDisabled}
                />
                <small className="setup-page__hint">
                  Use ao menos 6 caracteres.
                </small>
              </div>

              <div className="login-page__field">
                <label htmlFor="setup-token">Token de configuração</label>
                <input
                  id="setup-token"
                  name="ihub-setup-token"
                  type="password"
                  autoComplete="off"
                  maxLength={512}
                  value={setupToken}
                  onChange={(event) => setSetupToken(event.target.value)}
                  required
                  disabled={formDisabled}
                />
                <small className="setup-page__hint">
                  Informe o token configurado pelo administrador da instalação.
                </small>
              </div>

              {error && (
                <div className="login-page__error" role="alert">{error}</div>
              )}

              <button
                className="login-page__button"
                type="submit"
                disabled={formDisabled || !username.trim() || !name.trim() || !password || !setupToken}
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
