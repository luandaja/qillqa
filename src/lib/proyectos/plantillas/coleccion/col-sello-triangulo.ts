import { drawing, type AreaTemplate } from '../../../botones/templates/kit';
import { cerca, claro } from '../_coleccion';
import { poly } from '../_trazos';
import { datos } from './_sello';

export default {
  order: 18,
  id: 'col-sello-triangulo', name: 'Sello de viaje: triángulo', style: 'Colección', occasion: 'Viajes',
  product: 'sticker', zone: 'contorno', base: claro, edge: 1.5,
  make: () => ({
    layers: [
      drawing(poly([[-29, 22], [-27, 18.6], [-2, -25], [2, -25], [27, 18.6], [29, 22], [26, 25], [-26, 25]]), [58, 50], { name: 'Papel', fill: claro }),
      drawing(poly([[-25.2, 21], [0, -22.2], [25.2, 21]]), [50.4, 44], { name: 'Borde', filled: false, stroke: 1.3, strokeColor: cerca }),
      ...datos({ lugar: 'MÁNCORA', dato: 'Piura', fecha: '09.01.27', numero: 'N.º 4' }, { numero: -3.4, lugar: 5, dato: 12.4, fecha: 17 }, { lugar: 23, otros: 28 }, 7.6),
    ],
  }),
} satisfies AreaTemplate;
