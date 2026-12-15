import type { Template } from '../../../botones/templates/kit';
import { boton, dato, duo, plena, titular } from '../_foto';

export default {
  order: 3,
  id: 'car-foto-dos-tintas', name: 'Carnaval a dos tintas', style: 'Fotos', occasion: 'Carnaval',
  make: (s) => boton(s, '#c2185b', (round) => [
    plena(duo('#a3124f', '#ffd43b', { contrast: 18 })),
    titular('2027', round ? 19 : 21, round ? 13 : 15, { name: 'Año', x: round ? 3 : 4, color: '#ffffff' }),
    dato('Carnaval de Cajamarca', round ? -19 : -24, { name: 'Lugar', size: 3.2, maxW: round ? 36 : 50 }),
  ]),
} satisfies Template;
