import { ring, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 6,
  id: 'fiesta-polo-pecho-cumple', name: 'Estrella del día', style: 'Retro', occasion: 'Cumpleaños',
  product: 'polo', zone: 'pecho', base: '#1f3b6e',
  make: () => ({
    layers: [
      ring('star', 60.3, 3.15, '#f3d23b', { name: 'Estrella', y: -9.14, points: 5, inner: 0.52 }),
      text('7', { name: 'Edad', font: 'Titan One', size: 24.98, color: '#f8f8f6', y: -7.32, maxW: 25.6 }),
      text('CUMPLEAÑERO', { name: 'Palabra', font: 'Bebas Neue', size: 16.33, color: '#f8f8f6', x: 0.45, y: 37.98, spacing: 0.9, maxW: 81.1 }),
    ],
  }),
} satisfies AreaTemplate;
