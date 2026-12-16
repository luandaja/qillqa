import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 1,
  id: 'muj-polo-nombres', name: 'Micaela, María Elena, Clorinda y yo', style: 'Tipográfico', occasion: 'Día de la Mujer',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('Micaela,\nMaría Elena,\nClorinda', { name: 'Ellas', font: 'DM Serif Display', size: 41, color: '#f8f8f6', y: -46, maxW: 236 }),
      text('y Marcela.', { name: 'Yo', font: 'DM Serif Display', size: 41, color: '#ef8fb1', y: 46, maxW: 236 }),
    ],
  }),
} satisfies AreaTemplate;
