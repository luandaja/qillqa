import { cada, curva, ov, pincelada, pon, type Layer, type Nodo, type Pt } from './_b';
// Ojota de jebe de llanta vista desde arriba (pie izquierdo, 100 de largo, punta hacia arriba): suela cortada a cuchillo, dos tiras
// cruzadas en el empeine, la tira del talón y las cabezas de los clavos.
const SUELA: Nodo[] = [[-3, -50], [10, -49], [18.4, -39], [20, -24], [17.4, -8], [14.8, 8], [15.4, 26], [13.4, 41], [4, 50], [-6, 49.4], [-13.6, 41], [-15, 26], [-15.6, 10], [-19, -6], [-21, -22], [-18.6, -38], [-12, -47]];
const DENTRO: Nodo[] = SUELA.map(([x, y]) => [x * 0.83 + (y > 0 ? 0 : 0.1), y * 0.925] as const);
const banda = (p: [number, number, number][]): string => { const iz: Nodo[] = [], de: Nodo[] = [], k = p.length; p.forEach(([x, y, w], i) => { const [a, b] = p[Math.max(0, i - 1)], [u, v] = p[Math.min(k - 1, i + 1)], l = Math.hypot(u - a, v - b) || 1, nx = -(v - b) / l, ny = (u - a) / l, e = i === 0 || i === k - 1; iz.push(e ? [x + nx * w / 2, y + ny * w / 2, 1] : [x + nx * w / 2, y + ny * w / 2]); de.push(e ? [x - nx * w / 2, y - ny * w / 2, 1] : [x - nx * w / 2, y - ny * w / 2]); }); return curva([...iz, ...de.reverse()]); };
// tiras: anchas y planas sobre el empeine, delgada la del talón
const A: [number, number, number][] = [[-20.8, -28.6, 11], [-8, -23.6, 11.6], [7, -9.6, 10.6], [15.4, 3.4, 8.6]], B: [number, number, number][] = [[20.2, -29.4, 11], [7, -23.6, 11.6], [-8, -9.6, 10.6], [-16.6, 3.8, 8.6]], T: [number, number, number][] = [[-14.8, 4, 5.6], [-12.9, 18, 5.2], [-12.2, 30, 5], [-9.8, 40, 5.2], [-3.6, 45.4, 5.4], [3.4, 45.4, 5.4], [9.6, 39.6, 5.2], [12, 28, 5], [12.2, 16, 5.2], [13, 4, 5.6]];
export type Tintas = { suela: string; planta?: string; tira: string; cruce?: string; clavo?: string; canto?: string };
/** `espejo` = pie derecho. `k` = escala (1 → 100 mm de largo). */
export const ojota = (nombre: string, x: number, y: number, k: number, g: number, espejo: boolean, c: Tintas): Layer[] => {
  const a = (g * Math.PI) / 180, s = espejo ? -1 : 1, q = ([u, v]: readonly [number, number, ...unknown[]]): Pt => [x + (u * s * Math.cos(a) - v * Math.sin(a)) * k, y + (u * s * Math.sin(a) + v * Math.cos(a)) * k];
  const C = (p: readonly Nodo[]) => curva(p.map((n): Nodo => { const [X, Y] = q(n as any); return n[2] ? [X, Y, 1] : [X, Y]; })), S = (p: [number, number, number][]) => { const r = p.map(([u, v, w]): [number, number, number] => [...q([u, v]), w * k]); return banda(r); };
  // surcos de la llanta en el canto
  const surco = cada(22, (i) => { const n = SUELA[i % SUELA.length], m = SUELA[(i + 1) % SUELA.length]; return i < SUELA.length ? [q([(n[0] + m[0]) / 2 * 1.01, (n[1] + m[1]) / 2 * 1.01]), q([(n[0] + m[0]) / 2 * 0.91, (n[1] + m[1]) / 2 * 0.95])] : null; }).filter(Boolean) as [Pt, Pt][];
  return [ pon(`${nombre}, suela`, c.suela, C(SUELA)), ...(c.canto ? [pon(`${nombre}, surcos`, c.canto, surco.map(([p, r]) => pincelada([[...p, 1.7 * k], [...r, 1.1 * k]])))] : []), ...(c.planta ? [pon(`${nombre}, planta`, c.planta, C(DENTRO))] : []),
    pon(`${nombre}, tira del talón`, c.tira, S(T)), pon(`${nombre}, tira de abajo`, c.cruce ?? c.tira, S(A)), pon(`${nombre}, tira de encima`, c.tira, S(B)),
    ...(c.clavo ? [pon(`${nombre}, clavos`, c.clavo, [[-17.4, -30.4], [-16.4, -25.4], [16.8, -31], [15.8, -26], [-14.4, 1.6], [13.4, 1.4]].map(([u, v]) => { const [X, Y] = q([u, v]); return ov(X, Y, 1.25 * k); }))] : [])];
};
/** La versión de dos tintas para estampar: filo del color de la tela entre tira y suela, calado de verdad. */
export const SUELAS = { SUELA, A, B, T, banda };
