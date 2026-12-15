// De una imagen a un contorno de corte: marching squares con interpolación (el borde queda entre píxeles, no en escalera).
// No depende de las fuentes ni del navegador: lo que se ve es lo que se corta, y lo que se toca sale soldado.

export type Point = [x: number, y: number];
export interface Field { w: number; h: number; /** 0–1 por píxel */ at: Float32Array }

/** Lados de cada caso (izq-arriba 8, der-arriba 4, der-abajo 2, izq-abajo 1), con lo lleno a la derecha del avance. */
const N = 0, E = 1, S = 2, W = 3;
const CASES: Record<number, [number, number][]> = {
  1: [[S, W]], 2: [[E, S]], 3: [[E, W]], 4: [[N, E]], 5: [[N, W], [S, E]], 6: [[N, S]], 7: [[N, W]],
  8: [[W, N]], 9: [[S, N]], 10: [[W, S], [E, N]], 11: [[E, N]], 12: [[W, E]], 13: [[S, E]], 14: [[W, S]],
};

/** Contornos cerrados donde el campo cruza `iso`, en píxeles. */
export function contours({ w, h, at }: Field, iso = 0.5): Point[][] {
  const v = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : at[y * w + x]);
  // cada cruce vive en una arista de la grilla: su número une un tramo con el siguiente
  const span = w + 1, edge = (x: number, y: number, side: number) =>
    side === N ? 2 * (y * span + x) : side === S ? 2 * ((y + 1) * span + x) : side === W ? 2 * (y * span + x) + 1 : 2 * (y * span + x + 1) + 1;
  const place = (x: number, y: number, side: number): Point => {
    const lerp = (a: number, b: number) => (iso - a) / (b - a);
    const [a, b, c, d] = [v(x - 1, y - 1), v(x, y - 1), v(x, y), v(x - 1, y)];
    const px = x - 0.5, py = y - 0.5;
    return side === N ? [px + lerp(a, b), py] : side === S ? [px + lerp(d, c), py + 1] : side === W ? [px, py + lerp(a, d)] : [px + 1, py + lerp(b, c)];
  };
  const next = new Map<number, { to: number; p: Point }>();
  for (let y = 0; y <= h; y++) for (let x = 0; x <= w; x++) {
    const k = (v(x - 1, y - 1) > iso ? 8 : 0) | (v(x, y - 1) > iso ? 4 : 0) | (v(x, y) > iso ? 2 : 0) | (v(x - 1, y) > iso ? 1 : 0);
    for (const [a, b] of CASES[k] ?? []) next.set(edge(x, y, a), { to: edge(x, y, b), p: place(x, y, a) });
  }
  const out: Point[][] = [];
  for (const start of next.keys()) {
    const loop: Point[] = [];
    for (let e = start, s = next.get(e); s; s = next.get((e = s.to))) { loop.push(s.p); next.delete(e); }
    if (loop.length > 2) out.push(loop);
  }
  return out;
}

export const areaOfLoop = (p: Point[]) => p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0) / 2;

/** Quita los puntos que se alejan menos de `tol` de la recta (Ramer–Douglas–Peucker, sin recursión). */
export function simplify(loop: Point[], tol: number): Point[] {
  // un lazo no tiene extremos: se parte por el punto más lejano del primero
  const far = loop.reduce((m, p, i) => (dist(p, loop[0]) > dist(loop[m], loop[0]) ? i : m), 0);
  const closed = [...loop, loop[0]];
  const keep = new Uint8Array(closed.length);
  keep[0] = keep[far] = keep[closed.length - 1] = 1;
  const stack: [number, number][] = [[0, far], [far, closed.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop()!;
    let worst = tol, at = -1;
    for (let i = a + 1; i < b; i++) { const d = toSegment(closed[i], closed[a], closed[b]); if (d > worst) { worst = d; at = i; } }
    if (at > 0) { keep[at] = 1; stack.push([a, at], [at, b]); }
  }
  return closed.filter((_, i) => keep[i] && i < closed.length - 1);
}
const dist = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function toSegment(p: Point, a: Point, b: Point) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy;
  const t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0;
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
}
