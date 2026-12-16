// Un abra, mirada desde abajo: dos paredes de roca que se abren en V, el nevado asomado al fondo y la carretera que sube
// en zigzag hasta el paso. Dibujada a partir de fotos de la subida al abra Málaga. El origen está justo en el paso.
import type { Layer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';
import { cerca, claro, lejos, tierra } from '../_coleccion';
import { poly, type Pt } from '../_trazos';

const BOX: [number, number] = [64, 50];
/** Se corre a (dx, dy) y se agranda `k` veces. */
const en = (dx: number, dy: number, k: number, alto = k) => (pts: readonly Pt[]) => poly(pts.map(([x, y]): Pt => [x * k + dx, y * alto + dy]));

/** La carretera: cada vuelta más corta, más junta y más angosta cuanto más lejos. */
function zigzag(vueltas: readonly Pt[]): Pt[] {
  const eje: Pt[] = [];
  vueltas.slice(1).forEach(([x2, y2], i) => {
    const [x1, y1] = vueltas[i];
    // el tramo avanza parejo y dobla cerrado en las puntas
    for (let t = 0; t < 1; t += 0.02) { const u = (1 - Math.cos(Math.PI * t)) / 2; eje.push([x1 + (x2 - x1) * u, y1 + (y2 - y1) * t]); }
  });
  eje.push(vueltas.at(-1)!);
  const y0 = vueltas[0][1], lado = (s: number) => eje.map(([x, y], i): Pt => {
    const [ax, ay] = eje[Math.max(0, i - 1)], [bx, by] = eje[Math.min(eje.length - 1, i + 1)], l = Math.hypot(bx - ax, by - ay) || 1;
    const w = (0.22 + 1.05 * (y / y0) ** 1.15) * s;
    return [x - ((by - ay) / l) * w * 1.25, y + ((bx - ax) / l) * w];
  });
  return [...lado(1), ...lado(-1).reverse()];
}

/** `alto`: si va más baja que ancha. `sola`: los cerros sin el suelo ni la carretera. */
export function abra(dx: number, dy: number, k = 1, { alto = k, sola = false } = {}): Layer[] {
  const p = en(dx, dy, k, alto), capa = (name: string, fill: string, ...caras: (readonly Pt[])[]) => drawing(caras.map(p).join(''), BOX, { name, fill, group: 'abra' });
  const sombra = (...a: Parameters<typeof capa>) => ({ ...capa(...a), opacity: 0.42 });
  return [
    capa('Nevado', claro, [[-13, 2], [-8.6, -3.4], [-6.4, -4.4], [-3.6, -8.2], [-2.4, -8.6], [0.4, -12], [2, -10.2], [3, -9.8], [5.4, -6.2], [7.4, -5.2], [12, 2]]),
    sombra('Sombra del nevado', lejos, [[0.4, -12], [2, -10.2], [3, -9.8], [5.4, -6.2], [7.4, -5.2], [12, 2], [4, 2], [5, -1.6], [2.6, -3.4], [3, -5.6], [0.9, -7.2], [1.5, -9.2]],
      [[-3.6, -8.2], [-2.4, -8.6], [-3.2, -5.6], [-5, -3.4], [-4.6, -1], [-7, 2], [-9.6, 2], [-6.6, -2.2], [-5.6, -5.4]]),
    ...(sola ? [] : [capa('Ladera', lejos, [[-14, 1.4], [-6, 0.6], [-2.2, 0], [2.2, 0], [7, 0.8], [14, 1.4], [25, 5.4], [25, 15], [-25, 15], [-25, 5.4]])]),
    capa('Paredes', cerca,
      [[-25, 5.4], [-22.4, 2.8], [-20.8, 2.4], [-18.4, -2.6], [-16.8, -3.4], [-14.8, -7], [-13, -6], [-11.6, -6.4], [-9.4, -2.8], [-7.8, -2.4], [-5.4, 0], [-2.2, 0.2], [-6.6, 2.2], [-10.6, 5.2], [-14.6, 7], [-19.4, 8]],
      [[2.2, 0.2], [4.4, -1], [5.6, -3.8], [7.2, -4.6], [8.6, -8], [10.6, -8.8], [12.4, -8.2], [14.6, -9.4], [16.6, -5.8], [18.6, -4.6], [20.4, 0.2], [22.6, 2], [25, 5.4], [20, 8.2], [15, 7.2], [11, 4.8], [7, 2.4]]),
    capa('Luz en la roca', lejos,
      [[-14.8, -7], [-16.8, -3.4], [-18.4, -2.6], [-20.8, 2.4], [-22.4, 2.8], [-25, 5.4], [-21.4, 6.6], [-19, 3.4], [-17.6, 2.8], [-15.8, -1.6], [-14.6, -2.4]],
      [[-11.6, -6.4], [-12.6, -2.4], [-11.8, 0.2], [-13.2, 4.6], [-11.4, 2], [-10.4, -1.6], [-10.8, -3.6]],
      [[8.6, -8], [7.2, -4.6], [5.6, -3.8], [4.4, -1], [2.2, 0.2], [6, 1.2], [7.2, -1.4], [8.4, -2.4], [8.8, -5]],
      [[14.6, -9.4], [12.4, -8.2], [12, -4.6], [13, -2], [11.6, 2.6], [13.8, 0.2], [14.6, -3], [14, -5.4]]),
    ...(sola ? [] : [capa('Zigzag', tierra, zigzag([[10, 11.4], [-10, 6.7], [7.4, 4], [-4.8, 2.2], [2.6, 1], [0, 0]]))]),
  ];
}

/** Apacheta: las piedras que cada viajero va dejando en el paso. `y` es el suelo. */
export function apacheta(x: number, y: number, k = 1): Layer[] {
  const p = en(x, y, k), piedra = (cx: number, cy: number, a: number, b: number, g: number): Pt[] =>
    [[-1, 0.1], [-0.72, -0.72], [-0.1, -1], [0.66, -0.82], [1, -0.06], [0.74, 0.8], [0, 1], [-0.76, 0.82]].map(([u, v]): Pt => [cx + a * u * Math.cos(g) - b * v * Math.sin(g), cy + a * u * Math.sin(g) + b * v * Math.cos(g)]);
  const filas: [number, number, number, number, number][] = [
    [-3.3, -1.1, 2, 1.2, 0.06], [0.3, -1.2, 1.9, 1.3, -0.05], [3.5, -1, 1.7, 1.1, 0.1],
    [-1.9, -3.3, 1.8, 1.1, -0.1], [1.5, -3.4, 1.9, 1.1, 0.07], [-0.4, -5.3, 1.9, 1, 0.05], [0.3, -7, 1.3, 0.9, -0.12], [0, -8.5, 0.8, 0.75, 0.1],
  ];
  return [
    drawing(filas.map(([a, b, c, d, g]) => p(piedra(a, b, c + 0.45, d + 0.45, g))).join(''), BOX, { name: 'Sombra de las piedras', fill: tierra, group: 'apacheta' }),
    drawing(filas.map(([a, b, c, d, g]) => p(piedra(a, b, c, d, g))).join(''), BOX, { name: 'Piedras', fill: claro, group: 'apacheta' }),
  ];
}
