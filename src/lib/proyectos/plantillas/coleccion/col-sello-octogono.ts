import { type AreaTemplate } from '../../../botones/templates/kit';
import { cerca, claro } from '../_coleccion';
import { octogono } from '../stickers/_formas';
import { datos } from './_sello';

export default {
  order: 16,
  id: 'col-sello-octogono', name: 'Sello de viaje: octógono', style: 'Colección', occasion: 'Viajes',
  product: 'sticker', zone: 'contorno', base: claro, edge: 1.5,
  make: () => ({
    layers: [
      octogono(48, { name: 'Papel', fill: claro }),
      octogono(45, { name: 'Borde', filled: false, stroke: 1.3, strokeColor: cerca }),
      ...datos({ lugar: 'AREQUIPA', dato: 'Cañón del Colca', fecha: '03.10.26', numero: 'N.º 2' }, { numero: -14, lugar: -2.6, dato: 8, fecha: 14.2 }, { lugar: 35, otros: 28 }, 10),
    ],
  }),
} satisfies AreaTemplate;
