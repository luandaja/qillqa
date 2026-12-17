import { drawing, ring, shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { poly, type Pt } from '../_trazos';
import { curva } from './_parche';

// la cinta de gros: dos tiras que bajan en V, cada una con su franja al medio
const tira = (side: 1 | -1, inset: number): string => {
  const p: Pt[] = [[-13 + inset, -31], [-3.4 - inset, -31], [3.6 - inset * 0.4, -2], [-5.6 + inset * 0.4, -2]];
  return poly(p.map(([x, y]) => [x * side, y] as Pt));
};
const DY = 11;

export default {
  order: 11,
  id: 'ins-stk-medalla', name: 'Medalla de finisher', style: 'Insignia', occasion: 'Insignias y medallas', also: ['Deportes'],
  product: 'sticker', zone: 'contorno', base: '#f3efe4', edge: 1.5,
  make: () => ({
    layers: [
      drawing(tira(1, 0) + tira(-1, 0), [28, 64], { name: 'Cinta', fill: '#24407a', holes: false }),
      drawing(tira(1, 3) + tira(-1, 3), [28, 64], { name: 'Franja', fill: '#f3efe4' }),
      drawing(tira(1, 4.2) + tira(-1, 4.2), [28, 64], { name: 'Filete', fill: '#c8232c' }),
      ring('circle', 6, 1.3, '#a98030', { name: 'Argolla', y: DY - 20.4 }),
      shape('circle', 40, { name: 'Medalla', fill: '#f2d27a', gradient: true, fill2: '#b88a2d', y: DY }),
      ring('circle', 37.4, 0.9, '#8e6720', { name: 'Canto', y: DY }),
      ring('circle', 25, 0.4, '#8e6720', { name: 'Aro de adentro', y: DY }),
      curva('MEDIA MARATÓN', 15.4, 'top', { name: 'Logro', size: 3.6, spacing: 0.4, color: '#5e420f', y: DY }, false),
      text('21K', { name: 'Cifra', font: 'Alfa Slab One', size: 12, color: '#5e420f', y: DY - 0.6, maxW: 20, shadowX: 0, shadowY: 0.3, shadowBlur: 0, shadowColor: '#f8e6b0' }),
      curva('AREQUIPA 2027', 15.4, 'bottom', { name: 'Fecha', size: 3.4, spacing: 0.4, color: '#5e420f', y: DY }, false),
    ],
  }),
} satisfies AreaTemplate;
