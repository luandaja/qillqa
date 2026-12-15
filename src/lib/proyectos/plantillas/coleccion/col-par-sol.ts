import type { Template } from '../../../botones/templates/kit';
import { hole } from '../../../botones/templates/fotos/_comun';
import { claro, fondoCerca, fondoLejos } from '../_coleccion';
import { pareja } from './_pareja';

// la foto sale como un sol detrás de los cerros
export default {
  order: 8,
  id: 'col-par-sol', name: 'Foto en el sol', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => pareja([
    fondoLejos([[-19, -6], [-12, -3], [12, -4], [19, -8]]),
    hole('circle', 33, 0, -5.4, { stroke: 1.1, color: claro }),
    fondoCerca([[-20, 2.6], [-12, 5.4], [-2, 7.4], [8, 6.6], [16, 3.2], [20, 2.8]]),
  ], 'AQUÍ ESTUVIMOS', 'NAZCA'),
} satisfies Template;
