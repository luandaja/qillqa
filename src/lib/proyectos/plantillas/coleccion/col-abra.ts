import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { cerca, cielo, claro, tierra } from '../_coleccion';
import { placa } from '../stickers/_formas';
import { poly } from '../_trazos';

// el letrero que espera arriba de la subida
export default {
  order: 19,
  id: 'col-abra', name: 'Abra cruzada', style: 'Colección', occasion: 'Para el auto',
  product: 'sticker', zone: 'contorno', base: claro, edge: 2,
  make: () => ({
    layers: [
      placa(56, 40, 3, { name: 'Letrero', fill: tierra }),
      drawing(poly([[-28, -1], [-16, -10], [-10, -6], [-1, -14.5], [7, -7.5], [13, -11], [28, -1], [28, 2], [-28, 2]]), [56, 40], { name: 'Cerros', fill: cerca }),
      text('4910 m', { name: 'Altura', font: 'Anton', size: 14.5, color: claro, y: 2.2, maxW: 50 }),
      text('PATAPAMPA', { name: 'Abra', font: 'Archivo Black', size: 4.4, color: cielo, y: 12, maxW: 48 }),
      text('oct 2026', { name: 'Fecha', font: 'Space Grotesk Variable', weight: 700, size: 3.2, color: claro, y: 16.7, maxW: 40 }),
    ],
  }),
} satisfies AreaTemplate;
