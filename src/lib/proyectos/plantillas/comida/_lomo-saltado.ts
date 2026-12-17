// Lomo saltado, como sale de la sartén al plato de loza de la casa o del chifa: el arroz blanco en molde a un lado y al otro
// el saltado jugoso: tiras de lomo, gajos de tomate, cebolla roja en pluma y ají amarillo en tiras, con las papas fritas
// encima y el perejil picado. (Receta de El Comercio «Provecho»; Gastón Acurio, «Bodegón».)
import { azar, cada, copa, hoja, masa, ov, pincelada, poly, pon, type Pt } from '../_taller/_b';
import { loza, type Plato } from './_plato';

const C = (c: string) => ({ stroke: 0.35, strokeColor: c });
const sup = (x: number, y: number, w: number, h: number, g = 0, p = 4, k = 28): Pt[] => {
  const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return cada(k, (i) => { const t = (i / k) * Math.PI * 2, u = Math.cos(t), v = Math.sin(t), X = (w / 2) * Math.sign(u) * Math.abs(u) ** (2 / p), Y = (h / 2) * Math.sign(v) * Math.abs(v) ** (2 / p); return [x + X * c - Y * s, y + X * s + Y * c] as Pt; });
};
const corre = (f: readonly Pt[], dx: number, dy: number): Pt[] => f.map(([x, y]) => [x + dx, y + dy]);
/** Gajo de tomate echado: la cuerda de `a` a `b` y la piel abombada `h` hacia un lado; `q` lo achica hacia la cuerda. */
const gajo = ([ax, ay]: Pt, [bx, by]: Pt, h: number, q = 1): Pt[] => { const l = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / l, ny = (bx - ax) / l, m = (1 - q) / 2;
  return cada(18, (i) => { const t = m + (q * i) / 17, b = Math.sin(t * Math.PI) ** 0.8 * h * q; return [ax + (bx - ax) * t + nx * b, ay + (by - ay) * t + ny * b] as Pt; }).concat(cada(6, (i) => { const t = 1 - m - (q * (i + 1)) / 7; return [ax + (bx - ax) * t - nx * 0.25 * q, ay + (by - ay) * t - ny * 0.25 * q] as Pt; })); };
const ARROZ = { x: 8.8, y: -6.2, r: 7.6 };
/** Dentro del montón del saltado y lejos del arroz. */
const enSaltado = (x: number, y: number, m = 0) => ((x + 3) / 12.4) ** 2 + ((y - 3.4) / 10.4) ** 2 < 1 && Math.hypot(x - ARROZ.x, y - ARROZ.y) > ARROZ.r + m;

