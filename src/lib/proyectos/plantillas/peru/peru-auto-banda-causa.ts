import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const FLECHAS = 'M-264.35 0L-249.35 25L-259.35 25L-274.35 0L-259.35-25L-249.35-25ZM-243.1 0L-228.1 25L-238.1 25L-253.1 0L-238.1-25L-228.1-25ZM228.1-25L238.1-25L253.1 0L238.1 25L228.1 25L243.1 0ZM249.35-25L259.35-25L274.35 0L259.35 25L249.35 25L264.35 0Z';

export default {
  order: 17,
  id: 'peru-auto-banda-causa', name: 'No me apures, causa', style: 'Gráfico', occasion: 'Para el auto',
  product: 'auto', zone: 'banda', base: '#25282d',
  make: () => ({
    layers: [
      drawing(FLECHAS, [548.7, 50], { name: 'Flechas', x: -0.25, fill: '#f8f8f6' }),
      text('¡NO ME APURES, CAUSA!', { name: 'Letrero', font: 'Anton', size: 42.68, color: '#f8f8f6', x: 1.01, y: 6.34, spacing: 2.5, maxW: 421.3 }),
    ],
  }),
} satisfies AreaTemplate;
