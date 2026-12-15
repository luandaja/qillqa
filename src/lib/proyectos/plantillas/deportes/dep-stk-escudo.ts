import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { bastones, escudo } from '../_trazos';

export default {
  order: 1,
  id: 'dep-stk-escudo', name: 'Escudo del club', style: 'Insignia', occasion: 'Deportes',
  product: 'sticker', zone: 'contorno', base: '#16243f', edge: 1.6,
  make: () => ({
    layers: [
      escudo(45, 55, { name: 'Escudo', fill: '#ffffff' }),
      bastones(45, 55, 7, { name: 'Bastones', fill: '#3d8fcb' }),
      shape('rect', 45, { name: 'Jefatura', h: 12, y: -21.5, fill: '#16243f' }),
      text('LOS DE SIEMPRE', { name: 'Club', font: 'Anton', size: 6.4, spacing: 0.3, color: '#ffffff', y: -21.4, maxW: 41 }),
      shape('circle', 23, { name: 'Balón', fill: '#16243f', y: 0 }),
      text('F. C.', { name: 'Siglas', font: 'Alfa Slab One', size: 8, color: '#f4c430', y: -1.6, maxW: 19 }),
      text('2012', { name: 'Año', font: 'Anton', size: 4, spacing: 0.3, color: '#ffffff', y: 6, maxW: 14 }),
    ],
  }),
} satisfies AreaTemplate;
