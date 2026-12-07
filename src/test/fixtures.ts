import type { CryptoItem } from '../types/crypto'

export const ITEMS: CryptoItem[] = [
  {
    id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', description: 'Descripción de Bitcoin.',
    usd: 65000, change24h: 1.5, marketCap: 1.2e12,
  },
  {
    id: 'ethereum', name: 'Ethereum', symbol: 'ETH', description: 'Descripción de Ethereum.',
    usd: 3200, change24h: -0.8, marketCap: 3.8e11,
  },
  {
    id: 'solana', name: 'Solana', symbol: 'SOL', description: 'Descripción de Solana.',
    usd: 150, change24h: 4.2, marketCap: 7e10,
  },
]
