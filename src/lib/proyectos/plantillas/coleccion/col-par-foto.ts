import type { Template } from '../../../botones/templates/kit';
import { slot } from '../../../botones/templates/fotos/_comun';
import { fondoCerca } from '../_coleccion';
import { pareja } from './_pareja';

export default {
  order: 7,
  id: 'col-par-foto', name: 'Foto que sigue al dibujo', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => pareja([slot(-32, -32, 32, 9.5), fondoCerca([[-20, 3.2], [-12, 6], [-3, 7.6], [6, 7.4], [14, 5.4], [20, 3.4]])], 'AQUÍ ESTUVIMOS', 'NAZCA'),
} satisfies Template;
