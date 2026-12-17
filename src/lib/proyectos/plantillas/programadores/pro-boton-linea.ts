import { type Template } from '../../../botones/templates/kit';
import { boton, dato, titular } from '../_foto';

export default {
  order: 31,
  id: 'pro-boton-linea', name: 'Un cambio de una línea', style: 'Tipográfico', occasion: 'Programadores',
  make: (s) => boton(s, '#f8f8f6', () => [
    dato('era un cambio de', -15.4, { name: 'Antes', font: 'JetBrains Mono', size: 3.9, color: '#161616', maxW: 36 }),
    titular('UNA LÍNEA', 12.4, .2, { name: 'Frase', color: '#161616', maxW: 48 }),
    dato('(3 semanas después)', 14.6, { name: 'Remate', font: 'JetBrains Mono', size: 3.6, color: '#c3242f', maxW: 38 }),
  ]),
} satisfies Template;
