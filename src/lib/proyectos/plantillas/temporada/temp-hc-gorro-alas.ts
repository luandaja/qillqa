import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const CAJON = 'M-9.3-13L9.3-13Q10.6-13 10.6-11.7L10.6 11.7Q10.6 13 9.3 13L-9.3 13Q-10.6 13-10.6 11.7L-10.6-11.7Q-10.6-13-9.3-13ZM-7.2-3.6L-1.8-3.6L-4.5-8.4ZM1.8-3.6L7.2-3.6L4.5-8.4ZM-7.8 1.8L-4.2 3L-4.2 4.8L-1.9 4.8L-1.9 3.4L1.9 3.4L1.9 4.8L4.2 4.8L4.2 3L7.8 1.8Q0 11.8-7.8 1.8Z';
const ALAS = 'M13.4-3.25Q17.5-4.25 21-9.25Q24-12.75 28.5-12.75Q39.5-11.25 45.5 1.75Q40 2.75 38.5 8.75Q34.5 4.75 29.5 11.25Q25.5 6.05 21 12.75Q18 8.45 13.4 10.75ZM-13.4-3.25Q-17.5-4.25-21-9.25Q-24-12.75-28.5-12.75Q-39.5-11.25-45.5 1.75Q-40 2.75-38.5 8.75Q-34.5 4.75-29.5 11.25Q-25.5 6.05-21 12.75Q-18 8.45-13.4 10.75Z';

export default {
  order: 26,
  id: 'temp-hc-gorro-alas', name: 'Jarana con alas', style: 'Chicha', occasion: 'Halloween y Canción Criolla',
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      drawing(CAJON, [21.2, 26], { name: 'Cajón calabaza', y: -8.5, fill: '#ea7b2e', group: 'cajon', holes: true }),
      drawing(ALAS, [91, 25.5], { name: 'Alas', y: -11.25, fill: '#f8f8f6', group: 'cajon' }),
      text('JARANA', { name: 'Palabra', font: 'Bungee', size: 17, color: '#ea7b2e', y: 15.6, maxW: 78 }),
    ],
  }),
} satisfies AreaTemplate;
