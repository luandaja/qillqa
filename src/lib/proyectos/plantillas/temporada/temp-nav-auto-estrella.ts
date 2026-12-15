import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const ESTRELLA_BELEN = 'M0-26.79L4.54-4.54L26.79 0L4.54 4.54L0 26.79L-4.54 4.54L-26.79 0L-4.54-4.54ZM10.99-10.99L5.36 0L10.99 10.99L0 5.36L-10.99 10.99L-5.36 0L-10.99-10.99L0-5.36Z';
const ESTRELLAS = 'M-45.98-7.8L-43.88-2.08L-37.78-1.84L-42.56 1.94L-40.92 7.8L-45.98 4.42L-51.05 7.8L-49.4 1.94L-54.18-1.84L-48.09-2.08ZM45.98-7.8L48.09-2.08L54.18-1.84L49.4 1.94L51.05 7.8L45.98 4.42L40.92 7.8L42.56 1.94L37.78-1.84L43.88-2.08Z';

export default {
  order: 8,
  id: 'temp-nav-auto-estrella', name: 'Estrella de Navidad', style: 'Retro', occasion: 'Navidad',
  product: 'auto', zone: 'esquina', base: '#25282d',
  make: () => ({
    layers: [
      drawing(ESTRELLA_BELEN, [53.57, 53.57], { name: 'Estrella de Belén', y: -45.66, fill: '#f8f8f6' }),
      drawing(ESTRELLAS, [108.37, 15.6], { name: 'Estrellas', y: -41.13, fill: '#f8f8f6' }),
      text('FELIZ', { name: 'Saludo', font: 'Bebas Neue', size: 38.8, color: '#f8f8f6', x: 3.59, y: 5.89, spacing: 7.19, maxW: 100.59 }),
      text('NAVIDAD', { name: 'Título', font: 'Bebas Neue', size: 48.86, color: '#f8f8f6', x: 0.72, y: 50.41, spacing: 1.44, maxW: 139.39 }),
    ],
  }),
} satisfies AreaTemplate;
