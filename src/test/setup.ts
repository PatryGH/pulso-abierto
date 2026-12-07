import '@testing-library/jest-dom/vitest'
import { beforeEach } from 'vitest'
import { useFavoritesStore } from '../store/favoritesStore'

// Cada prueba parte de un estado limpio (store en memoria y localStorage).
beforeEach(() => {
  localStorage.clear()
  useFavoritesStore.setState({ favoriteIds: [] })
})
