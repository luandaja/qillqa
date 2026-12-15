import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { DESTELLOS } from './_dibujos';

export default {
  order: 3,
  id: 'fiesta-tomatodo-edad', name: 'Mi número', style: 'Retro', occasion: 'Cumpleaños',
  product: 'tomatodo', zone: 'frente', base: '#3d5a80',
  make: () => ({
    layers: [
      text('¡HOY\nCUMPLO!', { name: 'Frase', font: 'Fredoka Variable', size: 14.81, weight: 700, color: '#f8f8f6', x: 0.46, y: -36.9, spacing: 0.91, maxW: 68.4 }),
      text('7', { name: 'Edad', font: 'Titan One', size: 55, color: '#f8f8f6', y: 1.32, maxW: 49.8, shadowX: 2.75, shadowY: 2.75, shadowBlur: 0, shadowColor: '#f3d23b' }),
      drawing(...DESTELLOS, { name: 'Destellos', w: 70.81, h: 26.75, x: -0.75, y: 0.98, fill: '#f3d23b' }),
      text('Mateo', { name: 'Nombre', font: 'Pacifico', size: 18.7, color: '#f3d23b', y: 40.91, maxW: 65.4 }),
    ],
  }),
} satisfies AreaTemplate;
