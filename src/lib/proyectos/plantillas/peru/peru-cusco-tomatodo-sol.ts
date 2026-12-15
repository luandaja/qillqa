import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { SOL_SOL } from './_dibujos';

const GRADA_2 = 'M-32.77 3.72L-32.77 1.24L-30.04 1.24L-30.04-1.24L-27.31-1.24L-27.31-3.72L-24.58-3.72L-24.58-3.72L-21.84-3.72L-21.84-1.24L-19.12-1.24L-19.12 1.24L-16.39 1.24L-16.39 1.24L-13.65 1.24L-13.65-1.24L-10.93-1.24L-10.93-3.72L-8.19-3.72L-8.19-3.72L-5.46-3.72L-5.46-1.24L-2.73-1.24L-2.73 1.24L0 1.24L0 1.24L2.73 1.24L2.73-1.24L5.46-1.24L5.46-3.72L8.19-3.72L8.19-3.72L10.93-3.72L10.93-1.24L13.65-1.24L13.65 1.24L16.39 1.24L16.39 1.24L19.12 1.24L19.12-1.24L21.84-1.24L21.84-3.72L24.58-3.72L24.58-3.72L27.31-3.72L27.31-1.24L30.04-1.24L30.04 1.24L32.77 1.24L32.77 3.72Z';

export default {
  order: 7,
  id: 'peru-cusco-tomatodo-sol', name: 'Sol y nombre', style: 'Andino', occasion: 'Día del Cusco',
  product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({
    layers: [
      drawing(...SOL_SOL, { name: 'Sol', y: -23.5, fill: '#cfa449' }),
      text('Killari', { name: 'Nombre', font: 'Alfa Slab One', size: 20.11, color: '#f8f8f6', y: 21.56, maxW: 70.07 }),
      drawing(GRADA_2, [65.54, 7.45], { name: 'Grada', y: 35.3, fill: '#cfa449' }),
      text('QOSQO', { name: 'Palabra', font: 'Archivo Black', size: 10.43, color: '#cfa449', x: 1.12, y: 48.18, spacing: 2.23, maxW: 52.14 }),
    ],
  }),
} satisfies AreaTemplate;
