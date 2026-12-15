import { drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { MARCO_SELLO } from './_dibujos';

export default {
  order: 21,
  id: 'amor-madre-polo-original', name: 'La original', style: 'Retro', occasion: 'Día de la Madre',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      shape('heart', 42.69, { name: 'Corazón', h: 38.07, y: -96.15, fill: '#161616' }),
      drawing(...MARCO_SELLO, { name: 'Marco del sello', y: -13.38, fill: '#c3242f', group: 'sello' }),
      text('LA', { name: 'Palabra chica', font: 'Bebas Neue', size: 22.5, color: '#c3242f', x: 2.14, y: -27.61, rot: -5, spacing: 6.75, maxW: 125, group: 'sello' }),
      text('ORIGINAL', { name: 'Sello', font: 'Alfa Slab One', size: 29.65, color: '#c3242f', x: 1.44, y: 3.07, rot: -5, maxW: 166.5, group: 'sello' }),
      text('Mamá', { name: 'Firma', font: 'Permanent Marker', size: 42.5, color: '#161616', y: 74.59, maxW: 175 }),
    ],
  }),
} satisfies AreaTemplate;
