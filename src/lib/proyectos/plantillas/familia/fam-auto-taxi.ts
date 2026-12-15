import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { CUADROS_TAXI } from './_dibujos';

export default {
  order: 10,
  id: 'fam-auto-taxi', name: 'Taxi papá', style: 'Gráfico', occasion: 'Día del Padre',
  product: 'auto', zone: 'parachoques', base: '#25282d',
  make: () => ({
    layers: [
      drawing(...CUADROS_TAXI, { name: 'Cuadros de taxi', fill: '#f8f8f6' }),
      text('TAXI PAPÁ', { name: 'Letrero', font: 'Anton', size: 39.09, color: '#f8f8f6', x: 3, y: 10.5, spacing: 6, maxW: 282 }),
    ],
  }),
} satisfies AreaTemplate;
