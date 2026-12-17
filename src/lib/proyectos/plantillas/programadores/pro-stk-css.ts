import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { placa } from '../stickers/_formas';

// la caja que no alcanza: la última palabra se sale, a propósito
export default {
  order: 38,
  id: 'pro-stk-css', name: 'CSS es increíble', style: 'Tipográfico', occasion: 'Programadores',
  product: 'sticker', zone: 'contorno', base: '#ffffff',
  make: () => ({
    layers: [
      placa(30, 34, 1, { name: 'Caja', fill: '#f8f8f6', stroke: 1, strokeColor: '#161616' }),
      text('CSS\nES\nINCREÍBLE', { name: 'Frase', font: 'JetBrains Mono', weight: 700, size: 7.6, color: '#161616', x: -12, y: 0, align: 'left' }),
    ],
  }),
} satisfies AreaTemplate;
