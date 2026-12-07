# Pulso Abierto

Aplicación web que consulta las cotizaciones de **Bitcoin, Ethereum y Solana** en dólares (USD) mediante la API pública de CoinGecko. Permite buscar y ordenar, ver el detalle de cada criptomoneda y marcar favoritas, que se conservan al recargar la página.

**Aplicación publicada:** https://pulso-abierto-ten-wine.vercel.app

## Tecnologías principales

- React 19 + TypeScript
- Vite (build y servidor de desarrollo)
- React Router (listado, detalle `/criptomonedas/:id` y página 404)
- Zustand con `persist` (favoritas guardadas en `localStorage`)
- Zod (validación del formulario)
- Vitest + Testing Library (pruebas)
- oxlint (lint)
- Vercel (despliegue)

## Requisitos

Node.js LTS y npm.

## Instalación y uso

```bash
npm install          # instala las dependencias
npm run dev          # ejecuta la aplicación en desarrollo
npm test             # ejecuta las pruebas (no hacen solicitudes reales a CoinGecko)
npm run lint         # revisa el código con oxlint
npm run build        # comprueba tipos y genera el build productivo en dist/
npm run preview      # sirve el build generado para comprobarlo (http://localhost:4173)
```

## Variables de entorno

El proyecto **no utiliza variables de entorno**: la API de CoinGecko se consulta sin clave.

## Rutas

- `/` consulta y resultados
- `/criptomonedas/:id` detalle (bitcoin, ethereum, solana)
- `*` página inexistente

## Despliegue en Vercel

Vercel detecta Vite automáticamente: comando de build `npm run build`, directorio de salida `dist`. El archivo `vercel.json` redirige todas las rutas a `index.html`, de modo que una ruta de detalle (por ejemplo `/criptomonedas/bitcoin`) pueda abrirse o recargarse directamente sin devolver un 404.

## Mejora de mantenibilidad (Actividad 4)

**Problema identificado:** `HomePage.tsx` mezclaba dos responsabilidades: la interfaz de la página y la lógica de filtrado y ordenamiento de las criptomonedas (`filterAndSort`). Esa lógica solo podía probarse indirectamente, renderizando toda la página.

**Cambio realizado:** se movió `filterAndSort` sin modificar su lógica a `src/utils/filterAndSort.ts` y `HomePage.tsx` ahora la importa. Se agregó `src/utils/filterAndSort.test.ts` con pruebas unitarias directas (búsqueda vacía, filtro por nombre o símbolo, orden por precio, orden por variación con datos faltantes e inmutabilidad del arreglo original).

**Cómo se comprobó que no hubo regresiones:**

- `npm test`: las 13 pruebas existentes (incluidas las de `HomePage`) siguen pasando, más las 5 nuevas (18 en total).
- `npm run lint` y `npm run build` terminan sin errores ni advertencias.
- Con `npm run preview` se repitió la consulta, el ordenamiento, el detalle, los favoritos y el formulario, con el mismo comportamiento que antes.

## Verificación final

- **Pruebas ejecutadas:** `npm test` → 5 archivos, 18 pruebas, todas correctas.
- **Build generado correctamente:** `npm run build` (`tsc -b` + `vite build`) sin errores.
- **Preview comprobado:** `npm run preview` — carga, consulta, navegación al detalle, recarga de la ruta de detalle, favoritos persistentes, validación del formulario, vista móvil (375 px) y escritorio (1280 px), sin errores en la consola.
- **Despliegue realizado:** Vercel — https://pulso-abierto-ten-wine.vercel.app
- **Fecha de verificación:** 06/12/2026
