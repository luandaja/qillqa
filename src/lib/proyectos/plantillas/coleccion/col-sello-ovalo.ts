import { type AreaTemplate } from '../../../botones/templates/kit';
import { cerca, claro } from '../_coleccion';
import { ovalo } from '../_trazos';
import { datos } from './_sello';

export default {
  order: 15,
  id: 'col-sello-ovalo', name: 'Sello de viaje: óvalo', style: 'Colección', occasion: 'Viajes',
  product: 'sticker', zone: 'contorno', base: claro, edge: 1.5,
  make: () => ({
    layers: [
      ovalo(56, 37, { name: 'Papel', fill: claro }),
      ovalo(53.4, 34.4, { name: 'Borde', filled: false, stroke: 1.3, strokeColor: cerca }),
      ovalo(49.4, 30.4, { name: 'Filete', filled: false, stroke: 0.45, strokeColor: cerca }),
      ...datos({ lugar: 'PUNO', dato: 'Lago Titicaca', fecha: '14.07.26', numero: 'N.º 1' }, { numero: -10.8, lugar: -1.8, dato: 5.8, fecha: 10.6 }, { lugar: 38, otros: 26 }),
    ],
  }),
} satisfies AreaTemplate;
