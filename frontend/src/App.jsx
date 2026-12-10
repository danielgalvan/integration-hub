import {
  useCallback,
  useEffect,
  useState,
} from 'react'
import './App.css'
import Header from './components/layout/Header'
import Sidebar from './components/layout/Sidebar'
import ChangePasswordPage from './pages/ChangePasswordPage'
import EndpointsPage from './pages/EndpointsPage'
import ExecutionsPage from './pages/ExecutionsPage'
import IntegrationsPage from './pages/IntegrationsPage'
import LoginPage from './pages/LoginPage'
import SetupPage from './pages/SetupPage'
import UsersPage from './pages/UsersPage'
import {
  changePassword,
  getAuthenticatedUser,
  login,
} from './services/authService'
import {
  clearAuth,
  getEnvironment,
  getEnvironmentName,
  getRole,
  getToken,
  isPasswordChangeRequired,
  saveAuth,
} from './utils/authStorage'

const PAGE_TITLES = {
  integrations: 'Integrações',
  endpoints: 'Endpoints',
  executions: 'Histórico de execuções',
  users: 'Usuários',
}

const SETUP_CONFLICT_MESSAGE =
  'A configuração inicial deste ambiente já foi concluída. Utilize a tela de login para acessar o sistema.'

function isSetupRoute() {
  return window.location.pathname.replace(/\/+$/, '') === '/setup'
}

function selectedEnvironmentFromLocation() {
  return new URLSearchParams(window.location.search).get('environment') || ''
}

function initialAuthRoute() {
  const environment = selectedEnvironmentFromLocation()
  if (isSetupRoute() && !environment) {
    window.history.replaceState({}, '', '/')
    return 'login'
  }
  return isSetupRoute() ? 'setup' : 'login'
}

