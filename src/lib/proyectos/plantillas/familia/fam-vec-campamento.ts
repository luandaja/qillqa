import { asset, band, bg, drawing, shape, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { repetir } from '../_piezas';

export default {
  order: 40,
  id: 'fam-vec-campamento', name: 'Papá aventurero', style: 'Insignia', occasion: 'Día del Padre',
  make: (s) => enCara(s, {
    bg: bg({ kind: 'solid', a: '#12303a' }),
    layers: [
      shape('circle', 46, { name: 'Cielo', fill: '#1f5566' }),
      shape('circle', 9, { name: 'Luna', x: 9, y: -12, fill: '#ffe3a1' }),
      ...repetir('estrella-icono', 'Estrella', [[-9, -14.6, 2.4], [-2, -17.4, 1.8], [15.6, -5.6, 1.8], [-15.4, -7, 2]], { tint: '#ffe3a1' }),
      drawing('M-21 8L-9 -11L-3.4 -2.4L2 -8.6L21 8Z', [42, 19], { name: 'Nevados', y: 0.6, fill: '#39808e' }),
      drawing('M-9 -11L-12.4 -5.6L-10 -6.6L-8.6 -4.8L-5.8 -6.2ZM2 -8.6L-0.8 -5.4L1.4 -5.8L3.4 -4.4L6 -5.1Z', [42, 22], { name: 'Nieve', y: -0.9, fill: '#f2f7f2' }),
      drawing('M-22.8 4C-14 0 14 0 22.8 4A23.1 23.1 0 0 1 -22.8 4Z', [46, 46], { name: 'Suelo', fill: '#2d6a4a' }),
      ...repetir('pino', 'Pino', [[-16.4, 2.4, 11.4], [-12, 4.8, 8], [17, 3.4, 10], [13.4, 6, 7]], { tint: '#174434' }),
      drawing('M0 -6.4L8.6 5L-8.6 5Z', [17.2, 11.4], { name: 'Carpa', x: -2.4, y: 6.6, fill: '#f2933a' }),
      drawing('M0 -6.4L2.8 5L-2.8 5Z', [17.2, 11.4], { name: 'Entrada', x: -2.4, y: 6.6, fill: '#4a2413' }),
      asset('fuego', 6, { name: 'Fogata', x: 9.8, y: 11 }),
      drawing('M-4 -1L4 1M-4 1L4 -1', [8, 2], { name: 'Leña', x: 9.8, y: 14.2, filled: false, stroke: 1.2, strokeColor: '#8a5631' }),
      ...band('round', 'PAPÁ AVENTURERO', 'SIN SEÑAL Y FELIZ', { inset: 0.9, size: 4, color: '#f2e3c2', ink: '#12303a', spacing: 0.35 }).map((l, i) => ({ ...l, name: ['Banda', 'Título', 'Lema'][i] })),
    ],
  }),
} satisfies Template;
