import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 28,
  id: 'pro-gorro-tocar', name: 'Funciona. No lo toques.', style: 'Tipográfico', occasion: 'Programadores',
  product: 'gorro', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('// funciona.', { name: 'Frase', font: 'JetBrains Mono', weight: 700, size: 13, color: '#161616', y: -8, maxW: 94 }),
      text('// no lo toques.', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 13, color: '#c3242f', y: 10, maxW: 94 }),
    ],
  }),
} satisfies AreaTemplate;
