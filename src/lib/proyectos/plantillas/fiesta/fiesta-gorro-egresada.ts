import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { BIRRETE } from './_dibujos';

export default {
  order: 20,
  id: 'fiesta-gorro-egresada', name: 'Egresada', style: 'Varsity', occasion: 'Graduación',
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      drawing(...BIRRETE, { name: 'Birrete', w: 30, h: 20.15, y: -11.32, fill: '#f8f8f6' }),
      text('EGRESADA', { name: 'Título', font: 'Alfa Slab One', size: 15.49, color: '#f8f8f6', y: 7.68, maxW: 94.5 }),
      text('PROMO 2026', { name: 'Promo', font: 'Bebas Neue', size: 9.2, color: '#f8f8f6', x: 1, y: 19.1, spacing: 2, maxW: 60 }),
    ],
  }),
} satisfies AreaTemplate;
