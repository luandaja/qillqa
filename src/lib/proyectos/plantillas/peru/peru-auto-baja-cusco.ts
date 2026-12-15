import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 32,
  id: 'peru-auto-baja-cusco', name: 'Cusco 3399', style: 'Tipográfico', occasion: 'Día del Cusco',
  product: 'auto', zone: 'baja', base: '#25282d',
  make: () => ({
    layers: [
      text('CUSCO', { name: 'Lugar', font: 'Anton', size: 40, color: '#f8f8f6', y: -26, maxW: 106 }),
      shape('rect', 104, { name: 'Línea', h: 4, y: 3, fill: '#f8f8f6' }),
      text('3399 m', { name: 'Altura', font: 'Anton', size: 31, color: '#f8f8f6', y: 30, maxW: 106 }),
    ],
  }),
} satisfies AreaTemplate;
