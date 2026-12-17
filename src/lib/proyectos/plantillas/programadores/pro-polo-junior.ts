import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 14,
  id: 'pro-polo-junior', name: 'Mi practicante es una IA', style: 'Tipográfico', occasion: 'Programadores',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('MI PRACTICANTE\nES UNA IA', { name: 'Frase', font: 'Anton', size: 50, color: '#f8f8f6', y: -46, maxW: 236 }),
      text('// y igual le reviso todo', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 16, color: '#f3d23b', y: 34, maxW: 228 }),
    ],
  }),
} satisfies AreaTemplate;
