import { type AreaTemplate } from '../../../botones/templates/kit';
import { cerca, claro } from '../_coleccion';
import { entrada } from '../stickers/_formas';
import { datos } from './_sello';

export default {
  order: 17,
  id: 'col-sello-boleto', name: 'Sello de viaje: boleto', style: 'Colección', occasion: 'Viajes',
  product: 'sticker', zone: 'contorno', base: claro, edge: 1.5,
  make: () => ({
    layers: [
      entrada(56, 31, 3.4, { name: 'Papel', fill: claro }),
      entrada(53, 28, 4, { name: 'Borde', filled: false, stroke: 1, strokeColor: cerca }),
      ...datos({ lugar: 'TAMBOPATA', dato: 'Madre de Dios', fecha: '21.04.27', numero: 'N.º 3' }, { numero: -10, lugar: -1.4, dato: 6.4, fecha: 10.8 }, { lugar: 41, otros: 34 }, 8.4),
    ],
  }),
} satisfies AreaTemplate;
