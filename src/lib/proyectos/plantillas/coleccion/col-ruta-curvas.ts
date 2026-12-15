import { shape, type Template } from '../../../botones/templates/kit';
import { curva, lejos, ruta } from '../_coleccion';

export default {
  order: 8,
  id: 'col-ruta-curvas', name: 'Imán de ruta: curvas', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => ruta([
    shape('rect', 64, { name: 'Campo', h: 34, y: 16, fill: lejos }),
  ], curva([-25, 9], [[-17, 9], [-16, 4.8], [-9, 4.8]], [[0, 4.8], [0, 11.6], [9, 11.6]], [[15, 11.6], [17, 9], [25, 9]]), { km: '610 km', tramo: 'Cusco a Arequipa', fecha: 'oct 2026', numero: 'N.º 2' }),
} satisfies Template;
