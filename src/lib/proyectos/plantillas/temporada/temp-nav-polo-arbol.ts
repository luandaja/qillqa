import { drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';

const ARBOL = 'M0-23.32L11.33-11.99L-11.33-11.99ZM-8-9.99L8-9.99L17.32 0.66L-17.32 0.66ZM-11.33 2.67L11.33 2.67L23.32 15.32L-23.32 15.32ZM-3 16.66L3 16.66Q3.99 16.66 3.99 17.66L3.99 22.31Q3.99 23.32 3 23.32L-3 23.32Q-3.99 23.32-3.99 22.31L-3.99 17.66Q-3.99 16.66-3 16.66Z';
const BOLAS = 'M-5.08-12.99A2.45 2.45 0 1 0-0.18-12.99A2.45 2.45 0 1 0-5.08-12.99ZM8.94-1.67A2.45 2.45 0 1 0 13.85-1.67A2.45 2.45 0 1 0 8.94-1.67ZM-12.1-0.33A2.45 2.45 0 1 0-7.19-0.33A2.45 2.45 0 1 0-12.1-0.33ZM15.95 10.32A2.45 2.45 0 1 0 20.86 10.32A2.45 2.45 0 1 0 15.95 10.32ZM-4.21 12.33A2.45 2.45 0 1 0 0.7 12.33A2.45 2.45 0 1 0-4.21 12.33ZM-20.86 12.99A2.45 2.45 0 1 0-15.95 12.99A2.45 2.45 0 1 0-20.86 12.99Z';

export default {
  order: 6,
  id: 'temp-nav-polo-arbol', name: 'Arbolito', style: 'Minimal', occasion: 'Navidad',
  product: 'polo', zone: 'pecho', base: '#f4f2ec',
  make: () => ({
    layers: [
      drawing(ARBOL, [46.64, 46.64], { name: 'Árbol', y: -6.31, fill: '#1f8a4c' }),
      shape('star', 14.66, { name: 'Estrella', y: -36.29, points: 5, inner: 0.45, fill: '#c3242f' }),
      drawing(BOLAS, [41.73, 30.9], { name: 'Bolas', x: -2.63, y: -7.56, fill: '#c3242f' }),
      text('2026', { name: 'Año', font: 'Bebas Neue', size: 15.78, color: '#c3242f', x: 0.88, y: 38.13, spacing: 1.75, maxW: 61.36 }),
    ],
  }),
} satisfies AreaTemplate;
