// Tableros: rótulo chico a la izquierda y la cifra a la derecha, como una ficha técnica.
import type { Layer } from '../../../botones/model';
import { shape, text } from '../../../botones/templates/kit';

const SANS = 'Space Grotesk Variable';
export interface Fila { rotulo: string; valor: string }
/** Filas de `alto` mm desde `y`; `w` es el ancho útil. */
export const filas = (list: Fila[], o: { y: number; alto: number; w: number; rotulo: number; valor: number; ink: string; tinta?: string; raya?: number; font?: string }): Layer[] =>
  list.flatMap(({ rotulo, valor }, i) => {
    const y = o.y + o.alto * i, left = o.w * 0.44, right = o.w - left - 1;
    return [
      ...(o.raya ? [shape('rect', o.w, { name: `Raya ${i + 1}`, h: o.raya, y: y - o.alto / 2, fill: o.ink })] : []),
      text(rotulo, { name: `Rótulo ${i + 1}`, font: SANS, weight: 700, size: o.rotulo, color: o.ink, x: -o.w / 2 + left / 2, y, maxW: left }),
      text(valor, { name: `Valor ${i + 1}`, font: o.font ?? 'Archivo Black', weight: 400, size: o.valor, color: o.tinta ?? o.ink, x: o.w / 2 - right / 2, y, maxW: right }),
    ];
  });
