import { describe, expect, it } from 'vitest'
import { FAVORITES_STORAGE_KEY, useFavoritesStore } from './favoritesStore'

describe('favoritesStore', () => {
  it('agrega y quita favoritos sin mutar el arreglo anterior', () => {
    const before = useFavoritesStore.getState().favoriteIds
    useFavoritesStore.getState().toggleFavorite('bitcoin')
    const afterAdd = useFavoritesStore.getState().favoriteIds
    expect(afterAdd).toEqual(['bitcoin'])
    expect(afterAdd).not.toBe(before)
    expect(before).toEqual([])

    useFavoritesStore.getState().toggleFavorite('bitcoin')
    expect(useFavoritesStore.getState().favoriteIds).toEqual([])
  })

  it('persiste únicamente los favoritos en localStorage', () => {
    useFavoritesStore.getState().toggleFavorite('solana')
    const saved = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY)!)
    expect(Object.keys(saved.state)).toEqual(['favoriteIds'])
    expect(saved.state.favoriteIds).toEqual(['solana'])
  })

  it('recupera los favoritos guardados al rehidratar', async () => {
    localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify({ state: { favoriteIds: ['ethereum'] }, version: 0 }),
    )
    await useFavoritesStore.persist.rehydrate()
    expect(useFavoritesStore.getState().favoriteIds).toEqual(['ethereum'])
  })

  it('ignora al rehidratar los ids que ya no existen en el catálogo', async () => {
    localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify({ state: { favoriteIds: ['dogecoin', 'bitcoin'] }, version: 0 }),
    )
    await useFavoritesStore.persist.rehydrate()
    expect(useFavoritesStore.getState().favoriteIds).toEqual(['bitcoin'])
  })
})
