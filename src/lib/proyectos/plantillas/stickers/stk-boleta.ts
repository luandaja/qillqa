import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { boleta } from './_formas';

export default {
  order: 3,
  id: 'stk-boleta', name: 'Boleta de amistad', style: 'Tipográfico', occasion: 'Grupo de amigos',
  product: 'sticker', zone: 'contorno', base: '#161616', edge: 1,
  make: () => ({
    layers: [
      boleta(42, 58, 10, { name: 'Papel', fill: '#f8f8f6' }),
      text('BOLETA DE AMISTAD', { name: 'Título', font: 'JetBrains Mono', weight: 700, size: 3.6, color: '#161616', y: -23, maxW: 36 }),
      text('1 oído prestado\n2 consejos malos\n3 «ya estoy cerca»', { name: 'Detalle', font: 'JetBrains Mono', size: 3.4, color: '#161616', y: -11, maxW: 36 }),
      shape('rect', 36, { name: 'Línea', h: 0.4, y: -2, fill: '#161616' }),
      text('S/ 0,00', { name: 'Total', font: 'Anton', size: 12, color: '#161616', y: 7, maxW: 36 }),
      text('no se aceptan\ndevoluciones', { name: 'Pie', font: 'JetBrains Mono', size: 3.4, color: '#161616', y: 19, maxW: 36 }),
    ],
  }),
} satisfies AreaTemplate;
