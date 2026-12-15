import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 4,
  id: 'neg-polo-pecho', name: 'La casa, en el pecho', style: 'Minimal', occasion: 'Tu negocio',
  product: 'polo', zone: 'pecho', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('PANADERÍA', { name: 'Rubro', font: 'Bebas Neue', size: 12, spacing: 2.6, color: '#c3242f', y: -19, maxW: 76 }),
      text('Quispe', { name: 'Nombre', font: 'Abril Fatface', size: 25, color: '#1f2b4d', y: -0.5, maxW: 84 }),
      shape('rect', 14, { name: 'Raya', h: 1.4, y: 15.5, fill: '#c3242f' }),
      text('DESDE 1998', { name: 'Año', font: 'Bebas Neue', size: 10, spacing: 1.6, color: '#1f2b4d', y: 24, maxW: 70 }),
    ],
  }),
} satisfies AreaTemplate;
