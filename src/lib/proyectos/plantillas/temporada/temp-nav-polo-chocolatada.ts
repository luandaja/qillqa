import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { TAZA, VAPOR } from './_dibujos';

const ESTRELLAS = 'M-87.8-40.03L-85.15-33.67L-78.29-33.12L-83.52-28.64L-81.92-21.94L-87.8-25.53L-93.68-21.94L-92.08-28.64L-97.31-33.12L-90.45-33.67ZM89.7 5.44L91.82 10.53L97.31 10.97L93.12 14.55L94.4 19.91L89.7 17.04L85 19.91L86.28 14.55L82.09 10.97L87.58 10.53ZM-77.8 14.17L-76.15 17.91L-72.09 18.32L-75.14 21.04L-74.27 25.03L-77.8 22.97L-81.33 25.03L-80.46 21.04L-83.51 18.32L-79.45 17.91Z';

export default {
  order: 3,
  id: 'temp-nav-polo-chocolatada', name: 'Chocolatada', style: 'Retro', occasion: 'Navidad',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('CHOCOLATADA', { name: 'Título', font: 'Alfa Slab One', size: 23.45, color: '#6b4a32', y: -115.02, curve: 15.26, spacing: 5, maxW: 288.3 }),
      drawing(...TAZA, { name: 'Taza', x: -6.52, y: 18.49, fill: '#c3242f', group: 'taza', holes: true }),
      drawing('M-43.46 0A43.47 5.98 0 1 0 43.47 0A43.47 5.98 0 1 0-43.46 0Z', [86.94, 12.14], { name: 'Chocolate', x: -6.53, y: -26.06, fill: '#6b4a32', group: 'taza' }),
      drawing(...VAPOR, { name: 'Vapor', w: 49.74, h: 47.81, x: -6.52, y: -64.1, filled: false, stroke: 5.98, strokeColor: '#6b4a32', group: 'taza' }),
      drawing(ESTRELLAS, [194.62, 80.06], { name: 'Estrellas', x: 2.8, y: 19.18, fill: '#c3242f' }),
      text('Familia Quispe', { name: 'Familia', font: 'Pacifico', size: 30, color: '#c3242f', y: 108.24, maxW: 195 }),
    ],
  }),
} satisfies AreaTemplate;
