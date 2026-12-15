import { arc, bg, drawing, text, type Template } from '../../../botones/templates/kit';
import { poly, type Pt } from '../_trazos';

/** El bisel de un cronómetro: sesenta rayas, una larga cada cinco. */
const bisel = Array.from({ length: 60 }, (_, i) => {
  const a = (i * Math.PI) / 30, c = Math.cos(a), s = Math.sin(a), r = i % 5 ? 26.2 : 24.2, w = i % 5 ? 0.25 : 0.5;
  return poly([[c * r - s * w, s * r + c * w], [c * 28 - s * w, s * 28 + c * w], [c * 28 + s * w, s * 28 - c * w], [c * r + s * w, s * r - c * w]] as Pt[]);
}).join('');
export default {
  order: 4,
  id: 'num-boton-ritmo', name: 'Mi ritmo', style: 'Números', occasion: 'Números y récords',
  fits: ['round', 'round37'],
  make: (s) => ({
    bg: bg({ a: '#0f4c5c' }),
    layers: [
      drawing(bisel, [58, 58], { name: 'Bisel', fill: '#f2efe4' }),
      text('5:37', { name: 'Ritmo', font: 'Anton', size: 17, color: '#ff9f6b', y: 0.6, maxW: 38 }),
      arc(s, 'RÉCORD PROPIO', 'top', { name: 'Arriba', font: 'Archivo Black', size: 4, spacing: 0.4, color: '#f2efe4', inset: 10 }),
      text('por kilómetro', { name: 'Unidad', font: 'Space Grotesk Variable', weight: 700, size: 4.2, color: '#f2efe4', y: 12.4, maxW: 34 }),
    ],
  }),
} satisfies Template;
