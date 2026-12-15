import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const CHAKANAS = 'M-248.5-36L-230.5-36L-230.5-27L-221.5-27L-221.5-18L-212.5-18L-212.5-9L-203.5-9L-203.5 9L-212.5 9L-212.5 18L-221.5 18L-221.5 27L-230.5 27L-230.5 36L-248.5 36L-248.5 27L-257.5 27L-257.5 18L-266.5 18L-266.5 9L-275.5 9L-275.5-9L-266.5-9L-266.5-18L-257.5-18L-257.5-27L-248.5-27ZM-248.86 0A9.36 9.36 0 1 0-230.14 0A9.36 9.36 0 1 0-248.86 0ZM230.5-36L248.5-36L248.5-27L257.5-27L257.5-18L266.5-18L266.5-9L275.5-9L275.5 9L266.5 9L266.5 18L257.5 18L257.5 27L248.5 27L248.5 36L230.5 36L230.5 27L221.5 27L221.5 18L212.5 18L212.5 9L203.5 9L203.5-9L212.5-9L212.5-18L221.5-18L221.5-27L230.5-27ZM230.14 0A9.36 9.36 0 1 0 248.86 0A9.36 9.36 0 1 0 230.14 0Z';

export default {
  order: 8,
  id: 'peru-cusco-auto-banda', name: 'Cusqueño de corazón', style: 'Andino', occasion: 'Día del Cusco',
  product: 'auto', zone: 'banda', base: '#25282d',
  make: () => ({
    layers: [
      drawing(CHAKANAS, [551, 72], { name: 'Chakanas', fill: '#f8f8f6' }),
      text('CUSQUEÑO DE CORAZÓN', { name: 'Letrero', font: 'Anton', size: 41.24, color: '#f8f8f6', x: 0.5, y: 6.12, spacing: 1, maxW: 367.1 }),
    ],
  }),
} satisfies AreaTemplate;
