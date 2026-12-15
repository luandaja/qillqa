import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 5,
  id: 'amor-sv-polo-mas', name: 'Te quiero más', style: 'Retro', occasion: 'San Valentín',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      shape('heart', 65.67, { name: 'Corazón', h: 58.57, y: -80.98, fill: '#ef8fb1' }),
      text('TE QUIERO', { name: 'Frase', font: 'Bebas Neue', size: 37.5, color: '#c3242f', x: 2.63, y: -20.41, spacing: 5.25, maxW: 200 }),
      text('más', { name: 'Palabra', font: 'Shrikhand', size: 93.68, color: '#c3242f', y: 57.01, maxW: 215, shadowX: 4, shadowY: 4, shadowBlur: 0, shadowColor: '#ef8fb1' }),
    ],
  }),
} satisfies AreaTemplate;
