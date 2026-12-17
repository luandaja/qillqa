import { azar, cada, linea, n, ov, pon, poly, type Layer, type Pt } from './_b';
// Escarapela de cinta fruncida: cada vuelta es una cinta de raso plegada a mano, con pliegues que se montan uno sobre otro.
const G = Math.PI / 180, p = (a: number, r: number, cx = 0, cy = 0): Pt => [cx + Math.sin(a * G) * r, cy - Math.cos(a * G) * r];
export interface Vuelta { r0: number; r1: number; k: number; fase?: number; semilla?: number }
/** Bordes de los pliegues de una vuelta: ángulos casi parejos, como los deja la mano. */
export const pliegues = ({ k, fase = 0, semilla = 5 }: Vuelta) => { const r = azar(semilla), w = cada(k, () => r(0.82, 1.18)), t = w.reduce((a, b) => a + b, 0); let a = fase; return w.map((q) => { const d = (q / t) * 360, s = { a, d }; a += d; return s; }); };
/** La cara de la cinta (silueta en sierra), la sombra que deja el pliegue de encima, la luz del doblez y la costura del filo. */
export const vuelta = (v: Vuelta, cx = 0, cy = 0) => {
  const P = pliegues(v), h = v.r1 - v.r0, s = Math.min(h * 0.09, (v.r1 * 2 * Math.PI) / v.k * 0.16);
  return {
    cara: poly(P.flatMap(({ a, d }) => [p(a, v.r1, cx, cy), p(a + d, v.r1 - s, cx, cy)])),
    sombra: P.map(({ a, d }) => poly([p(a + d, v.r0, cx, cy), p(a + d * 0.5, v.r1 - s * 0.5, cx, cy), p(a + d, v.r1 - s, cx, cy)])).join(''),
    honda: P.map(({ a, d }) => poly([p(a + d, v.r0, cx, cy), p(a + d * 0.8, v.r1 - s * 0.8, cx, cy), p(a + d, v.r1 - s, cx, cy)])).join(''),
    luz: P.map(({ a, d }) => poly([p(a + d * 0.06, v.r0 + h * 0.2, cx, cy), p(a + d * 0.05, v.r1 - s * 0.05, cx, cy), p(a + d * 0.2, v.r1 - s * 0.2, cx, cy)])).join(''),
    orilla: P.map(({ a, d }) => { const q = v.r1 - h * 0.085, A = p(a + d * 0.04, q, cx, cy), B = p(a + d * 0.97, q - s, cx, cy); return `M${n(A[0])} ${n(A[1])}L${n(B[0])} ${n(B[1])}`; }).join(''),
  };
};
/** La misma vuelta en una sola tinta, de una pieza: la sombra de cada pliegue es una cuña calada que no llega hasta el borde de adentro. `ancho` = cuánto del pliegue se lleva la cuña. */
export const recorte = (v: Vuelta, ancho = 0.34, cx = 0, cy = 0, fondo = 0.16, /** Pliegues que van tapados por las colas: sin cuña, para que no queden astillas. */ lleno: (a: number) => boolean = () => false) => {
  const P = pliegues(v), h = v.r1 - v.r0, s = Math.min(h * 0.12, (v.r1 * 2 * Math.PI) / v.k * 0.2);
  return poly(P.flatMap(({ a, d }) => [p(a, v.r1, cx, cy), p(a + d * (1 - ancho), v.r1 - s, cx, cy), ...(lleno(a + d * 0.5) ? [] : [p(a + d * 0.94, v.r0 + h * fondo, cx, cy)])])) + ov(cx, cy, v.r0);
};
export const ROJO = { cara: '#c8202c', sombra: '#a01522', honda: '#7a0d19', luz: '#e5454a', orilla: '#e8666a' }, BLANCO = { cara: '#faf6ee', sombra: '#dcd5ca', honda: '#b9b0a5', luz: '#ffffff', orilla: '#d3cabd' };
type Tinta = typeof ROJO;
/** Una vuelta con volumen: cinco tonos de la misma cinta y la sombra que echa sobre la de abajo. */
export const tela = (nombre: string, t: Tinta, v: Vuelta, o: { cae?: string; hilo?: number; cx?: number; cy?: number } = {}): Layer[] => { const q = vuelta(v, o.cx, o.cy), cy = o.cy ?? 0; return [
  ...(o.cae ? [pon(nombre + ', sombra que cae', o.cae, vuelta(v, o.cx, cy + (v.r1 - v.r0) * 0.12).cara)] : []),
  pon(nombre, t.cara, q.cara), pon(nombre + ', pliegue', t.sombra, q.sombra), pon(nombre + ', pliegue hondo', t.honda, q.honda), pon(nombre + ', brillo', t.luz, q.luz), ...(o.hilo ? [linea(nombre + ', orilla', t.orilla, o.hilo, q.orilla)] : []) ]; };
/** Las mismas tres vueltas de todo el set, en proporción al radio de afuera. */
export const VUELTAS = (R: number): [Vuelta, Vuelta, Vuelta] => [{ r0: R * 0.5, r1: R, k: 30, semilla: 11 }, { r0: R * 0.26, r1: R * 0.68, k: 24, fase: 4, semilla: 23 }, { r0: R * 0.06, r1: R * 0.4, k: 17, fase: 9, semilla: 37 }];
/** El botón forrado que tapa el nudo. */
export const forrado = (r: number, t: Tinta): Layer[] => [pon('Botón forrado, sombra', t.honda, ov(0, r * 0.16, r * 1.1)), pon('Botón forrado', t.cara, ov(0, 0, r)), pon('Botón forrado, vuelta', t.sombra, `M${n(-r)} 0A${n(r)} ${n(r)} 0 0 0 ${n(r)} 0A${n(r * 1.25)} ${n(r * 1.25)} 0 0 1 ${n(-r)} 0Z`), pon('Botón forrado, brillo', t.luz, ov(-r * 0.32, -r * 0.4, r * 0.3, r * 0.2))];
/** Cola de cinta que cae por una curva (cuatro puntos de Bézier) y acaba cortada en V. Cada lista va de `a` a `b` en el ancho (-0.5 a 0.5). */
export const cola = ([A, B, C, D]: readonly [Pt, Pt, Pt, Pt], ancho: number, listas: readonly (readonly [number, number])[], v = 0.14): string => {
  const en = (t: number, k: 0 | 1) => (1 - t) ** 3 * A[k] + 3 * (1 - t) ** 2 * t * B[k] + 3 * (1 - t) * t * t * C[k] + t ** 3 * D[k];
  const pto = (t: number, u: number): Pt => { const x = en(t, 0), y = en(t, 1), dx = en(t + 0.01, 0) - en(t - 0.01, 0), dy = en(t + 0.01, 1) - en(t - 0.01, 1), l = Math.hypot(dx, dy); return [x - (dy / l) * u * ancho, y + (dx / l) * u * ancho]; }, fin = (u: number) => 1 - v * (1 - Math.abs(u) * 2);
  return listas.map(([a, b]) => poly([...cada(11, (i) => pto((i / 10) * fin(a), a)), ...(a < 0 && b > 0 ? [pto(fin(0), 0)] : []), ...cada(11, (i) => pto((1 - i / 10) * fin(b), b))])).join('');
};
