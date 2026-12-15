import { drawing, shape, type Template } from '../../../botones/templates/kit';
import { cielo, claro, lejos, ruta, tierra } from '../_coleccion';
import { poly } from '../_trazos';

export default {
  order: 10,
  id: 'col-ruta-lago', name: 'Imán de ruta: puente', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => ruta([
    shape('rect', 64, { name: 'Campo', h: 34, y: 16, fill: lejos }),
    drawing(poly([[-17, 1], [17, 1], [12, 33], [-12, 33]]), [64, 66], { name: 'Agua', fill: cielo }),
    drawing([[-6, 3], [7, 2.6], [-5.6, 15.6], [5.4, 16]].map(([x, y]) => `M${x - 2.5} ${y}h5v0.6h-5Z`).join(''), [64, 40], { name: 'Brillos', fill: claro }),
    drawing([-11, 0, 11].map((x) => `M${x - 1.2} 9h2.4v7.6h-2.4Z`).join(''), [64, 40], { name: 'Pilares', fill: tierra }),
  ], [[-25, 9], [-10, 9], [10, 9], [25, 9]], { km: '440 km', tramo: 'Cusco a Puerto Maldonado', fecha: 'abr 2027', numero: 'N.º 4' }),
} satisfies Template;
