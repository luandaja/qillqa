import { type Template } from '../../../botones/templates/kit';
import { boton, dato, serif, titular, TINTA } from '../_foto';

export default {
  order: 6,
  id: 'car-boton-puchero', name: 'Vine por el puchero', style: 'Tipográfico', occasion: 'Carnaval',
  make: (s) => boton(s, '#f4efe2', () => [
    serif('vine por el', 8, -11.5, { name: 'Frase', color: TINTA, maxW: 40 }),
    titular('PUCHERO', 15.5, 2.6, { name: 'Plato', color: '#1f8a4c', maxW: 49 }),
    dato('carnaval, en familia', 15.4, { name: 'Dato', color: TINTA, maxW: 36 }),
  ]),
} satisfies Template;
