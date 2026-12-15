import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 2,
  id: 'pro-polo-produccion', name: 'Producción se cayó', style: 'Tipográfico', occasion: 'Programadores',
  product: 'polo', zone: 'espalda', base: '#24272b',
  make: () => ({
    layers: [
      text('PRODUCCIÓN\nSE CAYÓ', { name: 'Frase', font: 'Anton', size: 64, color: '#f8f8f6', y: -88, maxW: 262 }),
      text('yo no fui', { name: 'Quién', font: 'JetBrains Mono', weight: 700, size: 34, color: '#f3d23b', y: 16, maxW: 256 }),
    ],
  }),
} satisfies AreaTemplate;
