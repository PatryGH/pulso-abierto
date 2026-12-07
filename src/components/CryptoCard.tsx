import { Link } from 'react-router-dom'
import { selectIsFavorite, useFavoritesStore } from '../store/favoritesStore'
import type { CryptoItem } from '../types/crypto'
import { changeTone, formatChange, formatUsd } from '../utils/format'
import { FavoriteButton } from './FavoriteButton'

interface CryptoCardProps {
  item: CryptoItem
}

/** Tarjeta reutilizable para una criptomoneda. */
export function CryptoCard({ item }: CryptoCardProps) {
  const isFavorite = useFavoritesStore(selectIsFavorite(item.id))
  return (
    <article className={`card${isFavorite ? ' card-favorite' : ''}`}>
      <header className="card-header">
        <h3>{item.name}</h3>
        <span className="symbol">{item.symbol}</span>
      </header>
      <p className="price">{formatUsd(item.usd)}</p>
      <p className={`change change-${changeTone(item.change24h)}`}>
        <span className="visually-hidden">Variación 24 horas: </span>
        {formatChange(item.change24h)}
      </p>
      <div className="card-actions">
        <FavoriteButton id={item.id} name={item.name} />
        <Link className="btn btn-link" to={`/criptomonedas/${item.id}`}>
          Ver detalle<span className="visually-hidden"> de {item.name}</span>
        </Link>
      </div>
    </article>
  )
}
