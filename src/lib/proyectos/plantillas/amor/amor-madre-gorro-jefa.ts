import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { CORONA } from './_dibujos';

export default {
  order: 23,
  id: 'amor-madre-gorro-jefa', name: 'La jefa', style: 'Premios', occasion: 'Día de la Madre',
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      drawing(...CORONA, { name: 'Corona', w: 32.44, h: 23.76, y: -10.38, fill: '#cfa449' }),
      text('LA JEFA', { name: 'Título', font: 'Alfa Slab One', size: 21, color: '#cfa449', y: 16, maxW: 98 }),
    ],
  }),
} satisfies AreaTemplate;
