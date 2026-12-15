import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { bloque } from '../_trazos';

export default {
  order: 3,
  id: 'dep-polo-chicharron', name: 'Corro por el chicharrón', style: 'Tipográfico', occasion: 'Deportes',
  product: 'polo', zone: 'espalda', base: '#24272b',
  make: () => ({
    layers: [
      ...bloque([
        ['CORRO', 104.2, { name: 'Verbo', color: '#f8f8f6' }],
        ['POR EL', 100.9, { name: 'Por', color: '#f8f8f6' }],
        ['CHICHARRÓN', 54.4, { name: 'Motivo', color: '#ea7b2e' }],
      ], 11, -20, 252),
      text('21K, Cusco, 3399 m', { name: 'Carrera', font: 'Space Grotesk Variable', weight: 700, size: 22, color: '#f8f8f6', y: 136, maxW: 250 }),
    ],
  }),
} satisfies AreaTemplate;
