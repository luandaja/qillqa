import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 6,
  id: 'stk-404', name: '404: sueño no encontrado', style: 'Tipográfico', occasion: 'Programadores',
  product: 'sticker', zone: 'contorno', base: '#161616', edge: 2.5,
  make: () => ({
    layers: [
      text('404', { name: 'Número', font: 'Rubik Mono One', size: 24, color: '#9ed8c3', y: -5, maxW: 58 }),
      text('sueño no encontrado', { name: 'Qué falta', font: 'JetBrains Mono', weight: 700, size: 4.6, color: '#f8f8f6', y: 8.2, maxW: 54 }),
    ],
  }),
} satisfies AreaTemplate;
