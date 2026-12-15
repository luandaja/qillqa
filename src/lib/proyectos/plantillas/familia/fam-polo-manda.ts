import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const CORONA = 'M-27.81 31.92L-43.44-13.55L-13.25 6.51L-0.86-31.22L23.68 0L45.19-29.18L46.05 18.9ZM-27.37 34.38L46.49 21.36L47.79 28.75L-26.07 41.77ZM-49.85-17.5A5.62 5.62 0 1 0-38.77-19.45A5.62 5.62 0 1 0-49.85-17.5ZM-7.27-35.16A5.62 5.62 0 1 0 3.81-37.12A5.62 5.62 0 1 0-7.27-35.16ZM38.78-33.13A5.62 5.62 0 1 0 49.86-35.08A5.62 5.62 0 1 0 38.78-33.13Z';

export default {
  order: 5,
  id: 'fam-polo-manda', name: 'El que manda de verdad', style: 'Gráfico', occasion: 'Día del Padre',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      drawing(CORONA, [99.88, 83.54], { name: 'Corona', x: -4.78, y: -81.73, fill: '#cfa449', holes: true }),
      text('EL QUE', { name: 'Frase', font: 'Bebas Neue', size: 30, color: '#f8f8f6', x: 2.5, y: -20.44, spacing: 5, maxW: 175 }),
      text('MANDA', { name: 'Título', font: 'Anton', size: 88.63, color: '#f8f8f6', y: 46.14, maxW: 240.1 }),
      text('de verdad', { name: 'Remate', font: 'Permanent Marker', size: 39, color: '#cfa449', x: -1.4, y: 89.99, rot: -5, maxW: 195 }),
      drawing('M-80 4.8Q-5-7.2 80-4.2', [160, 9.6], { name: 'Subrayado', x: 5, y: 113.14, filled: false, stroke: 3, strokeColor: '#cfa449' }),
    ],
  }),
} satisfies AreaTemplate;
