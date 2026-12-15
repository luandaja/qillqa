import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 19,
  id: 'fiesta-polo-promo', name: 'Polera de promo', style: 'Varsity', occasion: 'Graduación',
  product: 'polo', zone: 'espalda', base: '#24272b',
  make: () => ({
    layers: [
      text('ANDREA', { name: 'Nombre', font: 'Alfa Slab One', size: 39.6, color: '#f8f8f6', y: -145.35, curve: 4.37, spacing: 2.8, maxW: 235.2 }),
      text('26', { name: 'Número', font: 'Alfa Slab One', size: 171.09, color: '#f8f8f6', y: -24.52, maxW: 229.7, outline: 9.8, outlineColor: '#cfa449' }),
      text('PROMOCIÓN', { name: 'Palabra', font: 'Fredoka Variable', size: 16.92, weight: 700, color: '#cfa449', x: 2.8, y: 63.23, spacing: 5.6, maxW: 156.8 }),
      drawing('M-118.23-1.08L-81.83-1.08L-81.83 1.08L-118.23 1.08ZM81.83-1.08L118.23-1.08L118.23 1.08L81.83 1.08Z', [236.46, 2.16], { name: 'Rayitas', y: 62.29, fill: '#cfa449' }),
      text('LOS IMPARABLES', { name: 'Promo', font: 'Alfa Slab One', size: 25.59, color: '#f8f8f6', y: 91.04, maxW: 274.4 }),
    ],
  }),
} satisfies AreaTemplate;
