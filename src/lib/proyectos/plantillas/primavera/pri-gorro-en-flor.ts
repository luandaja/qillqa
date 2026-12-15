import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 4,
  id: 'pri-gorro-en-flor', name: 'En flor', style: 'Tipográfico', occasion: 'Primavera',
  product: 'gorro', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('en flor', { name: 'Frase', font: 'DM Serif Display', size: 27, color: '#1f8a4c', y: 0, maxW: 92 }),
    ],
  }),
} satisfies AreaTemplate;