function App() {
  const [token, setToken] = useState(
    () => getToken(),
  )

  const [role, setRole] = useState(
    () => getRole(),
  )

  const [
    environmentName,
    setEnvironmentName,
  ] = useState(
    () => getEnvironmentName(),
  )

  const [user, setUser] = useState(null)
  const [authRoute, setAuthRoute] = useState(initialAuthRoute)
  const [setupEnvironment, setSetupEnvironment] = useState(
    selectedEnvironmentFromLocation,
  )
  const [loginEnvironment, setLoginEnvironment] = useState(
    selectedEnvironmentFromLocation,
  )
  const [setupMessage, setSetupMessage] = useState('')

  const [
    passwordChangeRequired,
    setPasswordChangeRequiredState,
  ] = useState(
    () => isPasswordChangeRequired(),
  )

  const [
    currentPage,
    setCurrentPage,
  ] = useState('integrations')

  const [
    selectedIntegration,
    setSelectedIntegration,
  ] = useState(null)

  const pageTitle = token
    ? passwordChangeRequired
      ? 'Alterar senha'
      : PAGE_TITLES[currentPage] || PAGE_TITLES.integrations
    : authRoute === 'setup'
      ? 'Configuração inicial'
      : 'Login'

  const clearSession = useCallback(() => {
    clearAuth()

    setToken(null)
    setRole(null)
    setEnvironmentName(null)
    setUser(null)

    setPasswordChangeRequiredState(false)

    setSelectedIntegration(null)
    setCurrentPage('integrations')
  }, [])

  useEffect(() => {
    function handleUnauthorized() {
      clearSession()
    }

    window.addEventListener(
      'ihub:unauthorized',
      handleUnauthorized,
    )

    return () => {
      window.removeEventListener(
        'ihub:unauthorized',
        handleUnauthorized,
      )
    }
  }, [clearSession])

  useEffect(() => {
    function syncAuthRoute() {
      const environmentFromUrl = selectedEnvironmentFromLocation()
      setSetupEnvironment(environmentFromUrl)
      setLoginEnvironment(environmentFromUrl)
      setAuthRoute(
        isSetupRoute() && environmentFromUrl ? 'setup' : 'login',
      )
      setSetupMessage('')
    }

    window.addEventListener('popstate', syncAuthRoute)
    return () => window.removeEventListener('popstate', syncAuthRoute)
  }, [])

  useEffect(() => {
    document.title = `${pageTitle} | Integration Hub`
  }, [pageTitle])

  useEffect(() => {
    if (!token || passwordChangeRequired) {
      return
    }

    async function loadAuthenticatedUser() {
      try {
        const authenticatedUser =
          await getAuthenticatedUser()

        setUser(authenticatedUser)
      } catch {
        setUser(null)
      }
    }

    loadAuthenticatedUser()
  }, [
    token,
    passwordChangeRequired,
  ])

  async function handleLogin(credentials) {
    const response = await login(
      credentials.username,
      credentials.password,
      credentials.environment,
    )

    const tokenRole =
      getRoleFromToken(response.token)

    saveAuth({
      token: response.token,
      role: tokenRole,
      environment: credentials.environment,
      environmentName:
        credentials.environmentName,
      passwordChangeRequired:
        response.passwordChangeRequired,
    })

    setToken(response.token)
    setRole(tokenRole)
    setEnvironmentName(
      credentials.environmentName,
    )

    setPasswordChangeRequiredState(
      response.passwordChangeRequired,
    )

    setUser(null)
    setSelectedIntegration(null)
    setCurrentPage('integrations')
    setAuthRoute('login')
    setSetupMessage('')
  }

  const handleOpenSetup = useCallback((environment) => {
    const path = `/setup?environment=${encodeURIComponent(environment)}`
    window.history.pushState({}, '', path)
    setSetupEnvironment(environment)
    setAuthRoute('setup')
    setSetupMessage('')
  }, [])

  const handleReturnToLogin = useCallback((environment, message = '') => {
    const path = environment
      ? `/?environment=${encodeURIComponent(environment)}`
      : '/'
    window.history.pushState({}, '', path)
    setLoginEnvironment(environment || '')
    setAuthRoute('login')
    setSetupMessage(message)
  }, [])

  const handleSetupSuccess = useCallback((environment) => {
    handleReturnToLogin(
      environment,
      'Administrador criado. Agora você já pode entrar com as credenciais definidas.',
    )
  }, [handleReturnToLogin])

  const handleSetupConflict = useCallback((environment) => {
    handleReturnToLogin(environment, SETUP_CONFLICT_MESSAGE)
  }, [handleReturnToLogin])

  async function handleChangePassword(
    newPassword,
  ) {
    await changePassword(
      token,
      newPassword,
    )

    const environment = getEnvironment() || ''
    clearSession()
    handleReturnToLogin(
      environment,
      'Senha alterada. Entre novamente com a nova senha.',
    )
  }

  function handleOpenEndpoints(integration) {
    setSelectedIntegration(integration)
    setCurrentPage('endpoints')
  }

  function handleBackToIntegrations() {
    setSelectedIntegration(null)
    setCurrentPage('integrations')
  }

  function handleOpenExecutions() {
    if (role !== 'A') {
      return
    }

    setSelectedIntegration(null)
    setCurrentPage('executions')
  }

  function handleOpenUsers() {
    if (role !== 'A') {
      return
    }

    setSelectedIntegration(null)
    setCurrentPage('users')
  }

  function handleLogout() {
    clearSession()
  }

  if (!token) {
    if (authRoute === 'setup') {
      return (
        <SetupPage
          environment={setupEnvironment}
          onBack={handleReturnToLogin}
          onSuccess={handleSetupSuccess}
          onConflict={handleSetupConflict}
        />
      )
    }

    return (
      <LoginPage
        onLogin={handleLogin}
        onOpenSetup={handleOpenSetup}
        initialEnvironment={loginEnvironment}
        setupMessage={setupMessage}
      />
    )
  }

  if (passwordChangeRequired) {
    return (
      <ChangePasswordPage
        onChangePassword={
          handleChangePassword
        }
        onLogout={handleLogout}
      />
    )
  }

  return (
    <div className="app">
      <Sidebar
        role={role}
        environmentName={environmentName}
        onOpenIntegrations={
          handleBackToIntegrations
        }
        onOpenExecutions={
          handleOpenExecutions
        }
        onOpenUsers={handleOpenUsers}
      />

      <div className="app__content">
        <Header
          user={user}
          title={pageTitle}
          onLogout={handleLogout}
        />

        <main className="app__main">
          {currentPage === 'integrations' && (
            <IntegrationsPage
              role={role}
              onOpenEndpoints={
                handleOpenEndpoints
              }
            />
          )}

          {currentPage === 'endpoints' && (
            <EndpointsPage
              role={role}
              integration={
                selectedIntegration
              }
              onBack={
                handleBackToIntegrations
              }
            />
          )}

          {currentPage === 'executions' &&
            role === 'A' && (
              <ExecutionsPage
                role={role}
              />
            )}

          {currentPage === 'users' &&
            role === 'A' && (
              <UsersPage />
            )}
        </main>
      </div>
    </div>
  )
}

function getRoleFromToken(token) {
  try {
    const payload =
      token.split('.')[1]

    const normalizedPayload =
      payload
        .replace(/-/g, '+')
        .replace(/_/g, '/')

    const decodedPayload =
      decodeURIComponent(
        atob(normalizedPayload)
          .split('')
          .map(
            (character) =>
              `%${character
                .charCodeAt(0)
                .toString(16)
                .padStart(2, '0')}`,
          )
          .join(''),
      )

    return JSON.parse(
      decodedPayload,
    ).role
  } catch {
    return null
  }
}

export default App
