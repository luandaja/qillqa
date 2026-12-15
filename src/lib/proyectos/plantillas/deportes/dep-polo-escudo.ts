import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { bastones, escudo } from '../_trazos';

export default {
  order: 2,
  id: 'dep-polo-escudo', name: 'Escudo en el pecho', style: 'Insignia', occasion: 'Deportes',
  product: 'polo', zone: 'pecho', base: '#1f3b6e',
  make: () => ({
    layers: [
      escudo(46, 54, { name: 'Contorno', filled: false, stroke: 2.2, strokeColor: '#f8f8f6', y: -15 }),
      bastones(43, 51, 5, { name: 'Bastones', fill: '#f8f8f6', y: -15 }),
      text('LOS DE SIEMPRE', { name: 'Club', font: 'Bebas Neue', size: 13, spacing: 0.6, color: '#f3d23b', y: 23, maxW: 86 }),
      text('F. C. 2012', { name: 'Año', font: 'Bebas Neue', size: 10, spacing: 1, color: '#f8f8f6', y: 35, maxW: 70 }),
    ],
  }),
} satisfies AreaTemplate;
