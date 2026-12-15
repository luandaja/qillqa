import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 34,
  id: 'peru-auto-lado-causa', name: 'Gracias, causa', style: 'Tipográfico', occasion: 'Para el auto',
  product: 'auto', zone: 'lado', base: '#25282d',
  make: () => ({
    layers: [
      shape('rect', 252, { name: 'Etiqueta', h: 68, fill: '#f8f8f6' }),
      text('gracias, causa', { name: 'Frase', font: 'Archivo Black', size: 34, spacing: -0.6, color: '#c3242f', y: 1, maxW: 232 }),
    ],
  }),
} satisfies AreaTemplate;
