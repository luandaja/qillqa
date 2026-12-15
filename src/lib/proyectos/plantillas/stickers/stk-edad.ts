import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 11,
  id: 'stk-edad', name: 'Los que cumples', style: 'Tipográfico', occasion: 'Cumpleaños',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 2.5,
  make: () => ({
    layers: [
      text('30', { name: 'Edad', font: 'Shrikhand', size: 42, color: '#2763b3', y: -5, maxW: 54 }),
      shape('rect', 54, { name: 'Cinta', h: 10, y: 13.2, fill: '#f3d23b' }),
      text('y todavía sin RUC', { name: 'Frase', font: 'Space Grotesk Variable', weight: 700, size: 5.4, color: '#161616', y: 13.2, maxW: 49 }),
    ],
  }),
} satisfies AreaTemplate;
