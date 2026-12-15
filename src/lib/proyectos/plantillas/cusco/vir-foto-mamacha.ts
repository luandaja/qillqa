import { type Template } from '../../../botones/templates/kit';
import { boton, dato, plena, serif, TINTA } from '../_foto';

export default {
  order: 12,
  id: 'vir-foto-mamacha', name: 'Mamacha Carmen (foto)', style: 'Fotos', occasion: 'Virgen del Carmen',
  make: (s) => boton(s, TINTA, (round) => [
    plena({ bright: -14, contrast: 6 }),
    serif('Mamacha\nCarmen', 10.6, round ? -9 : -15, { name: 'Título', x: round ? -4 : -8, maxW: 40 }),
    dato('Paucartambo, 16 de julio', round ? 19 : 23, { name: 'Dato', size: 2.8, maxW: 36 }),
  ]),
} satisfies Template;
