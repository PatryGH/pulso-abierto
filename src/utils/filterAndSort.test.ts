import { describe, expect, it } from 'vitest'
import { ITEMS } from '../test/fixtures'
import { filterAndSort } from './filterAndSort'

const names = (items: typeof ITEMS) => items.map((item) => item.name)

describe('filterAndSort', () => {
  it('con búsqueda vacía devuelve las tres ordenadas por nombre', () => {
    expect(names(filterAndSort(ITEMS, { query: '', sort: 'name' }))).toEqual([
      'Bitcoin',
      'Ethereum',
      'Solana',
    ])
  })

  it('filtra por nombre o símbolo sin distinguir mayúsculas', () => {
    expect(names(filterAndSort(ITEMS, { query: 'ETH', sort: 'name' }))).toEqual(['Ethereum'])
    expect(names(filterAndSort(ITEMS, { query: 'sol', sort: 'name' }))).toEqual(['Solana'])
  })

  it('ordena por precio descendente', () => {
    expect(names(filterAndSort(ITEMS, { query: '', sort: 'price' }))).toEqual([
      'Bitcoin',
      'Ethereum',
      'Solana',
    ])
  })

  it('ordena por variación descendente y deja al final las que no tienen dato', () => {
    const withoutChange = ITEMS.map((item) =>
      item.id === 'solana' ? { ...item, change24h: null } : item,
    )
    expect(names(filterAndSort(withoutChange, { query: '', sort: 'change' }))).toEqual([
      'Bitcoin',
      'Ethereum',
      'Solana',
    ])
  })

  it('no modifica el arreglo original', () => {
    const copy = [...ITEMS]
    filterAndSort(ITEMS, { query: '', sort: 'price' })
    expect(ITEMS).toEqual(copy)
  })
})
