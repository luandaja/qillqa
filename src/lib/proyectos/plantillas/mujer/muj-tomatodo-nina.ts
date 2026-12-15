import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 4,
  id: 'muj-tomatodo-nina', name: 'Como niña', style: 'Tipográfico', occasion: 'Día de la Mujer',
  product: 'tomatodo', zone: 'frente', base: '#b9a5cf',
  make: () => ({
    layers: [
      text('COMO\nNIÑA', { name: 'Título', font: 'Anton', size: 33, color: '#161616', y: -14, maxW: 72 }),
      text('corro, lanzo\ny mando', { name: 'Frase', font: 'Space Grotesk Variable', weight: 700, size: 9, color: '#161616', y: 40, maxW: 72 }),
    ],
  }),
} satisfies AreaTemplate;
