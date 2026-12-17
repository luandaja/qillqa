// Lo que llevan las imágenes del Corpus en las manos y a los pies, dibujado como platería, talla y pintura cusqueña.
// Ojo con los lados: la mano derecha de la imagen queda a la izquierda de quien mira (x negativa).
import { P, cara, corona, curva, gota, hoja, mano, n, pincelada, punto, type Lienzo, type Nodo, type Pt } from './_corpus';

const rot = (x: number, y: number, g: number, k = 1) => { const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return (u: number, v: number): Pt => [x + (u * c - v * s) * k, y + (u * s + v * c) * k]; };
const cur = (e: (u: number, v: number) => Pt, pts: readonly Nodo[]) => curva(pts.map(([u, v, q]): Nodo => (q ? [...e(u, v), 1] : e(u, v))));
const vara = (x0: number, y0: number, x1: number, y1: number, w: number) => { const l = Math.hypot(x1 - x0, y1 - y0), nx = (-(y1 - y0) / l) * (w / 2), ny = ((x1 - x0) / l) * (w / 2); return `M${n(x0 + nx)} ${n(y0 + ny)}L${n(x1 + nx)} ${n(y1 + ny)}L${n(x1 - nx)} ${n(y1 - ny)}L${n(x0 - nx)} ${n(y0 - ny)}Z`; };

/** Palma del martirio: un raquis curvo y hojuelas a los dos lados, cada vez más cortas hacia la punta. */
export const palma = (l: Lienzo, nombre: string, color: string, sombra: string, a: Pt, b: Pt, comba = 1.2) => {
  const p = (t: number): Pt => { const h = 4 * t * (1 - t) * comba, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); return [a[0] + dx * t - (dy / L) * h, a[1] + dy * t + (dx / L) * h]; };
  const d: string[] = [];
  for (let i = 2; i < 15; i++) {
    const t = i / 15, [x, y] = p(t), [u, v] = p(t + 0.02), L = Math.hypot(u - x, v - y), tx = (u - x) / L, ty = (v - y) / L, largo = 2.3 * (1 - t * 0.7);
    for (const s of [1, -1]) d.push(hoja([x, y], [x + (tx * 0.9 - ty * s) * largo, y + (ty * 0.9 + tx * s) * largo], 0.32, 0, 0.4));
  }
  l.pinta(nombre, color, ...d);
  l.raya(`${nombre}, raquis`, sombra, 0.3, curva(Array.from({ length: 9 }, (_, i): Nodo => p(i / 8)), true));
};

/** Báculo o cayado de plata: vara y voluta arriba. `cayado`: un gancho simple, de pastor. */
export const baculo = (l: Lienzo, x: number, y0: number, y1: number, cayado = false) => {
  l.pinta('Báculo', P.plata, vara(x, y0, x, y1 + 0.6, 0.55));
  const r = cayado ? 1.25 : 1.6;
  l.raya('Báculo', P.plata, 0.55, `M${n(x)} ${n(y1 + 0.6)}C${n(x)} ${n(y1 - r * 1.4)} ${n(x + r * 1.9)} ${n(y1 - r * 1.5)} ${n(x + r * 1.7)} ${n(y1 - r * 0.4)}` + (cayado ? '' : `C${n(x + r * 1.5)} ${n(y1 + 0.2)} ${n(x + r * 0.6)} ${n(y1)} ${n(x + r * 0.8)} ${n(y1 - r * 0.7)}`));
  l.pinta('Báculo, nudos', P.plataOscura, punto(x, y1 + 1.6, 0.52, 0.4), punto(x, (y0 + y1) / 2, 0.42, 0.32));
};

/** Libro cerrado de tapas rojas con broches. */
export const libro = (l: Lienzo, x: number, y: number, g = 0, k = 1) => {
  const e = rot(x, y, g, k);
  l.pinta('Libro', P.carmin, cur(e, [[-1.5, -1, 1], [1.5, -1, 1], [1.5, 1, 1], [-1.5, 1, 1]]));
  l.pinta('Libro, hojas', P.blanco, cur(e, [[-1.3, 0.75, 1], [1.4, 0.75, 1], [1.4, 1.05, 1], [-1.3, 1.05, 1]]));
  l.pinta('Libro, broches', P.oro, cur(e, [[1.1, -0.5, 1], [1.7, -0.5, 1], [1.7, -0.15, 1], [1.1, -0.15, 1]]), cur(e, [[1.1, 0.2, 1], [1.7, 0.2, 1], [1.7, 0.55, 1], [1.1, 0.55, 1]]));
};

