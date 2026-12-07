/** Identificadores de CoinGecko admitidos por la aplicación. */
export type CryptoId = 'bitcoin' | 'ethereum' | 'solana'

/** Datos estáticos de cada criptomoneda (no vienen de la API). */
export interface CryptoInfo {
  id: CryptoId
  name: string
  symbol: string
  description: string
}

/** Datos dinámicos que devuelve el servicio para una criptomoneda. */
export interface CryptoPrice {
  usd: number
  change24h: number | null
  marketCap: number | null
}

/** Criptomoneda lista para representar: datos estáticos + cotización. */
export interface CryptoItem extends CryptoInfo, CryptoPrice {}

export type SortKey = 'name' | 'price' | 'change'

/** Criterios ya validados con los que se filtra y ordena la colección. */
export interface SearchCriteria {
  query: string
  sort: SortKey
}
