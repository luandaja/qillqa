import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { CUADROS_TAXI } from './_dibujos';

export default {
  order: 25,
  id: 'amor-madre-auto-taxi', name: 'Mamá taxi', style: 'Gráfico', occasion: 'Día de la Madre',
  product: 'auto', zone: 'parachoques', base: '#25282d',
  make: () => ({
    layers: [
      drawing(...CUADROS_TAXI, { name: 'Cuadros de taxi', y: -23.7, fill: '#f8f8f6' }),
      text('MAMÁ TAXI', { name: 'Letrero', font: 'Archivo Black', size: 45.17, color: '#f8f8f6', y: 18.83, maxW: 294 }),
    ],
  }),
} satisfies AreaTemplate;
