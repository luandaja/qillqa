import { ring, shape, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 1,
  id: 'via-stk-sello', name: 'Etiqueta de equipaje', style: 'Retro', occasion: 'Viajes',
  product: 'sticker', zone: 'contorno', base: '#f4ead2', edge: 1.5,
  make: () => ({
    layers: [
      shape('sello', 56, { name: 'Sello', h: 56, points: 32, inner: 0.93, fill: '#1c4f96' }),
      ring('circle', 47, 0.6, '#f4ead2', { name: 'Filete' }),
      text('HOTEL', { name: 'Arriba', font: 'Bebas Neue', size: 7, spacing: 1.2, color: '#f4ead2', y: -13.2, maxW: 26 }),
      text('CUSCO', { name: 'Lugar', font: 'Bebas Neue', size: 21, color: '#f4ead2', y: 0, maxW: 41 }),
      text('3399 m s. n. m.', { name: 'Altura', font: 'Space Grotesk Variable', weight: 700, size: 4, color: '#f2b53c', y: 12.4, maxW: 32 }),
    ],
  }),
} satisfies AreaTemplate;
