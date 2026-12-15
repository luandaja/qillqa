import { drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { hueco } from '../_piezas';

const N = '#ea7b2e', A = '#f3d23b', R = '#c3242f', B = '#f8f8f6';

export default {
  order: 34,
  id: 'fam-foto-polo-gira', name: 'Papá en gira (3 fotos)', style: 'Fotos', occasion: 'Día del Padre',
  product: 'polo', zone: 'frente', base: '#24272b', tech: 'impreso',
  make: () => ({
    layers: [
      shape('sol', 236, { name: 'Rayos', points: 28, inner: 0.78, y: -8, fill: R }),
      shape('circle', 178, { name: 'Disco', y: -8, fill: N }),
      hueco('circle', 84, -78, -20, { name: 'Foto izquierda', stroke: 5, color: A, filter: { mode: 'bn', contrast: 18 } }),
      hueco('circle', 84, 78, -20, { name: 'Foto derecha', stroke: 5, color: A, filter: { mode: 'bn', contrast: 18 } }),
      hueco('arch', 122, 0, -6, { name: 'Foto principal', stroke: 6, color: B }),
      text('PAPÁ', { name: 'Título', font: 'Alfa Slab One', size: 84, color: A, y: 84, outline: 6, outlineColor: '#6b4a32', shadowX: 5, shadowY: 6, shadowBlur: 0, shadowColor: R, maxW: 232 }),
      text('EN GIRA DESDE 1985', { name: 'Gira', font: 'Bebas Neue', size: 26, spacing: 2.4, color: B, y: 134, maxW: 226 }),
      drawing('M-8-30L14-30L3-6L16-6L-12 32L-3 4L-15 4Z', [31, 62], { name: 'Rayo izquierdo', x: -100, y: -98, rot: 12, fill: A }),
      drawing('M-8-30L14-30L3-6L16-6L-12 32L-3 4L-15 4Z', [31, 62], { name: 'Rayo derecho', x: 100, y: -98, rot: -2, fill: A }),
    ],
  }),
} satisfies AreaTemplate;
