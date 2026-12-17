import { azar, curva, ov, type Nodo } from './_b';
/** Mancha de agua que revienta: brazos que se adelgazan y terminan en gota. `brazos` = [ángulo en grados, largo, ancho]. */
export const salpicon = (cx: number, cy: number, valle: number, brazos: readonly (readonly [number, number, number])[], semilla = 3) => {
  const r = azar(semilla), b = [...brazos].sort((p, q) => p[0] - q[0]), p = (a: number, d: number, v = 0): Nodo => { const t = (a * Math.PI) / 180; return [cx + Math.cos(t) * d - Math.sin(t) * v, cy + Math.sin(t) * d + Math.cos(t) * v]; };
  const n: Nodo[] = [];
  b.forEach(([a, L, w], i) => { const sig = i < b.length - 1 ? b[i + 1][0] : b[0][0] + 360, corto = L < valle * 1.35;
    if (corto) n.push(p(a, L, -w * 0.5), p(a, L, w * 0.5)); else n.push(p(a, valle + (L - valle) * 0.22, -w * 0.46), p(a, valle + (L - valle - w) * 0.72, -w * 0.27), p(a, L - w * 0.86, -w * 0.4), p(a, L - w * 0.42, -w * 0.5), p(a, L - w * 0.06, -w * 0.27), p(a, L - w * 0.06, w * 0.27), p(a, L - w * 0.42, w * 0.5), p(a, L - w * 0.86, w * 0.4), p(a, valle + (L - valle - w) * 0.72, w * 0.27), p(a, valle + (L - valle) * 0.22, w * 0.46));
    n.push(p((a + sig) / 2, valle * r(0.86, 1))); });
  return curva(n);
};
/** Gota suelta que vuela en el ángulo `a`. */
export const gotita = (x: number, y: number, k: number, a: number) => { const t = (a * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t); return curva(([[1, 0], [0.5, 0.72], [-0.3, 0.6], [-1.9, 0, 1], [-0.3, -0.6], [0.5, -0.72]] as Nodo[]).map(([u, v, e]): Nodo => e ? [x + (u * c - v * s) * k, y + (u * s + v * c) * k, 1] : [x + (u * c - v * s) * k, y + (u * s + v * c) * k])); };
/** Lleva un contorno de letra por `f`, punto por punto (las rectas se parten para que también se curven). */
export const deforma = (d: string, f: (x: number, y: number) => readonly [number, number]) => {
  let X = 0, Y = 0, out = ''; const q = (x: number, y: number) => f(x, y).map((v) => Math.round(v * 100) / 100).join(' ');
  for (const [, c, r] of d.matchAll(/([MLQCZ])([^MLQCZ]*)/g)) { const v = (r.match(/-?\d*\.?\d+/g) ?? []).map(Number);
    if (c === 'Z') { out += 'Z'; continue; }
    if (c === 'L') for (const t of [0.34, 0.67, 1]) out += `L${q(X + (v[0] - X) * t, Y + (v[1] - Y) * t)}`;
    else { out += c; for (let i = 0; i < v.length; i += 2) out += (i ? ' ' : '') + q(v[i], v[i + 1]); }
    X = v[v.length - 2]; Y = v[v.length - 1]; }
  return out;
};
export const polvo = (s: readonly (readonly [number, number, number])[]) => s.map(([x, y, k]) => ov(x, y, k, k * 0.92)).join('');
