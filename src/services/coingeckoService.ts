import { CATALOG } from '../data/catalog'
import type { CryptoId, CryptoItem } from '../types/crypto'

const API_URL = 'https://api.coingecko.com/api/v3/simple/price'

/** Forma de la respuesta de CoinGecko (simple/price) para cada id. */
interface CoinGeckoEntry {
  usd?: number
  usd_24h_change?: number
  usd_market_cap?: number
}
type CoinGeckoResponse = Record<string, CoinGeckoEntry | undefined>

/**
 * Consulta los precios en USD de las criptomonedas indicadas.
 * Es la única parte de la aplicación que conoce la URL y los detalles de la solicitud.
 */
export async function fetchCryptoItems(
  ids: readonly CryptoId[],
  signal?: AbortSignal,
): Promise<CryptoItem[]> {
  const params = new URLSearchParams({
    ids: ids.join(','),
    vs_currencies: 'usd',
    include_24hr_change: 'true',
    include_market_cap: 'true',
  })

  const response = await fetch(`${API_URL}?${params}`, { signal })
  if (!response.ok) {
    throw new Error(`La API respondió con el código ${response.status}`)
  }

  const data = (await response.json()) as CoinGeckoResponse

  const items: CryptoItem[] = []
  for (const info of CATALOG) {
    if (!ids.includes(info.id)) continue
    const entry = data[info.id]
    if (typeof entry?.usd !== 'number') continue
    items.push({
      ...info,
      usd: entry.usd,
      change24h: typeof entry.usd_24h_change === 'number' ? entry.usd_24h_change : null,
      marketCap: typeof entry.usd_market_cap === 'number' ? entry.usd_market_cap : null,
    })
  }
  return items
}
