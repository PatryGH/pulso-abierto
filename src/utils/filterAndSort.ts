import type { CryptoItem, SearchCriteria } from '../types/crypto'

/** Filtra por nombre o símbolo y ordena según el criterio, sin modificar el arreglo original. */
export function filterAndSort(items: CryptoItem[], criteria: SearchCriteria): CryptoItem[] {
  const needle = criteria.query.toLowerCase()
  const filtered = items.filter(
    (item) =>
      item.name.toLowerCase().includes(needle) ||
      item.symbol.toLowerCase().includes(needle),
  )
  // [...filtered] / filter crean un arreglo nuevo: no se modifica el original.
  return [...filtered].sort((a, b) => {
    if (criteria.sort === 'price') return b.usd - a.usd
    if (criteria.sort === 'change') return (b.change24h ?? -Infinity) - (a.change24h ?? -Infinity)
    return a.name.localeCompare(b.name)
  })
}
