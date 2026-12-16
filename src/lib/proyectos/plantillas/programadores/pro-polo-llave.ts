import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 1,
  id: 'pro-polo-llave', name: 'La llave', style: 'Tipográfico', occasion: 'Programadores',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('{', { name: 'Llave', font: 'JetBrains Mono', weight: 700, size: 190, color: '#f8f8f6', y: -24, maxW: 236 }),
      text('// allison', { name: 'Nombre', font: 'JetBrains Mono', weight: 700, size: 17, color: '#f3d23b', y: 112, maxW: 226 }),
    ],
  }),
} satisfies AreaTemplate;
