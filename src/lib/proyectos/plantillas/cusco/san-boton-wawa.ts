import { type Template } from '../../../botones/templates/kit';
import { boton, dato, serif, titular, TINTA } from '../_foto';

export default {
  order: 13,
  id: 'san-boton-wawa', name: 'Para mí, la wawa', style: 'Tipográfico', occasion: 'Todos los Santos',
  make: (s) => boton(s, '#f0b93a', () => [
    serif('para mí,', 9, -11, { name: 'Frase', color: TINTA, maxW: 40 }),
    titular('LA WAWA', 16, 3.4, { name: 'Pan', color: TINTA, maxW: 49 }),
    dato('1 de noviembre', 16.2, { name: 'Fecha', color: TINTA, maxW: 34 }),
  ]),
} satisfies Template;
