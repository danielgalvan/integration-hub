import { useEffect, useState } from 'react'
import { getEnvironments } from '../services/environmentService'
import { getSetupStatus } from '../services/setupService'
import './LoginPage.css'

function LoginPage({
  onLogin,
  onOpenSetup,
  initialEnvironment = '',
  setupMessage = '',
}) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [environment, setEnvironment] = useState(initialEnvironment)
  const [environments, setEnvironments] = useState([])
  const [loadingEnvironments, setLoadingEnvironments] =
    useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [setupCheck, setSetupCheck] = useState({
    environment: '',
    status: 'idle',
  })

  useEffect(() => {
    async function loadEnvironments() {
      try {
        const data = await getEnvironments()

        setEnvironments(data)

        if (data.length > 0) {
          setEnvironment((current) =>
            data.some((item) => item.id === current)
              ? current
              : data[0].id,
          )
        }
      } catch (err) {
        setError(
          err?.message ||
            'Não foi possível carregar os ambientes.',
        )
      } finally {
        setLoadingEnvironments(false)
      }
    }

    loadEnvironments()
  }, [])

  useEffect(() => {
    if (!environment || loadingEnvironments) {
      return undefined
    }

    let active = true

    getSetupStatus(environment)
      .then((available) => {
        if (active) {
          setSetupCheck({
            environment,
            status: available ? 'available' : 'unavailable',
          })
        }
      })
      .catch(() => {
        if (active) {
          setSetupCheck({ environment, status: 'error' })
        }
      })

    return () => {
      active = false
    }
  }, [environment, loadingEnvironments])

  async function handleSubmit(event) {
    event.preventDefault()

    if (!username.trim() || !password) {
      setError('Informe usuário e senha.')
      return
    }

    if (!environment) {
      setError('Selecione um ambiente.')
      return
    }

    const selectedEnvironment =
      environments.find(
        (item) => item.id === environment,
      )

    if (!selectedEnvironment) {
      setError('Ambiente inválido.')
      return
    }

    try {
      setLoading(true)
      setError(null)

      await onLogin({
        username: username.trim(),
        password,
        environment: selectedEnvironment.id,
        environmentName: selectedEnvironment.name,
      })
    } catch (err) {
      setError(
        err?.message ||
          'Não foi possível realizar o login.',
      )
    } finally {
      setLoading(false)
    }
  }

  const formDisabled =
    loading || loadingEnvironments
  const setupAvailability = !environment || loadingEnvironments
    ? 'idle'
    : setupCheck.environment === environment
      ? setupCheck.status
      : 'checking'

  return (
    <div className="login-page">
      <div className="login-page__panel">
        <div className="login-page__brand">
          <div className="login-page__logo">
            IH
          </div>

          <div>
            <h1 className="login-page__title">
              Integration Hub
            </h1>

            <p className="login-page__subtitle">
              Plataforma de integrações
            </p>
          </div>
        </div>

        <div className="login-page__content">
          <div className="login-page__heading">
            <h2>Acessar plataforma</h2>

            <p>
              Informe suas credenciais e selecione
              o ambiente que deseja acessar.
            </p>
          </div>

          <form
            className="login-page__form"
            onSubmit={handleSubmit}
            autoComplete="off"
          >
            <div className="login-page__field">
              <label htmlFor="username">
                Usuário
              </label>

              <input
                id="username"
                name="ihub-username"
                type="text"
                autoComplete="off"
                value={username}
                onChange={(event) =>
                  setUsername(event.target.value)
                }
                placeholder="Digite seu usuário"
                disabled={formDisabled}
                autoFocus
              />
            </div>

            <div className="login-page__field">
              <label htmlFor="password">
                Senha
              </label>

              <input
                id="password"
                name="ihub-password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                placeholder="Digite sua senha"
                disabled={formDisabled}
              />
            </div>

            <div className="login-page__field">
              <label htmlFor="environment">
                Ambiente
              </label>

              <select
                id="environment"
                name="environment"
                value={environment}
                onChange={(event) => {
                  const nextEnvironment = event.target.value
                  setEnvironment(nextEnvironment)
                  setSetupCheck({
                    environment: nextEnvironment,
                    status: 'checking',
                  })
                }}
                disabled={formDisabled}
              >
                {loadingEnvironments && (
                  <option value="">
                    Carregando ambientes...
                  </option>
                )}

                {!loadingEnvironments &&
                  environments.length === 0 && (
                    <option value="">
                      Nenhum ambiente disponível
                    </option>
                  )}

                {environments.map((item) => (
                  <option
                    key={item.id}
                    value={item.id}
                  >
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <div
                className="login-page__error"
                role="alert"
              >
                {error}
              </div>
            )}

            <button
              className="login-page__button"
              type="submit"
              disabled={
                formDisabled || !environment
              }
            >
              {loading
                ? 'Entrando...'
                : 'Entrar'}
            </button>
          </form>

          {setupMessage && (
            <div className="login-page__success" role="status">
              {setupMessage}
            </div>
          )}

          {setupAvailability === 'available' && onOpenSetup && (
            <button
              className="login-page__setup-link"
              type="button"
              onClick={() => onOpenSetup(environment)}
            >
              Configurar primeiro administrador
            </button>
          )}

          {setupAvailability === 'checking' && (
            <p className="login-page__setup-status" role="status">
              Verificando configuração inicial...
            </p>
          )}

          {setupAvailability === 'error' && (
            <p className="login-page__setup-status" role="status">
              Não foi possível verificar se a configuração inicial está disponível.
            </p>
          )}

        </div>

        <div className="login-page__footer">
          Integration Hub
        </div>
      </div>
    </div>
  )
}

export default LoginPage
