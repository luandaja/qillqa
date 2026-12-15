import { type Template } from '../../../botones/templates/kit';
import { boton, dato, serif, titular } from '../_foto';

export default {
  order: 8,
  id: 'cor-boton-chiriuchu', name: 'Vine por el chiriuchu', style: 'Tipográfico', occasion: 'Corpus Christi',
  make: (s) => boton(s, '#c3242f', () => [
    serif('vine por el', 8.4, -11.4, { name: 'Frase', maxW: 40 }),
    titular('CHIRIUCHU', 13.4, 2, { name: 'Plato', maxW: 50 }),
    dato('Corpus, Cusco 2027', 14.6, { name: 'Dato', color: '#f3d23b', maxW: 36 }),
  ]),
} satisfies Template;
