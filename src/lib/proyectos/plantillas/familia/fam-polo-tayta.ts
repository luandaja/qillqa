import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { OJOS_BIGOTE } from './_dibujos';

const SOL = 'M-3.11-20.61L0-31.05L3.11-20.61ZM5.62-20.08L10.35-25L10.22-18.17ZM12.37-16.78L21.96-21.96L16.78-12.37ZM18.17-10.22L25-10.35L20.08-5.62ZM20.61-3.11L31.05 0L20.61 3.11ZM20.08 5.62L25 10.35L18.17 10.22ZM16.78 12.37L21.96 21.96L12.37 16.78ZM10.22 18.17L10.35 25L5.62 20.08ZM3.11 20.61L0 31.05L-3.11 20.61ZM-5.62 20.08L-10.35 25L-10.22 18.17ZM-12.37 16.78L-21.96 21.96L-16.78 12.37ZM-18.17 10.22L-25 10.35L-20.08 5.62ZM-20.61 3.11L-31.05 0L-20.61-3.11ZM-20.08-5.62L-25-10.35L-18.17-10.22ZM-16.78-12.37L-21.96-21.96L-12.37-16.78ZM-10.22-18.17L-10.35-25L-5.62-20.08ZM-17.74 0A17.74 17.74 0 1 1 17.74 0A17.74 17.74 0 1 1-17.74 0Z';

export default {
  order: 8,
  id: 'fam-polo-tayta', name: 'Tayta', style: 'Andino', occasion: 'Día del Padre',
  product: 'polo', zone: 'pecho', base: '#f4f2ec',
  make: () => ({
    layers: [
      drawing(SOL, [62.1, 62.1], { name: 'Sol', y: -12.52, fill: '#ea7b2e', group: 'sol' }),
      drawing(...OJOS_BIGOTE, { name: 'Ojos y bigote', y: -11.61, fill: '#1f2b4d', group: 'sol' }),
      text('TAYTA', { name: 'Palabra', font: 'Alfa Slab One', size: 22.51, color: '#1f2b4d', y: 34.64, maxW: 88.89 }),
    ],
  }),
} satisfies AreaTemplate;
