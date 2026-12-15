import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { entrada } from './_formas';

export default {
  order: 9,
  id: 'stk-vale', name: 'Vale por un abrazo', style: 'Tipográfico', occasion: 'San Valentín',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1.5,
  make: () => ({
    layers: [
      entrada(58, 30, 3.6, { name: 'Entrada', fill: '#c3242f' }),
      text('VALE POR', { name: 'Vale', font: 'Space Grotesk Variable', weight: 700, size: 4.2, spacing: 0.4, color: '#ffffff', y: -8.6, maxW: 44 }),
      text('un abrazo', { name: 'Qué', font: 'DM Serif Display', size: 12, color: '#ffffff', y: 0.6, maxW: 46 }),
      text('no vence', { name: 'Letra chica', font: 'Space Grotesk Variable', weight: 700, size: 3.8, color: '#ffffff', y: 9.6, maxW: 44 }),
    ],
  }),
} satisfies AreaTemplate;
