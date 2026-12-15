import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { CORONA } from './_dibujos';

export default {
  order: 24,
  id: 'amor-madre-tomatodo-jefa', name: 'La jefa', style: 'Premios', occasion: 'Día de la Madre',
  product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({
    layers: [
      drawing(...CORONA, { name: 'Corona', w: 42.56, h: 31.16, y: -28.05, fill: '#cfa449' }),
      text('LA', { name: 'Palabra chica', font: 'Alfa Slab One', size: 13.68, color: '#f8f8f6', maxW: 45.6 }),
      text('JEFA', { name: 'Título', font: 'Alfa Slab One', size: 26.29, color: '#f8f8f6', y: 22.86, maxW: 74.5 }),
      text('DE LA CASA', { name: 'Frase', font: 'Bebas Neue', size: 10.64, color: '#cfa449', x: 0.74, y: 39.83, spacing: 1.49, maxW: 60.8 }),
    ],
  }),
} satisfies AreaTemplate;