export const PLATO: Plato = {
  id: 'lomo-saltado', nombre: 'Lomo saltado', region: 'Perú', de: 'Lima',
  etiquetas: 'lomo saltado, carne, papas fritas, arroz, tomate, cebolla, chifa, criollo, almuerzo, domingo, perú, lima',
  dibujo: () => {
    const r = azar(12);
    const sitio = (k: number, m: number, d: number, hay: Pt[] = []) => { const out: Pt[] = []; for (let i = 0; i < 900 && out.length < k; i++) { const x = r(-16, 10), y = r(-8, 15); if (!enSaltado(x, y, m) || [...out, ...hay].some(([a, b]) => Math.hypot(a - x, b - y) < d)) continue; out.push([x, y]); } return out; };
    const lomo = sitio(15, 1.8, 3.7).map(([x, y]) => sup(x, y, r(6.4, 7.6), r(2.6, 3.2), r(-80, 80), 2.6).map(([a, b], i) => [a + Math.sin(i * 1.9 + x) * 0.28, b + Math.cos(i * 2.7 + y) * 0.28] as Pt));
    const gajos = sitio(5, 2.6, 7.4).map(([x, y]) => { const g = r(0, 6.28), l = 3.4; return [[x - Math.cos(g) * l, y - Math.sin(g) * l], [x + Math.cos(g) * l, y + Math.sin(g) * l]] as [Pt, Pt]; });
    const cebolla = sitio(7, 1.4, 3.2).map(([x, y]) => { const g = r(0, 6.28), l = r(2.6, 3.4); return [[x - Math.cos(g) * l, y - Math.sin(g) * l], [x + Math.cos(g) * l, y + Math.sin(g) * l], r(-1.2, 1.2)] as const; });
    const aji = sitio(5, 1.4, 4).map(([x, y]) => { const g = r(0, 6.28), l = r(2.2, 2.8); return [[x - Math.cos(g) * l, y - Math.sin(g) * l], [x + Math.cos(g) * l, y + Math.sin(g) * l]] as [Pt, Pt]; });
    // las papas, cruzadas encima del lado de abajo
    const papas = ([[-9.6, 9.8, -28], [-4.4, 13.2, 6], [1.6, 12.4, -50], [-12.8, 4.6, -74], [-6.6, 7.2, 34], [6.2, 9.6, 22]] as const).map(([x, y, g], i) => sup(x, y, i % 3 ? 9.6 : 8.4, 2.2, g, 5));
    const granos = cada(34, (i) => { const t = i * 2.39996, q = Math.sqrt((i + 0.5) / 34) * (ARROZ.r - 1.1); return hoja([ARROZ.x + Math.cos(t) * q - 0.6, ARROZ.y + Math.sin(t) * q - 0.3], [ARROZ.x + Math.cos(t) * q + 0.6, ARROZ.y + Math.sin(t) * q + 0.3], 0.26); });
    return [
      ...loza(),
      // jugo del saltado, que moja el plato
      pon('Jugo del saltado', '#9a5527', poly(copa(-3, 3.6, 13.2, 11.2, 5, 9, 0.12)), C('#6a3313')),
      // arroz blanco en molde
      pon('Arroz, sombra', '#d6cdbd', ov(ARROZ.x + 0.7, ARROZ.y + 1, ARROZ.r)),
      pon('Arroz', '#fcfbf5', ov(ARROZ.x, ARROZ.y, ARROZ.r), C('#c2bba8')),
      pon('Arroz, granos', '#e7e2d3', granos),
      pon('Perejil del arroz', '#3f8b38', cada(7, () => { const t = r(0, 6.28), q = r(0, 3), x = ARROZ.x + Math.cos(t) * q, y = ARROZ.y + Math.sin(t) * q, g = r(0, 6.28); return hoja([x, y], [x + Math.cos(g) * 1.3, y + Math.sin(g) * 1.3], 0.5); })),
      // el saltado
      pon('Lomo', '#86421f', masa(...lomo), C('#46190a')),
      pon('Lomo, sellado', '#a8582b', lomo.map((f) => { const [a, b] = [f[0], f[14]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return hoja([m[0] + (a[0] - m[0]) * 0.6, m[1] + (a[1] - m[1]) * 0.6 - 0.3], [m[0] + (b[0] - m[0]) * 0.6, m[1] + (b[1] - m[1]) * 0.6 - 0.3], 0.32); })),
      pon('Tomate', '#d8352b', masa(...gajos.map(([a, b]) => gajo(a, b, 3.2))), C('#8c1a14')),
      pon('Tomate, pulpa', '#f27650', masa(...gajos.map(([a, b]) => gajo(a, b, 3.2, 0.72)))),
      pon('Tomate, pepas', '#f7cd6a', gajos.flatMap(([a, b]) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; return [0.34, 0.5, 0.66].map((t) => ov(a[0] + (b[0] - a[0]) * t + nx * 0.9, a[1] + (b[1] - a[1]) * t + ny * 0.9, 0.36, 0.36)); })),
      pon('Cebolla roja', '#b84b86', cebolla.map(([a, b, c]) => hoja(a as Pt, b as Pt, 0.85, c)), C('#681a49')),
      pon('Cebolla, corazón', '#eec7dc', cebolla.map(([[ax, ay], [bx, by], c]) => hoja([ax + (bx - ax) * 0.15, ay + (by - ay) * 0.15], [bx - (bx - ax) * 0.15, by - (by - ay) * 0.15], 0.32, c * 0.9))),
      pon('Ají amarillo', '#f2a51d', aji.map(([a, b]) => pincelada([[a[0], a[1], 0.4], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.3, 1.1], [b[0], b[1], 0.4]])), C('#a8610a')),
      pon('Papas fritas, sombra', '#5e2c10', masa(...papas.map((f) => corre(f, 0.5, 0.7)))),
      pon('Papas fritas', '#f2c457', masa(...papas), C('#b07a1e')),
      pon('Papas fritas, dorado', '#e2a23a', papas.map((f) => { const a = f[0], b = f[14], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return hoja([m[0] + (a[0] - m[0]) * 0.86 + 0.25, m[1] + (a[1] - m[1]) * 0.86 + 0.35], [m[0] + (b[0] - m[0]) * 0.86 + 0.25, m[1] + (b[1] - m[1]) * 0.86 + 0.35], 0.28); })),
      pon('Perejil', '#3a8536', cada(13, () => { let x = 0, y = 0; for (let i = 0; i < 40; i++) { x = r(-15, 9); y = r(-6, 14); if (enSaltado(x, y, 1)) break; } const g = r(0, 6.28); return hoja([x, y], [x + Math.cos(g) * 1.4, y + Math.sin(g) * 1.4], 0.55); })),
    ];
  },
};
