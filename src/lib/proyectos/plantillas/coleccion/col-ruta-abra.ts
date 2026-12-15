import { drawing, shape, type Template } from '../../../botones/templates/kit';
import { cerca, curva, lejos, ruta } from '../_coleccion';
import { poly } from '../_trazos';

export default {
  order: 9,
  id: 'col-ruta-abra', name: 'Imán de ruta: abra', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => ruta([
    shape('rect', 64, { name: 'Campo', h: 34, y: 16, fill: lejos }),
    drawing(poly([[-25, 18], [-19, 10], [-9, 4], [0, 2], [9, 4], [19, 10], [25, 18]]), [64, 40], { name: 'Cerro', fill: cerca }),
  ], curva([-25, 9], [[-15, 9], [-11, 3.2], [0, 3.2]], [[11, 3.2], [15, 9], [25, 9]]), { km: '4338 m', tramo: 'Abra La Raya', fecha: 'jul 2026', numero: 'N.º 3' }),
} satisfies Template;
