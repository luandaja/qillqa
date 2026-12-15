import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 3,
  id: 'nin-polo-grande', name: 'Cuando sea grande', style: 'Manuscrito', occasion: 'Día del Niño',
  product: 'polo', zone: 'frente', base: '#1f3b6e',
  make: () => ({
    layers: [
      text('Cuando sea grande\nvoy a ser', { name: 'Frase', font: 'Space Grotesk Variable', weight: 700, size: 22, color: '#f8f8f6', y: -68, maxW: 236 }),
      text('astronauta', { name: 'Sueño', font: 'Permanent Marker', size: 50, color: '#f3d23b', y: -6, rot: -3, maxW: 232 }),
      shape('rect', 220, { name: 'Renglón', h: 3, y: 26, fill: '#f8f8f6' }),
      text('Mateo, 7 años', { name: 'Nombre', font: 'Space Grotesk Variable', weight: 700, size: 16, color: '#f8f8f6', y: 50, maxW: 220 }),
    ],
  }),
} satisfies AreaTemplate;
