import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 2,
  id: 'car-tomatodo-municion', name: 'No es agua', style: 'Tipográfico', occasion: 'Carnaval',
  product: 'tomatodo', zone: 'frente', base: '#9ec7c0',
  make: () => ({
    layers: [
      text('No es agua, es', { name: 'Frase', font: 'Instrument Serif', size: 14, color: '#161616', y: -20, maxW: 70 }),
      text('MUNICIÓN', { name: 'Remate', font: 'Anton', size: 30, color: '#161616', y: 2, maxW: 71 }),
    ],
  }),
} satisfies AreaTemplate;
