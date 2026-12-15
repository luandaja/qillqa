import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const ALAS = 'M30.79-0.19C33.92-0.98 37.06-3.72 39.41-7.25C41.76-3.33 45.29-1.76 48.82-2.15C46.08 0.98 45.29 4.12 45.68 6.86C43.33 4.51 40.59 4.51 39.02 6.86C37.45 4.12 34.71 4.12 33.14 7.26C32.36 5.3 31.57 4.9 30.4 4.51ZM-30.79-0.19C-33.92-0.98-37.06-3.72-39.41-7.25C-41.76-3.33-45.29-1.76-48.82-2.15C-46.08 0.98-45.29 4.12-45.68 6.86C-43.33 4.51-40.59 4.51-39.02 6.86C-37.45 4.12-34.71 4.12-33.14 7.26C-32.36 5.3-31.57 4.9-30.4 4.51Z';

export default {
  order: 26,
  id: 'temp-hc-gorro-alas', name: 'Jarana con alas', style: 'Chicha', occasion: 'Halloween y Canción Criolla',
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('JARANA', { name: 'Palabra', font: 'Bungee', size: 13.44, color: '#ea7b2e', y: 1.18, maxW: 58.8 }),
      drawing(ALAS, [97.64, 14.5], { name: 'Alas', y: -3.26, fill: '#ea7b2e' }),
    ],
  }),
} satisfies AreaTemplate;
