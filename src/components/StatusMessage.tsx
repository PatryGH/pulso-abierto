export type StatusView = 'initial' | 'loading' | 'empty' | 'error'

interface StatusMessageProps {
  view: StatusView
  detail?: string
  onRetry?: () => void
}

const TEXTS: Record<StatusView, { icon: string; title: string; body: string }> = {
  initial: {
    icon: '🔎',
    title: 'Todavía no hay consulta',
    body: 'Escribe el nombre o el símbolo de una criptomoneda y pulsa «Consultar».',
  },
  loading: {
    icon: '⏳',
    title: 'Cargando cotizaciones…',
    body: 'Estamos consultando los precios actuales.',
  },
  empty: {
    icon: '📭',
    title: 'Sin coincidencias',
    body: 'Ninguna criptomoneda disponible coincide con tu búsqueda. Prueba con «bitcoin», «ethereum» o «solana».',
  },
  error: {
    icon: '⚠',
    title: 'No pudimos obtener los datos',
    body: 'Ocurrió un problema al consultar la API.',
  },
}

/** Comunica el estado de la operación (inicial, carga, ausencia de datos o error). */
export function StatusMessage({ view, detail, onRetry }: StatusMessageProps) {
  const text = TEXTS[view]
  return (
    <div
      className={`status status-${view}`}
      role={view === 'error' ? 'alert' : 'status'}
      aria-live={view === 'error' ? 'assertive' : 'polite'}
    >
      <span className="status-icon" aria-hidden="true">
        {text.icon}
      </span>
      <h2>{text.title}</h2>
      <p>{text.body}</p>
      {view === 'error' && detail && <p className="status-detail">{detail}</p>}
      {view === 'error' && onRetry && (
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Volver a intentar
        </button>
      )}
    </div>
  )
}
