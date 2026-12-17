// Grabado a buril: la sombra son rayas paralelas cortadas por el contorno.
import { n, type Pt } from './_b';
import { contorno, type Nodo } from '../lugares/_dibujo';
/** Rayas dentro de la forma, a `g` grados y cada `paso`; `quita` deja zonas en blanco. */
export const rayas = (p: readonly Nodo[], g: number, paso: number, quita: readonly (readonly Nodo[])[] = []): string => { const fs = [p, ...quita].map((q) => contorno(q, false, 6)), c = Math.cos(g * Math.PI / 180), s = Math.sin(g * Math.PI / 180), gs = fs.map((f) => f.map(([x, y]): Pt => [x * c + y * s, y * c - x * s])), ys = gs[0].map((v) => v[1]); let d = '';
  const cruces = (q: Pt[], y: number) => { const xs: number[] = []; q.forEach(([x, v], i) => { const [u, w] = q[(i + 1) % q.length]; if (v > y !== w > y) xs.push(x + (u - x) * (y - v) / (w - v)); }); return xs.sort((a, b) => a - b); };
  for (let y = Math.min(...ys) + paso / 2; y < Math.max(...ys); y += paso) { const xs = cruces(gs[0], y); let tr: [number, number][] = []; for (let i = 0; i + 1 < xs.length; i += 2) tr.push([xs[i], xs[i + 1]]);
    for (const q of gs.slice(1)) { const hs = cruces(q, y); for (let i = 0; i + 1 < hs.length; i += 2) tr = tr.flatMap(([a, b]): [number, number][] => hs[i] >= b || hs[i + 1] <= a ? [[a, b]] : [[a, Math.max(a, hs[i])], [Math.min(b, hs[i + 1]), b]]); }
    for (const [a, b] of tr) if (b - a > 0.3) d += `M${n(a * c - y * s)} ${n(a * s + y * c)}L${n(b * c - y * s)} ${n(b * s + y * c)}`; }
  return d; };
