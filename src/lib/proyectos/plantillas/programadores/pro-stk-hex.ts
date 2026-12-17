import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';

// el hexágono de los stickers de laptop, pero con el chiste del lenguaje en vez de su logo
export default {
  order: 37,
  id: 'pro-stk-hex', name: 'Hexágono del stack', style: 'Tipográfico', occasion: 'Programadores',
  product: 'sticker', zone: 'contorno', base: '#ffffff',
  make: () => ({
    layers: [
      shape('hexagono', 58, { name: 'Hexágono', fill: '#161616' }),
      text('// javascript', { name: 'Stack', font: 'JetBrains Mono', weight: 700, size: 3.4, color: '#9ed8c3', y: -11.4, maxW: 34 }),
      text('NaN', { name: 'Frase', font: 'Anton', size: 15, color: '#f8f8f6', y: -0.4, maxW: 42 }),
      text("typeof NaN: 'number'", { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 3.2, color: '#f8f8f6', y: 10.6, maxW: 38 }),
    ],
  }),
} satisfies AreaTemplate;
