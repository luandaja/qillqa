import { text, type Template } from '../../../botones/templates/kit';
import { boton } from '../_foto';

export default {
  order: 2,
  id: 'muj-boton-pagame', name: 'Págame igual', style: 'Tipográfico', occasion: 'Día de la Mujer',
  make: (s) => boton(s, '#4b2a7c', () => [
    text('No me\nfelicites.', { name: 'Frase', font: 'Archivo Black', size: 8.6, color: '#cdb6f2', y: -9.5, maxW: 46 }),
    text('Págame\nigual.', { name: 'Remate', font: 'Archivo Black', size: 8.6, color: '#ffffff', y: 9.5, maxW: 46 }),
  ]),
} satisfies Template;
