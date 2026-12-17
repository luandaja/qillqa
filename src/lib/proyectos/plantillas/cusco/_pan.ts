// Los panes del primero de noviembre: la masa, su trenza y las grageas. Los comparten la wawa y el caballo.
import { cada, curva, hoja, pon, type Layer, type Nodo, type Pt } from '../_taller/_b';

export const M = { masa: '#d98d34', luz: '#f3bd63', tostado: '#a95a1b', hondo: '#743610' };
export const GRAGEA = ['#e8488a', '#fff7e6', '#3f86c9', '#f7d23e', '#4fa65a'];
/** Masa trenzada a lo largo de una línea: lomos que se montan uno sobre otro. */
export const trenza = (nombre: string, p: (t: number) => Pt, k: number, w: number): Layer[] => { const L = cada(k, (i) => { const t = (i + 0.5) / k, [x, y] = p(t), [a, b] = p(t + 0.004), g = Math.atan2(b - y, a - x), s = i % 2 ? 1 : -1, q = (u: number, v: number): Nodo => [x + u * Math.cos(g) - v * s * Math.sin(g), y + u * Math.sin(g) + v * s * Math.cos(g)]; return { q }; });
  const lomo = (m: number) => L.filter((_, i) => i % 2 === m).map(({ q }) => curva([q(-w * 0.62, -w * 0.5), q(-w * 0.1, -w * 0.62), q(w * 0.5, -w * 0.1), q(w * 0.78, w * 0.4), q(w * 0.2, w * 0.56), q(-w * 0.5, w * 0.1)]));
  return [pon(nombre + ', cabo de abajo', '#c97d2a', lomo(0), { stroke: 0.4, strokeColor: M.hondo }), pon(nombre, M.masa, lomo(1), { stroke: 0.4, strokeColor: M.hondo }), pon(nombre + ', brillo', M.luz, L.map(({ q }) => { const [a, b] = q(-w * 0.34, -w * 0.3), [c, d] = q(w * 0.42, w * 0.2); return hoja([a, b], [c, d], w * 0.24, 0.1); }))]; };
export const recta = (a: Pt, b: Pt, c = 0) => (t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 4 * c * t * (1 - t)];
export const aro = (R: number, cx: number, cy: number) => (t: number): Pt => [cx + Math.cos(t * 6.2832) * R, cy + Math.sin(t * 6.2832) * R];
/** Por los puntos, de corrido: el camino de una trenza que dobla. */
export const por = (pts: readonly Pt[]) => (t: number): Pt => {
  const L = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), total = L.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, t)) * total, i = 0;
  while (i < L.length - 1 && d > L[i]) d -= L[i++];
  const u = L[i] ? d / L[i] : 0;
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u];
};
