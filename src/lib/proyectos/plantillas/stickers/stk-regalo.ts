import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { etiqueta } from './_formas';

export default {
  order: 14,
  id: 'stk-regalo', name: 'Etiqueta de regalo', style: 'Minimal', occasion: 'Navidad',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1.5,
  make: () => ({
    layers: [
      etiqueta(58, 32, { name: 'Etiqueta', fill: '#1f5a3c' }),
      text('para', { name: 'Para', font: 'Instrument Serif', size: 6.4, color: '#f3efe6', x: 5, y: -10, maxW: 36 }),
      text('Mamá Julia', { name: 'Nombre', font: 'DM Serif Display', size: 9.6, color: '#ffffff', x: 5, y: -1, maxW: 41 }),
      text('de parte de todos', { name: 'De', font: 'Instrument Serif', size: 5.2, color: '#f3efe6', x: 5, y: 9, maxW: 38 }),
    ],
  }),
} satisfies AreaTemplate;
