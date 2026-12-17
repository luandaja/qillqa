import { ligero } from '../lugares/_retablo';
import { contorno, curva, lleva, n, poly, type Nodo, type Pt } from './_b';
// La mano de hueso del set. Se arma como un esqueleto de verdad: antebrazo, ocho huesos del carpo, cinco metacarpianos y catorce falanges.
// Medidas en mm de una mano real; el mástil mide 52 de ancho y sus cuerdas corren a lo largo de x.
type Tipo = 'falange' | 'punta' | 'meta' | 'largo';
interface Hueso { a: Pt; b: Pt; w: number; t: Tipo; /** Se mete detrás del mástil: nada sube de esta altura. */ tope?: number }
export interface Pose { huesos: Hueso[]; carpo: Nodo[][] }
/** Un hueso de `a` a `b`: base ancha y hundida, cintura fina y cabeza de dos cóndilos (falange), bola (metacarpiano) o penacho (punta). `v0` en -1 da el contorno entero; cerca de 0, solo el lado en sombra. */
const hueso = ({ a, b, w, t }: Hueso, aire: number, v0 = -1): Nodo[] => {
  const L0 = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L0, uy = (b[1] - a[1]) / L0, L = L0 - aire, h = w / 2, fina = t === 'largo' ? 0.56 : t === 'meta' ? 0.46 : 0.52;
  const P = (u: number, v: number, e?: 1): Nodo => { const q = aire / 2 + u, x = a[0] + ux * q - uy * v * h, y = a[1] + uy * q + ux * v * h; return e ? [x, y, 1] : [x, y]; };
  const cabeza: [number, number][] = t === 'punta' ? [[L - w * 0.62, 0.46], [L - w * 0.34, 0.66], [L - w * 0.06, 0.44], [L, 0]] : t === 'meta' ? [[L - w * 0.95, 0.5], [L - w * 0.62, 0.86], [L - w * 0.24, 0.84], [L, 0]] : t === 'largo' ? [[L - w * 1.5, 0.58], [L - w * 0.7, 0.8], [L - w * 0.2, 1.02], [L - w * 0.02, 0.72], [L - w * 0.12, 0]] : [[L - w * 0.8, 0.58], [L - w * 0.46, 0.88], [L - w * 0.14, 0.8], [L, 0.42], [L - w * 0.1, 0]];
  const base: [number, number][] = [[w * 0.12, 0], [w * 0.01, 0.6], [w * 0.16, 0.98], [w * 0.42, 0.9], [w * 0.86, 0.6]], medio: [number, number][] = L > w * 2 ? [[L * 0.5, fina]] : [];
  const der = [...base, ...medio, ...cabeza], izq = der.slice(1, -1).reverse();
  return v0 === -1 ? [...der.map(([u, v]) => P(u, v)), ...izq.map(([u, v]) => P(u, -v))] : [...der.map(([u, v], i) => i === 0 || i === der.length - 1 ? P(u, v0, 1) : P(u, v)), ...izq.filter((_, i) => i % 2 === 0).map(([u]) => P(u, v0))];
};
const baja = ({ tope }: Hueso, p: Nodo[]): Nodo[] => tope === undefined ? p : p.filter(([, y]) => y > tope).length < 3 ? p : (() => { const q: Nodo[] = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], c = (): Nodo => [a[0] + ((b[0] - a[0]) * (tope - a[1])) / (b[1] - a[1]), tope, 1]; if (a[1] >= tope) q.push(a); if (a[1] >= tope !== b[1] >= tope) q.push(c()); }); return q; })();
const cadena = (p: Pt[], w: number[], t: Tipo[]): Hueso[] => t.map((q, i) => ({ a: p[i], b: p[i + 1], w: w[i], t: q })), F: Tipo[] = ['meta', 'falange', 'falange', 'punta'];
const piedra = (x: number, y: number, a: number, b: number, g: number): Nodo[] => lleva([[-1, -0.3], [-0.5, -0.95], [0.35, -0.9], [0.98, -0.35], [0.85, 0.5], [0.2, 1], [-0.7, 0.75]].map(([u, v]): Nodo => [u * a, v * b]), x, y, 1, g);
const CARPO = (y: number, s: 1 | -1, x: number): Nodo[][] => ([[19, 0, 6, 5.2, 20], [9, -1, 5, 5.6, 0], [-1, 0.6, 6, 7, 8], [-12, 0, 6.2, 5.8, -14], [15, 12.4, 7, 5.6, -24], [3.4, 13.4, 6, 5.2, 10], [-7.4, 12.8, 5, 4.8, 0], [-15.2, 10.8, 3.8, 4.4, 20]] as const).map(([a, b, p, q, g]) => piedra(x + a, y + b * s, p, q, g * s));

