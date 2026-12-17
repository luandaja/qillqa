// Lo que dibuja el plumón en una carta: la única puerta entre el diseño del interior y la capa «dibujar» del SVG.
// Hoy: el contorno de lo que hay en la cara (letra hueca), que ya sirve para probar la capa en Design Space.
// La letra de un solo trazo (otra parte de qillqa) reemplaza el cuerpo de `dibujoDe` sin tocar nada más del export.
import type { Design } from '../botones/model';
import type { Point } from '../corte/trazo';

const n = (v: number) => String(Math.round(v * 100) / 100);
export const lazosAD = (loops: Point[][]) => loops.map((l) => `M${l.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`);

/**
 * Los trazos del plumón para la cara `d`, en mm con el origen arriba a la izquierda de la cara.
 * `contorno` devuelve el contorno de lo que se ve (lo da quien tiene lienzo: el navegador o las pruebas).
 */
export function dibujoDe(d: Design | undefined, contorno: (d: Design) => Point[][]): string[] {
  if (!d || !d.layers.some((l) => !l.hidden && l.opacity > 0)) return [];
  return lazosAD(contorno(d));
}
