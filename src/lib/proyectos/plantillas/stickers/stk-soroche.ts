import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 8,
  id: 'stk-soroche', name: 'Sobreviví al soroche', style: 'Tipográfico', occasion: 'Día del Cusco',
  product: 'sticker', zone: 'contorno', base: '#c3242f', edge: 2.5,
  make: () => ({
    layers: [
      text('sobreviví al', { name: 'Arriba', font: 'Pacifico', size: 8.4, color: '#ffffff', x: -6, y: -9, rot: -5, maxW: 40 }),
      text('SOROCHE', { name: 'Qué', font: 'Anton', size: 18, color: '#f3d23b', y: 5, rot: -5, maxW: 57 }),
    ],
  }),
} satisfies AreaTemplate;
