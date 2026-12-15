import { text, type Template } from '../../../botones/templates/kit';
import { boton, serif } from '../_foto';

export default {
  order: 3,
  id: 'ami-boton-apodo', name: 'El apodo', style: 'Tipográfico', occasion: 'Grupo de amigos',
  make: (s) => boton(s, '#c3242f', () => [
    text('LA QUE\nMANEJA', { name: 'Apodo', font: 'Anton', size: 17, color: '#ffffff', y: -2.5, maxW: 47 }),
    serif('los de siempre', 5.4, 20.6, { name: 'Grupo', maxW: 30 }),
  ]),
} satisfies Template;
