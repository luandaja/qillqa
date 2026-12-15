import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { placa } from '../stickers/_formas';

export default {
  order: 2,
  id: 'cla-stk-curso', name: 'Un signo por curso', style: 'Gráfico', occasion: 'Vuelta a clases',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1.5,
  make: () => ({
    layers: [
      placa(42, 54, 4, { name: 'Fondo', fill: '#f4c430' }),
      text('÷', { name: 'Signo', font: 'Archivo Black', size: 36, color: '#1d2a4d', y: -8, maxW: 36 }),
      shape('rect', 34, { name: 'Línea', h: 0.8, y: 9.6, fill: '#1d2a4d' }),
      text('Matemática', { name: 'Curso', font: 'Archivo Black', size: 5.2, color: '#1d2a4d', y: 14.4, maxW: 34 }),
      text('Valeria, 3.º B', { name: 'Nombre', font: 'Space Grotesk Variable', weight: 700, size: 4, color: '#1d2a4d', y: 20.6, maxW: 34 }),
    ],
  }),
} satisfies AreaTemplate;
