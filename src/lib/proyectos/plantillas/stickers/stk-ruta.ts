import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { senal } from './_formas';

export default {
  order: 7,
  id: 'stk-ruta', name: 'Señal de ruta a Cusco', style: 'Gráfico', occasion: 'Día del Cusco', also: ['Viajes'],
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1.5,
  make: () => ({
    layers: [
      senal(58, 26, { name: 'Señal', fill: '#14633f' }),
      text('CUSCO', { name: 'Lugar', font: 'Archivo Black', size: 10, color: '#ffffff', x: -4.5, y: -4, maxW: 40 }),
      text('3399 m s. n. m.', { name: 'Altura', font: 'Space Grotesk Variable', weight: 700, size: 4.6, color: '#ffffff', x: -4.5, y: 5.8, maxW: 38 }),
    ],
  }),
} satisfies AreaTemplate;
