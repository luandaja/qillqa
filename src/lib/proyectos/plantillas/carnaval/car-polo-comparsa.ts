import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 4,
  id: 'car-polo-comparsa', name: 'La comparsa', style: 'Tipográfico', occasion: 'Carnaval',
  product: 'polo', zone: 'espalda', base: '#2f5d4a',
  make: () => ({
    layers: [
      text('comparsa', { name: 'Palabra', font: 'Instrument Serif', size: 34, color: '#f3d23b', y: -150, maxW: 250 }),
      text('LOS DEL\nBARRIO', { name: 'Comparsa', font: 'Anton', size: 78, color: '#f8f8f6', y: -42, maxW: 262 }),
      text('Ximena, guía', { name: 'Quién', font: 'Space Grotesk Variable', weight: 700, size: 30, color: '#f3d23b', y: 84, maxW: 250 }),
    ],
  }),
} satisfies AreaTemplate;
