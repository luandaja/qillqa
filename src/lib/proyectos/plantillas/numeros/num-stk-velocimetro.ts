import { drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { poly, type Pt } from '../_trazos';

/** Ángulo de la escala: 0 abajo a la izquierda, 1 abajo a la derecha. */
const ang = (t: number) => ((135 + 270 * t) * Math.PI) / 180;
const marca = (t: number, r: number, w: number) => {
  const c = Math.cos(ang(t)), s = Math.sin(ang(t));
  return poly([[c * r - s * w, s * r + c * w], [c * 24.4 - s * w, s * 24.4 + c * w], [c * 24.4 + s * w, s * 24.4 - c * w], [c * r + s * w, s * r - c * w]] as Pt[]);
};
const AQUI = 0.3;
export default {
  order: 6,
  id: 'num-stk-velocimetro', name: 'Velocidad de paseo', style: 'Números', occasion: 'Números y récords',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1.5,
  make: () => ({
    layers: [
      shape('circle', 55, { name: 'Esfera', fill: '#16324f' }),
      drawing(Array.from({ length: 41 }, (_, i) => marca(i / 40, i % 4 ? 22.4 : 20.6, i % 4 ? 0.2 : 0.45)).join(''), [55, 55], { name: 'Escala', fill: '#f5efdf' }),
      ...[0, 40, 80, 120, 160, 200].map((v) => text(String(v), { name: `Marca ${v}`, font: 'Space Grotesk Variable', weight: 700, size: 3.6, color: '#f5efdf', x: Math.cos(ang(v / 200)) * 17, y: Math.sin(ang(v / 200)) * 17, maxW: 8 })),
      drawing(poly([[-4.5, -1.1], [17.6, -0.3], [17.6, 0.3], [-4.5, 1.1]]), [44, 4], { name: 'Aguja', rot: 135 + 270 * AQUI, fill: '#ff6b4a' }),
      shape('circle', 5, { name: 'Eje', fill: '#ff6b4a' }),
      text('60', { name: 'Velocidad', font: 'Anton', size: 8, color: '#f5efdf', y: 11.6, maxW: 16 }),
      text('y sin apuro', { name: 'Frase', font: 'Space Grotesk Variable', weight: 700, size: 3.5, color: '#f5efdf', y: 18.4, maxW: 22 }),
    ],
  }),
} satisfies AreaTemplate;
