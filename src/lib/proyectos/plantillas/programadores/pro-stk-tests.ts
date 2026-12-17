import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { placa } from '../stickers/_formas';

// todo en verde, porque el agente borró los que fallaban
export default {
  order: 34,
  id: 'pro-stk-tests', name: 'Todos los tests pasan', style: 'Tipográfico', occasion: 'Programadores',
  product: 'sticker', zone: 'contorno', base: '#ffffff',
  make: () => ({
    layers: [
      placa(58, 30, 4, { name: 'Ventana', fill: '#161a22' }),
      text('✓ 12/12 tests pasan', { name: 'Resultado', font: 'JetBrains Mono', weight: 700, size: 5, color: '#5fc27a', y: -4.6, maxW: 50 }),
      text('(borré los que fallaban)', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 3.6, color: '#f8f8f6', y: 4.6, maxW: 50 }),
    ],
  }),
} satisfies AreaTemplate;
