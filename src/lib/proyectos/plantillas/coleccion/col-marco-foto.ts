import type { Template } from '../../../botones/templates/kit';
import { completos } from '../../ajustes';
import { MARCO, marcoDe } from './_marco';

const ajustes = { lista: MARCO, titulo: 'Marco del juego', dice: 'marco juego set borde fotos cuadro paspartú mosaico recuerdo', make: marcoDe };

// La foto y su parte del marco: juntas, un solo marco da la vuelta a todas
export default {
  order: 10, id: 'col-marco-foto', name: 'Foto con marco de juego', style: 'Colección', occasion: 'Viajes', fits: ['square'], ajustes,
  make: () => marcoDe(completos(ajustes)),
} satisfies Template;
