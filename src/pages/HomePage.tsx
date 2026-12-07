import { useMemo, useState } from 'react'
import { CryptoList } from '../components/CryptoList'
import { SearchForm } from '../components/SearchForm'
import { StatusMessage } from '../components/StatusMessage'
import { CATALOG } from '../data/catalog'
import { useCryptoItems } from '../hooks/useCryptoItems'
import { usePageTitle } from '../hooks/usePageTitle'
import { selectFavoritesCount, useFavoritesStore } from '../store/favoritesStore'
import type { SearchCriteria } from '../types/crypto'
import { filterAndSort } from '../utils/filterAndSort'

const ALL_IDS = CATALOG.map((coin) => coin.id)

export function HomePage() {
  usePageTitle('Consulta de criptomonedas')

  const [criteria, setCriteria] = useState<SearchCriteria | null>(null)
  // Dato derivado del store global: la cantidad se calcula, no se guarda aparte.
  const favoritesCount = useFavoritesStore(selectFavoritesCount)

  const { request, reload } = useCryptoItems(ALL_IDS, criteria !== null)

  // Dato derivado: la colección visible se calcula, no se guarda en estado.
  const visibleItems = useMemo(
    () =>
      request.status === 'success' && criteria
        ? filterAndSort(request.items, criteria)
        : [],
    [request, criteria],
  )
  // Dato derivado: la cantidad de resultados sale de la colección visible.
  const resultCount = visibleItems.length

  function renderResults() {
    if (criteria === null) return <StatusMessage view="initial" />
    if (request.status === 'loading') return <StatusMessage view="loading" />
    if (request.status === 'error') {
      return <StatusMessage view="error" detail={request.message} onRetry={reload} />
    }
    if (resultCount === 0) return <StatusMessage view="empty" />
    return (
      <>
        <p className="results-summary" role="status">
          {resultCount === 1 ? '1 resultado' : `${resultCount} resultados`}
          {' · '}
          {favoritesCount === 1 ? '1 favorita' : `${favoritesCount} favoritas`}
        </p>
        <CryptoList items={visibleItems} />
        <button type="button" className="btn btn-refresh" onClick={reload}>
          Actualizar precios
        </button>
      </>
    )
  }

  return (
    <>
      <h1>Consulta de criptomonedas</h1>
      <p className="lead">Precios en dólares estadounidenses (USD) vía CoinGecko.</p>
      <SearchForm
        onSearch={setCriteria}
        onClear={() => setCriteria(null)}
        isLoading={criteria !== null && request.status === 'loading'}
      />
      <section aria-labelledby="results-heading" className="results">
        <h2 id="results-heading" className="visually-hidden">
          Resultados
        </h2>
        {renderResults()}
      </section>
    </>
  )
}
