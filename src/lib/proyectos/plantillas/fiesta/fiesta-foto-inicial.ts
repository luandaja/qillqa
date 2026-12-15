import { asset, bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { girar, hueco } from '../_piezas';

export default {
  order: 35,
  id: 'fiesta-foto-inicial', name: 'De inicial a la universidad (2 fotos)', style: 'Fotos', occasion: 'Graduación',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ kind: 'pattern', a: '#a9c8e0', b: '#fffaf0', pattern: 'cuadricula', tile: 5, alpha: 0.6 }),
      layers: [
        hueco('circle', 31, round ? 9.4 : 10.4, round ? -3.6 : -5, { name: 'Foto de ahora', stroke: 1.8, color: '#1d3a6b' }),
        asset('birrete', 15.5, { name: 'Birrete', x: round ? 12 : 13, y: round ? -20 : -21.4, rot: 10 }),
        ...girar([
          shape('rect', 18.6, { name: 'Sombra', h: 22.4, x: 0.7, y: 0.8, fill: '#1d3a6b', opacity: 0.25 }),
          shape('rect', 18.6, { name: 'Papel', h: 22.4, fill: '#ffffff' }),
          hueco('rect', 16, 0, -1.8, { name: 'Foto de inicial', h: 16, filter: { mode: 'vintage' } }),
          text('inicial', { name: 'Antes', font: 'Permanent Marker', size: 3.7, color: '#d9402b', y: 8.6 }),
          shape('cinta-adhesiva', 9, { name: 'Cinta', h: 3.2, y: -11.2, rot: 5, fill: '#f5c24c', opacity: 0.9 }),
        ], -8, round ? -14.8 : -16, round ? -4.4 : -8),
        drawing('M-6-2.6C-3 2.6 3 3 6-0.4M3-1.2L6.2-0.6L5.6 2.6', [12.4, 6], { name: 'Flecha', filled: false, stroke: 0.9, strokeColor: '#d9402b', x: -6.4, y: round ? 11.6 : 8.8, rot: -8 }),
        shape('rect', 72, { name: 'Pie', h: 24, y: 28, fill: '#1d3a6b' }),
        text('¡INGENIERA!', { name: 'Ahora', font: 'Titan One', size: round ? 6 : 7.4, color: '#ffd35c', y: round ? 19.8 : 20.4, maxW: round ? 36 : 48 }),
        text('PROMO 2026', { name: 'Promo', font: 'Bebas Neue', size: 3.8, spacing: 0.9, color: '#ffffff', x: 0.4, y: round ? 25 : 26 }),
      ],
    });
  },
} satisfies Template;
