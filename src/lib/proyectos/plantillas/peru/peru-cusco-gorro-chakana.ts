import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const CHAKANA_GRADA = 'M-29.26-23.65L-17.44-23.65L-17.44-17.74L-11.53-17.74L-11.53-11.82L-5.61-11.82L-5.61-5.91L0.3-5.91L0.3 5.91L-5.61 5.91L-5.61 11.83L-11.53 11.83L-11.53 17.74L-17.44 17.74L-17.44 23.65L-29.26 23.65L-29.26 17.74L-35.17 17.74L-35.17 11.83L-41.09 11.83L-41.09 5.91L-47 5.91L-47-5.91L-41.09-5.91L-41.09-11.82L-35.17-11.82L-35.17-17.74L-29.26-17.74ZM-29.5 0A6.15 6.15 0 1 0-17.2 0A6.15 6.15 0 1 0-29.5 0ZM5.3 11.34L5.3 8.23L8.78 8.23L8.78 5.11L12.25 5.11L12.25 1.99L15.72 1.99L15.73 1.99L19.2 1.99L19.2 5.11L22.68 5.11L22.68 8.23L26.15 8.23L26.15 8.23L29.63 8.23L29.63 5.11L33.1 5.11L33.1 1.99L36.57 1.99L36.58 1.99L40.05 1.99L40.05 5.11L43.53 5.11L43.53 8.23L47 8.23L47 11.34Z';

export default {
  order: 6,
  id: 'peru-cusco-gorro-chakana', name: 'Chakana Qosqo', style: 'Andino', occasion: 'Día del Cusco',
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      drawing(CHAKANA_GRADA, [94, 47.3], { name: 'Chakana y grada', fill: '#cfa449' }),
      text('QOSQO', { name: 'Palabra', font: 'Alfa Slab One', size: 10.75, color: '#cfa449', x: 26.15, y: -5.72, maxW: 41.7 }),
    ],
  }),
} satisfies AreaTemplate;
