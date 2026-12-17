import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { boleta } from '../stickers/_formas';

// el aviso de que se acabaron los tokens, como boleta de turno
export default {
  order: 20,
  id: 'pro-stk-limite', name: 'Límite de uso', style: 'Tipográfico', occasion: 'Programadores',
  product: 'sticker', zone: 'contorno', base: '#161616', edge: 1,
  make: () => ({
    layers: [
      boleta(42, 58, 10, { name: 'Papel', fill: '#f8f8f6' }),
      text('LÍMITE DE USO', { name: 'Título', font: 'JetBrains Mono', weight: 700, size: 3.8, color: '#161616', y: -23, maxW: 36 }),
      text('preguntas: muchas\ntokens: 0\npaciencia: poca', { name: 'Detalle', font: 'JetBrains Mono', size: 3.4, color: '#161616', y: -12, maxW: 36 }),
      shape('rect', 36, { name: 'Línea', h: 0.4, y: -3, fill: '#161616' }),
      text('vuelve a las', { name: 'Vuelve', font: 'JetBrains Mono', size: 3.4, color: '#161616', y: 1.4, maxW: 36 }),
      text('5:00 p. m.', { name: 'Hora', font: 'Anton', size: 10, color: '#161616', y: 8.6, maxW: 36 }),
      text('mientras tanto,\npiensa tú', { name: 'Pie', font: 'JetBrains Mono', size: 3.4, color: '#c3242f', y: 19, maxW: 36 }),
    ],
  }),
} satisfies AreaTemplate;
