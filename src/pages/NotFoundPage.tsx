import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

interface NotFoundPageProps {
  title?: string
  message?: string
}

export function NotFoundPage({
  title = 'Página no encontrada',
  message = 'La dirección que buscas no existe.',
}: NotFoundPageProps) {
  usePageTitle(title)
  return (
    <div className="status status-error" role="alert">
      <span className="status-icon" aria-hidden="true">🧭</span>
      <h1>{title}</h1>
      <p>{message}</p>
      <Link className="btn btn-primary" to="/">
        Ir a la consulta
      </Link>
    </div>
  )
}
