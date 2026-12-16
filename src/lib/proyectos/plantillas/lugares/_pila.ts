// Pila de capas: se dibuja trazo por trazo, en el orden que convenga a la figura, y al final los trazos del mismo color y grosor se juntan en
// una capa, siempre que ninguno cambie de lado con otro que pisa. El dibujo queda igual con menos de la mitad de capas. La usan Ica y Tacna.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';
import type { Pt } from './_dibujo';

/** Se escribe en veinteavos de milímetro, con enteros y a saltos. */
const U = 20, e = (v: number) => Math.round(v * U), par = (a: number, b: number) => `${a}${b < 0 ? '' : ' '}${b}`;
export type Estilo = { fill: string } | { color: string; w: number; dash?: number };
type Caja = readonly [number, number, number, number];
type Trazo = { d: string; c: Caja };
type Puesto = Trazo & { clase: number; nombre: string };
type Clase = { estilo: Estilo; material: string; quedan: number };

/** Quita los puntos que casi no doblan la línea. */
export const aligera = (f: readonly Pt[], tol: number): Pt[] => { if (f.length < 3) return [...f]; const a = f[0], b = f[f.length - 1], u = b[0] - a[0], v = b[1] - a[1], l = Math.hypot(u, v); let m = 0, k = 0;
  f.forEach(([x, y], i) => { const d = l < 1e-6 ? Math.hypot(x - a[0], y - a[1]) : Math.abs((x - a[0]) * v - (y - a[1]) * u) / l; if (d > m) { m = d; k = i; } });
  return m < tol ? [a, b] : [...aligera(f.slice(0, k + 1), tol).slice(0, -1), ...aligera(f.slice(k), tol)]; };
export const curva = (todos: readonly Pt[], cierra = false, aire = 0): Trazo | null => {
  const pts = cierra ? aligera([...todos, todos[0]], 0.025).slice(0, -1) : aligera(todos, 0.03); if (pts.length < 2) return null;
  let x = e(pts[0][0]), y = e(pts[0][1]), d = `M${par(x, y)}l`, junto = true, a = 99, b = 99, c = -99, f = -99;
  for (const [u, v] of pts) { a = Math.min(a, u); b = Math.min(b, v); c = Math.max(c, u); f = Math.max(f, v); }
  for (const p of pts.slice(1)) { const u = e(p[0]), v = e(p[1]); if (u === x && v === y) continue; const s = par(u - x, v - y); d += junto || s[0] === '-' ? s : ` ${s}`; junto = false; x = u; y = v; }
  return junto ? null : { d: d + (cierra ? 'z' : ''), c: [a - aire, b - aire, c + aire, f + aire] };
};
export const punto = ([x, y]: Pt, w: number): Trazo => ({ d: `M${par(e(x), e(y))}h1`, c: [x - w / 2, y - w / 2, x + w / 2, y + w / 2] });

export const pila = () => {
  const ts: Puesto[] = [], clases: Clase[] = [], indice = new Map<string, number>(), pisa = (p: Caja, q: Caja) => p[0] < q[2] && p[2] > q[0] && p[1] < q[3] && p[3] > q[1];
  return {
    /** `material`: cómo se llama la capa si junta trazos de varias figuras. */
    echa: (nombre: string, material: string, estilo: Estilo, trazos: readonly (Trazo | null)[]) => {
      const k = JSON.stringify(estilo); let clase = indice.get(k); if (clase === undefined) { indice.set(k, (clase = clases.length)); clases.push({ estilo, material, quedan: 0 }); }
      for (const t of trazos) if (t) { ts.push({ ...t, clase, nombre }); clases[clase].quedan++; }
    },
    capas: (): Layer[] => {
      // quién va encima de quién; entre los del mismo color da igual
      const encima: number[][] = ts.map(() => []), debajo = new Int32Array(ts.length);
      for (let j = 1; j < ts.length; j++) for (let i = 0; i < j; i++) if (ts[i].clase !== ts[j].clase && pisa(ts[i].c, ts[j].c)) { encima[i].push(j); debajo[j]++; }
      const alto = new Int32Array(ts.length); for (let i = ts.length - 1; i >= 0; i--) for (const j of encima[i]) alto[i] = Math.max(alto[i], alto[j] + 1);
      // tres maneras de elegir qué color sale primero; se queda la que da menos capas
      const turno = (regla: number) => { const abajo = debajo.slice(), quedan = clases.map((c) => c.quedan), listos = clases.map((): number[] => []), tandas: number[][] = []; let faltan = ts.length; ts.forEach((t, i) => { if (!abajo[i]) listos[t.clase].push(i); });
        while (faltan) { let k = -1, mejor = -1; listos.forEach((l, i) => { if (!l.length) return; const entero = l.length === quedan[i], h = Math.max(...l.map((x) => alto[x])), v = (entero && regla < 2 ? 1e6 : 0) + (regla === 0 ? l.length / quedan[i] : h + l.length / quedan[i]); if (v > mejor) { mejor = v; k = i; } });
          const van = listos[k].sort((a, b) => a - b); listos[k] = []; quedan[k] -= van.length; faltan -= van.length; tandas.push(van); for (const i of van) for (const j of encima[i]) if (!--abajo[j]) listos[ts[j].clase].push(j); }
        return tandas; };
      const tandas = [0, 1, 2].map(turno).reduce((a, b) => (b.length < a.length ? b : a)), out: Layer[] = [], usados = new Map<string, number>();
      for (const van of tandas) { const c = clases[ts[van[0]].clase], nombres = new Set(van.map((i) => ts[i].nombre)), base = nombres.size > 1 ? c.material : ts[van[0]].nombre;
        const o: Partial<ShapeLayer> = 'fill' in c.estilo ? { fill: c.estilo.fill } : { filled: false, stroke: c.estilo.w, strokeColor: c.estilo.color, ...(c.estilo.dash ? { dash: c.estilo.dash } : {}) };
        const sale = (d: string) => { const n = (usados.get(base) ?? 0) + 1; usados.set(base, n); out.push(drawing(d, [56 * U, 56 * U], { name: n > 1 ? `${base} ${n}` : base, w: 56, h: 56, ...o })); };
        let d = ''; for (const i of van) { if (d.length + ts[i].d.length > 7800) { sale(d); d = ''; } d += ts[i].d; } if (d) sale(d);
      }
      return out; },
  };
};
