import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { placa } from '../stickers/_formas';

const vez = 'if err != nil {\n  return err\n}';
export default {
  order: 39,
  id: 'pro-stk-go', name: 'if err != nil', style: 'Tipográfico', occasion: 'Programadores',
  product: 'sticker', zone: 'contorno', base: '#ffffff',
  make: () => ({
    layers: [
      placa(42, 58, 3.5, { name: 'Ventana', fill: '#161a22' }),
      text([vez, vez, vez].join('\n'), { name: 'Código', font: 'JetBrains Mono', weight: 700, size: 4, color: '#9ed8c3', x: -17, y: -6, align: 'left' }),
      text('// y así\n// hasta el final', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 3.6, color: '#f8f8f6', x: -17, y: 21.6, maxW: 34, align: 'left' }),
    ],
  }),
} satisfies AreaTemplate;
