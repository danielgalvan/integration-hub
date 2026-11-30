export async function getSetupStatus(environment, options = {}) {
  const query = new URLSearchParams({ environment })
  const response = await fetch(
    `/api/setup/status?${query.toString()}`,
    { signal: options.signal },
  )

  if (!response.ok) {
    throw new Error(
      'Não foi possível verificar a configuração inicial.',
    )
  }

  const status = await response.json()
  return status?.available === true
}

export async function createInitialAdmin(data) {
  const response = await fetch('/api/setup/admin', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      environment: data.environment,
      username: data.username,
      name: data.name,
      email: data.email,
      password: data.password,
      setupToken: data.setupToken,
    }),
  })

  if (!response.ok) {
    const responseError = await response.json().catch(() => null)
    const failure = new Error(
      responseError?.message || 'Não foi possível concluir a configuração inicial.',
    )
    failure.status = response.status
    throw failure
  }
}
