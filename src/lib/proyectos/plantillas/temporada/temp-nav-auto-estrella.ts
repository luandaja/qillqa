import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const ESTRELLA = 'M0-25L3.44-8.31L11.67-11.67L8.31-3.44L25 0L8.31 3.44L11.67 11.67L3.44 8.31L0 25L-3.44 8.31L-11.67 11.67L-8.31 3.44L-25 0L-8.31-3.44L-11.67-11.67L-3.44-8.31Z';
const COLA = 'M-39.5-10.34Q-0.5-8.84 38.5-21.84Q-0.5-1.84-39.5-3.34ZM-34.5-0.84Q2.5 7.16 39.5-2.84Q2.5 15.16-34.5 7.16ZM-39.5 9.66Q-4.5 21.16 30.5 14.16Q-4.5 28.16-39.5 16.66Z';

export default {
  order: 8,
  id: 'temp-nav-auto-estrella', name: 'Estrella de Belén', style: 'Retro', occasion: 'Navidad',
  product: 'auto', zone: 'esquina', base: '#25282d',
  make: () => ({
    layers: [
      drawing(ESTRELLA, [50, 50], { name: 'Estrella de Belén', x: -38, y: -42, fill: '#f8f8f6', group: 'estrella' }),
      drawing(COLA, [79, 43.69], { name: 'Cola de la estrella', x: 29.5, y: -45.16, fill: '#f8f8f6', group: 'estrella' }),
      text('FELIZ', { name: 'Saludo', font: 'Bebas Neue', size: 38.8, color: '#f8f8f6', x: 3.59, y: 8.5, spacing: 7.19, maxW: 100.59 }),
      text('NAVIDAD', { name: 'Título', font: 'Bebas Neue', size: 48.86, color: '#f8f8f6', x: 0.72, y: 50.41, spacing: 1.44, maxW: 139.39 }),
    ],
  }),
} satisfies AreaTemplate;
