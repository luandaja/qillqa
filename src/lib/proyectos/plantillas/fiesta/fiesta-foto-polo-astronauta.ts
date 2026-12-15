import { asset, text, type AreaTemplate } from '../../../botones/templates/kit';
import { repetir } from '../_piezas';
import { casco } from './_casco';

export default {
  order: 31,
  id: 'fiesta-foto-polo-astronauta', name: 'Misión cumpleaños (polo)', style: 'Fotos', occasion: 'Cumpleaños',
  product: 'polo', zone: 'frente', base: '#1f3b6e', tech: 'impreso',
  make: () => ({
    layers: [
      ...repetir('estrella-icono', 'Estrella', [[-104, -108, 17, 12], [-66, -134, 11], [-110, -14, 12, 20], [108, 16, 14, -10], [34, -140, 11, 16]], { tint: '#f3d23b' }),
      asset('cohete', 62, { name: 'Cohete', x: 88, y: -104, rot: -6 }),
      ...casco(2.5, -6, -46),
      text('MISIÓN', { name: 'Frase', font: 'Bebas Neue', size: 30, spacing: 12, color: '#f8f8f6', x: 5, y: 74 }),
      text('5 AÑOS', { name: 'Edad', font: 'Titan One', size: 50, color: '#f3d23b', y: 118, shadowX: 3, shadowY: 4, shadowBlur: 0, shadowColor: '#c3242f', maxW: 220 }),
    ],
  }),
} satisfies AreaTemplate;
