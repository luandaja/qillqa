import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const ESTRELLAS = 'M-40.8-6.34L-38.95-1.89L-34.14-1.5L-37.8 1.64L-36.69 6.33L-40.8 3.81L-44.91 6.33L-43.8 1.64L-47.46-1.5L-42.65-1.89ZM40.8-6.34L42.65-1.89L47.46-1.5L43.8 1.64L44.91 6.33L40.8 3.81L36.69 6.33L37.8 1.64L34.14-1.5L38.95-1.89Z';

export default {
  order: 9,
  id: 'fam-gorro-papa', name: 'Papá desde', style: 'Varsity', occasion: 'Día del Padre',
  product: 'gorro', zone: 'frente', base: '#c9b48a',
  make: () => ({
    layers: [
      text('PAPÁ', { name: 'Título', font: 'Alfa Slab One', size: 20.5, color: '#1f2b4d', y: -1.3, maxW: 65.8 }),
      drawing(ESTRELLAS, [94.92, 12.67], { name: 'Estrellas', y: -4.9, fill: '#1f2b4d' }),
      text('DESDE 2015', { name: 'Desde', font: 'Bebas Neue', size: 10.21, color: '#1f2b4d', x: 1.25, y: 12.96, spacing: 2.5, maxW: 60 }),
    ],
  }),
} satisfies AreaTemplate;
