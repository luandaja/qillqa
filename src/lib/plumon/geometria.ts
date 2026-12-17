// Geometría de trazos abiertos: leer un `d` de SVG, mover, girar, medir y suavizar.
import type { Punto, Trazo } from './tipos';

/** Lee un `d` de SVG (M L H V C S Q T A Z, absolutas o relativas) y lo vuelve trazos de puntos. Las curvas se aplanan. */
export function trazosDe(d: string, { pasos = 8 } = {}): Trazo[] {
  const out: Trazo[] = [];
  let cur: Trazo = [], x = 0, y = 0, sx = 0, sy = 0, cx = 0, cy = 0, prev = '';
  const nums = (s: string) => (s.match(/[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) ?? []).map(Number);
  const lleva = (p: Punto) => { cur.push(p); [x, y] = p; };
  const corta = () => { if (cur.length > 1) out.push(cur); cur = []; };
  for (const [, c, rest] of d.matchAll(/([MLHVCSQTAZmlhvcsqtaz])([^MLHVCSQTAZmlhvcsqtaz]*)/g)) {
    const C = c.toUpperCase(), rel = c !== C, v = nums(rest);
    const ax = (n: number) => (rel ? x + n : n), ay = (n: number) => (rel ? y + n : n);
    if (C === 'Z') { if (cur.length) lleva([sx, sy]); corta(); [x, y] = [sx, sy]; prev = C; continue; }
    const paso = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7 }[C]!;
    for (let i = 0; i + paso <= v.length; i += paso) {
      const a = v.slice(i, i + paso);
      if (C === 'M' && i === 0) { corta(); const p: Punto = [ax(a[0]), ay(a[1])]; lleva(p); [sx, sy] = p; }
      else if (C === 'M' || C === 'L') lleva([ax(a[0]), ay(a[1])]);
      else if (C === 'H') lleva([rel ? x + a[0] : a[0], y]);
      else if (C === 'V') lleva([x, rel ? y + a[0] : a[0]]);
      else if (C === 'C' || C === 'S') {
        const [x1, y1] = C === 'C' ? [ax(a[0]), ay(a[1])] : 'CS'.includes(prev) ? [2 * x - cx, 2 * y - cy] : [x, y];
        const k = C === 'C' ? 2 : 0, x2 = ax(a[k]), y2 = ay(a[k + 1]), x3 = ax(a[k + 2]), y3 = ay(a[k + 3]), x0 = x, y0 = y;
        for (let s = 1; s <= pasos; s++) {
          const t = s / pasos, u = 1 - t;
          cur.push([u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3]);
        }
        [x, y, cx, cy] = [x3, y3, x2, y2];
      } else if (C === 'Q' || C === 'T') {
        const [x1, y1] = C === 'Q' ? [ax(a[0]), ay(a[1])] : 'QT'.includes(prev) ? [2 * x - cx, 2 * y - cy] : [x, y];
        const k = C === 'Q' ? 2 : 0, x2 = ax(a[k]), y2 = ay(a[k + 1]), x0 = x, y0 = y;
        for (let s = 1; s <= pasos; s++) { const t = s / pasos, u = 1 - t; cur.push([u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2]); }
        [x, y, cx, cy] = [x2, y2, x1, y1];
      } else if (C === 'A') {
        for (const p of arcoSvg([x, y], a[0], a[1], a[2], !!a[3], !!a[4], [ax(a[5]), ay(a[6])])) cur.push(p);
        [x, y] = [ax(a[5]), ay(a[6])];
      }
      prev = C;
    }
    if (!'CSQT'.includes(C)) prev = C;
  }
  corta();
  return out;
}

