import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const LUNA_CHAKANA = 'M13.65-28.05A31.12 31.12 0 1 0 13.65 28.05A28.08 28.08 0 1 1 13.65-28.05ZM12.6-11.16L17.5-11.16L17.5-8.71L19.95-8.71L19.95-6.26L22.41-6.26L22.41-3.8L24.86-3.8L24.86 1.1L22.41 1.1L22.41 3.55L19.95 3.55L19.95 6.01L17.5 6.01L17.5 8.46L12.6 8.46L12.6 6.01L10.14 6.01L10.14 3.55L7.69 3.55L7.69 1.1L5.24 1.1L5.24-3.8L7.69-3.8L7.69-6.26L10.14-6.26L10.14-8.71L12.6-8.71ZM12.3-1.35A2.75 2.75 0 1 0 17.8-1.35A2.75 2.75 0 1 0 12.3-1.35ZM25.2 13.2L26.58 17.56L30.95 18.95L26.58 20.33L25.2 24.7L23.82 20.33L19.45 18.95L23.82 17.56Z';

export default {
  order: 5,
  id: 'peru-cusco-pecho-killa', name: 'Killa (luna)', style: 'Andino', occasion: 'Día del Cusco',
  product: 'polo', zone: 'pecho', base: '#24272b',
  make: () => ({
    layers: [
      drawing(LUNA_CHAKANA, [61.9, 62.24], { name: 'Luna y chakana', x: -2.87, y: -11.51, fill: '#b9bcc1' }),
      text('KILLA', { name: 'Palabra', font: 'Alfa Slab One', size: 17.1, color: '#f8f8f6', y: 37.57, maxW: 75.6 }),
    ],
  }),
} satisfies AreaTemplate;