/** Capilla de plata: nave con techo a dos aguas, una torre con campanario y su cruz. */
export const capilla = (l: Lienzo, x: number, y: number, k = 1) => {
  const e = rot(x, y, 0, k);
  l.pinta('Capilla', P.plata, cur(e, [[-1.9, 0, 1], [1.3, 0, 1], [1.3, -2.2, 1], [-0.3, -3.4, 1], [-1.9, -2.2, 1]]), cur(e, [[1.1, 0, 1], [2.6, 0, 1], [2.6, -3.8, 1], [1.85, -4.9, 1], [1.1, -3.8, 1]]));
  l.pinta('Capilla, sombra', P.plataOscura, cur(e, [[-0.8, 0, 1], [0.2, 0, 1], [0.2, -1.3], [-0.3, -1.8], [-0.8, -1.3]]), cur(e, [[1.55, -2.4, 1], [2.15, -2.4, 1], [2.15, -3.3], [1.85, -3.55], [1.55, -3.3]]));
  l.pinta('Capilla, cruz', P.oro, cur(e, [[1.75, -4.85, 1], [1.95, -4.85, 1], [1.95, -5.3, 1], [2.25, -5.3, 1], [2.25, -5.5, 1], [1.95, -5.5, 1], [1.95, -5.8, 1], [1.75, -5.8, 1], [1.75, -5.5, 1], [1.45, -5.5, 1], [1.45, -5.3, 1], [1.75, -5.3, 1]]));
};

/** Pluma de escribir, de oro: el cañón y las barbas en un solo trazo que se curva. */
export const pluma = (l: Lienzo, a: Pt, b: Pt) => {
  l.pinta('Pluma de oro', P.oro, hoja(a, b, 0.9, 0.35, 0.62));
  l.raya('Pluma de oro, cañón', P.oroOscuro, 0.2, `M${a.map(n).join(' ')}L${n(a[0] + (b[0] - a[0]) * 0.85)} ${n(a[1] + (b[1] - a[1]) * 0.85)}`);
};

/** Cetro de oro con su remate. */
export const cetro = (l: Lienzo, x0: number, y0: number, x1: number, y1: number) => {
  l.pinta('Cetro', P.oro, vara(x0, y0, x1, y1, 0.42), punto(x1, y1, 0.62), punto(x0 + (x1 - x0) * 0.35, y0 + (y1 - y0) * 0.35, 0.36));
  l.pinta('Piedras', P.carmin, punto(x1, y1, 0.26));
};

/** El Niño. `en`: en brazos (de medio cuerpo), fajado («waltado»), de pie o sentado al hombro. Con corona chica o aureola. */
export type Nino = 'brazos' | 'waltado' | 'pie' | 'hombro';
export const nino = (l: Lienzo, x: number, y: number, en: Nino, k = 1, ropa: string = P.blanco, cabeza: 'corona' | 'aureola' = 'corona', de = '') => {
  const e = rot(x, y, 0, k);
  if (cabeza === 'aureola') { l.pinta('Niño, aureola' + de, P.plata, punto(...e(0, -2.6), 1.8 * k)); l.raya('Niño, aureola, filo' + de, P.plataClara, 0.22, punto(...e(0, -2.6), 1.45 * k)); }
  if (en === 'waltado') {
    // fajado como se carga a las wawas: el bulto, los refajos y las cintas cruzadas
    l.pinta('Niño, refajo' + de, P.blanco, cur(e, [[-1.25, -1.2], [0, -1.6], [1.25, -1.2], [1.2, 2.6], [0.6, 4.6], [-0.6, 4.6], [-1.2, 2.6]]));
    l.raya('Niño, cintas' + de, P.carmin, 0.34, ...[0, 1.4, 2.8].map((v) => `M${e(-1.15, v - 0.3).map(n).join(' ')}L${e(1.15, v + 0.55).map(n).join(' ')}`));
    l.raya('Niño, cintas de oro' + de, P.oro, 0.22, ...[0.7, 2.1].map((v) => `M${e(1.15, v - 0.3).map(n).join(' ')}L${e(-1.15, v + 0.55).map(n).join(' ')}`));
  } else {
    const largo = en === 'pie' ? 5.6 : en === 'hombro' ? 3.6 : 2.6;
    l.pinta('Niño, ropa' + de, ropa, cur(e, [[-0.9, -1], [0.9, -1], [1.3 + largo * 0.12, largo - 0.2, 1], [0, largo + 0.1], [-1.3 - largo * 0.12, largo - 0.2, 1]]));
    l.raya('Niño, galón' + de, P.oro, 0.22, cur(e, [[-1.3 - largo * 0.12, largo - 0.35, 1], [0, largo - 0.05], [1.3 + largo * 0.12, largo - 0.35, 1]].map(([u, v]): Nodo => [u, v])).replace(/Z$/, ''));
    if (en === 'pie') l.pinta('Niño, pies' + de, P.carne, punto(...e(-0.5, largo + 0.35), 0.4 * k, 0.25 * k), punto(...e(0.5, largo + 0.35), 0.4 * k, 0.25 * k));
  }
  cara(l, ...e(0, -2.45), 'nino', 0.55 * k, P.pelo, P.carne, de);
  if (cabeza === 'corona') corona(l, ...e(0, -3.7), 0.48 * k, P.carmin, de);
};

