// Junta trazos en pocas capas: cada figura baja a la última capa de su mismo color y grueso que no tenga nada encima de ella, así
// lo que se pisa conserva su orden y lo que no, comparte capa. Los números van en enteros (20 por mm) y relativos, para que pese poco.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';
import type { Pt } from './_dibujo';

const U = 20, par = (a: number, b: number) => `${a}${b < 0 ? '' : ' '}${b}`;
const area = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0);
export const derecho = (f: readonly Pt[]): Pt[] => area(f) < 0 ? [...f].reverse() : [...f];
/** Saca los puntos que casi no doblan. */
const aligera = (f: readonly Pt[], tol: number) => { const q: Pt[] = []; f.forEach((p, i) => { const a = q[q.length - 1], b = f[i + 1]; if (a && b) { const u = b[0] - a[0], v = b[1] - a[1], l = Math.hypot(u, v); if (l > 0.01 && l < 5 && Math.abs((p[0] - a[0]) * v - (p[1] - a[1]) * u) / l < tol && (p[0] - a[0]) * u + (p[1] - a[1]) * v > 0) return; } q.push(p); }); return q; };
const escribe = (f: readonly Pt[], cierra: boolean) => { const g = aligera(f, 0.035); let x = Math.round(g[0][0] * U), y = Math.round(g[0][1] * U), d = `M${par(x, y)}l`, ini = true;
  for (const p of g.slice(1)) { const a = Math.round(p[0] * U), b = Math.round(p[1] * U); if (a === x && b === y) continue; const s = par(a - x, b - y); d += ini || s[0] === '-' ? s : ` ${s}`; ini = false; x = a; y = b; }
  return ini ? (cierra ? '' : `${d.slice(0, -1)}h1`) : d + (cierra ? 'z' : ''); };

type Estilo = { fill?: string; filo?: number; color?: string };
type Figura = { p: readonly Pt[]; c: readonly [number, number, number, number]; r: number };
const cruza = (a: Pt, b: Pt, c: Pt, d: Pt) => { const l = (p: Pt, q: Pt, r: Pt) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return l(a, b, c) > 0 !== l(a, b, d) > 0 && l(c, d, a) > 0 !== l(c, d, b) > 0; };
const lejos = (p: Pt, a: Pt, b: Pt) => { const u = b[0] - a[0], v = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * u + (p[1] - a[1]) * v) / (u * u + v * v || 1))); return Math.hypot(p[0] - a[0] - u * t, p[1] - a[1] - v * t); };
const dentro = ([x, y]: Pt, f: readonly Pt[]) => { let d = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [u, v] = f[j]; if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) d = !d; } return d; };
const pisa = (a: Figura, b: Figura, fa: boolean, fb: boolean) => {
  if (a.c[0] - a.r > b.c[2] + b.r || a.c[2] + a.r < b.c[0] - b.r || a.c[1] - a.r > b.c[3] + b.r || a.c[3] + a.r < b.c[1] - b.r) return false;
  if ((fb && dentro(a.p[0], b.p)) || (fa && dentro(b.p[0], a.p))) return true;
  const R = a.r + b.r, A = fa ? [...a.p, a.p[0]] : a.p, B = fb ? [...b.p, b.p[0]] : b.p;
  for (let i = 0; i < Math.max(1, A.length - 1); i++) { const p = A[i], q = A[i + 1] ?? p; for (let j = 0; j < Math.max(1, B.length - 1); j++) { const s = B[j], t = B[j + 1] ?? s; if (cruza(p, q, s, t)) return true; if (R > 0.02 && Math.min(lejos(p, s, t), lejos(q, s, t), lejos(s, p, q), lejos(t, p, q)) < R - 0.01) return true; } }
  return false;
};

export const pliegos = () => {
  const pila: { k: string; n: string; e: Estilo; fs: Figura[] }[] = [];
  const echa = (n: string, e: Estilo, figs: readonly (readonly Pt[])[]) => {
    const k = `${e.fill ?? ''}|${e.filo ?? ''}|${e.color ?? ''}`, tope = pila.length; let nueva: (typeof pila)[number] | undefined;
    for (const f of figs) { if (f.length < (e.fill ? 3 : 1)) continue; const p = e.fill ? derecho(f) : f, xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), g: Figura = { p, c: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], r: (e.filo ?? 0) / 2 };
      if (g.c[0] > 29 || g.c[1] > 29 || g.c[2] < -29 || g.c[3] < -29) continue;
      let va = -1; for (let i = tope - 1; i >= 0; i--) { if (pila[i].k === k) va = i; if (pila[i].fs.some((h) => pisa(g, h, !!e.fill, !!pila[i].e.fill))) break; }
      if (va >= 0) pila[va].fs.push(g); else { if (!nueva) pila.push((nueva = { k, n, e, fs: [] })); nueva.fs.push(g); } }
  };
  const P = {
    masa: (n: string, color: string, figs: readonly (readonly Pt[])[], filo = 0, borde = color) => { echa(n, filo ? { fill: color, filo, color: borde } : { fill: color }, figs); return P; },
    raya: (n: string, color: string, w: number, ls: readonly (readonly Pt[])[]) => { echa(n, { filo: w, color }, ls); return P; },
    capas: (): Layer[] => { const usados = new Map<string, number>(), out: Layer[] = [];
      for (const { n, e, fs } of pila) { const hojas = ['']; for (const f of fs) { const s = escribe(f.p, !!e.fill); if (hojas[hojas.length - 1].length + s.length > 7800) hojas.push(''); hojas[hojas.length - 1] += s; }
        for (const d of hojas) { if (!d) continue; const v = (usados.get(n) ?? 0) + 1; usados.set(n, v); out.push(drawing(d, [56 * U, 56 * U], { name: v > 1 ? `${n} ${v}` : n, w: 56, h: 56, ...(e.fill ? { fill: e.fill } : { filled: false }), ...(e.filo ? { stroke: e.filo, strokeColor: e.color } : {}) } as Partial<ShapeLayer>)); } }
      return out; },
  };
  return P;
};
