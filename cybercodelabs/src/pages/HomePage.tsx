import { useAuth } from '../context/AuthContext'
import { useDocumentTitle } from '../shared/hooks/use-document-title'

export default function HomePage() {
  useDocumentTitle('Home')

  const { user, logout } = useAuth()
  const appName = import.meta.env.VITE_APP_NAME ?? 'Cybercode Labs'

  return (
    <div className="page">
      <header className="home-header">
        <div>
          <p className="eyebrow">{appName}</p>
          <h1>Bienvenido, {user?.fullName}</h1>
          <p className="muted">
            Sesión iniciada como <strong>{user?.email}</strong> ({user?.role})
          </p>
        </div>
        <button type="button" className="btn btn--ghost" onClick={logout}>
          Cerrar sesión
        </button>
      </header>

      <section className="card home-card">
        <h2>Panel principal</h2>
        <p>
          Esta es la página de inicio. Solo los usuarios autenticados pueden
          ver este contenido.
        </p>
      </section>
    </div>
  )
}
