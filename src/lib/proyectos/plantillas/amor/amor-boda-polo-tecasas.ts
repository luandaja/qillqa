import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const ANILLO = 'M-6.3-31.35L-12.6-24.8L-4.26-17.13L-4.49-16.84C-20.15-13.79-28.8 3.08-21.93 17.52C-20.09 21.38-17.22 24.73-13.69 27.14C-9.67 29.87-4.85 31.35 0 31.35C4.85 31.35 9.67 29.87 13.69 27.14C17.22 24.73 20.09 21.38 21.93 17.52C28.8 3.08 20.15-13.79 4.49-16.84L4.26-17.13L12.6-24.8L6.3-31.35ZM-17.57 14.01C-18.67 11.24-19.09 8.23-18.82 5.26C-17.5-8.75-1.75-16.42 10.11-8.92C13.47-6.8 16.11-3.6 17.57 0.09C18.67 2.86 19.09 5.87 18.82 8.84C17.5 22.85 1.75 30.52-10.11 23.02C-13.47 20.9-16.11 17.7-17.57 14.01Z';
const DESTELLOS = 'M-61.88-8.97L-59.41 1.06L-49.38 3.53L-59.41 6.01L-61.88 16.03L-64.35 6.01L-74.38 3.53L-64.35 1.06ZM65.62-16.02L67.35-9L74.37-7.27L67.35-5.54L65.62 1.48L63.89-5.54L56.87-7.27L63.89-9Z';

export default {
  order: 14,
  id: 'amor-boda-polo-tecasas', name: '¿Te casas conmigo?', style: 'Manuscrito', occasion: 'Boda',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      drawing(ANILLO, [48.62, 62.7], { name: 'Anillo', y: -85.18, fill: '#cfa449' }),
      drawing(DESTELLOS, [148.75, 32.05], { name: 'Destellos', x: -3.12, y: -102.06, fill: '#cfa449' }),
      text('¿TE CASAS', { name: 'Pregunta', font: 'Bebas Neue', size: 42.5, color: '#1f2b4d', x: 2.55, y: -24.47, spacing: 5.1, maxW: 210 }),
      text('conmigo?', { name: 'Palabra', font: 'Pacifico', size: 61.12, color: '#1f2b4d', y: 35.81, maxW: 230 }),
      text('12 · 06 · 2027', { name: 'Fecha', font: 'Bebas Neue', size: 18.75, color: '#cfa449', x: 1.13, y: 99.84, spacing: 2.25, maxW: 118 }),
      drawing('M-82.77-1L-62.77-1L-62.77 1L-82.77 1ZM62.77-1L82.77-1L82.77 1L62.77 1Z', [165.54, 2], { name: 'Rayitas', y: 97.87, fill: '#cfa449' }),
    ],
  }),
} satisfies AreaTemplate;
