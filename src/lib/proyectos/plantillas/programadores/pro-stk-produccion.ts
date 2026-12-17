import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';

// sello de calidad, pero del que nadie quiere
export default {
  order: 33,
  id: 'pro-stk-produccion', name: 'Testeado en producción (sello)', style: 'Gráfico', occasion: 'Programadores',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1.5,
  make: () => ({
    layers: [
      shape('sello', 58, { name: 'Sello', fill: '#c3242f' }),
      shape('circle', 44, { name: 'Aro', fill: '#c3242f', stroke: 0.8, strokeColor: '#f8f8f6' }),
      text('TESTEADO EN', { name: 'Qué', font: 'JetBrains Mono', weight: 700, size: 4.2, color: '#f8f8f6', y: -9, maxW: 36 }),
      text('PRODUCCIÓN', { name: 'Dónde', font: 'Anton', size: 9.4, color: '#f8f8f6', y: 0.6, maxW: 38 }),
      text('y funcionó (creo)', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 3.2, color: '#f8f8f6', y: 10, maxW: 32 }),
    ],
  }),
} satisfies AreaTemplate;
