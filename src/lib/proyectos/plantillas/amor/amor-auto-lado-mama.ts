import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 37,
  id: 'amor-auto-lado-mama', name: 'Manejo como mamá me enseñó', style: 'Tipográfico', occasion: 'Día de la Madre',
  product: 'auto', zone: 'lado', base: '#e9eaec',
  make: () => ({
    layers: [
      text('MANEJO COMO', { name: 'Frase', font: 'Anton', size: 31, color: '#161616', y: -17, maxW: 250 }),
      text('MAMÁ ME ENSEÑÓ', { name: 'Remate', font: 'Anton', size: 36, color: '#c3242f', y: 21, maxW: 250 }),
    ],
  }),
} satisfies AreaTemplate;
