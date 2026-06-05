// Ruta relativa; el proxy inverso está definido en vite.config.ts
const API_PREFIX = '/api-mailer'

export type User = {
  fullName: string
  username: string
  email: string
  role: string
}

export type RequestOtpResponse = {
  message: string
  email: string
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

export async function requestOtp(
  email: string,
  password: string,
): Promise<RequestOtpResponse> {
  const response = await fetch(`${API_PREFIX}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

  if (!response.ok) {
    throw new Error(await parseError(response))
  }

  return response.json() as Promise<RequestOtpResponse>
}

export async function verifyOtp(
  email: string,
  otp: string,
): Promise<LoginResponse> {
  const response = await fetch(`${API_PREFIX}/auth/verify-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, otp }),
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
