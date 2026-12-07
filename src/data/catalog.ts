import type { CryptoId, CryptoInfo } from '../types/crypto'

export const CATALOG: readonly CryptoInfo[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    description:
      'Primera criptomoneda descentralizada (2009). Funciona sobre una red de pares sin autoridad central y suele usarse como reserva de valor.',
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    description:
      'Plataforma de contratos inteligentes. Su moneda, ether, se usa para pagar las operaciones y ejecutar aplicaciones descentralizadas.',
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    description:
      'Blockchain orientada a alto rendimiento y comisiones bajas, usada para aplicaciones descentralizadas y pagos rápidos.',
  },
]

export function isCryptoId(value: string | undefined): value is CryptoId {
  return CATALOG.some((coin) => coin.id === value)
}

export function getCryptoInfo(id: CryptoId): CryptoInfo {
  const info = CATALOG.find((coin) => coin.id === id)
  if (!info) throw new Error(`Criptomoneda no admitida: ${id}`)
  return info
}
