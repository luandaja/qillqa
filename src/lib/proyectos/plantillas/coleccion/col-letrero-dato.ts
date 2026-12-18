import { bg, ring, text, type Template } from '../../../botones/templates/kit';
import { claro, dato } from '../_coleccion';
import { MONTE } from './_biomas';
import { filo } from './_letrero';

// el letrero al revés, para un dato: cuánto, y de qué. Va al lado del letrero o entre las fotos
export default {
  order: 8, id: 'col-letrero-dato', name: 'Letrero con un dato', style: 'Colección', occasion: 'Viajes', fits: ['square', 'round'],
  make: (s) => ({ bg: bg({ a: claro }), layers: [
    s === 'round' ? ring('circle', 53, 0.9, MONTE, { name: 'Filo del tablero' }) : { ...filo(0, 0, 45, 45, 0.9), strokeColor: MONTE },
    text('2850 m', { name: 'Dato', font: 'Anton', size: 13.4, spacing: 0.3, color: MONTE, y: -3, maxW: 38 }),
    dato('de altura', { name: 'Qué es', size: 5, color: MONTE, y: 8.6, maxW: 36 }),
  ] }),
} satisfies Template;