/** Do mayor, vista de frente a la guitarra (el clavijero a la derecha, el cuerpo a la izquierda): índice en la 2.ª cuerda del traste 1, medio en la 4.ª del 2, anular en la 5.ª del 3, meñique al aire y el pulgar detrás del mástil. */
export const ACORDE: Pose = { carpo: CARPO(110, 1, 8), huesos: [
  ...cadena([[26, 101], [35, 56], [41, 33], [42.4, 19.6], [38.4, 4.6]], [12, 11.4, 10, 9.4], F), ...cadena([[14, 101], [17, 53], [20.5, 24], [18, 7], [13, -8]], [12.4, 12, 10.6, 9.8], F),
  ...cadena([[3, 102], [-1, 55], [0, 23], [-4.6, 4], [-11, -13]], [11.4, 11.4, 10.2, 9.4], F), ...cadena([[-8, 101], [-18, 60], [-27, 37], [-34, 23], [-40, 10]], [10.4, 9.8, 8.8, 8], F),
  ...cadena([[31, 108], [51, 83], [58, 51]], [13, 12.4], ['meta', 'falange']), { a: [58, 51], b: [58, 14], w: 11.6, t: 'falange', tope: 31 }, { a: [12, 216], b: [17, 130], w: 19, t: 'largo' }, { a: [-13, 214], b: [-4, 129], w: 13, t: 'largo' } ] };
/** Rasgueo, el dorso hacia quien mira: el antebrazo baja desde arriba y los dedos caen sueltos sobre las cuerdas. Origen en la muñeca. */
export const RASGUEO: Pose = { carpo: CARPO(-8, -1, -1), huesos: [
  ...cadena([[15, 3], [20, 46], [31, 80], [33, 101], [27, 118]], [12, 11.4, 10, 9.4], F), ...cadena([[4, 2.6], [5, 50], [12, 88], [10.6, 111], [3, 128]], [12.4, 12, 10.6, 9.8], F),
  ...cadena([[-6.4, 2], [-10, 47], [-8, 82], [-12, 103], [-20, 118]], [11.4, 11.4, 10.2, 9.4], F), ...cadena([[-16, 1], [-24, 40], [-27, 67], [-32, 83], [-40, 94]], [10.4, 9.8, 8.8, 8], F),
  ...cadena([[22, -5], [41, 17], [56, 40], [62, 62]], [13, 12.4, 11], ['meta', 'falange', 'punta']), { a: [14, -134], b: [8, -28], w: 19, t: 'largo' }, { a: [-18, -134], b: [-13, -27], w: 13, t: 'largo' } ] };

