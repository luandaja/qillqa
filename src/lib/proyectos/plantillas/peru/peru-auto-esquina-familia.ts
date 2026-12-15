import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { FAMILIA } from './_dibujos';

export default {
  order: 19,
  id: 'peru-auto-esquina-familia', name: 'La familia', style: 'Ilustrado', occasion: 'Para el auto',
  product: 'auto', zone: 'esquina', base: '#25282d',
  make: () => ({
    layers: [
      drawing(...FAMILIA, { name: 'Familia', x: 0.42, y: -25.89, fill: '#f8f8f6' }),
      text('QUISPE', { name: 'Apellido', font: 'Anton', size: 48, color: '#f8f8f6', x: 0.9, y: 45.04, spacing: 1.8, maxW: 141 }),
    ],
  }),
} satisfies AreaTemplate;
