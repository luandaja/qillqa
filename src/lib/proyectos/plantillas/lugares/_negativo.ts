// Cerámica de Chulucanas (Piura). El proceso, según Fujii (Senri Ethnological Reports 43, 2003, pp. 48-50): la pieza se forma a paleta, se
// pule con piedra y se quema; luego se tapa con arcilla aguada lo que no debe ahumarse, se ahúma con hojas de mango y se limpia. Es la
// técnica negativa de los ceramios Vicús. Por eso, aquí:
//  1. el negro es humo y se dibuja al revés: lo claro es lo que se tapó; la pintura es el hueco que queda entre lunar y lunar;
//  2. donde la arcilla selló mal entra un poco de humo: cada reserva lleva un filo tostado desparejo (se ve en las piezas, en foto);
//  3. todo volumen es de vasija o de rollo: los motivos se trazan sobre la curva del cuerpo (u de lado a lado, v a lo largo) y se aprietan
//     hacia el borde. El volumen sale de ahí, no de sombras ni de degradados;
//  4. colores: humo, tostado, crema, terracota, siena y ocre;
//  5. motivos vistos en fotos de piezas: lunar grande con aro y punto, red de lunares, flor de ocho puntos, triángulos en fila y ondas.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';
import { CAJA, escribe } from './_azulejo';
import { contorno, type Nodo, type Pt } from './_dibujo';

export const BARRO = { humo: '#1f1512', tostado: '#6b3219', crema: '#f3e5c6', terracota: '#b64f2a', siena: '#86361c', ocre: '#dd9b3d', arena: '#edc589' };
export type Masa = readonly (readonly Pt[])[];
/** Punto del cuerpo: `u` de -1 (borde izquierdo) a 1 (derecho), `v` de 0 a 1 a lo largo. */
export type Curva = (u: number, v: number) => Pt;

const area = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0) / 2;
export const derecho = (f: readonly Pt[]): readonly Pt[] => area(f) < 0 ? [...f].reverse() : f;
export const llena = (pts: readonly Nodo[], fino = 5): Masa => [derecho(contorno(pts, false, fino))];
export const recta = (...pts: Pt[]): Masa => [derecho(pts)];
export const bola = (x: number, y: number, rx: number, ry = rx, k = 16, giro = 0): Masa => [Array.from({ length: k }, (_, i): Pt => { const t = (i / k) * Math.PI * 2, a = Math.cos(t) * rx, b = Math.sin(t) * ry; return [x + a * Math.cos(giro) - b * Math.sin(giro), y + a * Math.sin(giro) + b * Math.cos(giro)]; })];
/** Raya de ancho parejo con puntas redondas, como las de engobe. `w` puede variar de un extremo a otro. */
export const raya = (pts: readonly Pt[], w: number, w1 = w): Masa => {
  const k = pts.length, iz: Pt[] = [], de: Pt[] = [];
  pts.forEach(([x, y], i) => { const [a, b] = pts[Math.max(0, i - 1)], [c, d] = pts[Math.min(k - 1, i + 1)], l = Math.hypot(c - a, d - b) || 1, g = (w + ((w1 - w) * i) / (k - 1)) / 2; iz.push([x - ((d - b) / l) * g, y + ((c - a) / l) * g]); de.push([x + ((d - b) / l) * g, y - ((c - a) / l) * g]); });
  const tapa = (p: Pt, q: Pt): Pt[] => { const cx = (p[0] + q[0]) / 2, cy = (p[1] + q[1]) / 2, r = Math.hypot(p[0] - q[0], p[1] - q[1]) / 2, t = Math.atan2(p[1] - cy, p[0] - cx); return [1, 2, 3].map((i): Pt => [cx + Math.cos(t - (i * Math.PI) / 4) * r, cy + Math.sin(t - (i * Math.PI) / 4) * r]); };
  return [derecho([...iz, ...tapa(iz[k - 1], de[k - 1]), ...de.reverse(), ...tapa(de[k - 1], iz[0])])];
};
export const trazo = (pts: readonly Nodo[], w: number, w1 = w, fino = 5): Masa => raya(contorno(pts, true, fino), w, w1);
export const poner = (m: Masa, x: number, y: number, g = 0, s = 1, espejo = false): Masa => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s;
  return m.map((f) => { const r = f.map(([u0, v]): Pt => { const u = espejo ? -u0 : u0; return [x + u * c - v * q, y + u * q + v * c]; }); return espejo ? r.reverse() : r; }); };

