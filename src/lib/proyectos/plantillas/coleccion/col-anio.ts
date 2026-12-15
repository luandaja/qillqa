import { bg, shape, text, type Template } from '../../../botones/templates/kit';
import { cielo, claro, tierra } from '../_coleccion';
import { slot } from '../../../botones/templates/fotos/_comun';

// el año pisa la foto: medio cuerpo sobre ella y medio sobre la franja
export default {
  order: 14,
  id: 'col-anio', name: 'Un año, una foto', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => ({
    bg: bg({ a: tierra }),
    layers: [
      slot(-32, -32, 32, 11),
      shape('rect', 64, { name: 'Franja', h: 24, y: 21, fill: tierra }),
      text('2026', { name: 'Año', font: 'Anton', size: 19, color: claro, y: 10.2, maxW: 34 }),
      text('el año de la mudanza', { name: 'Frase', font: 'Space Grotesk Variable', weight: 700, size: 3.6, color: cielo, y: 21.2, maxW: 45 }),
    ],
  }),
} satisfies Template;
