import type { Template } from '../../../botones/templates/kit';
import { boton, duo, plena, TINTA, titular } from '../_foto';

export default {
  order: 37,
  id: 'temp-foto-hal-naranja', name: 'Retrato de Halloween', style: 'Fotos', occasion: 'Halloween y Canción Criolla',
  make: (s) => boton(s, TINTA, (round) => [
    plena(duo('#0c0908', '#ff6b12', { contrast: 34, bright: -8 })),
    titular('31', 17, round ? -14.5 : -16.5, { name: 'Día', x: round ? -11 : -18.5, color: '#fff1dc' }),
    titular('10', 17, round ? 14.5 : 16.5, { name: 'Mes', x: round ? 11 : 18.5, color: '#fff1dc' }),
  ]),
} satisfies Template;
