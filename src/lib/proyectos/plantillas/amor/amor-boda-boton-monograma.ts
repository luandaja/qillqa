import { bg, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { LAUREL } from './_dibujos';

export default {
  order: 12,
  id: 'amor-boda-boton-monograma', name: 'Monograma con laurel', style: 'Clásico', occasion: 'Boda',
  make: (s) => enCara(s, {
    bg: bg({ a: '#f6f0e4' }),
    layers: [
      drawing(...LAUREL, { name: 'Laurel', y: 0.12, fill: '#6f8a5e' }),
      shape('heart', 4.57, { name: 'Corazón', h: 4.07, y: -23.39, fill: '#c49a3c' }),
      text('A', { name: 'Inicial 1', font: 'DM Serif Display', size: 17.4, color: '#1f2b4d', x: -5.7, y: -0.97, maxW: 14 }),
      text('J', { name: 'Inicial 2', font: 'DM Serif Display', size: 17.4, color: '#1f2b4d', x: 7.7, y: -0.97, maxW: 14 }),
      text('&', { name: 'Y', font: 'Instrument Serif', size: 11.6, color: '#c49a3c', x: 2, y: 1.61, maxW: 10.1 }),
      text('12 · 06 · 27', { name: 'Fecha', font: 'Space Grotesk Variable', size: 3.68, weight: 700, color: '#1f2b4d', x: 0.11, y: 10.17, spacing: 0.22, maxW: 30.4 }),
    ],
  }),
} satisfies Template;
