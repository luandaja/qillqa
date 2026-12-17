// Aparejos de piedra para las láminas incas: poligonal (Sacsayhuamán) y sillar en hiladas (portadas, Qorikancha).
// Deterministas: la misma semilla da las mismas piedras, así una plantilla no cambia de una descarga a otra.
import type { Punto } from '../tipos';

export function azar(semilla: number) {
  let a = semilla >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const area = (p: Punto[]) => Math.abs(p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0)) / 2;
const centro = (p: Punto[]): Punto => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];

/** Recorta un polígono convexo al semiplano a·x ≤ b. */
export function semiplano(p: Punto[], [ax, ay]: Punto, b: number): Punto[] {
  const out: Punto[] = [], f = ([x, y]: Punto) => ax * x + ay * y - b;
  p.forEach((P, i) => {
    const Q = p[(i + 1) % p.length], fp = f(P), fq = f(Q);
    if (fp <= 0) out.push(P);
    if ((fp <= 0) !== (fq <= 0)) { const t = fp / (fp - fq); out.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); }
  });
  return out;
}

/** Celdas de un diagrama de potencia (Voronoi con pesos) dentro de un contorno convexo. */
function celdas(semillas: { p: Punto; w: number }[], contorno: Punto[]): Punto[][] {
  return semillas.map(({ p: [px, py], w }, i) => {
    let c = contorno;
    for (let j = 0; j < semillas.length && c.length > 2; j++) {
      if (j === i) continue;
      const { p: [qx, qy], w: v } = semillas[j];
      c = semiplano(c, [2 * (qx - px), 2 * (qy - py)], qx * qx + qy * qy - px * px - py * py - v + w);
    }
    return c;
  });
}
const centroide = (p: Punto[]): Punto => {
  let a = 0, x = 0, y = 0;
  p.forEach(([x0, y0], i) => { const [x1, y1] = p[(i + 1) % p.length], c = x0 * y1 - x1 * y0; a += c; x += (x0 + x1) * c; y += (y0 + y1) * c; });
  return a ? [x / (3 * a), y / (3 * a)] : centro(p);
};

/**
 * Muro de piedras poligonales (aparejo de Sacsayhuamán): un diagrama de Voronoi con pesos, con piedras grandes abajo
 * (radio `base`, en unidades del muro) y más chicas arriba (`cima`), relajado para que no queden cuñas. Cada piedra
 * sale con 4 a 8 ángulos, como las de verdad.
 */
export function poligonal(ancho: number, alto: number, { semilla = 7, base = 0.8, cima = 0.4, contorno }: { semilla?: number; base?: number; cima?: number; contorno?: Punto[] } = {}): Punto[][] {
  const r = azar(semilla), borde: Punto[] = contorno ?? [[0, 0], [ancho, 0], [ancho, alto], [0, alto]];
  const radio = (y: number) => base + (cima - base) * Math.min(1, Math.max(0, y / alto));
  let sem: { p: Punto; w: number }[] = [];
  for (let intento = 0; intento < 6000; intento++) {
    const p: Punto = [r() * ancho, r() * alto], rr = radio(p[1]) * (0.75 + r() * 0.5);
    if (sem.every((s) => Math.hypot(s.p[0] - p[0], s.p[1] - p[1]) > (rr + Math.sqrt(s.w) / 0.9) * 0.85)) sem.push({ p, w: (rr * 0.9) ** 2 });
  }
  for (let vuelta = 0; vuelta < 3; vuelta++) {
    const cs = celdas(sem, borde);
    sem = sem.map((s, i) => (cs[i].length > 2 ? { ...s, p: centroide(cs[i]) } : s));
  }
  return celdas(sem, borde).filter((c) => c.length > 2 && area(c) > 0.02 * base * base);
}

/** Hiladas de sillares (aparejo inca imperial): filas que bajan de alto hacia arriba, juntas alternadas. */
export function hiladas(ancho: number, alto: number, { semilla = 3, base = 0.5, cima = 0.32, largo = 1.4 }: { semilla?: number; base?: number; cima?: number; largo?: number } = {}): Punto[][] {
  const r = azar(semilla), out: Punto[][] = [];
  let y = 0, fila = 0;
  while (y < alto - 0.05) {
    const h = Math.min(alto - y, base + (cima - base) * (y / alto)) * (0.9 + r() * 0.2), y1 = y + h > alto - 0.1 ? alto : y + h;
    let x = fila % 2 ? -largo * (0.3 + r() * 0.3) : 0;
    while (x < ancho - 0.05) {
      const L = largo * (0.6 + r() * 0.8), a = Math.max(0, x), b = Math.min(ancho, x + L);
      if (b - a > 0.08) out.push([[a, y], [b, y], [b, y1], [a, y1]]);
      x += L;
    }
    y = y1; fila++;
  }
  return out;
}

/** La cara de cada piedra: un poco hacia adentro (la junta) y con las esquinas redondeadas (el almohadillado). */
export function cara(p: Punto[], junta: number, radio: number): Punto[] {
  const c = centro(p);
  // hacia adentro: cada vértice se acerca al centro lo justo para dejar la junta
  const q = p.map(([x, y]): Punto => { const dx = c[0] - x, dy = c[1] - y, L = Math.hypot(dx, dy) || 1, k = Math.min(junta * 1.3, L * 0.4); return [x + (dx / L) * k, y + (dy / L) * k]; });
  const out: Punto[] = [];
  q.forEach((P, i) => {
    const A = q[(i - 1 + q.length) % q.length], B = q[(i + 1) % q.length];
    const la = Math.hypot(A[0] - P[0], A[1] - P[1]), lb = Math.hypot(B[0] - P[0], B[1] - P[1]), rr = Math.min(radio, la * 0.45, lb * 0.45);
    const s: Punto = [P[0] + ((A[0] - P[0]) / la) * rr, P[1] + ((A[1] - P[1]) / la) * rr], e: Punto = [P[0] + ((B[0] - P[0]) / lb) * rr, P[1] + ((B[1] - P[1]) / lb) * rr];
    for (let t = 0; t <= 1.001; t += 0.25) { const u = 1 - t; out.push([u * u * s[0] + 2 * u * t * P[0] + t * t * e[0], u * u * s[1] + 2 * u * t * P[1] + t * t * e[1]]); }
  });
  return out;
}

export { area as areaPoligono };
