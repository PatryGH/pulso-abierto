import type { CryptoItem } from '../types/crypto'
import { CryptoCard } from './CryptoCard'

interface CryptoListProps {
  items: CryptoItem[]
}

/** Representa la colección de resultados con claves estables (id de CoinGecko). */
export function CryptoList({ items }: CryptoListProps) {
  return (
    <ul className="card-grid" aria-label="Criptomonedas encontradas">
      {items.map((item) => (
        <li key={item.id}>
          <CryptoCard item={item} />
        </li>
      ))}
    </ul>
  )
}
