import { shape, type Template } from '../../../botones/templates/kit';
import { lejos, ruta } from '../_coleccion';

export default {
  order: 7,
  id: 'col-ruta-recta', name: 'Imán de ruta: recta', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => ruta([
    shape('rect', 64, { name: 'Campo', h: 34, y: 16, fill: lejos }),
  ], [[-25, 9], [-10, 9], [10, 9], [25, 9]], { km: '389 km', tramo: 'Cusco a Puno', fecha: 'jul 2026', numero: 'N.º 1' }),
} satisfies Template;
