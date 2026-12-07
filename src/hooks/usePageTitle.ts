import { useEffect } from 'react'

/** Actualiza el título de la pestaña al cambiar de vista. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · Pulso Abierto`
  }, [title])
}
