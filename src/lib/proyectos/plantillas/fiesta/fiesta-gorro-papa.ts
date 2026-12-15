import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 13,
  id: 'fiesta-gorro-papa', name: 'Papá desde', style: 'Varsity', occasion: 'Baby shower',
  product: 'gorro', zone: 'frente', base: '#1f3b6e',
  make: () => ({
    layers: [
      text('PAPÁ', { name: 'Título', font: 'Alfa Slab One', size: 32.55, color: '#f8f8f6', y: 0.1, maxW: 96 }),
      text('DESDE 2027', { name: 'Desde', font: 'Bebas Neue', size: 11.98, color: '#f8f8f6', x: 1, y: 19.47, spacing: 2, maxW: 62 }),
      drawing('M-47-0.96L-35-0.96L-35 0.97L-47 0.97ZM35-0.96L47-0.96L47 0.97L35 0.97Z', [94, 1.93], { name: 'Rayitas', y: 18.27, fill: '#f8f8f6' }),
    ],
  }),
} satisfies AreaTemplate;
