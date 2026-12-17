// Stickers de forma fija (`Design.cut`): un círculo, un cuadrado redondeado o un corazón, como si el botón se imprimiera en adhesivo.
// La cara es el ancho de la medida y el borde va por fuera, parejo. Sale de la geometría y no del dibujo: es inmediato y siempre de una pieza.
import type { Point } from '../corte/trazo';
import { faceBox, shapeOf } from '../productos/superficies';
import { SHAPES, heartAround, heartPoints } from './config';
import type { Cut, Design } from './model';

export const CUTS: Record<Cut, string> = { round: 'Redondo', square: 'Cuadrado', heart: 'Corazón' };
/** Esquina del cuadrado, en partes del lado: la misma del botón de 50 mm. No depende de las esquinas que se ajusten para el molde. */
const CORNER = 0.14;
const TURN = 240;

/** El contorno de una cara de `face` mm, agrandado `edge` mm parejos, con el centro en (0, 0). */
export function cutLoop(cut: Cut, face: number, edge = 0): Point[] {
  if (cut === 'heart') return edge > 0.01 ? heartAround(face, edge) : heartPoints(face, 24).slice(0, -1);
  const h = face / 2 + edge, r = cut === 'round' ? h : face * CORNER + edge, c = h - r;
  return Array.from({ length: TURN }, (_, i) => {
    // cuatro arcos: en el círculo comparten centro; en el cuadrado, cada uno está en su esquina
    const a = ((i + 0.5) / TURN) * Math.PI * 2, x = Math.cos(a), y = Math.sin(a);
    return [Math.sign(x) * c + x * r, Math.sign(y) * c + y * r] as Point;
  });
}
/** Ancho de la cara en esa medida. */
export const cutFace = (d: Pick<Design, 'shape'>) => Math.min(...faceBox(shapeOf(d.shape)));
/** Cuánto más grande es que el botón de la misma forma. */
export const cutScale = (d: Pick<Design, 'shape'>, cut: Cut) => cutFace(d) / SHAPES[cut].face;
