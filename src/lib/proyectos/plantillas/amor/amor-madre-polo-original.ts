import { drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { MARCO_SELLO } from './_dibujos';

export default {
  order: 21,
  id: 'amor-madre-polo-original', name: 'La original', style: 'Retro', occasion: 'Día de la Madre',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      shape('heart', 48, { name: 'Corazón', h: 42.82, y: -108, fill: '#161616' }),
      drawing(...MARCO_SELLO, { name: 'Marco del sello', y: -21, fill: '#c3242f', group: 'sello' }),
      text('LA', { name: 'Palabra chica', font: 'Bebas Neue', size: 25, color: '#c3242f', x: 1.6, y: -37.5, rot: -5, spacing: 6.75, maxW: 125, group: 'sello' }),
      text('ORIGINAL', { name: 'Sello', font: 'Alfa Slab One', size: 30.8, color: '#c3242f', x: 1.44, y: -4.4, rot: -5, maxW: 173, group: 'sello' }),
      text('Mamá', { name: 'Firma', font: 'Permanent Marker', size: 64, color: '#161616', y: 83, maxW: 200 }),
    ],
  }),
} satisfies AreaTemplate;
