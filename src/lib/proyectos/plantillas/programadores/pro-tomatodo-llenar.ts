import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 7,
  id: 'pro-tomatodo-llenar', name: 'if (vacío)', style: 'Tipográfico', occasion: 'Programadores',
  product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({
    layers: [
      text('if (vacío)\nllenar();', { name: 'Código', font: 'JetBrains Mono', weight: 700, size: 10.2, color: '#f8f8f6', y: -8, maxW: 72 }),
      text('// café', { name: 'Comentario', font: 'JetBrains Mono', weight: 700, size: 9.4, color: '#f3d23b', y: 28, maxW: 66 }),
    ],
  }),
} satisfies AreaTemplate;
