import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { DESTELLOS } from './_dibujos';

export default {
  order: 2,
  id: 'fiesta-polo-edad', name: 'Mi número', style: 'Retro', occasion: 'Cumpleaños',
  product: 'polo', zone: 'frente', base: '#1f3b6e',
  make: () => ({
    layers: [
      text('¡HOY CUMPLO!', { name: 'Frase', font: 'Fredoka Variable', size: 28.48, weight: 700, color: '#f8f8f6', x: 1.5, y: -112.09, spacing: 3, maxW: 225 }),
      text('7', { name: 'Edad', font: 'Titan One', size: 186, color: '#f8f8f6', y: -18.7, maxW: 164.1, shadowX: 9.3, shadowY: 9.3, shadowBlur: 0, shadowColor: '#f3d23b' }),
      drawing(...DESTELLOS, { name: 'Destellos', x: -2.45, y: -19.81, fill: '#f3d23b' }),
      text('Piero', { name: 'Nombre', font: 'Pacifico', size: 45, color: '#f3d23b', y: 100.09, maxW: 215 }),
    ],
  }),
} satisfies AreaTemplate;
