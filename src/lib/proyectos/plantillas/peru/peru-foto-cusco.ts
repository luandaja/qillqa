import type { Template } from '../../../botones/templates/kit';
import { boton, dato, plena, serif, TINTA } from '../_foto';

export default {
  order: 31,
  id: 'peru-foto-cusco', name: 'Cusco, foto de portada', style: 'Fotos', occasion: 'Día del Cusco',
  make: (s) => boton(s, TINTA, (round) => [
    plena({ bright: -16, contrast: 8 }),
    serif('Cusco', 21, round ? 12.5 : 15.5, { name: 'Lugar', spacing: -0.6, maxW: round ? 44 : 52 }),
    dato('3399 m s. n. m.', round ? -22 : -23, { name: 'Altura', size: 3.1 }),
  ]),
} satisfies Template;