/** Ángel chico de tela encolada: cara, túnica y dos alas. */
export const angelito = (l: Lienzo, x: number, y: number, s: 1 | -1, k = 1, tunica: string = P.rosa, de = '') => {
  const e = rot(x, y, 0, k), m = (u: number, v: number) => e(s * u, v);
  l.pinta('Ángeles, alas', P.blanco, cur(m, [[0.6, -0.6], [2.6, -2.6], [3.4, -1.4], [2.6, 0.4], [1, 0.8]]));
  l.raya('Ángeles, plumas', P.blancoSombra, 0.18, `M${m(1.4, -0.6).map(n).join(' ')}L${m(2.8, -1.6).map(n).join(' ')}M${m(1.3, 0.2).map(n).join(' ')}L${m(2.7, -0.4).map(n).join(' ')}`);
  l.pinta('Ángeles, túnica', tunica, cur(m, [[-0.8, -0.7], [0.8, -0.7], [1.2, 2.2, 1], [-1.2, 2.2, 1]]));
  cara(l, ...e(0, -1.7), 'nino', 0.5 * k, P.pelo, P.carne, de);
  l.pinta('Ángeles, pelo', P.ocre, cur(e, [[-0.85, -1.9], [-0.7, -2.95], [0, -3.2], [0.7, -2.95], [0.85, -1.9], [0.4, -2.6], [-0.4, -2.6]]));
};

/** Media luna de plata, con las puntas hacia arriba. */
export const luna = (l: Lienzo, x: number, y: number, r: number) => {
  l.pinta('Media luna', P.plata, curva([[x - r, y - r * 0.55], [x - r * 0.55, y + r * 0.2], [x, y + r * 0.34], [x + r * 0.55, y + r * 0.2], [x + r, y - r * 0.55, 1], [x + r * 0.45, y - r * 0.08], [x, y - r * 0.02], [x - r * 0.45, y - r * 0.08], [x - r, y - r * 0.55, 1]]));
  l.raya('Media luna, filo', P.plataClara, 0.25, curva([[x - r * 0.8, y - r * 0.32], [x, y + r * 0.18], [x + r * 0.8, y - r * 0.32]], true));
};

/** Un arbolito de cuentas en flor, como los que se pintan en los lienzos, para llenar sin estorbar. */
export const ramito = (l: Lienzo, x: number, y: number, k = 1) => {
  l.pinta('Flores sueltas', P.rosa, ...[0, 1, 2, 3, 4].map((i) => punto(x + Math.cos(i * 1.2566 - 1.57) * 0.55 * k, y + Math.sin(i * 1.2566 - 1.57) * 0.55 * k, 0.4 * k)));
  l.pinta('Flores sueltas, centro', P.oroClaro, punto(x, y, 0.3 * k));
};

export { cara, corona, curva, gota, hoja, mano, n, pincelada, punto, rot, cur, vara };
