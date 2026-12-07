export function formatUsd(value: number): string {
  return new Intl.NumberFormat('es-UY', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value < 1 ? 4 : 2,
  }).format(value)
}

export function formatCompactUsd(value: number): string {
  return new Intl.NumberFormat('es-UY', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(value)
}

/** Devuelve texto con signo y flecha para no depender solo del color. */
export function formatChange(value: number | null): string {
  if (value === null) return 'Sin dato'
  const arrow = value >= 0 ? '▲' : '▼'
  const sign = value >= 0 ? '+' : '−'
  return `${arrow} ${sign}${Math.abs(value).toFixed(2)} %`
}

export function changeTone(value: number | null): 'up' | 'down' | 'neutral' {
  if (value === null) return 'neutral'
  return value >= 0 ? 'up' : 'down'
}