/** Arco de SVG (por sus extremos) en puntos, sin el primero. */
function arcoSvg([x1, y1]: Punto, rx: number, ry: number, rot: number, grande: boolean, barrido: boolean, [x2, y2]: Punto): Punto[] {
  if (!rx || !ry) return [[x2, y2]];
  const f = (rot * Math.PI) / 180, co = Math.cos(f), si = Math.sin(f);
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2, xp = co * dx + si * dy, yp = -si * dx + co * dy;
  rx = Math.abs(rx); ry = Math.abs(ry);
  const l = (xp * xp) / (rx * rx) + (yp * yp) / (ry * ry);
  if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
  const num = rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp, den = rx * rx * yp * yp + ry * ry * xp * xp;
  const k = (grande === barrido ? -1 : 1) * Math.sqrt(Math.max(0, num / den));
  const cxp = (k * rx * yp) / ry, cyp = (-k * ry * xp) / rx;
  const ccx = co * cxp - si * cyp + (x1 + x2) / 2, ccy = si * cxp + co * cyp + (y1 + y2) / 2;
  const ang = (ux: number, uy: number) => Math.atan2(uy, ux);
  const t1 = ang((xp - cxp) / rx, (yp - cyp) / ry);
  let dt = ang((-xp - cxp) / rx, (-yp - cyp) / ry) - t1;
  if (!barrido && dt > 0) dt -= 2 * Math.PI;
  if (barrido && dt < 0) dt += 2 * Math.PI;
  const n = Math.max(2, Math.ceil(Math.abs(dt) / (Math.PI / 18)));
  const out: Punto[] = [];
  for (let i = 1; i <= n; i++) {
    const t = t1 + (dt * i) / n, ex = rx * Math.cos(t), ey = ry * Math.sin(t);
    out.push([co * ex - si * ey + ccx, si * ex + co * ey + ccy]);
  }
  return out;
}

/** Arco de elipse con ángulos en grados (0 = derecha, 90 = arriba, como en un plano: y hacia arriba). */
export function arco([cx, cy]: Punto, rx: number, ry: number, a0: number, a1: number, paso = 6): Trazo {
  const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / paso));
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as Punto;
  });
}

export const mover = (ts: Trazo[], dx: number, dy: number): Trazo[] => ts.map((t) => t.map(([x, y]): Punto => [x + dx, y + dy]));
export const escalar = (ts: Trazo[], kx: number, ky = kx): Trazo[] => ts.map((t) => t.map(([x, y]): Punto => [x * kx, y * ky]));
/** Gira en grados, en el sentido del reloj sobre la hoja (y hacia abajo), alrededor de `c`. */
export function girar(ts: Trazo[], grados: number, [cx, cy]: Punto = [0, 0]): Trazo[] {
  const a = (grados * Math.PI) / 180, co = Math.cos(a), si = Math.sin(a);
  return ts.map((t) => t.map(([x, y]): Punto => [cx + (x - cx) * co - (y - cy) * si, cy + (x - cx) * si + (y - cy) * co]));
}

export function caja(ts: Trazo[]): [number, number, number, number] {
  const b: [number, number, number, number] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const t of ts) for (const [x, y] of t) { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); }
  return b;
}

export const largo = (t: Trazo) => t.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - t[i - 1][0], p[1] - t[i - 1][1]) : 0), 0);

/**
 * Suaviza una polilínea con Catmull-Rom centrípeta, sin redondear las esquinas de verdad (giros de más de `esquina`
 * grados): ahí el trazo se parte y cada tramo se suaviza solo. Así la letra Hershey deja de verse a escalones.
 */
export function suavizar(t: Trazo, { esquina = 75, pasos = 4 } = {}): Trazo {
  if (t.length < 3) return t;
  const tramos: Trazo[] = [[t[0]]];
  for (let i = 1; i < t.length; i++) {
    tramos[tramos.length - 1].push(t[i]);
    if (i < t.length - 1) {
      const a = Math.atan2(t[i][1] - t[i - 1][1], t[i][0] - t[i - 1][0]), b = Math.atan2(t[i + 1][1] - t[i][1], t[i + 1][0] - t[i][0]);
      let g = Math.abs(((b - a) * 180) / Math.PI) % 360; if (g > 180) g = 360 - g;
      if (g > esquina) tramos.push([t[i]]);
    }
  }
  const out: Trazo = [t[0]];
  for (const s of tramos) {
    if (s.length < 3) { out.push(...s.slice(1)); continue; }
    for (let i = 0; i < s.length - 1; i++) {
      const p0 = s[i - 1] ?? s[i], p1 = s[i], p2 = s[i + 1], p3 = s[i + 2] ?? s[i + 1];
      for (let k = 1; k <= pasos; k++) out.push(catmull(p0, p1, p2, p3, k / pasos));
    }
  }
  return out;
}

