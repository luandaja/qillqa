import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 8,
  id: 'pro-gorro-dormir', name: 'Pendiente: dormir', style: 'Tipográfico', occasion: 'Programadores',
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('// TODO:\ndormir', { name: 'Código', font: 'JetBrains Mono', weight: 700, size: 18, color: '#f8f8f6', y: 0, maxW: 94 }),
    ],
  }),
} satisfies AreaTemplate;
