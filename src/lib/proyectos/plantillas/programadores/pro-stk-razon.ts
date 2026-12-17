import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { globo } from '../stickers/_formas';

export default {
  order: 19,
  id: 'pro-stk-razon', name: '¡Tienes toda la razón! (globo)', style: 'Tipográfico', occasion: 'Programadores',
  product: 'sticker', zone: 'contorno', base: '#ffffff',
  make: () => ({
    layers: [
      globo(56, 44, 8, 7, { name: 'Globo', fill: '#f3d23b' }),
      text('¡Tienes toda\nla razón!', { name: 'Frase', font: 'Space Grotesk Variable', weight: 700, size: 8, color: '#161616', y: -4, maxW: 48 }),
    ],
  }),
} satisfies AreaTemplate;
