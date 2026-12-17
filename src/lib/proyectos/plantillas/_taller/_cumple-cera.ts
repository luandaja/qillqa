// Cera: masas que se funden. Cada forma es un campo (distancia al borde: negativa adentro); al sumarlas con `funde` las uniones
// quedan redondeadas, como cuando una gota de cera llega al charco. `traza` saca el contorno ya hecho curvas.
import { n, type Pt } from './_b';
export type Campo = (x: number, y: number) => number;
type Gr = readonly [x: number, y: number, r: number];
/** Tramos con grosor: un palo que pasa por los puntos, `r` es medio grosor en cada uno. */
export const palo = (p: readonly Gr[]): Campo => (x, y) => { let m = 1e9; if (p.length === 1) return Math.hypot(x - p[0][0], y - p[0][1]) - p[0][2];
  for (let i = 1; i < p.length; i++) { const [ax, ay, ar] = p[i - 1], [bx, by, br] = p[i], dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))), d = Math.hypot(x - ax - dx * t, y - ay - dy * t) - (ar + (br - ar) * t); if (d < m) m = d; } return m; };
/** Curva suave por los puntos, para `palo`. */
export const suave = (p: readonly Gr[], k = 6, cerrada = false): Gr[] => { const at = (i: number) => cerrada ? p[(i + p.length) % p.length] : p[Math.max(0, Math.min(p.length - 1, i))], out: Gr[] = []; for (let i = 0; i < p.length - (cerrada ? 0 : 1); i++) for (let j = 0; j < k; j++) { const t = j / k, a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2); out.push([0, 1, 2].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t)) as unknown as Gr); } out.push(cerrada ? out[0] : p[p.length - 1]); return out; };
export const ovalo = (cx: number, cy: number, a: number, b: number, g = 0): Campo => { const c = Math.cos(g * Math.PI / 180), s = Math.sin(g * Math.PI / 180); return (x, y) => { const u = (x - cx) * c + (y - cy) * s, v = (y - cy) * c - (x - cx) * s, k = Math.hypot(u / a, v / b), q = Math.hypot(u / (a * a), v / (b * b)); return q < 1e-6 ? -Math.min(a, b) : k * (k - 1) / q; }; };
export const poligono = (p: readonly Pt[]): Campo => (x, y) => { let d = 1e9, s = 1; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [ax, ay] = p[i], [bx, by] = p[j], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = Math.max(0, Math.min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey || 1))), q = Math.hypot(wx - ex * t, wy - ey * t); if (q < d) d = q; if (ay > y !== by > y && x < (bx - ax) * (y - ay) / (by - ay) + ax) s = -s; } return s * d; };
export const funde = (k: number, ...c: Campo[]): Campo => (x, y) => { let m = c[0](x, y); for (let i = 1; i < c.length; i++) { const b = c[i](x, y), h = Math.max(k - Math.abs(m - b), 0) / k; m = Math.min(m, b) - h * h * k * 0.25; } return m; };
export const junta = (...c: Campo[]): Campo => (x, y) => Math.min(...c.map((f) => f(x, y)));
export const comun = (...c: Campo[]): Campo => (x, y) => Math.max(...c.map((f) => f(x, y)));
export const menos = (a: Campo, ...b: Campo[]): Campo => (x, y) => Math.max(a(x, y), ...b.map((f) => -f(x, y)));
export const crece = (c: Campo, r: number): Campo => (x, y) => c(x, y) - r;
export const corre = (c: Campo, dx: number, dy: number): Campo => (x, y) => c(x - dx, y - dy);

