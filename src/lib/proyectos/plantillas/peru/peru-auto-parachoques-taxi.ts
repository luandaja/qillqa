import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { CUADROS_TAXI, TELEFONO } from './_dibujos';

export default {
  order: 20,
  id: 'peru-auto-parachoques-taxi', name: 'Taxi con teléfono', style: 'Gráfico', occasion: 'Para el auto',
  product: 'auto', zone: 'parachoques', base: '#e9eaec',
  make: () => ({
    layers: [
      drawing(...CUADROS_TAXI, { name: 'Cuadros de taxi', y: -22.32, fill: '#161616' }),
      text('TAXI', { name: 'Servicio', font: 'Anton', size: 49.26, color: '#161616', x: 1.3, y: -15.01, spacing: 2.59, maxW: 101.3 }),
      drawing(...TELEFONO, { name: 'Teléfono', w: 31.51, h: 31.56, x: -92.28, y: 22.52, fill: '#161616' }),
      text('984 123 456', { name: 'Número', font: 'Anton', size: 35.14, color: '#161616', x: 20.83, y: 27.83, spacing: 0.86, maxW: 187.7 }),
    ],
  }),
} satisfies AreaTemplate;
