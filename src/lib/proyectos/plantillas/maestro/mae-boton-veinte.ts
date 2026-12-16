import { shape, text, type Template } from '../../../botones/templates/kit';
import { boton } from '../_foto';

export default {
  order: 1,
  id: 'mae-boton-veinte', name: 'Nota 20', style: 'Manuscrito', occasion: 'Día del Maestro',
  make: (s) => boton(s, '#fbfbf7', () => [
    text('20', { name: 'Nota', font: 'Permanent Marker', size: 35, color: '#d0202e', rot: -7, y: 3 }),
    shape('rect', 27, { name: 'Raya', h: 1.3, fill: '#d0202e', rot: -9, y: 18.6, x: 1 }),
    text('Miss Marcela', { name: 'Nombre', font: 'Caveat Variable', weight: 700, size: 7.4, color: '#23418f', y: -17.6, maxW: 34 }),
  ]),
} satisfies Template;
