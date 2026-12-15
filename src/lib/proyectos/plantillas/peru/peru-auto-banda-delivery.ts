import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { CAJA_VELOZ, TELEFONO } from './_dibujos';

export default {
  order: 16,
  id: 'peru-auto-banda-delivery', name: 'Delivery con teléfono', style: 'Gráfico', occasion: 'Para el auto',
  product: 'auto', zone: 'banda', base: '#25282d',
  make: () => ({
    layers: [
      drawing(...CAJA_VELOZ, { name: 'Caja veloz', x: -248.3, y: 1.2, fill: '#f8f8f6' }),
      text('DELIVERY', { name: 'Servicio', font: 'Anton', size: 48.16, color: '#f8f8f6', x: -115.5, y: 7.16, spacing: 2, maxW: 196 }),
      drawing(...TELEFONO, { name: 'Teléfono', x: 0.18, y: -0.09, fill: '#f8f8f6' }),
      text('900 000 000', { name: 'Número', font: 'Anton', size: 48.16, color: '#f8f8f6', x: 154.95, y: 7.16, spacing: 2, maxW: 258.6 }),
    ],
  }),
} satisfies AreaTemplate;
