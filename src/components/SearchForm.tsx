import { useState } from 'react'
import type { FormEvent } from 'react'
import { SORT_OPTIONS, validateSearch } from '../schemas/searchSchema'
import type { SearchErrors } from '../schemas/searchSchema'
import type { SearchCriteria } from '../types/crypto'

interface SearchFormProps {
  onSearch: (criteria: SearchCriteria) => void
  onClear: () => void
  isLoading: boolean
}

/** Formulario controlado: sus valores y errores viven en este componente. */
export function SearchForm({ onSearch, onClear, isLoading }: SearchFormProps) {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('name')
  const [errors, setErrors] = useState<SearchErrors>({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = validateSearch({ query, sort })
    if (!result.success) {
      setErrors(result.errors)
      return
    }
    setErrors({})
    onSearch(result.data)
  }

  function handleClear() {
    setQuery('')
    setSort('name')
    setErrors({})
    onClear()
  }

  return (
    <form className="search-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="query">Buscar criptomoneda</label>
        <input
          id="query"
          name="query"
          type="text"
          value={query}
          placeholder="Ej.: bitcoin, eth, sol"
          autoComplete="off"
          aria-invalid={errors.query ? true : undefined}
          aria-describedby={errors.query ? 'query-error' : 'query-help'}
          onChange={(event) => setQuery(event.target.value)}
        />
        {errors.query ? (
          <p id="query-error" className="field-error">
            <span aria-hidden="true">⚠ </span>
            {errors.query}
          </p>
        ) : (
          <p id="query-help" className="field-help">
            Por nombre o símbolo. Déjalo vacío para ver las tres.
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="sort">Ordenar por</label>
        <select
          id="sort"
          name="sort"
          value={sort}
          aria-invalid={errors.sort ? true : undefined}
          aria-describedby={errors.sort ? 'sort-error' : undefined}
          onChange={(event) => setSort(event.target.value)}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.sort && (
          <p id="sort-error" className="field-error">
            <span aria-hidden="true">⚠ </span>
            {errors.sort}
          </p>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={isLoading}>
          Consultar
        </button>
        <button type="button" className="btn" onClick={handleClear}>
          Limpiar
        </button>
      </div>
    </form>
  )
}
