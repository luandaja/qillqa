import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { ESCARAPELA_ESCARAPELA } from './_dibujos';

const ESTRELLAS = 'M-12.54-3.78L-11.43-1.12L-8.56-0.89L-10.75 0.98L-10.08 3.78L-12.54 2.28L-15 3.78L-14.33 0.98L-16.52-0.89L-13.65-1.12ZM0-3.78L1.11-1.12L3.98-0.89L1.79 0.98L2.46 3.78L0 2.28L-2.46 3.78L-1.79 0.98L-3.98-0.89L-1.11-1.12ZM12.54-3.78L13.65-1.12L16.52-0.89L14.33 0.98L15 3.78L12.54 2.28L10.08 3.78L10.75 0.98L8.56-0.89L11.43-1.12Z';

export default {
  order: 14,
  id: 'peru-fp-tomatodo-escarapela', name: 'Escarapela y nombre', style: 'Ilustrado', occasion: 'Fiestas Patrias',
  product: 'tomatodo', zone: 'frente', base: '#f3efe6',
  make: () => ({
    layers: [
      drawing(...ESCARAPELA_ESCARAPELA, { name: 'Escarapela', y: -20.85, fill: '#c3242f' }),
      text('Valentina', { name: 'Nombre', font: 'Fraunces Variable', size: 14.41, weight: 900, color: '#161616', y: 18.81, maxW: 74.5 }),
      drawing(ESTRELLAS, [33.04, 7.56], { name: 'Estrellas', y: 32.31, fill: '#c3242f' }),
      text('PERÚ', { name: 'Palabra', font: 'Archivo Black', size: 11.4, color: '#c3242f', x: 1.9, y: 47.1, spacing: 3.8, maxW: 50.2 }),
    ],
  }),
} satisfies AreaTemplate;
