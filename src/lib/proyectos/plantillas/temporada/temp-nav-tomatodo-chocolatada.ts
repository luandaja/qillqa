import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { TAZA_CHOCOLATADA, VAPOR } from './_dibujos';

export default {
  order: 4,
  id: 'temp-nav-tomatodo-chocolatada', name: 'Chocolatada', style: 'Retro', occasion: 'Navidad',
  product: 'tomatodo', zone: 'frente', base: '#f3efe6',
  make: () => ({
    layers: [
      drawing(...TAZA_CHOCOLATADA, { name: 'Taza', x: -2.57, y: -12.1, fill: '#c3242f', group: 'taza', holes: true }),
      drawing('M-43.46 0A43.47 5.98 0 1 0 43.47 0A43.47 5.98 0 1 0-43.46 0Z', [86.94, 12.14], { name: 'Chocolate', w: 29.34, h: 4.15, x: -2.56, y: -27.13, fill: '#6b4a32', group: 'taza' }),
      drawing(...VAPOR, { name: 'Vapor', w: 16.78, h: 16.13, x: -2.57, y: -39.96, filled: false, stroke: 2.02, strokeColor: '#6b4a32', group: 'taza' }),
      text('Allison', { name: 'Nombre', font: 'Pacifico', size: 19.76, color: '#c3242f', y: 24.59, maxW: 68.4 }),
      text('CHOCOLATADA', { name: 'Título', font: 'Anton', size: 12.43, color: '#6b4a32', x: 0.38, y: 45.15, spacing: 0.76, maxW: 71.8 }),
    ],
  }),
} satisfies AreaTemplate;