/** La mano puesta en (x, y), a escala `k` y girada `g` grados. `aire` = luz entre hueso y hueso, en mm del diseño. */
export const mano = (p: Pose, o: { x?: number; y?: number; k?: number; g?: number; sx?: 1 | -1; aire?: number; sin?: number[] }) => {
  const { x = 0, y = 0, k = 1, g = 0, sx = 1 } = o, aire = (o.aire ?? 1.4) / k, va = (q: Nodo[]) => lleva(q, x, y, k, g, sx), H = p.huesos.filter((_, i) => !o.sin?.includes(i));
  const todos = [...H.map((h) => va(baja(h, hueso(h, aire)))), ...p.carpo.map((c) => va(c))];
  return { d: todos.map((q) => ligero(curva(q), k > 0.5 ? 10 : 1)), sombra: H.map((h) => ligero(curva(va(baja(h, hueso(h, aire, 0.16)))))), carpo: p.carpo.map((c) => curva(va(c))), bordes: todos.map((q) => contorno(q, false, 4)) };
};
const dentro = ([x, y]: Pt, P: Pt[]) => { let d = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j]; if (b > y !== e > y && x < ((c - a) * (y - b)) / (e - b) + a) d = !d; } return d; };
const cerca = ([x, y]: Pt, P: Pt[], r: number) => P.some(([a, b], i) => { const [c, d] = P[(i + 1) % P.length], u = c - a, v = d - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v || 1))); return Math.hypot(a + u * t - x, b + v * t - y) < r; });
/** Rectas (cuerdas, trastes) cortadas de verdad donde pasa la mano: nada queda debajo del hueso. `r` = luz alrededor. */
export const corta = (rectas: [Pt, Pt, number][], bordes: Pt[][], r: number, mas: (p: Pt) => boolean = () => false, minimo = r * 4): string => rectas.map(([a, b, w]) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), N = Math.ceil(L / 0.5), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, caja = bordes.map((P) => ({ P, x0: Math.min(...P.map((q) => q[0])) - r - w, x1: Math.max(...P.map((q) => q[0])) + r + w, y0: Math.min(...P.map((q) => q[1])) - r - w, y1: Math.max(...P.map((q) => q[1])) + r + w }));
  let d = '', ini = -1; for (let i = 0; i <= N + 1; i++) { const s = (i / N) * L, p: Pt = [a[0] + ux * s, a[1] + uy * s], tapa = i > N || mas(p) || caja.some((c) => p[0] > c.x0 && p[0] < c.x1 && p[1] > c.y0 && p[1] < c.y1 && (dentro(p, c.P) || cerca(p, c.P, r + w / 2)));
    if (!tapa && ini < 0) ini = s; if (tapa && ini >= 0) { const f = Math.min(L, s - L / N); if (f - ini > minimo) { const q = (t: number, v: number): Pt => [a[0] + ux * t - uy * v, a[1] + uy * t + ux * v]; d += poly([q(ini, -w / 2), q(f, -w / 2), q(f, w / 2), q(ini, w / 2)]); } ini = -1; } }
  return d; }).join('');
/** Mástil en las mismas medidas: alturas de las seis cuerdas y posición de los trastes (cejuela, 1, 2, 3…). */
export const CUERDAS = [-20, -12, -4, 4, 12, 20], TRASTES = [62, 32, 5, -20, -43, -64, -84, -103, -121, -138, -154];
/** Cabeza de guitarra criolla: dos ranuras caladas y seis clavijas. `q` viene de `en`. */
export const clavijero = (q: (u: number, v: number) => Pt): string => { const va = (p: Nodo[]): Nodo[] => p.map(([u, v, e]) => { const [a, b] = q(u, v); return e ? [a, b, 1] : [a, b]; });
  const ranura = (s: number): Nodo[] => [[76, s * 9.5], [79, s * 7], [108, s * 7], [111, s * 9.5], [111, s * 15.5], [108, s * 18], [79, s * 18], [76, s * 15.5]];
  return curva(va([[65, -27.6, 1], [71, -32], [90, -31.4], [111, -32], [120, -25], [117.4, -11], [123, 0], [117.4, 11], [120, 25], [111, 32], [90, 31.4], [71, 32], [65, 27.6, 1]])) + [-1, 1].map((s) => curva(va(ranura(s)))).join('') + [-1, 1].flatMap((s) => [80, 94, 108].map((x) => curva(va([[x - 1.7, s * 34, 1], [x + 1.7, s * 34, 1], [x + 1.7, s * 37], [x + 5, s * 39.4], [x + 4, s * 45], [x - 4, s * 45], [x - 5, s * 39.4], [x - 1.7, s * 37]])))).join(''); };
/** Lleva un punto de la mano al diseño. */
export const en = (x: number, y: number, k: number, g: number) => (u: number, v: number): Pt => { const [[a, b]] = lleva([[u, v]], x, y, k, g); return [a, b]; };
