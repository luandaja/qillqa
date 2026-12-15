import { type Template } from '../../../botones/templates/kit';
import { boton, dato, plena, serif, TINTA } from '../_foto';

export default {
  order: 10,
  id: 'cor-foto-entrada', name: 'La Entrada (foto)', style: 'Fotos', occasion: 'Corpus Christi',
  make: (s) => boton(s, TINTA, (round) => [
    plena({ bright: -16, contrast: 6 }),
    serif('Corpus', 15.5, round ? 5 : 8, { name: 'Fiesta', maxW: 48 }),
    dato('la Entrada, Cusco 2027', round ? 18.4 : 22, { name: 'Dato', size: 2.9, maxW: 38 }),
  ]),
} satisfies Template;
