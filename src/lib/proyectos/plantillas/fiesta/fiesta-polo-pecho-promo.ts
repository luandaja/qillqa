import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { BIRRETE } from './_dibujos';

export default {
  order: 17,
  id: 'fiesta-polo-pecho-promo', name: 'Escudo de promo', style: 'Varsity', occasion: 'Graduación',
  product: 'polo', zone: 'pecho', base: '#1f3b6e',
  make: () => ({
    layers: [
      drawing(...BIRRETE, { name: 'Birrete', y: -20.28, fill: '#cfa449' }),
      text('2026', { name: 'Año', font: 'Alfa Slab One', size: 28.8, color: '#f8f8f6', y: 13.96, maxW: 86.4 }),
      text('PROMO', { name: 'Palabra', font: 'Fredoka Variable', size: 12, weight: 700, color: '#cfa449', x: 1.58, y: 31.73, spacing: 3.15, maxW: 72 }),
    ],
  }),
} satisfies AreaTemplate;