// ---- cuerpos: vasijas y rollos
const lado = (u: number) => Math.sin((u * Math.PI) / 2), alto = (u: number) => Math.cos((u * Math.PI) / 2);
const busca = (c: readonly Pt[], y: number) => { if (y <= c[0][0]) return c[0][1]; for (let i = 1; i < c.length; i++) if (y <= c[i][0]) { const [a, r] = c[i - 1], [b, s] = c[i]; return r + ((s - r) * (y - a)) / (b - a || 1); } return c[c.length - 1][1]; };
/** Vasija de torno: `perfil` es una lista de [altura, radio] de arriba a abajo; `vista` = cuánto se mira desde arriba. */
export const vasija = (cx: number, perfil: readonly (readonly [number, number])[], vista = 0.2, giro = 0, pie: Pt = [cx, perfil[perfil.length - 1][0]]): { en: Curva; silueta: Masa } => {
  const c = contorno(perfil.map(([y, r]): Nodo => [y, r]), true, 8), y0 = perfil[0][0], y1 = perfil[perfil.length - 1][0], a = (giro * Math.PI) / 180;
  const en: Curva = (u, v) => { const y = y0 + (y1 - y0) * v, r = Math.max(0, busca(c, y)), x = lado(u) * r, w = y + alto(u) * r * vista, X = cx + x - pie[0], Y = w - pie[1]; return [pie[0] + X * Math.cos(a) - Y * Math.sin(a), pie[1] + X * Math.sin(a) + Y * Math.cos(a)]; };
  const vs = Array.from({ length: 25 }, (_, i) => i / 24), us = Array.from({ length: 13 }, (_, i) => -1 + i / 6);
  return { en, silueta: [derecho([...vs.map((v) => en(-1, v)), ...us.map((u) => en(u, 1)), ...[...vs].reverse().map((v) => en(1, v))])] };
};
/** Rollo de barro a lo largo de un eje: [x, y, medio ancho]. `comba` = cuánto se curvan los anillos. */
export const rollo = (eje: readonly (readonly [number, number, number])[], comba = 0.3): { en: Curva; silueta: Masa } => {
  const c = contorno(eje.map(([x, y]): Nodo => [x, y]), true, 12), k = c.length - 1, ws = contorno(eje.map(([, , w], i): Nodo => [i, w]), true, 12);
  const en: Curva = (u, v) => { const t = Math.max(0, Math.min(1, v)) * k, i = Math.min(k - 1, Math.floor(t)), f = t - i, [ax, ay] = c[i], [bx, by] = c[i + 1], [px, py] = c[Math.max(0, i - 1)], [qx, qy] = c[Math.min(k, i + 2)], m = (z: number, y: number) => z + (y - z) * f;
    const tx = m(bx - px, qx - ax), ty = m(by - py, qy - ay), l = Math.hypot(tx, ty) || 1, w = m(ws[i][1], ws[i + 1][1]), s = lado(u) * w, b = alto(u) * w * comba;
    return [m(ax, bx) - (ty / l) * s + (tx / l) * b, m(ay, by) + (tx / l) * s + (ty / l) * b]; };
  const vs = Array.from({ length: 45 }, (_, i) => i / 44), us = Array.from({ length: 9 }, (_, i) => -1 + i / 4);
  return { en, silueta: [derecho([...vs.map((v) => en(-1, v)), ...us.map((u) => en(u, 1)), ...[...vs].reverse().map((v) => en(1, v)), ...[...us].reverse().map((u) => en(u, 0))])] };
};

// ---- motivos, trazados sobre el cuerpo
export const lunar = (en: Curva, u: number, v: number, du: number, dv: number, k = 14): Masa => [derecho(Array.from({ length: k }, (_, i) => { const t = (i / k) * Math.PI * 2; return en(Math.max(-1, Math.min(1, u + Math.cos(t) * du)), v + Math.sin(t) * dv); }))];
export const aro = (en: Curva, u: number, v: number, du: number, dv: number, w = 0.3, k = 14): Masa => [lunar(en, u, v, du, dv, k)[0], [...lunar(en, u, v, du * (1 - w), dv * (1 - w), k)[0]].reverse()];
export const faja = (en: Curva, v0: number | ((u: number) => number), v1: number | ((u: number) => number), u0 = -1, u1 = 1, k = 14): Masa => { const us = Array.from({ length: k + 1 }, (_, i) => u0 + ((u1 - u0) * i) / k), f = (v: typeof v0, u: number) => typeof v === 'number' ? v : v(u); return [derecho([...us.map((u) => en(u, f(v0, u))), ...[...us].reverse().map((u) => en(u, f(v1, u)))])]; };
export const hilo = (en: Curva, pts: readonly (readonly [number, number])[], w: number, w1 = w): Masa => raya(pts.map(([u, v]) => en(u, v)), w, w1);
export const plano = (en: Curva, ...pts: (readonly [number, number])[]): Masa => [derecho(pts.map(([u, v]) => en(u, v)))];
/** Flor de ocho puntos. */
export const florPuntos = (x: number, y: number, r: number): Masa[] => [bola(x, y, r * 0.34, r * 0.34, 10), ...Array.from({ length: 8 }, (_, i) => bola(x + Math.cos(i * 0.7854 + 0.39) * r * 0.78, y + Math.sin(i * 0.7854 + 0.39) * r * 0.78, r * 0.25, r * 0.25, 9))];

