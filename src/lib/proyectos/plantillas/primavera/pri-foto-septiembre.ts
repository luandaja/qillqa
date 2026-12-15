import type { Template } from '../../../botones/templates/kit';
import { boton, plena, serif, titular } from '../_foto';

export default {
  order: 3,
  id: 'pri-foto-septiembre', name: 'Septiembre (foto)', style: 'Fotos', occasion: 'Primavera',
  make: (s) => boton(s, '#1f8a4c', (round) => [
    plena({ sat: 14, bright: -12 }),
    titular('23', round ? 25 : 30, round ? -8 : -10, { name: 'Día', x: round ? -10 : -13 }),
    serif('septiembre', round ? 7 : 8.4, round ? 9 : 11, { name: 'Mes', x: round ? -9 : -11 }),
  ]),
} satisfies Template;
