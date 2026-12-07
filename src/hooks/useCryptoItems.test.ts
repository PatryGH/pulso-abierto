import { act, renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import * as service from '../services/coingeckoService'
import { ITEMS } from '../test/fixtures'
import type { CryptoItem } from '../types/crypto'
import { useCryptoItems } from './useCryptoItems'

vi.mock('../services/coingeckoService', () => ({ fetchCryptoItems: vi.fn() }))
const fetchMock = vi.mocked(service.fetchCryptoItems)

function deferred() {
  let resolve!: (items: CryptoItem[]) => void
  const promise = new Promise<CryptoItem[]>((r) => (resolve = r))
  return { promise, resolve }
}
const withPrice = (usd: number): CryptoItem[] => [{ ...ITEMS[0], usd }]

describe('useCryptoItems – consultas repetidas', () => {
  it('descarta la respuesta de una consulta anterior que llega tarde', async () => {
    const first = deferred() // consulta lenta
    const second = deferred() // consulta posterior (reintento), rápida
    fetchMock.mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise)

    const { result } = renderHook(() => useCryptoItems(['bitcoin'], true))
    act(() => result.current.reload())

    await act(async () => second.resolve(withPrice(2))) // llega primero la vigente
    await act(async () => first.resolve(withPrice(1))) // llega tarde la vieja

    expect(result.current.request).toEqual({ status: 'success', items: withPrice(2) })
  })
})
