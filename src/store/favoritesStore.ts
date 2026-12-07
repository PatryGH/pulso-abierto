import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { isCryptoId } from '../data/catalog'
import type { CryptoId } from '../types/crypto'

interface FavoritesState {
  favoriteIds: CryptoId[]
  toggleFavorite: (id: CryptoId) => void
}

export const FAVORITES_STORAGE_KEY = 'pulso-abierto-favoritos'

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      favoriteIds: [],
      // Inmutable: siempre se crea un arreglo nuevo (filter o spread), nunca push/splice.
      toggleFavorite: (id) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.includes(id)
            ? state.favoriteIds.filter((favoriteId) => favoriteId !== id)
            : [...state.favoriteIds, id],
        })),
    }),
    {
      name: FAVORITES_STORAGE_KEY,
      // Solo se guardan los favoritos: ni las acciones ni la carga o los errores.
      partialize: (state) => ({ favoriteIds: state.favoriteIds }),
      // Al recuperar, se descartan ids que no pertenecen al catálogo (dato guardado
      // por una versión anterior o editado a mano): así el contador coincide con lo que se ve.
      merge: (persisted, current) => {
        const saved = (persisted as { favoriteIds?: unknown } | undefined)?.favoriteIds
        const favoriteIds = Array.isArray(saved)
          ? saved.filter((id): id is CryptoId => typeof id === 'string' && isCryptoId(id))
          : []
        return { ...current, favoriteIds }
      },
    },
  ),
)

// Selectores: cada componente se suscribe solo a lo que necesita.
export const selectIsFavorite = (id: CryptoId) => (state: FavoritesState) =>
  state.favoriteIds.includes(id)
export const selectFavoritesCount = (state: FavoritesState) => state.favoriteIds.length
