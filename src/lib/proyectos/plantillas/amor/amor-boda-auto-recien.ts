import { drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';

const ARGOLLAS_2 = 'M-32 0A20 20 0 1 1 8 0A20 20 0 1 1-32 0ZM-8 0A20 20 0 1 1 32 0A20 20 0 1 1-8 0ZM-8.15-19.63A20 20 0 0 1 5.76-9.19';

export default {
  order: 18,
  id: 'amor-boda-auto-recien', name: 'Recién casados', style: 'Manuscrito', occasion: 'Boda',
  product: 'auto', zone: 'banda', base: '#25282d',
  make: () => ({
    layers: [
      drawing(ARGOLLAS_2, [64, 40], { name: 'Argollas', x: -243.4, filled: false, stroke: 6, strokeColor: '#f8f8f6' }),
      text('Recién casados', { name: 'Frase', font: 'Pacifico', size: 67.05, color: '#f8f8f6', x: 19, y: 14.61, maxW: 436.6 }),
      shape('heart', 42.03, { name: 'Corazón', h: 37.48, x: 262.4, y: -3.16, fill: '#f8f8f6' }),
    ],
  }),
} satisfies AreaTemplate;