function catmull(p0: Punto, p1: Punto, p2: Punto, p3: Punto, t: number): Punto {
  const d = (a: Punto, b: Punto) => Math.max(1e-6, Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1])));
  const t0 = 0, t1 = t0 + d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3), u = t1 + (t2 - t1) * t;
  const lerp = (a: Punto, b: Punto, ta: number, tb: number): Punto => { const k = tb === ta ? 0 : (u - ta) / (tb - ta); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
  const a1 = lerp(p0, p1, t0, t1), a2 = lerp(p1, p2, t1, t2), a3 = lerp(p2, p3, t2, t3);
  const b1 = lerp(a1, a2, t0, t2), b2 = lerp(a2, a3, t1, t3);
  return lerp(b1, b2, t1, t2);
}

/** Quita puntos que no cambian el dibujo (a menos de `tol` mm de la recta). */
export function simplificar(t: Trazo, tol = 0.02): Trazo {
  if (t.length < 3) return t;
  const keep = new Uint8Array(t.length); keep[0] = keep[t.length - 1] = 1;
  const pila: [number, number][] = [[0, t.length - 1]];
  while (pila.length) {
    const [i, j] = pila.pop()!, [ax, ay] = t[i], [bx, by] = t[j], L = Math.hypot(bx - ax, by - ay) || 1e-9;
    let m = -1, dm = tol;
    for (let k = i + 1; k < j; k++) { const dd = Math.abs((bx - ax) * (ay - t[k][1]) - (ax - t[k][0]) * (by - ay)) / L; if (dd > dm) { dm = dd; m = k; } }
    if (m > 0) { keep[m] = 1; pila.push([i, m], [m, j]); }
  }
  return t.filter((_, i) => keep[i]);
}

/** La misma línea corrida `d` mm hacia su izquierda (normal promedio en cada vértice). */
export function paralela(t: Trazo, d: number): Trazo {
  const nor = (a: Punto, b: Punto): Punto => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(a[1] - b[1]) / L, (b[0] - a[0]) / L]; };
  return t.map((p, i) => {
    const a = i ? nor(t[i - 1], p) : nor(p, t[i + 1]), b = i < t.length - 1 ? nor(p, t[i + 1]) : a;
    let nx = a[0] + b[0], ny = a[1] + b[1]; const L = Math.hypot(nx, ny) || 1; nx /= L; ny /= L;
    const k = Math.max(0.5, nx * a[0] + ny * a[1]);
    return [p[0] + (nx * d) / k, p[1] + (ny * d) / k];
  });
}

/** Parte una polilínea según un patrón [trazo, hueco, trazo, hueco…] en mm. */
export function discontinua(t: Trazo, patron: number[]): Trazo[] {
  const out: Trazo[] = []; let i = 0, resto = patron[0], dibuja = true, cur: Trazo = [t[0]];
  for (let s = 1; s < t.length; s++) {
    let [x, y] = t[s - 1]; const [x2, y2] = t[s]; let L = Math.hypot(x2 - x, y2 - y);
    while (L > 1e-9) {
      const d = Math.min(resto, L), k = d / L; x += (x2 - x) * k; y += (y2 - y) * k; L -= d; resto -= d;
      if (dibuja) cur.push([x, y]);
      if (resto <= 1e-9) { if (dibuja && cur.length > 1) out.push(cur); dibuja = !dibuja; i = (i + 1) % patron.length; resto = patron[i]; cur = dibuja ? [[x, y]] : []; }
    }
  }
  if (dibuja && cur.length > 1) out.push(cur);
  return out;
}
