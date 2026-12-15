import { ring, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 1,
  id: 'car-polo-pintame', name: 'Píntame aquí', style: 'Tipográfico', occasion: 'Carnaval',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('PÍNTAME AQUÍ', { name: 'Título', font: 'Anton', size: 34, color: '#161616', y: -119, maxW: 206 }),
      ring('rect', 206, 3.5, '#161616', { name: 'Recuadro', h: 190, y: 6 }),
      text('carnaval 2027, este polo no se lava', { name: 'Frase', font: 'Space Grotesk Variable', weight: 700, size: 12, color: '#161616', y: 116, maxW: 206 }),
    ],
  }),
} satisfies AreaTemplate;
