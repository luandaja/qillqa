import { type Pt } from './_b';
/**
 * Trenza de tres cabos acostada. Cada cabo son `mechas` mechones; donde pasa por debajo se corta con su aire, así se puede hacer en una tinta.
 * Se repite cada `P / 3` mm: si el ancho es múltiplo de eso, la de una pieza sigue en la de al lado.
 */
export const trenza = (x0: number, x1: number, y: number, A: number, T: number, P: number, aire: number, mechas = 4, raya = 1.4) => {
  const W = (2 * Math.PI) / P, paso = 1.5, lat = (x: number, k: number) => A * Math.sin(W * x + (k * 2 * Math.PI) / 3), hondo = (x: number, k: number) => Math.sin(2 * (W * x + (k * 2 * Math.PI) / 3));
  const pt = (x: number, k: number, v: number): Pt => { const d = A * W * Math.cos(W * x + (k * 2 * Math.PI) / 3), l = Math.hypot(1, d); return [x - (d / l) * v, lat(x, k) + v / l]; };
  const lejos = ([a, b]: Pt, j: number) => { let m = 1e9; for (let u = a - T; u <= a + T; u += 1) m = Math.min(m, Math.hypot(u - a, lat(u, j) - b)); return m; };
  const se_ve = (x: number, k: number, v: number) => { const p = pt(x, k, v); return [0, 1, 2].every((j) => j === k || hondo(x, k) > hondo(x, j) || lejos(p, j) > T / 2 + aire); };
  const out: string[] = [], lim = ([a, b]: Pt) => `${a.toFixed(1)} ${(b + y).toFixed(1)}`;
  const corta = (p: Pt[], X: number, s: number) => p.flatMap((a, i): Pt[] => { const b = p[(i + 1) % p.length], A = (a[0] - X) * s, B = (b[0] - X) * s, q: Pt[] = A >= 0 ? [a] : []; if (A >= 0 !== B >= 0) { const t = A / (A - B); q.push([X, a[1] + (b[1] - a[1]) * t]); } return q; });
  for (let k = 0; k < 3; k++) for (let m = 0; m < mechas; m++) {
    const v0 = -T / 2 + (T * m) / mechas + (m ? raya / 2 : 0), v1 = -T / 2 + (T * (m + 1)) / mechas - (m < mechas - 1 ? raya / 2 : 0);
    const tramos = (v: number) => { const r: number[][] = [[]]; for (let x = x0 - P / 3; x <= x1 + P / 3; x += paso) { if (se_ve(x, k, v)) r[r.length - 1].push(x); else if (r[r.length - 1].length) r.push([]); } return r.filter((t) => t.length > 2); };
    const a = tramos(v0), b = tramos(v1);
    for (const t of a) { const u = b.find((q) => Math.abs((q[0] + q[q.length - 1]) / 2 - (t[0] + t[t.length - 1]) / 2) < P / 6); if (!u) continue;
      const pts = [...t.map((x) => pt(x, k, v0)), ...u.slice().reverse().map((x) => pt(x, k, v1))], dentro = corta(corta(pts.filter((_, i) => i % 2 === 0 || i === t.length - 1 || i === t.length || i === pts.length - 1), x0, 1), x1, -1);
      if (dentro.length > 2) out.push('M' + dentro.map(lim).join('L') + 'Z'); }
  }
  return out;
};
