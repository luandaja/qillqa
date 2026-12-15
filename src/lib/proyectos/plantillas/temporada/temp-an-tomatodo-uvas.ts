import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { RAMA_HOJA, UVAS } from './_dibujos';

export default {
  order: 13,
  id: 'temp-an-tomatodo-uvas', name: '12 uvas', style: 'Ilustrado', occasion: 'Año Nuevo',
  product: 'tomatodo', zone: 'frente', base: '#f3efe6',
  make: () => ({
    layers: [
      text('12 UVAS', { name: 'Título', font: 'Titan One', size: 14.87, color: '#6a3d9a', x: 0.76, y: -46.15, spacing: 1.52, maxW: 73 }),
      drawing(...RAMA_HOJA, { name: 'Rama y hoja', w: 22.84, h: 21.29, x: 7.98, y: -25.5, fill: '#1f8a4c', group: 'racimo' }),
      drawing(...UVAS, { name: 'Uvas', w: 59.68, h: 54.2, y: 6.86, fill: '#6a3d9a', group: 'racimo', holes: true }),
      text('12 DESEOS', { name: 'Deseo', font: 'Titan One', size: 11.74, color: '#1f8a4c', x: 0.57, y: 47.62, spacing: 1.14, maxW: 71.5 }),
    ],
  }),
} satisfies AreaTemplate;
