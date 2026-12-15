import type { Template } from '../../../botones/templates/kit';
import { fondoCerca, fondoLejos, horizonte } from '../_coleccion';
import { poza, vapor } from './_terma';

export default {
  order: 30,
  id: 'col-terma-poza', name: 'Aguas termales: de día', style: 'Colección', occasion: 'Aguas termales',
  fits: ['square'],
  make: () => horizonte([
    fondoLejos([[-19, -7], [-12, -12], [-5, -8], [3, -13], [11, -8], [18, -10]]),
    fondoCerca([[-19, 0], [-12, -2.4], [12, -2.4], [19, 0]]),
    ...poza(3),
    vapor([[-12, -3.6, 8], [0, -5, 10], [11.6, -3.6, 8]]),
  ], { lugar: 'COCALMAYO', dato: 'Santa Teresa, Cusco', fecha: '2026', numero: '42 °C' }, 'Temperatura'),
} satisfies Template;
