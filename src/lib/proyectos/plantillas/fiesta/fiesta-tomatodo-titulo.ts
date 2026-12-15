import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const BIRRETE_2 = 'M-1.87-8.05L-13.58-1.07L-0.05 0.54L8.77-4.72L10.32 2.59L9.85 2.69L10.06 7.13L13.58 6.38L11.97 2.24L11.5 2.34L9.86-5.37L11.66-6.44ZM-7.12 0.8L0.19 1.67L6.52-2.09L7.92 4.51C7.42 4.91 6.92 5.3 6.38 5.66C3.51 7.58 0.2 8.38-3.23 7.93C-4.07 7.82-4.89 7.63-5.71 7.41Z';

export default {
  order: 21,
  id: 'fiesta-tomatodo-titulo', name: 'Con título', style: 'Manuscrito', occasion: 'Graduación',
  product: 'tomatodo', zone: 'nombre', base: '#f3efe6',
  make: () => ({
    layers: [
      drawing(BIRRETE_2, [27.16, 16.1], { name: 'Birrete', x: -49.95, y: -1.56, fill: '#cfa449' }),
      text('Arq. Andrea', { name: 'Nombre', font: 'Pacifico', size: 17.18, color: '#1f2b4d', x: 17.41, y: 0.64, maxW: 92.6 }),
    ],
  }),
} satisfies AreaTemplate;
