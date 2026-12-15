import { drawing, type Template } from '../../../botones/templates/kit';
import { cerca, claro, fondoCerca, fondoLejos, horizonte } from '../_coleccion';
import { poly } from '../_trazos';

export default {
  order: 1,
  id: 'col-viaje-montana', name: 'Imán de viaje: montaña', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => horizonte([
    fondoLejos([[-19, -5], [-14, -3], [-9, -8], [-3, -2], [8, -5], [14, -10], [20, -4]]),
    drawing(poly([[-21, 9], [-9, -7], [-6.5, -5.5], [0, -15], [3.5, -11.5], [5.5, -12.5], [20, 9]]), [64, 40], { name: 'Nevado', fill: cerca }),
    drawing(poly([[-11.6, -3.5], [-9, -7], [-6.5, -5.5], [0, -15], [3.5, -11.5], [5.5, -12.5], [11.5, -3.6], [8.4, -5.6], [5.6, -2.2], [3, -6.6], [0.2, -0.6], [-3.2, -5], [-6, -1.6], [-8.8, -4.4]]), [64, 40], { name: 'Nieve', fill: claro }),
    fondoCerca([[-18, 6], [-8, 7.5], [10, 7], [18, 5]]),
  ], { lugar: 'AUSANGATE', dato: '6384 m, Cusco', fecha: 'ago 2026', numero: 'N.º 1' }),
} satisfies Template;
