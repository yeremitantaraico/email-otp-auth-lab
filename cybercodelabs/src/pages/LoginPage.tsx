import { useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { requestOtp } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { useDocumentTitle } from '../shared/hooks/use-document-title'

const APP_NAME = import.meta.env.VITE_APP_NAME ?? 'Cybercode Labs'

type LoginStep = 'credentials' | 'otp'

export default function LoginPage() {
  useDocumentTitle('login')

  const { completeLogin } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/home'

  const [step, setStep] = useState<LoginStep>('credentials')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleCredentialsSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setInfo('')
    setIsSubmitting(true)

    try {
      const result = await requestOtp(email, password)
      setInfo(result.message)
      setStep('otp')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo iniciar sesión')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleOtpSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await completeLogin(email, otp)
      navigate(from, { replace: true })
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Código de verificación inválido',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleBackToCredentials() {
    setStep('credentials')
    setOtp('')
    setError('')
    setInfo('')
  }

  return (
    <div className="page page--center">
      <div className="card auth-card">
        <div className="auth-card__header">
          <p className="eyebrow">{APP_NAME}</p>
          <h1>Iniciar sesión</h1>
          <p className="muted">
            {step === 'credentials'
              ? 'Ingresa tu correo y contraseña para recibir un código OTP.'
              : `Revisa tu correo (${email}) e ingresa el código de verificación.`}
          </p>
        </div>

        {step === 'credentials' ? (
          <form className="auth-form" onSubmit={handleCredentialsSubmit}>
            <label className="field">
              <span>Correo electrónico</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="usuario@example.com"
                required
              />
            </label>

            <label className="field">
              <span>Contraseña</span>
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                required
              />
            </label>

            {error ? <p className="form-error">{error}</p> : null}

            <button
              type="submit"
              className="btn btn--primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Enviando código…' : 'Enviar código OTP'}
            </button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleOtpSubmit}>
            <label className="field">
              <span>Código OTP</span>
              <input
                type="text"
                name="otp"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={otp}
                onChange={(event) => setOtp(event.target.value)}
                placeholder="123456"
                maxLength={6}
                required
              />
            </label>

            {info ? <p className="form-info">{info}</p> : null}
            {error ? <p className="form-error">{error}</p> : null}

            <button
              type="submit"
              className="btn btn--primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Verificando…' : 'Verificar e ingresar'}
            </button>

            <button
              type="button"
              className="btn btn--ghost"
              onClick={handleBackToCredentials}
              disabled={isSubmitting}
            >
              Volver
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
