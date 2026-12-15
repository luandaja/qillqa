import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { globo } from './_formas';

export default {
  order: 5,
  id: 'stk-maquina', name: 'En mi máquina funciona', style: 'Tipográfico', occasion: 'Programadores',
  product: 'sticker', zone: 'contorno', base: '#ffffff',
  make: () => ({
    layers: [
      globo(56, 44, 8, 7, { name: 'Globo', fill: '#2763b3' }),
      text('en mi máquina\nfunciona', { name: 'Frase', font: 'Space Grotesk Variable', weight: 700, size: 8, color: '#ffffff', y: -4, maxW: 48 }),
    ],
  }),
} satisfies AreaTemplate;
