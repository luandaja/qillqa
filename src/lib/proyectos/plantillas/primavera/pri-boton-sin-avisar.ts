import type { Template } from '../../../botones/templates/kit';
import { boton, dato, serif } from '../_foto';

export default {
  order: 2,
  id: 'pri-boton-sin-avisar', name: 'Llegó sin avisar', style: 'Tipográfico', occasion: 'Primavera',
  make: (s) => boton(s, '#e2557f', () => [
    serif('llegó', 15, -10.5, { name: 'Frase', maxW: 44 }),
    serif('sin avisar', 13, 4, { name: 'Remate', maxW: 48 }),
    dato('23 de septiembre', 17.4, { name: 'Fecha', size: 3.4, color: '#ffe58a', maxW: 36 }),
  ]),
} satisfies Template;
