import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const CARAMELO = 'M-53.75 0A53.75 40.85 0 1 0 53.75 0A53.75 40.85 0 1 0-53.75 0ZM-42.66 25.31L-18.43-20.25L-8.94-25.3L-33.17 20.26ZM-19.89 31L10.39-25.95L19.89-31L-10.39 25.95ZM8.94 25.31L33.17-20.25L42.66-25.3L18.43 20.26Z';
const DESTELLOS = 'M-86.25-71.45L-83.6-61.6L-73.75-58.95L-83.6-56.3L-86.25-46.45L-88.9-56.3L-98.75-58.95L-88.9-61.6ZM88.75 51.45L90.87 59.33L98.75 61.45L90.87 63.57L88.75 71.45L86.63 63.57L78.75 61.45L86.63 59.33Z';

export default {
  order: 24,
  id: 'temp-hc-polo-dulces', name: 'Vine por los dulces', style: 'Chicha', occasion: 'Halloween y Canción Criolla',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('VINE POR LOS', { name: 'Frase', font: 'Bungee', size: 21.25, color: '#f8f8f6', x: 1, y: 75.71, spacing: 2, maxW: 180.1 }),
      text('DULCES', { name: 'Palabra', font: 'Bungee', size: 55.84, color: '#ea7b2e', y: 121.65, maxW: 230.1 }),
      drawing('M-44.07 0L-107.5-43Q-94.6 0-107.5 43ZM44.08 0L107.5-43Q94.6 0 107.5 43Z', [215, 86], { name: 'Envoltura', y: -47.28, fill: '#f8f8f6', group: 'caramelo' }),
      drawing(CARAMELO, [107.5, 81.7], { name: 'Caramelo', y: -47.28, fill: '#ea7b2e', group: 'caramelo', holes: true }),
      drawing(DESTELLOS, [197.5, 142.9], { name: 'Destellos', x: 1.25, y: -52.83, fill: '#f8f8f6' }),
    ],
  }),
} satisfies AreaTemplate;
