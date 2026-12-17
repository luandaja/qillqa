import type { Layer, ShapeLayer } from '../../../botones/model';
// Los dibujos nacen en una caja pareja de 80 × 80; aquí cada uno recibe la suya, pegada a su contorno:
// al elegirlo en el editor, el marco rodea solo lo que se ve, y la revisión mide bien si se sale del área.
const r = (v: number) => String(Math.round(v * 100) / 100);
const LEE = /([a-zA-Z])([^a-zA-Z]*)/g, NUM = /-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g, PIDE: Record<string, number> = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };
type Orden = [letra: string, v: number[]];
/** Las órdenes del trazo, una por una; las banderas de los arcos pueden venir pegadas. */
const ordenes = (d: string): Orden[] => [...d.matchAll(LEE)].flatMap(([, c, resto]): Orden[] => {
  const k = PIDE[c.toLowerCase()], v = (c.toLowerCase() === 'a' ? resto.replace(/([\d.-]+[ ,]+[\d.-]+[ ,]+[\d.-]+[ ,]+)([01])[ ,]*([01])[ ,]*/g, '$1$2 $3 ') : resto).match(NUM)?.map(Number) ?? [];
  return k ? Array.from({ length: Math.max(1, v.length / k) }, (_, i): Orden => [i && c === 'm' ? 'l' : i && c === 'M' ? 'L' : c, v.slice(i * k, (i + 1) * k)]) : [[c, []]];
});
/** Puntos por donde pasa un arco de SVG, en pasos cortos. */
const arco = (x1: number, y1: number, [a0, b0, g, grande, lado, x2, y2]: number[]): [number, number][] => {
  const f = (g * Math.PI) / 180, c = Math.cos(f), s = Math.sin(f), u = (c * (x1 - x2) + s * (y1 - y2)) / 2, v = (-s * (x1 - x2) + c * (y1 - y2)) / 2, k = Math.max(1, Math.hypot(u / a0, v / b0)), a = a0 * k, b = b0 * k;
  const q = Math.sqrt(Math.max(0, (a * a * b * b - a * a * v * v - b * b * u * u) / (a * a * v * v + b * b * u * u || 1))) * (grande === lado ? -1 : 1), cu = (q * a * v) / b, cv = (-q * b * u) / a, t0 = Math.atan2((v - cv) / b, (u - cu) / a);
  let dt = Math.atan2((-v - cv) / b, (-u - cu) / a) - t0; if (lado && dt < 0) dt += 2 * Math.PI; if (!lado && dt > 0) dt -= 2 * Math.PI;
  return Array.from({ length: 24 }, (_, i) => { const t = t0 + (dt * (i + 1)) / 24, p = a * Math.cos(t) + cu, z = b * Math.sin(t) + cv; return [c * p - s * z + (x1 + x2) / 2, s * p + c * z + (y1 + y2) / 2]; });
};
const limites = (os: Orden[]) => {
  let x = 0, y = 0, ix = 0, iy = 0, px = 0, py = 0, x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const ve = (a: number, b: number) => { x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b); };
  for (const [c, v] of os) {
    const L = c.toLowerCase(), m = c === L, X = m ? x : 0, Y = m ? y : 0, sx = x, sy = y;
    if (L === 'z') { x = ix; y = iy; } else if (L === 'h') x = X + v[0]; else if (L === 'v') y = Y + v[0];
    else if (L === 'a') { arco(x, y, [...v.slice(0, 5), X + v[5], Y + v[6]]).forEach(([a, b]) => ve(a, b)); x = X + v[5]; y = Y + v[6]; }
    else { const p = v.map((n, i) => n + (i % 2 ? Y : X)); if (L === 's' || L === 't') p.unshift(2 * x - px, 2 * y - py);
      if (p.length > 2) for (let i = 1; i < 16; i++) { const t = i / 16, e = 1 - t, q = [sx, sy, ...p], w = q.length === 8 ? [e ** 3, 3 * e * e * t, 3 * e * t * t, t ** 3] : [e * e, 2 * e * t, t * t]; ve(w.reduce((z, k, j) => z + k * q[j * 2], 0), w.reduce((z, k, j) => z + k * q[j * 2 + 1], 0)); }
      x = p[p.length - 2]; y = p[p.length - 1]; px = p.length > 2 ? p[p.length - 4] : x; py = p.length > 2 ? p[p.length - 3] : y; if (L === 'm') { ix = x; iy = y; } ve(x, y); if (p.length > 2) continue; }
    px = x; py = y; ve(x, y);
  }
  return [x0, y0, x1, y1];
};
const una = (l: ShapeLayer): ShapeLayer => {
  const { d, box } = l.drawing!, os = ordenes(d), [x0, y0, x1, y1] = limites(os); if (!(x1 > x0 || y1 > y0)) return l;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, kx = l.w / box[0], ky = l.h / box[1], w = Math.max(0.2, x1 - x0), h = Math.max(0.2, y1 - y0), a = (l.rot * Math.PI) / 180, ux = cx * kx, uy = cy * ky;
  let salida = '', antes = '', primero = true;
  for (const [c, v] of os) {
    const L = c.toLowerCase(), abs = c !== L || primero, p = v.map((n, i) => !abs || (L === 'a' && i < 5) ? n : L === 'h' ? n - cx : L === 'v' ? n - cy : L === 'a' ? n - (i === 5 ? cx : cy) : n - (i % 2 ? cy : cx)); primero = false;
    salida += (c === antes && L !== 'm' && L !== 'z' ? ' ' : c) + p.map(r).join(' ').replace(/ -/g, '-'); antes = c;
  }
  return { ...l, x: l.x + ux * Math.cos(a) - uy * Math.sin(a), y: l.y + ux * Math.sin(a) + uy * Math.cos(a), w: w * kx, h: h * ky, drawing: { ...l.drawing!, d: salida.replace(/ -/g, '-'), box: [w, h] } };
};
/** Cada dibujo con su propia caja. No cambia lo que se ve; los que llevan degradado o textura se quedan igual. */
export const justas = (ls: Layer[]): Layer[] => ls.map((l) => (l.type === 'shape' && l.drawing && !l.gradient && !l.surface && !l.grain ? una(l) : l));
/** Las junta en un grupo: se mueven y cambian de tamaño a la vez, y cada una se sigue eligiendo sola. */
export const grupo = (nombre: string, ls: Layer[]): Layer[] => ls.map((l) => ({ ...l, group: nombre }));
