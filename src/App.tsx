import { NavLink, Route, Routes } from 'react-router-dom'
import { DetailPage } from './pages/DetailPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <header className="site-header">
        <p className="brand">Pulso Abierto</p>
        <nav aria-label="Principal">
          <NavLink to="/" end>
            Consulta
          </NavLink>
        </nav>
      </header>

      <main id="contenido" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/criptomonedas/:id" element={<DetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>Datos: CoinGecko. Uso académico.</p>
      </footer>
    </>
  )
}
