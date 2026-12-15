import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const MEDIO_CORAZON = 'M52.93 97.12L37.58 83.16C-16.94 33.72-52.93 1.11-52.93-38.9C-52.93-71.5-27.31-97.12 5.29-97.12C23.71-97.12 41.39-88.55 52.93-75Z';

export default {
  order: 6,
  id: 'amor-sv-polo-mitad-izq', name: 'Juntos (mitad izquierda)', style: 'Gráfico', occasion: 'San Valentín',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      drawing(MEDIO_CORAZON, [105.86, 194.25], { name: 'Medio corazón', x: 72.07, y: -52.59, fill: '#c3242f' }),
      text('JUN', { name: 'Media palabra', font: 'Anton', size: 85.68, color: '#161616', x: 63.4, y: 105.53, maxW: 123.28 }),
    ],
  }),
} satisfies AreaTemplate;
