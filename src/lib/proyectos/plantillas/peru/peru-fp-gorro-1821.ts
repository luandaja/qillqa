import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const ESTRELLAS = 'M-28.86-4.89L-27.44-1.45L-23.73-1.15L-26.55 1.27L-25.69 4.89L-28.86 2.95L-32.04 4.89L-31.18 1.27L-34-1.15L-30.29-1.45ZM28.86-4.89L30.29-1.45L34-1.15L31.18 1.27L32.04 4.89L28.86 2.95L25.69 4.89L26.55 1.27L23.73-1.15L27.44-1.45Z';

export default {
  order: 13,
  id: 'peru-fp-gorro-1821', name: 'Perú 1821', style: 'Varsity', occasion: 'Fiestas Patrias',
  product: 'gorro', zone: 'frente', base: '#b3202a',
  make: () => ({
    layers: [
      text('PERÚ', { name: 'Palabra', font: 'Alfa Slab One', size: 23.68, color: '#f8f8f6', y: -4.2, curve: 18.01, spacing: 1, maxW: 88 }),
      text('1821', { name: 'Año', font: 'Archivo Black', size: 12.1, color: '#cfa449', x: 1, y: 14.87, spacing: 2, maxW: 40 }),
      drawing(ESTRELLAS, [68, 9.78], { name: 'Estrellas', y: 13.72, fill: '#cfa449' }),
    ],
  }),
} satisfies AreaTemplate;
