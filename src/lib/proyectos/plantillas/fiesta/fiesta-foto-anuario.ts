import { asset, bg, dims, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { girar, hueco, repetir } from '../_piezas';

export default {
  order: 34,
  id: 'fiesta-foto-anuario', name: 'Premio del anuario', style: 'Fotos', occasion: 'Graduación',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ kind: 'solid', a: '#f3ead6', grain: 0.2 }),
      layers: [
        shape('rect', 72, { name: 'Franja', h: 26, y: -24, fill: '#17365f' }),
        text('PROMO 2026', { name: 'Promo', font: 'Alfa Slab One', size: round ? 3.7 : 4.8, spacing: 0.4, color: '#f5c24c', y: round ? -22.2 : -24 }),
        ...girar([
          shape('rect', 26.4, { name: 'Papel de la foto', h: 29, y: 0, fill: '#ffffff' }),
          hueco('rect', 23.4, 0, -0.2, { h: 25.6, filter: { mode: 'vintage' } }),
        ], -3, 0, -3.4),
        ...repetir('estrella-icono', 'Estrella', [[-19.6, -4, 6.6, -14], [19.8, -7, 5, 12], [20.6, 2, 3.6, -8]], { tint: '#d9402b' }),
        asset('birrete-icono', 13, { name: 'Birrete', tint: '#17365f', x: -18.4, y: 5.4, rot: -16 }),
        shape('cinta', round ? 52 : 56, { name: 'Cinta', h: 13, y: 15.4, fill: '#d9402b' }),
        text('LA MÁS CHISTOSA', { name: 'Premio', font: 'Alfa Slab One', size: 4.8, color: '#ffffff', y: 14.4, maxW: round ? 34.5 : 37 }),
        text('votada por todo el salón', { name: 'Detalle', font: 'Caveat Variable', weight: 700, size: 5, color: '#17365f', y: round ? 23.6 : 24.6, maxW: round ? 30 : 46 }),
      ],
    });
  },
} satisfies Template;
