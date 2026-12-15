// Aguas termales: la misma familia que los imanes de viaje (horizonte y tonos), con agua, vapor y gente en remojo.
import type { Layer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';
import { cerca, cielo, claro, lejos, tierra } from '../_coleccion';
import { n } from '../_trazos';

/** Hilos de vapor: cada uno sube en ese desde (x, y). */
export const vapor = (list: readonly (readonly [x: number, y: number, alto: number])[], color: string = claro, w = 1): Layer =>
  drawing(list.map(([x, y, h]) => `M${n(x)} ${n(y)}C${n(x - 3)} ${n(y - h * 0.33)} ${n(x + 3)} ${n(y - h * 0.66)} ${n(x)} ${n(y - h)}`).join(''), [64, 40], { name: 'Vapor', filled: false, stroke: w, strokeColor: color });
const elipse = (x: number, y: number, a: number, b: number) => `M${n(x - a)} ${n(y)}A${n(a)} ${n(b)} 0 1 1 ${n(x + a)} ${n(y)}A${n(a)} ${n(b)} 0 1 1 ${n(x - a)} ${n(y)}Z`;
/** Cabeza y hombros en el agua, con la toalla doblada encima. */
const cabeza = (x: number, y: number) => `${elipse(x, y - 3.4, 2, 2.4)}M${n(x - 4)} ${n(y + 1)}Q${n(x - 3.4)} ${n(y - 1.4)} ${n(x)} ${n(y - 1.4)}Q${n(x + 3.4)} ${n(y - 1.4)} ${n(x + 4)} ${n(y + 1)}Z`;
const toalla = (x: number, y: number) => `M${n(x - 2.3)} ${n(y - 6.6)}h4.6v1.8h-4.6Z`;
/** Poza de piedra con dos personas. `y` es el centro del agua. */
export const poza = (y: number, agua: string = cielo): Layer[] => [
  drawing([-15, -10.4, -5.2, 0, 5.2, 10.4, 15].map((x, i) => elipse(x, y - 1.8 + Math.abs(x) * 0.09 - (i % 2) * 0.5, 3.6, 2.5)).join(''), [64, 40], { name: 'Piedras de atrás', fill: lejos }),
  drawing(elipse(0, y, 17, 3.6), [64, 40], { name: 'Agua', fill: agua }),
  drawing([-5.4, 5].map((x) => cabeza(x, y - 0.4)).join(''), [64, 40], { name: 'Gente', fill: tierra }),
  drawing([-5.4, 5].map((x) => toalla(x, y - 0.2)).join(''), [64, 40], { name: 'Toallas', fill: claro }),
  drawing([[-10, 0.9, 5], [0, 2, 7], [11, 0.6, 4]].map(([x, dy, w]) => `M${n(x - w / 2)} ${n(y + dy)}h${w}v0.6h${-w}Z`).join(''), [64, 40], { name: 'Ondas', fill: claro }),
  drawing([-16.6, -12, -7, -1.6, 4, 9.4, 14.6].map((x, i) => elipse(x + 1, y + 4.4 - Math.abs(x) * 0.09 + (i % 2) * 0.5, 3.5, 2.3)).join(''), [64, 40], { name: 'Piedras', fill: cerca }),
];
