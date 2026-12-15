import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const RAYAS_POMPON = 'M-16.15 8.17L16.15 8.17L21.24 19.86L-21.24 19.86ZM-28.9 37.44L28.9 37.44L33.99 49.13L-33.99 49.13ZM-14.45-34.69A14.45 14.45 0 1 1 14.45-34.69A14.45 14.45 0 1 1-14.45-34.69Z';
const DESTELLOS_2 = 'M-78.75-23.9L-74.15-9.75L-60-5.15L-74.15-0.56L-78.75 13.6L-83.35-0.56L-97.5-5.15L-83.35-9.75ZM83.75 12.97L87.29 23.19L97.5 26.72L87.29 30.26L83.75 40.47L80.21 30.26L70 26.72L80.21 23.19ZM58.75-40.46L61.05-34.01L67.5-31.71L61.05-29.42L58.75-22.96L56.45-29.42L50-31.71L56.45-34.01Z';

export default {
  order: 5,
  id: 'fiesta-polo-familia', name: 'Familia del cumpleañero', style: 'Gráfico', occasion: 'Cumpleaños',
  product: 'polo', zone: 'frente', base: '#1f3b6e',
  make: () => ({
    layers: [
      drawing('M0-48.79L42.5 48.79L-42.5 48.79Z', [85, 97.58], { name: 'Gorrito', y: -44.85, fill: '#f3d23b', group: 'gorrito' }),
      drawing(RAYAS_POMPON, [67.98, 98.27], { name: 'Rayas y pompón', y: -64.73, fill: '#f8f8f6', group: 'gorrito' }),
      drawing(DESTELLOS_2, [195, 80.93], { name: 'Destellos', x: -3.75, y: -54.66, fill: '#f3d23b' }),
      text('MAMÁ', { name: 'Quién', font: 'Titan One', size: 72.4, color: '#f8f8f6', y: 47.37, maxW: 235.1 }),
      text('DEL CUMPLEAÑERO', { name: 'De quién', font: 'Fredoka Variable', size: 20.56, weight: 700, color: '#f3d23b', x: 1.25, y: 96.04, spacing: 2.5, maxW: 225.3 }),
    ],
  }),
} satisfies AreaTemplate;
