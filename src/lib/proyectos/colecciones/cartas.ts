import type { Project } from '../proyecto';

// Cartas que se arman sin goma: el frente se cala y el interior lo dibuja el plumón (ver lib/cartas).
// Estas dos eran páginas fijas (/tarjeta-andina/ y /arbol-kantu/), que siguen abiertas. La tapa del calendario de adviento
// (/tapa-adviento/) es una sola pieza: va como plantilla suelta, `carta-tapa-adviento`, privada como su página (solo con `pnpm dev`).
export default [
  {
    id: 'carta-kantu', name: 'Tarjeta del kantu', occasion: 'Navidad', kind: 'set',
    about: 'El kantu calado en el frente de una R20 y, adentro, la dedicatoria sobre el inserto oscuro.',
    pieces: [
      { template: 'carta-kantu', label: 'Frente' },
      { template: 'carta-dedicatoria', label: 'Interior', base: '#18211d', colors: { '#18211d': '#f4f2ec' } },
    ],
  },
  {
    id: 'carta-kantu-solo', name: 'Kantu solo', occasion: 'Navidad', kind: 'set',
    about: 'El árbol en una sola pieza, calado en una carta blanca sobre un inserto rojo.',
    pieces: [
      { template: 'carta-kantu-solo', label: 'Frente' },
      { template: 'carta-dedicatoria', label: 'Interior', base: '#b3202a', colors: { '#18211d': '#f4f2ec' } },
    ],
  },
] satisfies Project[];
