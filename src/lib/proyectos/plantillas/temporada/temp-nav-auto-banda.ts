import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const ESTRELLAS = 'M-253.3-25.32L-245.89-7.51L-226.67-5.97L-241.32 6.57L-236.84 25.33L-253.3 15.28L-269.76 25.33L-265.28 6.57L-279.93-5.97L-260.71-7.51ZM253.3-25.32L260.71-7.51L279.93-5.97L265.28 6.57L269.76 25.33L253.3 15.28L236.84 25.33L241.32 6.57L226.67-5.97L245.89-7.51Z';

export default {
  order: 9,
  id: 'temp-nav-auto-banda', name: 'Feliz Navidad', style: 'Retro', occasion: 'Navidad',
  product: 'auto', zone: 'banda', base: '#25282d',
  make: () => ({
    layers: [
      text('FELIZ NAVIDAD', { name: 'Letrero', font: 'Alfa Slab One', size: 40.76, color: '#f8f8f6', x: 2.9, y: 4.22, spacing: 5.8, maxW: 431.8 }),
      drawing(ESTRELLAS, [559.86, 50.65], { name: 'Estrellas', y: -2.68, fill: '#f8f8f6' }),
    ],
  }),
} satisfies AreaTemplate;
