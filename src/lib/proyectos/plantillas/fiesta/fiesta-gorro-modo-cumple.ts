import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const INTERRUPTOR = 'M-8.17-6.88L8.17-6.88A6.88 6.88 0 0 1 8.17 6.88L-8.17 6.88A6.88 6.88 0 0 1-8.17-6.88ZM3.1 0A5.07 5.07 0 1 0 13.24 0A5.07 5.07 0 1 0 3.1 0Z';
const CONFETI = 'M-45.15-7.8L-41.75-10.2L-40.55-8.5L-43.95-6.1ZM-46.65-0.4A1.5 1.5 0 1 1-43.65-0.4A1.5 1.5 0 1 1-46.65-0.4ZM-46.75 6.6L-43.75 8.6L-44.95 10.4L-47.95 8.4ZM43.85-10.4L47.05-7.8L45.75-6.2L42.55-8.8ZM44.95-0.6A1.5 1.5 0 1 1 47.95-0.6A1.5 1.5 0 1 1 44.95-0.6ZM43.05 6.2L46.85 5.2L47.45 7.2L43.65 8.2Z';

export default {
  order: 7,
  id: 'fiesta-gorro-modo-cumple', name: 'Modo cumple', style: 'Varsity', occasion: 'Cumpleaños',
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('MODO', { name: 'Palabra chica', font: 'Fredoka Variable', size: 13.4, weight: 700, color: '#f8f8f6', x: -17.5, y: -12, spacing: 1.2, maxW: 42 }),
      drawing(INTERRUPTOR, [30.1, 13.76], { name: 'Interruptor encendido', x: 22.5, y: -12.6, fill: '#f3d23b', holes: true }),
      text('CUMPLE', { name: 'Título', font: 'Titan One', size: 22.8, color: '#f8f8f6', y: 8.6, maxW: 92 }),
      drawing(CONFETI, [95.9, 20.8], { name: 'Confeti', x: -0.85, y: -11.2, fill: '#f3d23b' }),
    ],
  }),
} satisfies AreaTemplate;