// ajuste de curvas al contorno (Schneider): pocas Bézier, esquinas respetadas
const r2 = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const unit = (x: number, y: number): Pt => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
const bez = (b: Pt[], t: number): Pt => { const u = 1 - t, c = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; return [c.reduce((s, q, i) => s + q * b[i][0], 0), c.reduce((s, q, i) => s + q * b[i][1], 0)]; };
const ajusta = (p: Pt[], ta: Pt, tb: Pt, tol: number, prof = 0): Pt[][] => {
  const k = p.length, L = r2(p[0], p[k - 1]); if (k < 3) return [[p[0], [p[0][0] + ta[0] * L / 3, p[0][1] + ta[1] * L / 3], [p[k - 1][0] + tb[0] * L / 3, p[k - 1][1] + tb[1] * L / 3], p[k - 1]]];
  let u = [0]; for (let i = 1; i < k; i++) u.push(u[i - 1] + r2(p[i], p[i - 1])); const T = u[k - 1] || 1; u = u.map((v) => v / T); let peor = 0, e = 0, b: Pt[] = [];
  for (let it = 0; it < 4; it++) {
    let c00 = 0, c01 = 0, c11 = 0, x0 = 0, x1 = 0; for (let i = 0; i < k; i++) { const t = u[i], v = 1 - t, b1 = 3 * v * v * t, b2 = 3 * v * t * t, q0 = v * v * v + b1, q3 = t * t * t + b2, sx = p[i][0] - p[0][0] * q0 - p[k - 1][0] * q3, sy = p[i][1] - p[0][1] * q0 - p[k - 1][1] * q3, dt = ta[0] * tb[0] + ta[1] * tb[1]; c00 += b1 * b1; c01 += b1 * b2 * dt; c11 += b2 * b2; x0 += b1 * (ta[0] * sx + ta[1] * sy); x1 += b2 * (tb[0] * sx + tb[1] * sy); }
    const det = c00 * c11 - c01 * c01; let a = det ? (x0 * c11 - x1 * c01) / det : 0, z = det ? (c00 * x1 - c01 * x0) / det : 0; if (a < L * 0.01 || z < L * 0.01 || a > T * 1.5 || z > T * 1.5) a = z = L / 3;
    b = [p[0], [p[0][0] + ta[0] * a, p[0][1] + ta[1] * a], [p[k - 1][0] + tb[0] * z, p[k - 1][1] + tb[1] * z], p[k - 1]]; e = 0; for (let i = 1; i < k - 1; i++) { const d = r2(bez(b, u[i]), p[i]); if (d > e) { e = d; peor = i; } } if (e < tol) return [b]; if (e > tol * 6) break;
    u = u.map((t, i) => { if (!i || i === k - 1) return t; const h = 1e-3, q = bez(b, t), w = bez(b, t + h), z2 = bez(b, t - h), dx = (w[0] - z2[0]) / (2 * h), dy = (w[1] - z2[1]) / (2 * h), ddx = (w[0] - 2 * q[0] + z2[0]) / (h * h), ddy = (w[1] - 2 * q[1] + z2[1]) / (h * h), f = (q[0] - p[i][0]) * dx + (q[1] - p[i][1]) * dy, g = dx * dx + dy * dy + (q[0] - p[i][0]) * ddx + (q[1] - p[i][1]) * ddy; return g ? Math.max(0, Math.min(1, t - f / g)) : t; });
  }
  if (prof > 14 || !peor) return [b]; const i0 = Math.max(0, peor - 2), i1 = Math.min(k - 1, peor + 2), c = unit(p[i0][0] - p[i1][0], p[i0][1] - p[i1][1]);
  return [...ajusta(p.slice(0, peor + 1), ta, c, tol, prof + 1), ...ajusta(p.slice(peor), [-c[0], -c[1]], tb, tol, prof + 1)];
};
/** Contorno del campo dentro de la caja, con celda `paso`. `tol` = cuánto puede apartarse la curva. Los huecos salen al revés: van bien con y sin `holes`. */
export const traza = (f: Campo, [x0, y0, x1, y1]: readonly [number, number, number, number], paso: number, tol = paso * 0.16, minimo = paso * 6, agudo = 0.5): string => {
  const W = Math.ceil((x1 - x0) / paso), H = Math.ceil((y1 - y0) / paso), v = new Float64Array((W + 1) * (H + 1)), at = (i: number, j: number) => v[j * (W + 1) + i];
  for (let j = 0; j <= H; j++) for (let i = 0; i <= W; i++) { const q = i === 0 || j === 0 || i === W || j === H ? 1 : f(x0 + i * paso, y0 + j * paso); v[j * (W + 1) + i] = q === 0 ? 1e-9 : q; }
  const pt = new Map<string, Pt>(), sig = new Map<string, string>(), c = (i: number, j: number, vert: boolean) => { const key = `${i},${j},${vert ? 1 : 0}`; if (!pt.has(key)) { const a = at(i, j), b = vert ? at(i, j + 1) : at(i + 1, j), t = a / (a - b); pt.set(key, vert ? [x0 + i * paso, y0 + (j + t) * paso] : [x0 + (i + t) * paso, y0 + j * paso]); } return key; };
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const a = at(i, j) < 0, b = at(i + 1, j) < 0, d = at(i, j + 1) < 0, e = at(i + 1, j + 1) < 0, m = (a ? 1 : 0) + (b ? 2 : 0) + (e ? 4 : 0) + (d ? 8 : 0); if (m === 0 || m === 15) continue;
    const A = () => c(i, j, false), B = () => c(i + 1, j, true), C = () => c(i, j + 1, false), D = () => c(i, j, true), s = (p: string, q: string) => sig.set(p, q);
    if (m === 1) s(A(), D()); else if (m === 2) s(B(), A()); else if (m === 3) s(B(), D()); else if (m === 4) s(C(), B()); else if (m === 6) s(C(), A()); else if (m === 7) s(C(), D()); else if (m === 8) s(D(), C()); else if (m === 9) s(A(), C()); else if (m === 11) s(B(), C()); else if (m === 12) s(D(), B()); else if (m === 13) s(A(), B()); else if (m === 14) s(D(), A()); else if (m === 5) { s(A(), D()); s(C(), B()); } else { s(B(), A()); s(D(), C()); } }
  let d = ''; while (sig.size) { const ini = sig.keys().next().value as string; let k = ini; const p: Pt[] = []; while (sig.has(k)) { p.push(pt.get(k)!); const q = sig.get(k)!; sig.delete(k); k = q; }
    const q = p.filter((a, i) => r2(a, p[(i + 1) % p.length]) > paso * 0.08), K = q.length; if (K < 4) continue; let per = 0; q.forEach((a, i) => { per += r2(a, q[(i + 1) % K]); }); if (per < minimo) continue;
    // esquina: donde la dirección cambia de golpe
    const g = q.map((_, i) => { const a = q[(i - 3 + K) % K], b = q[i], e = q[(i + 3) % K], u = unit(b[0] - a[0], b[1] - a[1]), w = unit(e[0] - b[0], e[1] - b[1]); return u[0] * w[0] + u[1] * w[1]; }), esq: number[] = []; g.forEach((h, i) => { if (h < agudo && [-3, -2, -1, 1, 2, 3].every((z) => g[(i + z + K) % K] >= h - (z > 0 ? 0 : 1e-12)) && (!esq.length || i - esq[esq.length - 1] > 3)) esq.push(i); });
    const suelta = !esq.length; if (suelta) esq.push(0); let out = ''; const ini0 = esq[0]; out = `M${n(q[ini0][0])} ${n(q[ini0][1])}`;
    esq.forEach((a, i) => { const b = i + 1 < esq.length ? esq[i + 1] : esq[0] + K, tr: Pt[] = []; for (let z = a; z <= b; z++) tr.push(q[z % K]); const M = tr.length, w = Math.min(2, M - 1), ta = suelta ? unit(q[1][0] - q[K - 1][0], q[1][1] - q[K - 1][1]) : unit(tr[w][0] - tr[0][0], tr[w][1] - tr[0][1]), tb: Pt = suelta ? [-ta[0], -ta[1]] : unit(tr[M - 1 - w][0] - tr[M - 1][0], tr[M - 1 - w][1] - tr[M - 1][1]);
      for (const z of ajusta(tr, ta, tb, tol)) out += `C${n(z[1][0])} ${n(z[1][1])} ${n(z[2][0])} ${n(z[2][1])} ${n(z[3][0])} ${n(z[3][1])}`; }); d += out + 'Z'; }
  return d;
};