/** Contorno corrido hacia afuera, desparejo: por donde se metió el humo. */
const filtra = (f: readonly Pt[], d: number): readonly Pt[] => { const q = derecho(f).filter((p, i, a) => { const z = a[(i + a.length - 1) % a.length]; return Math.hypot(p[0] - z[0], p[1] - z[1]) > 0.04; }), k = q.length, fase = q[0][0] * 2 + q[0][1];
  return q.map(([x, y], i): Pt => { const [a, b] = q[(i + k - 1) % k], [c, e] = q[(i + 1) % k], l1 = Math.hypot(x - a, y - b) || 1, l2 = Math.hypot(c - x, e - y) || 1; let nx = (y - b) / l1 + (e - y) / l2, ny = -(x - a) / l1 - (c - x) / l2; const l = Math.hypot(nx, ny) || 1, s = Math.min(1.7, 2 / l); nx /= l; ny /= l; const g = d * s * (1 + 0.35 * Math.sin((i / k) * 25 + fase)); return [x + nx * g, y + ny * g]; }); };
export const crece = (m: Masa, d: number): Masa => m.map((f) => filtra(f, d));

export const dentro = ([x, y]: Pt, f: readonly Pt[]) => { let s = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [c, d] = f[j]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) s = !s; } return s; };
/** Una forma ya con su color. `orden`: qué va encima de qué; las del mismo orden no se tapan entre sí. */
export type Puesta = { m: Masa; color: string; name: string; orden: number };
/** ¿Se pisan? Basta con los contornos de afuera. */
const pisa = (p: readonly Pt[], q: readonly Pt[]) => {
  if (dentro(p[0], q) || dentro(q[0], p)) return true; const giro = (a: Pt, b: Pt, c: Pt) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; for (let j = 0; j < q.length; j++) { const c = q[j], d = q[(j + 1) % q.length]; if (giro(a, b, c) > 0 !== giro(a, b, d) > 0 && giro(c, d, a) > 0 !== giro(c, d, b) > 0) return true; } } return false; };
/** Junta en una misma capa todo lo que es del mismo color y no se tapa con nada de en medio: el dibujo queda igual con la mitad de capas. */
export const enCapas = (ps: readonly Puesta[], tol = 0.026): Layer[] => {
  const caja = ps.map(({ m }) => { let a = 99, b = 99, c = -99, d = -99; for (const f of m) for (const [x, y] of f) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; } return [a, b, c, d]; });
  const abajo: number[][] = ps.map(() => []), arriba: number[][] = ps.map(() => []);
  for (let i = 0; i < ps.length; i++) for (let j = 0; j < i; j++) { const p = caja[i], q = caja[j]; if (ps[i].color === ps[j].color || ps[i].orden === ps[j].orden || p[0] > q[2] || q[0] > p[2] || p[1] > q[3] || q[1] > p[3]) continue; if (ps[i].m.some((f) => ps[j].m.some((g) => pisa(f, g)))) { abajo[i].push(j); arriba[j].push(i); } }
  // se parte de una capa por orden y color; después cada forma baja o sube a otra capa de su color mientras nada se lo impida, y las que quedan vacías sobran
  let color: string[] = [], donde: number[] = []; const clave = new Map<string, number>(); ps.forEach((p, i) => { const k = `${p.orden} ${p.color}`; if (!clave.has(k)) { clave.set(k, color.length); color.push(p.color); } donde[i] = clave.get(k)!; });
  const corre = (s: 1 | -1) => { const lista = ps.map((_, i) => i).sort((i, j) => s * (donde[i] - donde[j])); for (const i of lista) { const tope = s > 0 ? Math.max(-1, ...abajo[i].map((j) => donde[j])) : Math.min(color.length, ...arriba[i].map((j) => donde[j])); for (let c = tope + s; c !== donde[i]; c += s) if (color[c] === ps[i].color) { donde[i] = c; break; } } };
  for (let v = 0; v < 8; v++) { corre(v % 2 ? -1 : 1); const usadas = [...new Set(donde)].sort((a, b) => a - b); color = usadas.map((c) => color[c]); donde = donde.map((c) => usadas.indexOf(c)); }
  const capas: Layer[] = [], usados = new Map<string, number>();
  color.forEach((fill, c) => { const ya = ps.flatMap((_, i) => donde[i] === c ? [i] : []), cuenta = new Map<string, number>(); for (const i of ya) cuenta.set(ps[i].name, (cuenta.get(ps[i].name) ?? 0) + 1); const base = [...cuenta].sort((a, b) => b[1] - a[1])[0][0]; let d = '';
    const sale = () => { if (!d) return; const k = (usados.get(base) ?? 0) + 1; usados.set(base, k); capas.push(drawing(d, [CAJA, CAJA], { name: k > 1 ? `${base} ${k}` : base, w: 56, h: 56, fill } as Partial<ShapeLayer>)); d = ''; };
    for (const s of escribe(ya.flatMap((i) => ps[i].m), tol)) { if (d.length + s.length > 7800) sale(); d += s; } sale(); });
  return capas; };

