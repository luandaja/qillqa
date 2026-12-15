import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 7,
  id: 'via-gorro-sol', name: 'Más cerca del sol', style: 'Tipográfico', occasion: 'Viajes',
  product: 'gorro', zone: 'frente', base: '#c9b48a',
  make: () => ({
    layers: [
      text('3399 m', { name: 'Altura', font: 'Alfa Slab One', size: 26, color: '#1f2b4d', y: -7, maxW: 92 }),
      text('más cerca del sol', { name: 'Remate', font: 'DM Serif Display', size: 11.5, color: '#c3242f', y: 14, maxW: 90 }),
    ],
  }),
} satisfies AreaTemplate;
