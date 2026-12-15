import type { Template } from '../../../botones/templates/kit';
import { boton, duo, plena, serif, titular } from '../_foto';

export default {
  order: 5,
  id: 'ami-foto-rol', name: 'Su foto y su cargo', style: 'Fotos', occasion: 'Grupo de amigos',
  make: (s) => boton(s, '#161616', (round) => [
    plena(duo('#13233f', '#c9bda4')),
    titular('LA DE LAS FOTOS', round ? 9 : 10.5, 0, { name: 'Quién', x: round ? -15 : -21, rot: -90, color: '#f3d23b', maxW: round ? 40 : 51 }),
    serif('los de siempre', 4.8, round ? 18.6 : 23, { name: 'Grupo', x: round ? 5 : 9, maxW: 26 }),
  ]),
} satisfies Template;
