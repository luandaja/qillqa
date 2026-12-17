import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { etiqueta } from '../stickers/_formas';

// etiqueta de cosa artesanal, pero para el código
export default {
  order: 21,
  id: 'pro-stk-humanos', name: 'Hecho por humanos', style: 'Minimal', occasion: 'Programadores',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1.5,
  make: () => ({
    layers: [
      etiqueta(58, 32, { name: 'Etiqueta', fill: '#efe6d2' }),
      text('código hecho a mano', { name: 'Qué', font: 'Instrument Serif', size: 5.6, color: '#3b2a1e', x: 5, y: -8.6, maxW: 40 }),
      text('por humanos', { name: 'Quién', font: 'DM Serif Display', size: 9.6, color: '#3b2a1e', x: 5, y: 0, maxW: 41 }),
      text('*casi todo', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 3.4, color: '#a5402d', x: 5, y: 8.8, maxW: 36 }),
    ],
  }),
} satisfies AreaTemplate;
