// Curvas por puntos para las letras de hilo: lo mismo que usan las plantillas, sin depender de ellas.
export type Pt = [number, number];
/** Un punto del recorrido; con `1` al final es una esquina, sin él la curva pasa de largo. */
export type Nodo = readonly [x: number, y: number, esquina?: 1];

/** Curva abierta y suave por los puntos. `fino` = pasos por tramo. */
export const curva = (pts: readonly Nodo[], fino = 5): Pt[] => {
  const k = pts.length, at = (i: number) => pts[Math.max(0, Math.min(k - 1, i))], tan = (i: number): Pt => (at(i)[2] ? [0, 0] : [(at(i + 1)[0] - at(i - 1)[0]) / 2, (at(i + 1)[1] - at(i - 1)[1]) / 2]), out: Pt[] = [];
  for (let i = 0; i < k - 1; i++) {
    const p = at(i), q = at(i + 1), a = tan(i), b = tan(i + 1), pasos = p[2] && q[2] ? 1 : fino;
    for (let j = 0; j < pasos; j++) { const t = j / pasos, t2 = t * t, t3 = t2 * t, m = (c: 0 | 1) => (2 * t3 - 3 * t2 + 1) * p[c] + (t3 - 2 * t2 + t) * a[c] + (3 * t2 - 2 * t3) * q[c] + (t3 - t2) * b[c]; out.push([m(0), m(1)]); }
  }
  out.push([at(k - 1)[0], at(k - 1)[1]]); return out;
};
/** Puntos a distancia pareja sobre una curva, con su normal. */
export const pasos = (c: readonly Pt[], paso: number) => {
  const tramo = (i: number) => Math.hypot(c[i + 1][0] - c[i][0], c[i + 1][1] - c[i][1]); let L = 0; for (let i = 0; i < c.length - 1; i++) L += tramo(i);
  const k = Math.max(2, Math.round(L / paso)), out: { x: number; y: number; nx: number; ny: number }[] = []; let i = 0, s = 0;
  for (let j = 0; j <= k; j++) {
    const q = (L * j) / k; while (i < c.length - 2 && s + tramo(i) < q) s += tramo(i++);
    const l = tramo(i), f = l ? Math.min(1, (q - s) / l) : 0, dx = c[i + 1][0] - c[i][0], dy = c[i + 1][1] - c[i][1];
    out.push({ x: c[i][0] + dx * f, y: c[i][1] + dy * f, nx: -dy / (l || 1), ny: dx / (l || 1) });
  }
  return out;
};
/** Quita los puntos que no cambian la curva más de `t`. */
export const aligera = (p: readonly Pt[], t: number): Pt[] => {
  if (p.length < 3) return [...p];
  const a = p[0], b = p[p.length - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let peor = 0, en = 0;
  for (let i = 1; i < p.length - 1; i++) { const d = l ? Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / l : Math.hypot(p[i][0] - a[0], p[i][1] - a[1]); if (d > peor) { peor = d; en = i; } }
  return peor <= t ? [a, b] : [...aligera(p.slice(0, en + 1), t).slice(0, -1), ...aligera(p.slice(en), t)];
};
/** Líneas sueltas en enteros, cada una desde donde terminó la anterior. `u` = unidades por medida. */
export const cose = (lineas: readonly (readonly Pt[])[], u: number): string => {
  const par = (a: number, b: number) => `${a}${b < 0 ? '' : ' '}${b}`; let d = '', x = 0, y = 0;
  for (const l of lineas) {
    if (l.length < 2) continue; const ps = l.map(([a, b]): Pt => [Math.round(a * u), Math.round(b * u)]), [a, b] = ps[0];
    let s = '', X = a, Y = b; for (const [m, n] of ps.slice(1)) { if (m === X && n === Y) continue; const w = par(m - X, n - Y); s += (s && w[0] !== '-' ? ' ' : '') + w; X = m; Y = n; }
    d += `m${par(a - x, b - y)}l${s || '1 0'}`; x = s ? X : a + 1; y = Y;
  }
  return d;
};
