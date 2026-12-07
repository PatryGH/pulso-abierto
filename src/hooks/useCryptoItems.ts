import { useEffect, useState } from 'react'
import { fetchCryptoItems } from '../services/coingeckoService'
import type { CryptoId, CryptoItem } from '../types/crypto'

export type Request =
  | { status: 'loading' }
  | { status: 'success'; items: CryptoItem[] }
  | { status: 'error'; message: string }

type Settled = { key: string; outcome: Exclude<Request, { status: 'loading' }> }

/**
 * Coordina la consulta externa: carga, resultado, error y reintento.
 * - `enabled` evita consultar hasta que la persona lo pida.
 * - `reload` incrementa un contador para volver a ejecutar el efecto.
 * - Cada respuesta se guarda con la clave de la consulta que la originó;
 *   si la clave actual es otra, se sigue mostrando "cargando" (sin setState
 *   síncrono dentro del efecto).
 */
export function useCryptoItems(ids: readonly CryptoId[], enabled: boolean) {
  const [settled, setSettled] = useState<Settled | null>(null)
  const [attempt, setAttempt] = useState(0)
  const idsKey = ids.join(',')
  const key = `${idsKey}#${attempt}`

  useEffect(() => {
    if (!enabled) return

    // Evita resultados desactualizados: si cambia algo antes de terminar,
    // la solicitud anterior se cancela y su respuesta se ignora.
    const controller = new AbortController()

    fetchCryptoItems(idsKey.split(',') as CryptoId[], controller.signal)
      .then((items) => {
        if (!controller.signal.aborted) {
          setSettled({ key, outcome: { status: 'success', items } })
        }
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        const message = error instanceof Error ? error.message : 'Error desconocido'
        setSettled({ key, outcome: { status: 'error', message } })
      })

    return () => controller.abort()
  }, [idsKey, enabled, key])

  const request: Request =
    settled && settled.key === key ? settled.outcome : { status: 'loading' }

  return {
    request,
    reload: () => setAttempt((previous) => previous + 1),
  }
}
