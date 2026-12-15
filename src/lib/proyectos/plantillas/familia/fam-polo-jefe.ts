import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const CORONA = 'M-28.5 22.09L-34.2-14.01L-14.25 4.99L0-21.61L14.25 4.99L34.2-14.01L28.5 22.09ZM-28.5 23.99L28.5 23.99L28.5 29.69L-28.5 29.69ZM-38.47-17.81A4.27 4.27 0 1 0-29.92-17.81A4.27 4.27 0 1 0-38.47-17.81ZM-4.27-25.41A4.27 4.27 0 1 0 4.27-25.41A4.27 4.27 0 1 0-4.27-25.41ZM29.92-17.81A4.27 4.27 0 1 0 38.48-17.81A4.27 4.27 0 1 0 29.92-17.81Z';
const FILETE = 'M-105-1.64L-16.8-1.64L-16.8 1.96L-105 1.96ZM16.8-1.64L105-1.64L105 1.96L16.8 1.96ZM0-9.5L2.78-2.82L9.99-2.24L4.49 2.46L6.17 9.49L0 5.73L-6.17 9.49L-4.49 2.46L-9.99-2.24L-2.78-2.82Z';

export default {
  order: 4,
  id: 'fam-polo-jefe', name: 'El jefe', style: 'Varsity', occasion: 'Día del Padre',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      drawing(CORONA, [76.95, 59.38], { name: 'Corona', y: -96.83, fill: '#cfa449', holes: true }),
      text('EL', { name: 'Palabra chica', font: 'Bebas Neue', size: 30, color: '#f8f8f6', x: 2.5, y: -41.64, spacing: 5, maxW: 175 }),
      text('JEFE', { name: 'Título', font: 'Anton', size: 108, color: '#f8f8f6', y: 35.85, maxW: 236 }),
      drawing(FILETE, [210, 18.99], { name: 'Filete', y: 85.58, fill: '#cfa449' }),
      text('DE LA CASA', { name: 'Frase', font: 'Bebas Neue', size: 27, color: '#cfa449', x: 3.13, y: 117.39, spacing: 6.25, maxW: 175 }),
    ],
  }),
} satisfies AreaTemplate;
