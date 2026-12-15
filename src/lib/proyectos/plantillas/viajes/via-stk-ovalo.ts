import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { franjasOvalo, ovalo } from '../_trazos';

export default {
  order: 2,
  id: 'via-stk-ovalo', name: 'Óvalo a rayas', style: 'Retro', occasion: 'Viajes',
  product: 'sticker', zone: 'contorno', base: '#f6f1e2', edge: 1.5,
  make: () => ({
    layers: [
      ovalo(56, 35, { name: 'Óvalo', fill: '#17274f' }),
      franjasOvalo(56, 35, 6, { name: 'Rayas', fill: '#f6f1e2' }),
      shape('rect', 37, { name: 'Placa', h: 20.5, fill: '#17274f', stroke: 0.9, strokeColor: '#f6f1e2' }),
      text('PÍSAC', { name: 'Lugar', font: 'Archivo Black', size: 10, color: '#f6f1e2', y: -2.4, maxW: 33 }),
      text('VALLE SAGRADO', { name: 'Abajo', font: 'Archivo Black', size: 3.3, color: '#f6f1e2', y: 6, maxW: 32 }),
    ],
  }),
} satisfies AreaTemplate;
