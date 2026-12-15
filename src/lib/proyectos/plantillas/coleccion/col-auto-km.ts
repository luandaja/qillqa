import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { cerca, cielo, claro, tierra } from '../_coleccion';

// hito de carretera: cabeza redonda y el kilómetro en grande
export default {
  order: 20,
  id: 'col-auto-km', name: 'Hito del auto', style: 'Colección', occasion: 'Para el auto',
  product: 'sticker', zone: 'contorno', base: claro, edge: 2,
  make: () => ({
    layers: [
      drawing('M-18 27V-9A18 18 0 0 1 18 -9V27Z', [36, 54], { name: 'Hito', fill: tierra }),
      drawing('M-18 -7V-9A18 18 0 0 1 18 -9V-7Z', [36, 54], { name: 'Cabeza', fill: cerca }),
      text('100 000', { name: 'Altura', font: 'Anton', size: 10.5, color: claro, y: 3, maxW: 32 }),
      text('kilómetros', { name: 'Unidad', font: 'Space Grotesk Variable', weight: 700, size: 4.2, color: cielo, y: 11.6, maxW: 32 }),
      text('EL FIEL', { name: 'Abra', font: 'Archivo Black', size: 4.6, color: claro, y: -14.4, maxW: 28 }),
      text('mar 2027', { name: 'Fecha', font: 'Space Grotesk Variable', weight: 700, size: 3.4, color: claro, y: 20.6, maxW: 30 }),
    ],
  }),
} satisfies AreaTemplate;
