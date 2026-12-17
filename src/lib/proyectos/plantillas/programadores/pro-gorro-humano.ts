import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 23,
  id: 'pro-gorro-humano', name: 'Humano en el bucle', style: 'Tipográfico', occasion: 'Programadores',
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('humano\nen el bucle', { name: 'Frase', font: 'JetBrains Mono', weight: 700, size: 15, color: '#f8f8f6', y: -6, maxW: 94 }),
      text('// todavía', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 9, color: '#f3d23b', y: 18, maxW: 80 }),
    ],
  }),
} satisfies AreaTemplate;
