import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const DESTELLOS_2 = 'M-31.56-5.35L-30.12-1.44L-26.21 0L-30.12 1.44L-31.56 5.35L-32.99 1.44L-36.9 0L-32.99-1.44ZM31.56-5.35L32.99-1.44L36.9 0L32.99 1.44L31.56 5.35L30.12 1.44L26.21 0L30.12-1.44Z';

export default {
  order: 7,
  id: 'fiesta-gorro-modo-cumple', name: 'Modo cumple', style: 'Varsity', occasion: 'Cumpleaños',
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('MODO', { name: 'Palabra chica', font: 'Fredoka Variable', size: 12.73, weight: 700, color: '#f8f8f6', x: 1.5, y: -9.6, spacing: 3, maxW: 46 }),
      drawing(DESTELLOS_2, [73.8, 10.7], { name: 'Destellos', y: -10.18, fill: '#f8f8f6' }),
      text('CUMPLE', { name: 'Título', font: 'Titan One', size: 22.8, color: '#f8f8f6', y: 6.72, maxW: 94.1 }),
    ],
  }),
} satisfies AreaTemplate;
