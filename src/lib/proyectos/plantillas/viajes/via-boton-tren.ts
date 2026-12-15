import { arc, bg, ring, shape, text, type Template } from '../../../botones/templates/kit';
import { medioDisco } from '../_trazos';

const TILT = -24;
export default {
  order: 4,
  id: 'via-boton-tren', name: 'Llegué en tren', style: 'Retro', occasion: 'Viajes',
  fits: ['round'],
  make: (s) => ({
    bg: bg({ a: '#f4ead2' }),
    layers: [
      shape('circle', 37, { name: 'Azul', fill: '#23356e' }),
      medioDisco(18.5, { name: 'Amarillo', fill: '#f0b53a', rot: TILT }),
      ring('circle', 37, 0.8, '#23356e', { name: 'Borde' }),
      text('llegué', { name: 'Frase', font: 'DM Serif Display', size: 8.6, color: '#f4ead2', x: -2.6, y: -6, rot: TILT, maxW: 26 }),
      text('en tren', { name: 'Remate', font: 'DM Serif Display', size: 8.6, color: '#23356e', x: 2.6, y: 5.6, rot: TILT, maxW: 27 }),
      arc(s, 'OLLANTAYTAMBO', 'top', { name: 'Lugar', font: 'Archivo Black', size: 5, spacing: 0.3, color: '#23356e', inset: 5.2 }),
      arc(s, 'VALLE SAGRADO', 'bottom', { name: 'Abajo', font: 'Archivo Black', size: 4.2, spacing: 0.3, color: '#23356e', inset: 5.2 }),
    ],
  }),
} satisfies Template;
