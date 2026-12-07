import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import * as service from '../services/coingeckoService'
import { ITEMS } from '../test/fixtures'
import { renderApp } from '../test/renderApp'

vi.mock('../services/coingeckoService', () => ({ fetchCryptoItems: vi.fn() })) // nunca se llama a CoinGecko real
const fetchMock = vi.mocked(service.fetchCryptoItems)

// El servicio simulado responde según los ids pedidos (listado: los 3; detalle: 1).
const respondWithItems = () =>
  fetchMock.mockImplementation(async (ids) => ITEMS.filter((item) => ids.includes(item.id)))

beforeEach(() => {
  fetchMock.mockReset()
})

describe('A. Favoritos', () => {
  it('marcar en el listado se refleja en el detalle y desmarcar en el detalle vuelve al listado', async () => {
    respondWithItems()
    const user = userEvent.setup()
    renderApp('/')

    await user.click(screen.getByRole('button', { name: 'Consultar' }))
    const btcFavorite = await screen.findByRole('button', { name: /favorita.*Bitcoin/ })
    expect(btcFavorite).toHaveAttribute('aria-pressed', 'false')

    await user.click(btcFavorite)
    expect(btcFavorite).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(/1 favorita$/)).toBeInTheDocument()

    // La misma selección aparece en la página de detalle.
    await user.click(screen.getByRole('link', { name: /Ver detalle.*Bitcoin/ }))
    const detailFavorite = await screen.findByRole('button', { name: /favorita.*Bitcoin/ })
    expect(detailFavorite).toHaveAttribute('aria-pressed', 'true')

    // Desmarcar en el detalle se ve al volver al listado.
    await user.click(detailFavorite)
    expect(detailFavorite).toHaveAttribute('aria-pressed', 'false')
    await user.click(screen.getByRole('link', { name: /Volver a la consulta/ }))
    await user.click(screen.getByRole('button', { name: 'Consultar' }))
    expect(await screen.findByText(/0 favoritas/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /favorita.*Bitcoin/ })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  })
})

describe('B. Consulta de datos', () => {
  it('muestra la carga y luego los resultados', async () => {
    let resolve!: (items: typeof ITEMS) => void
    fetchMock.mockReturnValue(new Promise((r) => (resolve = r)))
    const user = userEvent.setup()
    renderApp('/')

    expect(screen.getByText('Todavía no hay consulta')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Consultar' }))
    expect(screen.getByText('Cargando cotizaciones…')).toBeInTheDocument()

    resolve(ITEMS)
    expect(await screen.findByRole('heading', { name: 'Bitcoin' })).toBeInTheDocument()
    expect(screen.getByText(/3 resultados/)).toBeInTheDocument()
    expect(screen.queryByText('Cargando cotizaciones…')).not.toBeInTheDocument()
  })

  it('muestra el mensaje de ausencia de datos si la API no devuelve criptomonedas', async () => {
    fetchMock.mockResolvedValue([])
    const user = userEvent.setup()
    renderApp('/')

    await user.click(screen.getByRole('button', { name: 'Consultar' }))
    expect(await screen.findByText('Sin coincidencias')).toBeInTheDocument()
  })

  it('el filtro reduce los resultados y avisa si nada coincide', async () => {
    respondWithItems()
    const user = userEvent.setup()
    renderApp('/')

    await user.type(screen.getByLabelText('Buscar criptomoneda'), 'sol')
    await user.click(screen.getByRole('button', { name: 'Consultar' }))
    expect(await screen.findByText(/1 resultado/)).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Bitcoin' })).not.toBeInTheDocument()

    await user.clear(screen.getByLabelText('Buscar criptomoneda'))
    await user.type(screen.getByLabelText('Buscar criptomoneda'), 'zzz')
    await user.click(screen.getByRole('button', { name: 'Consultar' }))
    expect(await screen.findByText('Sin coincidencias')).toBeInTheDocument()
  })
})

describe('C. Error y recuperación', () => {
  it('muestra un mensaje comprensible y permite volver a intentar', async () => {
    fetchMock.mockRejectedValueOnce(new Error('La API respondió con el código 500'))
    fetchMock.mockResolvedValueOnce(ITEMS)
    const user = userEvent.setup()
    renderApp('/')

    await user.click(screen.getByRole('button', { name: 'Consultar' }))
    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('No pudimos obtener los datos')
    expect(alert).toHaveTextContent('código 500')

    await user.click(screen.getByRole('button', { name: 'Volver a intentar' }))
    expect(await screen.findByRole('heading', { name: 'Ethereum' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
