import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 5,
  id: 'car-polo-yunza', name: 'La yunza', style: 'Tipográfico', occasion: 'Carnaval',
  product: 'polo', zone: 'espalda', base: '#b3202a',
  make: () => ({
    layers: [
      text('YO TUMBÉ\nLA YUNZA', { name: 'Frase', font: 'Anton', size: 72, color: '#f8f8f6', y: -78, maxW: 262 }),
      text('y me toca el próximo año', { name: 'Remate', font: 'Instrument Serif', size: 32, color: '#f3d23b', y: 22, maxW: 258 }),
    ],
  }),
} satisfies AreaTemplate;
