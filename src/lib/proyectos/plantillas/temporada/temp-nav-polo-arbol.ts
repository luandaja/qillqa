import { drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';

const ARBOL = 'M1.5-26.2C7.5-24.8 10.5-20.8 5.5-18.8C-0.5-16.4-10.5-15.8-9.5-11.4C-8.5-7.2 17.5-12.8 17.5-6.4C17.5-0.4-17.5-4.4-17.5 2.2C-17.5 8.6 25.5 1.8 25.5 9C25.5 15.8-25.5 10.6-25.5 17.8C-25.5 23.8-6.5 21.8 1.5 21.8L1.5 26.2';
const BOLAS = 'M11.2-5.2A2.7 2.7 0 1 1 16.6-5.2A2.7 2.7 0 1 1 11.2-5.2ZM-24.2 3.4A2.7 2.7 0 1 1-18.8 3.4A2.7 2.7 0 1 1-24.2 3.4ZM18.8 10.2A2.7 2.7 0 1 1 24.2 10.2A2.7 2.7 0 1 1 18.8 10.2ZM-15.8-10.2A2.7 2.7 0 1 1-10.4-10.2A2.7 2.7 0 1 1-15.8-10.2ZM-2.2 1.4A2.7 2.7 0 1 1 3.2 1.4A2.7 2.7 0 1 1-2.2 1.4Z';

export default {
  order: 6,
  id: 'temp-nav-polo-arbol', name: 'Arbolito de un trazo', style: 'Minimal', occasion: 'Navidad',
  product: 'polo', zone: 'pecho', base: '#f4f2ec',
  make: () => ({
    layers: [
      drawing(ARBOL, [51, 52.4], { name: 'Árbol de un trazo', x: -1.5, y: -2.7, filled: false, stroke: 2.6, strokeColor: '#1f8a4c', group: 'arbol' }),
      shape('star', 13, { name: 'Estrella', y: -36, points: 5, inner: 0.45, fill: '#c3242f', group: 'arbol' }),
      drawing(BOLAS, [48.4, 25.8], { name: 'Bolas', x: 2.5, y: 2.7, fill: '#c3242f', group: 'arbol' }),
      text('2026', { name: 'Año', font: 'Bebas Neue', size: 15.5, color: '#c3242f', x: 0.9, y: 34.8, spacing: 1.8, maxW: 60 }),
    ],
  }),
} satisfies AreaTemplate;
