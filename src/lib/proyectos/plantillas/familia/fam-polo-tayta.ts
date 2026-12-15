import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { OJOS_BIGOTE, SOL } from './_dibujos';

export default {
  order: 8,
  id: 'fam-polo-tayta', name: 'Tayta', style: 'Andino', occasion: 'Día del Padre',
  product: 'polo', zone: 'pecho', base: '#f4f2ec',
  make: () => ({
    layers: [
      drawing(...SOL, { name: 'Sol', y: -12.52, fill: '#ea7b2e', group: 'sol' }),
      drawing(...OJOS_BIGOTE, { name: 'Ojos y bigote', y: -11.61, fill: '#1f2b4d', group: 'sol' }),
      text('TAYTA', { name: 'Palabra', font: 'Alfa Slab One', size: 22.51, color: '#1f2b4d', y: 34.64, maxW: 88.89 }),
    ],
  }),
} satisfies AreaTemplate;