/** `k` encoge el dibujo hacia el piso `y0`, para abrirle aire a la esquina del texto; `libre()` vuelve a la medida real. */
export const pieza = (k = 1, y0 = 14) => { const ps: Puesta[] = [], mide = (m: Masa): Masa => k === 1 ? m : m.map((f) => f.map(([x, y]): Pt => [x * k, (y - y0) * k + y0])); let orden = 0;
  const p = { echa: (name: string, color: string, ms: readonly Masa[]) => { orden++; ps.push(...ms.map((m) => ({ m: mide(m), color, name, orden }))); return p; },
    /** Lo que se tapó con arcilla: el filo tostado y, encima, el color que se salvó del humo. */
    reserva: (name: string, color: string, ms: readonly Masa[], filo = 0.3, borde = BARRO.tostado) => p.echa(`${name}, filo`, borde, ms.map((m) => crece(m, filo))).echa(name, color, ms),
    libre: () => { k = 1; return p; },
    capas: () => enCapas(ps) };
  return p; };

// ---- el nombre: cinco lunares reservados y la letra en humo dentro de cada uno
const LETRA: Record<string, Masa[]> = {
  P: [trazo([[-0.27, -0.46], [-0.25, 0], [-0.27, 0.46]], 0.24), trazo([[-0.25, -0.42, 1], [0.08, -0.43], [0.31, -0.2], [0.08, 0.06], [-0.22, 0.06, 1]], 0.2)],
  I: [trazo([[0, -0.46], [0.015, 0], [0, 0.46]], 0.25)],
  U: [trazo([[-0.31, -0.46], [-0.31, 0.08], [-0.2, 0.37], [0, 0.45], [0.2, 0.37], [0.31, 0.08], [0.31, -0.46]], 0.23)],
  R: [trazo([[-0.28, -0.46], [-0.26, 0], [-0.28, 0.46]], 0.24), trazo([[-0.26, -0.42, 1], [0.06, -0.43], [0.28, -0.21], [0.06, 0.03], [-0.22, 0.03, 1]], 0.2), trazo([[-0.02, 0.05], [0.14, 0.2], [0.33, 0.46]], 0.2, 0.24)],
  A: [trazo([[-0.37, 0.46], [-0.17, -0.06], [0, -0.45]], 0.23, 0.2), trazo([[0.37, 0.46], [0.17, -0.06], [0, -0.45]], 0.23, 0.2), trazo([[-0.22, 0.17], [0.22, 0.17]], 0.17)],
};
export const nombre = (p: ReturnType<typeof pieza>, y: number, o: { paso?: number; r?: number; alto?: number; arco?: number; color?: string; letra?: string } = {}) => {
  const { paso = 7.2, r = 3.15, alto: h = 4.2, arco = 0, color = BARRO.crema, letra = BARRO.humo } = o, cs = [...'PIURA'].map((c, i) => ({ c, x: (i - 2) * paso, y: y + arco * (i - 2) ** 2, g: -Math.atan2(-2 * arco * (i - 2), paso) * 57.3 }));
  p.libre().reserva('Lunares del nombre', color, cs.map(({ x, y: b }, i) => bola(x, b, r * (1 + 0.02 * Math.sin(i * 4)), r * (1 - 0.02 * Math.cos(i * 3)), 26)), 0.32);
  p.echa('Piura', letra, cs.flatMap(({ c, x, y: b, g }) => LETRA[c].map((m) => poner(m, x, b, g, h))));
};
