import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const ARGOLLAS_2 = 'M-22.88 0A14.3 14.3 0 1 1 5.72 0A14.3 14.3 0 1 1-22.88 0ZM-5.72 0A14.3 14.3 0 1 1 22.88 0A14.3 14.3 0 1 1-5.72 0ZM-4.56-13.72A14.3 14.3 0 0 1 3.47-7.7';

export default {
  order: 17,
  id: 'amor-boda-tomatodo-esposa', name: 'Esposa', style: 'Manuscrito', occasion: 'Boda',
  product: 'tomatodo', zone: 'frente', base: '#f3efe6',
  make: () => ({
    layers: [
      drawing(ARGOLLAS_2, [45.76, 28.61], { name: 'Argollas', y: -23.7, filled: false, stroke: 3.42, strokeColor: '#cfa449' }),
      text('Esposa', { name: 'Palabra', font: 'Pacifico', size: 24.24, color: '#161616', y: 11.61, maxW: 71.5 }),
      text('DESDE 2027', { name: 'Desde', font: 'Bebas Neue', size: 9.18, color: '#cfa449', x: 0.65, y: 37.41, spacing: 1.29, maxW: 47.2 }),
      drawing('M-33.16-0.5L-25.56-0.5L-25.56 0.5L-33.16 0.5ZM25.56-0.5L33.16-0.5L33.16 0.5L25.56 0.5Z', [66.32, 1], { name: 'Rayitas', y: 36.45, fill: '#cfa449' }),
    ],
  }),
} satisfies AreaTemplate;
