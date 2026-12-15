import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { placa } from '../stickers/_formas';

export default {
  order: 14,
  id: 'num-stk-marcador', name: 'Marcador de la pichanga', style: 'Números', occasion: 'Números y récords',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1.5,
  make: () => ({
    layers: [
      placa(56, 38, 2, { name: 'Marcador', fill: '#14532f' }),
      drawing('M-23 -7h19v17h-19ZM4 -7h19v17h-19Z', [56, 38], { name: 'Casillas', fill: '#f6f2df' }),
      text('LOS DEL 5B', { name: 'Local', font: 'Archivo Black', size: 3.7, color: '#f6f2df', x: -13.5, y: -11.8, maxW: 23 }),
      text('LOS PROFES', { name: 'Visita', font: 'Archivo Black', size: 3.7, color: '#f6f2df', x: 13.5, y: -11.8, maxW: 23 }),
      text('7', { name: 'Goles local', font: 'Anton', size: 14, color: '#14532f', x: -13.5, y: 3.4, maxW: 16 }),
      text('2', { name: 'Goles visita', font: 'Anton', size: 14, color: '#14532f', x: 13.5, y: 3.4, maxW: 16 }),
      text('a', { name: 'A', font: 'Archivo Black', size: 5, color: '#f2c230', y: 1.4, maxW: 6 }),
      text('28 jul 2026, sin revancha', { name: 'Fecha', font: 'Space Grotesk Variable', weight: 700, size: 3.3, color: '#f2c230', y: 14.6, maxW: 50 }),
    ],
  }),
} satisfies AreaTemplate;
