import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const ESTRELLAS = 'M-32-3.39L-31.01-1L-28.43-0.79L-30.39 0.89L-29.79 3.4L-32 2.05L-34.21 3.4L-33.61 0.89L-35.57-0.79L-32.99-1ZM32-3.39L32.99-1L35.57-0.79L33.61 0.89L34.21 3.4L32 2.05L29.79 3.4L30.39 0.89L28.43-0.79L31.01-1Z';

export default {
  order: 7,
  id: 'temp-nav-gorro-paneton', name: 'Modo panetón', style: 'Varsity', occasion: 'Navidad',
  product: 'gorro', zone: 'frente', base: '#b3202a',
  make: () => ({
    layers: [
      text('MODO', { name: 'Palabra chica', font: 'Alfa Slab One', size: 10.42, color: '#f8f8f6', x: 2.2, y: -9.63, spacing: 4.4, maxW: 50 }),
      drawing(ESTRELLAS, [71.14, 6.79], { name: 'Estrellas', y: -11.07, fill: '#f8f8f6' }),
      text('PANETÓN', { name: 'Título', font: 'Alfa Slab One', size: 16.75, color: '#f8f8f6', y: 10.16, maxW: 98 }),
    ],
  }),
} satisfies AreaTemplate;
