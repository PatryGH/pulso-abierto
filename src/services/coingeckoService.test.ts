import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchCryptoItems } from './coingeckoService'

function mockFetch(response: Partial<Response>) {
  const fetchMock = vi.fn().mockResolvedValue(response)
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

afterEach(() => vi.unstubAllGlobals())

describe('fetchCryptoItems (servicio)', () => {
  it('con una respuesta exitosa devuelve CryptoItem[] con la forma que usa la app', async () => {
    const fetchMock = mockFetch({
      ok: true,
      status: 200,
      json: async () => ({
        bitcoin: { usd: 65000, usd_24h_change: 1.5, usd_market_cap: 1.2e12 },
        solana: { usd: 150 },
      }),
    })

    const items = await fetchCryptoItems(['bitcoin', 'solana'])

    expect(items).toHaveLength(2)
    expect(items[0]).toMatchObject({
      id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC',
      usd: 65000, change24h: 1.5, marketCap: 1.2e12,
    })
    // Lo que la API no informa se adapta a null.
    expect(items[1]).toMatchObject({ id: 'solana', usd: 150, change24h: null, marketCap: null })

    const url = String(fetchMock.mock.calls[0][0])
    expect(url).toContain('api.coingecko.com/api/v3/simple/price')
    expect(url).toContain('ids=bitcoin%2Csolana')
  })

  it('con ok: false lanza un error que incluye el código HTTP', async () => {
    mockFetch({ ok: false, status: 429, json: async () => ({}) })
    await expect(fetchCryptoItems(['bitcoin'])).rejects.toThrow('429')
  })

  it('omite las monedas sin precio y devuelve [] si no hay datos', async () => {
    mockFetch({ ok: true, status: 200, json: async () => ({ bitcoin: {} }) })
    await expect(fetchCryptoItems(['bitcoin'])).resolves.toEqual([])
  })
})
