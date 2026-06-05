import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { verifyOtp, verifyToken, type User } from '../lib/api'

const TOKEN_KEY = 'cybercodelabs_token'
const USER_KEY = 'cybercodelabs_user'

type AuthContextValue = {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  completeLogin: (email: string, otp: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function readStoredUser(): User | null {
  const raw = sessionStorage.getItem(USER_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw) as User
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readStoredUser)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function validateSession() {
      const storedToken = sessionStorage.getItem(TOKEN_KEY)

      if (!storedToken) {
        if (!cancelled) setIsLoading(false)
        return
      }

      try {
        const result = await verifyToken(storedToken)
        if (!cancelled) {
          sessionStorage.setItem(USER_KEY, JSON.stringify(result))
          setUser(result)
        }
      } catch {
        sessionStorage.removeItem(TOKEN_KEY)
        sessionStorage.removeItem(USER_KEY)
        if (!cancelled) {
          setUser(null)
        }
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    void validateSession()

    return () => {
      cancelled = true
    }
  }, [])

  const completeLogin = useCallback(async (email: string, otp: string) => {
    const result = await verifyOtp(email, otp)
    sessionStorage.setItem(TOKEN_KEY, result.accessToken)
    sessionStorage.setItem(USER_KEY, JSON.stringify(result.user))
    setUser(result.user)
  }, [])

  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY)
    sessionStorage.removeItem(USER_KEY)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      completeLogin,
      logout,
    }),
    [user, isLoading, completeLogin, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
