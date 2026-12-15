import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { SOL } from './_dibujos';

export default {
  order: 4,
  id: 'peru-cusco-pecho-inti', name: 'Inti (sol)', style: 'Andino', occasion: 'Día del Cusco',
  product: 'polo', zone: 'pecho', base: '#24272b',
  make: () => ({
    layers: [
      drawing(...SOL, { name: 'Sol', w: 66.31, h: 66.31, y: -10.34, fill: '#cfa449' }),
      text('INTI', { name: 'Palabra', font: 'Alfa Slab One', size: 16.76, color: '#f8f8f6', y: 37.75, maxW: 74.09 }),
    ],
  }),
} satisfies AreaTemplate;
