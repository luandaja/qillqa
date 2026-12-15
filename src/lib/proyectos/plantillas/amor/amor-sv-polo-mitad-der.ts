import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const MEDIO_CORAZON = 'M-52.7 96.69L-37.42 82.78C16.86 33.56 52.69 1.1 52.69-38.74C52.69-71.2 27.19-96.7-5.27-96.7C-23.62-96.7-41.21-88.16-52.7-74.67Z';

export default {
  order: 7,
  id: 'amor-sv-polo-mitad-der', name: 'Juntos (mitad derecha)', style: 'Gráfico', occasion: 'San Valentín',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      drawing(MEDIO_CORAZON, [105.4, 193.4], { name: 'Medio corazón', x: -72.3, y: -53.02, fill: '#c3242f' }),
      text('TOS', { name: 'Media palabra', font: 'Anton', size: 85.68, color: '#161616', x: -67.45, y: 105.53, maxW: 115.1 }),
    ],
  }),
} satisfies AreaTemplate;
