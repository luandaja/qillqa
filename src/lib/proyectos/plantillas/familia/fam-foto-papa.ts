import type { Template } from '../../../botones/templates/kit';
import { boton, duo, plena, TINTA, titular } from '../_foto';

export default {
  order: 30,
  id: 'fam-foto-papa', name: 'Papá en dos tintas', style: 'Fotos', occasion: 'Día del Padre',
  make: (s) => boton(s, TINTA, (round) => [
    plena(duo('#0c1a3d', '#a9c8ea')),
    titular('PAPÁ', round ? 17 : 20, 0, { name: 'Papá', x: round ? -12.5 : -12, rot: -90, color: '#ffd400', maxW: round ? 44 : 54 }),
  ]),
} satisfies Template;
