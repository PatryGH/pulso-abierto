import { selectIsFavorite, useFavoritesStore } from '../store/favoritesStore'
import type { CryptoId } from '../types/crypto'

interface FavoriteButtonProps {
  id: CryptoId
  name: string
}

/** Botón de favorita: lee y modifica el store global, por eso funciona igual en cualquier vista. */
export function FavoriteButton({ id, name }: FavoriteButtonProps) {
  const isFavorite = useFavoritesStore(selectIsFavorite(id))
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)

  return (
    <button
      type="button"
      className="btn"
      aria-pressed={isFavorite}
      onClick={() => toggleFavorite(id)}
    >
      {isFavorite ? '★ En favoritas' : '☆ Marcar favorita'}
      <span className="visually-hidden"> {name}</span>
    </button>
  )
}
