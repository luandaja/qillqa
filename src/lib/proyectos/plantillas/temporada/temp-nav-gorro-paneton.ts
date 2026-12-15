import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const COPA = 'M-10.2 3.5C-11.4-0.9-7-5.5 0-5.5C7-5.5 11.4-0.9 10.2 3.5L9.4 3.6L8.23 2.55L7.05 4.43L5.88 3.26L4.7 5.03L3.52 3.73L2.35 5.38L1.18 3.97L0 5.5L-1.17 3.97L-2.35 5.38L-3.53 3.73L-4.7 5.03L-5.88 3.26L-7.05 4.43L-8.22 2.55L-9.4 3.6Z';
const MOLDE = 'M-9.4-8.88L-8.22-9.93L-7.05-8.05L-5.88-9.22L-4.7-7.46L-3.53-8.75L-2.35-7.1L-1.17-8.51L0-6.98L1.18-8.51L2.35-7.1L3.52-8.75L4.7-7.46L5.88-9.22L7.05-8.05L8.23-9.93L9.4-8.88L9.4-1.08Q0 1.52-9.4-1.08ZM-9.4 2.72Q0 5.32 9.4 2.72L9.4 7.72Q9.2 9.92 0 9.92Q-9.2 9.92-9.4 7.72Z';

export default {
  order: 7,
  id: 'temp-nav-gorro-paneton', name: 'Modo panetón', style: 'Varsity', occasion: 'Navidad',
  product: 'gorro', zone: 'frente', base: '#b3202a',
  make: () => ({
    layers: [
      drawing(COPA, [20.79, 11], { name: 'Panetón', w: 25.78, h: 13.64, x: -32.5, y: -12.12, fill: '#f8f8f6', group: 'paneton' }),
      drawing(MOLDE, [18.8, 19.85], { name: 'Molde', w: 23.31, h: 24.61, x: -32.5, y: 6.2, fill: '#cfa449', group: 'paneton' }),
      text('MODO', { name: 'Palabra chica', font: 'Alfa Slab One', size: 13.4, color: '#cfa449', x: 15, y: -7.6, spacing: 2.4, maxW: 60 }),
      text('PANETÓN', { name: 'Título', font: 'Alfa Slab One', size: 12.6, color: '#f8f8f6', x: 14.5, y: 8.4, maxW: 64 }),
    ],
  }),
} satisfies AreaTemplate;
