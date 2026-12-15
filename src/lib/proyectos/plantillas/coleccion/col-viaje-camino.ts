import { drawing, type Template } from '../../../botones/templates/kit';
import { claro, fondoCerca, fondoLejos, horizonte, tierra } from '../_coleccion';
import { poly } from '../_trazos';

export default {
  order: 5,
  id: 'col-viaje-camino', name: 'Imán de viaje: carretera', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => horizonte([
    fondoLejos([[-17, -9], [-10, -5], [-4, -7.5], [0, -4], [7, -8], [13, -12], [19, -5]]),
    fondoCerca([[-14, 0], [-4, -1.4], [4, -1.4], [15, 0.4]]),
    drawing(poly([[-0.7, -1.5], [0.7, -1.5], [11, 9], [-11, 9]]), [64, 40], { name: 'Camino', fill: tierra }),
    drawing([[-0.9, 0.2, 0.1], [0.5, 2.1, 0.22], [3, 5.2, 0.4], [6.2, 9, 0.62]].map(([a, b, r]) => poly([[-r, a], [r, a], [r * 1.5, b], [-r * 1.5, b]])).join(''), [64, 40], { name: 'Línea', fill: claro }),
  ], { lugar: 'PATAPAMPA', dato: '4910 m, Arequipa', fecha: 'oct 2027', numero: 'N.º 5' }),
} satisfies Template;
