import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { cielo, claro, tierra } from '../_coleccion';
import { placa } from '../stickers/_formas';
import { abra, apacheta } from './_abra';

// el paso, recortado, y delante el letrero donde todos paran a tomarse la foto
export default {
  order: 19,
  id: 'col-abra', name: 'Abra cruzada', style: 'Colección', occasion: 'Para el auto',
  product: 'sticker', zone: 'contorno', base: claro, edge: 2,
  make: () => ({
    layers: [
      ...abra(0, -10, 1.12),
      placa(56, 24, 2.4, { name: 'Letrero', y: 14.6, fill: tierra }),
      text('4316 m', { name: 'Altura', font: 'Anton', size: 11.4, color: claro, x: -5, y: 11.2, maxW: 40 }),
      text('ABRA MÁLAGA', { name: 'Abra', font: 'Archivo Black', size: 4.2, color: cielo, x: -5, y: 18.8, maxW: 40 }),
      text('jul 2026', { name: 'Fecha', font: 'Space Grotesk Variable', weight: 700, size: 3, color: claro, x: -5, y: 23.2, maxW: 36 }),
      ...apacheta(20.6, 25, 1.05),
    ],
  }),
} satisfies AreaTemplate;
