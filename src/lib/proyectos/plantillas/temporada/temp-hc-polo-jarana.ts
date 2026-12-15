import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const CAJON_2 = 'M-39.6-63L39.6-63Q45-63 45-57.6L45 57.6Q45 63 39.6 63L-39.6 63Q-45 63-45 57.6L-45-57.6Q-45-63-39.6-63ZM-29.7-17.64L-7.2-17.64L-18-37.8ZM7.2-17.64L29.7-17.64L18-37.8ZM0-10.08L5.4 0L-5.4 0ZM-32.4 7.56L-18 12.6L-18 19.53L-8.1 19.53L-8.1 13.86L8.1 13.86L8.1 19.53L18 19.53L18 12.6L32.4 7.56Q0 50.4-32.4 7.56ZM-40.05-56.7A3.15 3.15 0 1 0-33.75-56.7A3.15 3.15 0 1 0-40.05-56.7ZM33.75-56.7A3.15 3.15 0 1 0 40.05-56.7A3.15 3.15 0 1 0 33.75-56.7ZM-40.05 56.7A3.15 3.15 0 1 0-33.75 56.7A3.15 3.15 0 1 0-40.05 56.7ZM33.75 56.7A3.15 3.15 0 1 0 40.05 56.7A3.15 3.15 0 1 0 33.75 56.7Z';
const NOTAS = 'M-89.13 27.09A11.16 8.37 0 1 0-66.81 27.09A11.16 8.37 0 1 0-89.13 27.09ZM-70.72 24.3L-66.25 24.3L-66.25-25.92L-70.72-25.92ZM-70.72-25.92L-66.81-11.97Q-54.53-4.16-54.53 5.88Q-50.07 0.3-52.3-7.51Q-61.23-16.44-70.72-25.92ZM58.83 7.29A9 6.75 0 1 0 76.83 7.29A9 6.75 0 1 0 58.83 7.29ZM73.68 5.04L77.28 5.04L77.28-35.46L73.68-35.46ZM73.68-35.46L76.83-24.21Q86.73-17.91 86.73-9.81Q90.33-14.31 88.53-20.61Q81.33-27.81 73.68-35.46Z';

export default {
  order: 25,
  id: 'temp-hc-polo-jarana', name: 'Vine por la jarana', style: 'Chicha', occasion: 'Halloween y Canción Criolla',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('VINE POR LA', { name: 'Frase', font: 'Bungee', size: 22.5, color: '#f8f8f6', x: 1, y: 78.68, spacing: 2, maxW: 180 }),
      text('JARANA', { name: 'Palabra', font: 'Bungee', size: 52.58, color: '#ea7b2e', y: 123.41, maxW: 230 }),
      drawing(CAJON_2, [90, 126], { name: 'Cajón', y: -37.83, fill: '#ea7b2e', group: 'cajon', holes: true }),
      drawing('M-9.9 14.4L-9 1.8Q-6.3-10.8 8.1-14.4L9.9-5.4Q0.9-2.7 0 5.4L-0.9 14.4Z', [19.8, 28.8], { name: 'Tallo', x: 6.3, y: -113.43, fill: '#f8f8f6', group: 'cajon' }),
      drawing(NOTAS, [178.26, 70.93], { name: 'Notas', x: -4.83, y: -72.12, fill: '#f8f8f6' }),
    ],
  }),
} satisfies AreaTemplate;
