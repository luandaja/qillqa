import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { placa } from '../stickers/_formas';

export default {
  order: 3,
  id: 'neg-stk-fragil', name: 'Frágil', style: 'Tipográfico', occasion: 'Tu negocio',
  product: 'sticker', zone: 'contorno', base: '#161616', edge: 1,
  make: () => ({
    layers: [
      placa(57, 37, 1.5, { name: 'Papel', fill: '#f26a21' }),
      text('FRÁGIL', { name: 'Aviso', font: 'Anton', size: 17, spacing: 0.9, color: '#161616', y: -1.4, maxW: 52 }),
      shape('rect', 57, { name: 'Franja', h: 11.2, y: 12.9, fill: '#161616' }),
      text('lo hizo mi mamá, trátalo bien', { name: 'Motivo', font: 'Space Grotesk Variable', weight: 700, size: 3.5, color: '#f26a21', y: 12.8, maxW: 52 }),
    ],
  }),
} satisfies AreaTemplate;
