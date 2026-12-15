import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { ESCARAPELA_ESQUINA } from './_dibujos';

export default {
  order: 15,
  id: 'peru-fp-auto-esquina', name: 'Escarapela Perú', style: 'Ilustrado', occasion: 'Fiestas Patrias',
  product: 'auto', zone: 'esquina', base: '#25282d',
  make: () => ({
    layers: [
      drawing(...ESCARAPELA_ESQUINA, { name: 'Escarapela', w: 78.7, h: 78, y: -28.5, fill: '#f8f8f6' }),
      text('PERÚ', { name: 'Palabra', font: 'Alfa Slab One', size: 44.87, color: '#f8f8f6', y: 52.57, maxW: 140.24 }),
    ],
  }),
} satisfies AreaTemplate;
