const API_PREFIX = import.meta.env.VITE_API_PREFIX ?? '/api-mailer'

export type User = {
  fullName: string
  username: string
  role: string
}

export type LoginResponse = {
  accessToken: string
  user: User
}

export type VerifyResponse = User

async function parseError(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { message?: string | string[] }
    const message = data.message
    if (Array.isArray(message)) return message.join(', ')
    if (message) return message
  } catch {
    // ignore
  }
  return 'Request failed'
}

export async function login(
  username: string,
  password: string,
): Promise<LoginResponse> {
  const response = await fetch(`${API_PREFIX}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })

  if (!response.ok) {
    throw new Error(await parseError(response))
  }

  return response.json() as Promise<LoginResponse>
}

export async function verifyToken(token: string): Promise<VerifyResponse> {
  const response = await fetch(`${API_PREFIX}/auth/verify`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) {
    throw new Error(await parseError(response))
  }

  return response.json() as Promise<VerifyResponse>
}
