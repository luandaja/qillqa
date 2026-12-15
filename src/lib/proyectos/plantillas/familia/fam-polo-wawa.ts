import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { SOL } from './_dibujos';

const CARITA = 'M-9.1-7.79A2.1 2.7 0 1 1-4.9-7.79A2.1 2.7 0 1 1-9.1-7.79ZM4.9-7.79A2.1 2.7 0 1 1 9.1-7.79A2.1 2.7 0 1 1 4.9-7.79ZM-6.6 0.61A6.6 4.3 0 1 1 6.6 0.61A6.6 4.3 0 1 1-6.6 0.61ZM-2.6 0.61A2.6 2.6 0 1 0 2.6 0.61A2.6 2.6 0 1 0-2.6 0.61ZM-4.1 3.81A4.6 4.6 0 1 0 4.1 3.81L2.7 4.41A3.1 3.1 0 1 1-2.7 4.41Z';

export default {
  order: 9,
  id: 'fam-polo-wawa', name: 'Wawa', style: 'Andino', occasion: 'Día del Padre',
  product: 'polo', zone: 'pecho', base: '#f4f2ec',
  make: () => ({
    layers: [
      drawing(...SOL, { name: 'Sol', y: -12.52, fill: '#ea7b2e', group: 'sol' }),
      drawing(CARITA, [18.2, 20.99], { name: 'Ojos y chupón', y: -9.11, fill: '#1f2b4d', group: 'sol' }),
      drawing('M0 4C-1.6 1-5-0.6-3.4-3.2C-1.8-5.2 1.8-3.6 0.6-1.2C-0.2 0.2-1.8-0.2-1.8-1.4', [8, 10], { name: 'Rulito', y: -25.6, filled: false, stroke: 1.65, strokeColor: '#1f2b4d', group: 'sol' }),
      text('WAWA', { name: 'Palabra', font: 'Alfa Slab One', size: 22.51, color: '#1f2b4d', y: 34.64, maxW: 88.89 }),
    ],
  }),
} satisfies AreaTemplate;
