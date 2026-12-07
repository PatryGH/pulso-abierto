import { Link, useParams } from 'react-router-dom'
import { FavoriteButton } from '../components/FavoriteButton'
import { StatusMessage } from '../components/StatusMessage'
import { getCryptoInfo, isCryptoId } from '../data/catalog'
import { useCryptoItems } from '../hooks/useCryptoItems'
import { usePageTitle } from '../hooks/usePageTitle'
import type { CryptoId } from '../types/crypto'
import { changeTone, formatChange, formatCompactUsd, formatUsd } from '../utils/format'
import { NotFoundPage } from './NotFoundPage'

export function DetailPage() {
  // El identificador sale de la URL, así el detalle se reconstruye al recargar.
  const { id } = useParams<{ id: string }>()

  if (!isCryptoId(id)) {
    return (
      <NotFoundPage
        title="Criptomoneda no encontrada"
        message={`«${id ?? ''}» no corresponde a ninguna criptomoneda disponible.`}
      />
    )
  }
  return <CryptoDetail id={id} />
}

function CryptoDetail({ id }: { id: CryptoId }) {
  const info = getCryptoInfo(id)
  usePageTitle(info.name)
  const { request, reload } = useCryptoItems([id], true)
  const item = request.status === 'success' ? request.items[0] : undefined

  return (
    <>
      <p>
        <Link to="/">← Volver a la consulta</Link>
      </p>
      <h1>
        {info.name} <span className="symbol">{info.symbol}</span>
      </h1>
      <p className="lead">{info.description}</p>
      <p>
        <FavoriteButton id={id} name={info.name} />
      </p>

      {request.status === 'loading' && <StatusMessage view="loading" />}
      {request.status === 'error' && (
        <StatusMessage view="error" detail={request.message} onRetry={reload} />
      )}
      {request.status === 'success' && !item && <StatusMessage view="empty" />}
      {item && (
        <dl className="detail-list">
          <div>
            <dt>Precio actual</dt>
            <dd className="price">{formatUsd(item.usd)}</dd>
          </div>
          <div>
            <dt>Variación 24 h</dt>
            <dd className={`change change-${changeTone(item.change24h)}`}>
              {formatChange(item.change24h)}
            </dd>
          </div>
          <div>
            <dt>Capitalización de mercado</dt>
            <dd>{item.marketCap === null ? 'Sin dato' : formatCompactUsd(item.marketCap)}</dd>
          </div>
        </dl>
      )}
    </>
  )
}
