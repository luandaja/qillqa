// Huancayo: el mate burilado de Cochas (El Tambo), Patrimonio Cultural de la Nación desde 2013. Lo que se toma de la técnica, sin el achurado:
//   · el soporte es una calabaza seca: la pieza ES un mate (entero, partido en fuente, con forma de ave) o su cáscara vista de cerca;
//   · el buril levanta la cáscara y deja ver lo claro: el contorno es una línea crema, nunca negra, y lo mismo las letras y las estrellitas;
//   · el color sale del fuego, en masas planas: miel, caramelo, café y negro («quemado»), y el campo puede ir negro entero («fondo negro»);
//   · además se tiñe («teñido», «primavera»): pocos colores de anilina, parejos;
//   · la escena va en franjas que dan la vuelta al cuerpo: se curvan con él y las figuras se angostan hacia los costados;
//   · entre franja y franja, una greca en zigzag o una raya; el hueco se llena con hojitas y estrellitas de ocho cortes.
// Visto en fotos de mates de Cochas en Commons (Mate_burilado.jpg, Cuy_burilado_en_mate_2.jpg, Artesanas_del_mate_burilado_01 y 02).
import type { Layer, ShapeLayer } from '../../../botones/model';
import { bg, drawing, type Made } from '../../../botones/templates/kit';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { alrededor, contornoFoto, foto, frase, type Pieza as Parte } from './_marco';

export const FUEGO = { crema: '#fbeccb', miel: '#e9ac52', caramelo: '#c9742b', cafe: '#7d3b17', negro: '#24130c' } as const;
export const ANILINA = { rojo: '#c4301f', guinda: '#86173a', verde: '#2f7a43', hoja: '#83ab3a', monte: '#17492f', azul: '#3a45b0', lila: '#8f7fe0', amarillo: '#f7cf46' } as const;

// ---- pila de capas: cada forma baja a la última capa de su mismo estilo que no tenga nada encima de ella
export type Estilo = { fill?: string; linea?: string; w?: number };
type Pieza = { f: readonly Pt[]; c: readonly [number, number, number, number] };
const U = 25, e = (v: number) => Math.round(v * U), par = (a: number, b: number) => `${a}${b < 0 ? '' : ' '}${b}`;
const escribe = (pts: readonly Pt[], cierra: boolean) => { let x = e(pts[0][0]), y = e(pts[0][1]), d = `M${par(x, y)}l`, junto = true; for (const p of pts.slice(1)) { const a = e(p[0]), b = e(p[1]); if (a === x && b === y) continue; const s = par(a - x, b - y); d += junto || s[0] === '-' ? s : ` ${s}`; junto = false; x = a; y = b; } return (junto ? d + '1 0' : d) + (cierra ? 'z' : ''); };
const dentro = ([x, y]: Pt, f: readonly Pt[]) => { let d = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [u, v] = f[j]; if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) d = !d; } return d; };
const tramo = ([x, y]: Pt, [a, b]: Pt, [u, v]: Pt) => { const L = (u - a) ** 2 + (v - b) ** 2 || 1, t = Math.max(0, Math.min(1, ((x - a) * (u - a) + (y - b) * (v - b)) / L)); return Math.hypot(x - a - t * (u - a), y - b - t * (v - b)); };
const cruza = (a: Pt, b: Pt, c: Pt, d: Pt) => { const s = (p: Pt, q: Pt, r: Pt) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return s(a, b, c) * s(a, b, d) < 0 && s(c, d, a) * s(c, d, b) < 0; };
const toca = (f: readonly Pt[], g: readonly Pt[], m: number) => {
  for (let i = 1; i < f.length; i++) for (let j = 1; j < g.length; j++) { const [a, b, c, d] = [f[i - 1], f[i], g[j - 1], g[j]]; if (cruza(a, b, c, d) || tramo(a, c, d) < m || tramo(c, a, b) < m) return true; }
  return dentro(f[0], g) || dentro(g[0], f);
};
/** Figuras de un estilo, en orden de pintor. Con `linea` y sin `fill` son trazos abiertos. `talla` encoge el dibujo entero hacia (cx, cy). */
export const pila = (talla = 1, cx = 0, cy = 0) => {
  const hojas: { s: Estilo; name: string; p: Pieza[] }[] = [], igual = (a: Estilo, b: Estilo) => a.fill === b.fill && a.linea === b.linea && a.w === b.w;
  const l = {
    pon: (name: string, s: Estilo, ...fs: (readonly Pt[])[]) => {
      const tope = hojas.length; let nueva: (typeof hojas)[number] | undefined;
      for (const f2 of fs) { if (f2.length < 2) continue; const f1 = talla === 1 ? f2 : f2.map(([x, y]): Pt => [cx + (x - cx) * talla, cy + (y - cy) * talla]), f0 = s.fill && f1.reduce((q, [x, y], i) => { const [u, v] = f1[(i + 1) % f1.length]; return q + x * v - u * y; }, 0) < 0 ? [...f1].reverse() : f1, f = s.fill ? [...f0, f0[0]] : f0, m = (s.linea ? s.w ?? 0 : 0) / 2;
        let a = 99, b = 99, c = -99, d = -99; for (const [x, y] of f) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }
        const caja = [a - m, b - m, c + m, d + m] as const; let va = -1;
        for (let k = tope - 1; k >= 0; k--) { const h = hojas[k], mismo = igual(h.s, s); if (mismo && !(s.fill && s.linea)) va = k; const q = m + (h.s.linea ? (h.s.w ?? 0) / 2 : 0) + 0.04; if (h.p.some((o) => o.c[0] < caja[2] && o.c[2] > caja[0] && o.c[1] < caja[3] && o.c[3] > caja[1] && toca(f, o.f, q))) break; if (mismo) va = k; }
        if (va < 0) { if (!nueva) hojas.push((nueva = { s, name, p: [] })); nueva.p.push({ f, c: caja }); } else hojas[va].p.push({ f, c: caja }); }
      return l;
    },
    capas: (): Layer[] => { const out: Layer[] = [], usados = new Map<string, number>();
      for (const h of hojas) { const ds = ['']; for (const p of h.p) { const d = escribe(h.s.fill ? p.f.slice(0, -1) : p.f, !!h.s.fill); if (ds[ds.length - 1].length + d.length > 7800) ds.push(''); ds[ds.length - 1] += d; }
        for (const d of ds) { const k = (usados.get(h.name) ?? 0) + 1; usados.set(h.name, k);
          out.push(drawing(d, [56 * U, 56 * U], { name: k > 1 ? `${h.name} ${k}` : h.name, w: 56, h: 56, ...(h.s.fill ? { fill: h.s.fill } : { filled: false }), ...(h.s.linea ? { stroke: h.s.w ?? 0.4, strokeColor: h.s.linea } : {}) } as Partial<ShapeLayer>)); } }
      return out; },
  };
  return l;
};

// ---- formas
export const curva = (...n: Nodo[]): Pt[] => contorno(n, false, 4);
export const raya = (...n: Nodo[]): Pt[] => contorno(n, true, 4);
export const disco = (x: number, y: number, r: number, k = 14, ry = r): Pt[] => Array.from({ length: k }, (_, i): Pt => [x + Math.cos((i / k) * 6.2832) * r, y + Math.sin((i / k) * 6.2832) * ry]);
export const mueve = (f: readonly Pt[], x: number, y: number, g = 0, s = 1, espejo = false): Pt[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return f.map(([u0, v]): Pt => { const u = espejo ? -u0 : u0; return [x + u * c - v * q, y + u * q + v * c]; }); };
/** Corte de buril: entra fino, engorda y sale fino. */
export const corte = ([ax, ay]: Pt, [bx, by]: Pt, w: number, panza = 0.5): Pt[] => { const l = Math.hypot(bx - ax, by - ay) || 1, nx = (-(by - ay) / l) * w * 0.5, ny = ((bx - ax) / l) * w * 0.5, mx = ax + (bx - ax) * panza, my = ay + (by - ay) * panza; return [[ax, ay], [mx + nx, my + ny], [bx, by], [mx - nx, my - ny]]; };
/** La estrellita de ocho cortes con que se llena el campo. */
export const estrella = (x: number, y: number, r: number, g = 0): Pt[] => Array.from({ length: 16 }, (_, i): Pt => { const a = (i / 16) * 6.2832 + g, q = i % 2 ? r * 0.26 : r * (i % 4 ? 0.8 : 1); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; });
/** Hoja con punta; `comba` la arquea. */
export const hojita = ([ax, ay]: Pt, [bx, by]: Pt, w: number, comba = 0, gorda = 0.45, k = 6): Pt[] => { const l = Math.hypot(bx - ax, by - ay), cx = (bx - ax) / l, cy = (by - ay) / l, p = Math.log(0.5) / Math.log(gorda), en = (t: number, s: number): Pt => { const v = comba * Math.sin(Math.PI * t) + (s * w * Math.sin(Math.PI * t ** p)) / 2; return [ax + cx * l * t - cy * v, ay + cy * l * t + cx * v]; };
  const T = Array.from({ length: k + 1 }, (_, i) => i / k); return [...T.map((t) => en(t, 1)), ...T.slice(1, -1).reverse().map((t) => en(t, -1))]; };

// ---- el cuerpo redondo
/** Lleva un dibujo plano a la vuelta de la calabaza: `medio(y)` es el radio a esa altura; `cae`, cuánto baja la franja al centro. */
export const vuelta = (cx: number, medio: (y: number) => number, cae: (y: number) => number, giro = 1) => {
  const p = ([x, y]: Pt): Pt => { const t = Math.max(-1.5, Math.min(1.5, (x * giro) / 22)), Y = y + cae(y) * (Math.cos(t) - 1); return [cx + medio(Y) * Math.sin(t), Y]; };
  // los tramos largos se parten antes de darles la vuelta: si no, la cuerda corta la curva de la franja
  const f = (g: readonly Pt[], cierra = true): Pt[] => { const out: Pt[] = []; g.forEach((a, i) => { const b = g[(i + 1) % g.length], k = !cierra && i === g.length - 1 ? 1 : Math.max(1, Math.ceil(Math.abs(b[0] - a[0]) / 3), Math.ceil(Math.abs(b[1] - a[1]) / 4)); for (let j = 0; j < k; j++) out.push(p([a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k])); }); return out; };
  return { p, f,
    /** Letra de pie sobre la franja: sigue la curva sin acostarse. */
    letra: (y0: number) => ([x, y]: Pt): Pt => { const [a, b] = p([x, y0]); return [a, b + y]; },
    /** Franja entera entre dos alturas. */
    franja: (y0: number, y1: number): Pt[] => f([[-33 / giro, y0], [33 / giro, y0], [33 / giro, y1], [-33 / giro, y1]]),
    aro: (y: number): Pt[] => Array.from({ length: 19 }, (_, i) => p([(((i - 9) / 9) * 30.6) / giro, y])),
    zigzag: (y: number, alto: number, paso: number, corre = 0): Pt[] => { const n = Math.ceil(33 / giro / paso) + 1; return Array.from({ length: n * 2 + 1 }, (_, i): Pt => [(i - n) * paso + corre, y + (i % 2 ? alto : 0)]).filter(([x]) => Math.abs(x * giro) <= 33.5).map(p); } };
};

// ---- letras: cada palo es un corte de buril, ancho en las puntas y ceñido al medio
const L: Record<string, [ancho: number, ...Pt[][]]> = {
  H: [0.8, [[0.12, 0], [0.12, 1]], [[0.68, 0], [0.68, 1]], [[0.12, 0.5], [0.68, 0.5]]], A: [0.86, [[0.43, 0], [0.1, 1]], [[0.43, 0], [0.76, 1]], [[0.22, 0.68], [0.64, 0.68]]], N: [0.86, [[0.12, 0], [0.12, 1]], [[0.74, 0], [0.74, 1]], [[0.12, 0], [0.74, 1]]],
  Y: [0.8, [[0.06, 0], [0.4, 0.52]], [[0.74, 0], [0.4, 0.52]], [[0.4, 0.48], [0.4, 1]]],
  U: [0.82], C: [0.78], O: [0.9],
};
const arco = (x: number, y: number, rx: number, ry: number, a: number, b: number, w: (t: number) => number, k = 12): Pt[] => { const at = (t: number, s: number): Pt => { const g = ((a + (b - a) * t) * Math.PI) / 180, q = (s * w(t)) / 2; return [x + Math.cos(g) * (rx + q), y + Math.sin(g) * (ry + q)]; }, T = Array.from({ length: k + 1 }, (_, i) => i / k); return [...T.map((t) => at(t, 1)), ...T.reverse().map((t) => at(t, -1))]; };
export const letras = (s: string, alto: number, aire: number, pon: (p: Pt) => Pt, gordo = 0.235): Pt[][] => {
  const ancho = [...s].reduce((a, c) => a + L[c][0] * alto + aire, -aire), out: Pt[][] = []; let x0 = -ancho / 2;
  for (const c of s) { const [w, ...ps] = L[c], fs: Pt[][] = ps.map(([[ax, ay], [bx, by]]) => { const l = Math.hypot(bx - ax, by - ay), tx = (bx - ax) / l, ty = (by - ay) / l, fino = Math.abs(ty) < 0.2 ? 0.62 : 1, en = (t: number, k: number): Pt => [ax + (bx - ax) * t - ty * k * gordo * fino, ay + (by - ay) * t + tx * k * gordo * fino]; return [en(0, 0.56), en(0.5, 0.4), en(1, 0.56), en(1, -0.56), en(0.5, -0.4), en(0, -0.56)]; });
    if (c === 'O') fs.push(arco(0.45, 0.5, 0.35, 0.4, -90, 270, (t) => gordo * (0.9 + 0.22 * Math.cos(t * 12.566 + 3.14)), 22));
    if (c === 'C') fs.push(arco(0.45, 0.5, 0.35, 0.4, -48, -312, (t) => gordo * (0.88 + 0.26 * (2 * t - 1) ** 2), 14));
    if (c === 'U') { const g = gordo / 2; fs.push([...([[0.12 - g * 1.1, 0], [0.12 - g * 0.85, 0.62]] as Pt[]), ...Array.from({ length: 7 }, (_, i): Pt => { const a = Math.PI - (i / 6) * Math.PI; return [0.41 + Math.cos(a) * (0.29 + g * 0.85), 0.66 + Math.sin(a) * (0.25 + g * 0.936)]; }), [0.7 + g * 0.85, 0.62], [0.7 + g * 1.1, 0], [0.7 - g * 1.1, 0], [0.7 - g * 0.85, 0.62], ...Array.from({ length: 7 }, (_, i): Pt => { const a = (i / 6) * Math.PI; return [0.41 + Math.cos(a) * (0.29 - g * 0.85), 0.63 + Math.sin(a) * (0.28 - g * 0.936)]; }), [0.12 + g * 0.85, 0.62], [0.12 + g * 1.1, 0]]); }
    for (const f of fs) out.push(f.map(([a, b]) => pon([x0 + a * alto, (b - 0.5) * alto]))); x0 += w * alto + aire; }
  return out;
};

/** Perfil de una calabaza por puntos [altura, medio ancho]: la silueta y su radio a cada altura. */
export const perfil = (pts: readonly (readonly [number, number])[]) => {
  const c = contorno(pts.map(([y, r]): Nodo => [r, y]), true, 5), medio = (y: number) => { if (y <= c[0][1]) return c[0][0]; for (let i = 1; i < c.length; i++) if (y <= c[i][1]) { const [a, b] = c[i - 1], [u, v] = c[i]; return a + ((u - a) * (y - b)) / (v - b || 1); } return c[c.length - 1][0]; };
  return { medio, silueta: (cx: number): Pt[] => [...c.map(([r, y]): Pt => [cx + r, y]), ...[...c].reverse().map(([r, y]): Pt => [cx - r, y])] };
};

const solo = (fill: string) => ({ fill });
/** Lo que se repite igual en las piezas de Huancayo para que encajen en cuadrícula: en cada costado, media flor burilada que se completa
 *  con la pieza vecina; abajo, la franja quemada con su raya, el zigzag (un diente cada 2,5 mm) y el nombre a la misma altura; arriba y
 *  abajo, hojitas que pasan de una pieza a la otra. */
export const union = (): Layer[] => {
  const l = pila(), lados = [-25, 25], Y = 6.4;
  const rueda = (f: Pt[], g: number) => lados.flatMap((x) => Array.from({ length: 8 }, (_, i) => mueve(f, x, Y, i * 45 + g)));
  l.pon('Flor de unión, filo', { fill: FUEGO.crema, linea: FUEGO.crema, w: 1.1 }, ...rueda(hojita([0, 0], [4.6, 0], 2.9, 0, 0.62, 7), 22.5));
  l.pon('Flor de unión, pétalos', solo(FUEGO.negro), ...rueda(hojita([0, 0], [4.6, 0], 2.9, 0, 0.62, 7), 22.5));
  l.pon('Flor de unión, cortes', solo(FUEGO.miel), ...rueda(hojita([1.3, 0], [3.9, 0], 1.25, 0, 0.6, 5), 22.5));
  l.pon('Flor de unión, centro', solo(ANILINA.rojo), ...lados.map((x) => disco(x, Y, 0.85, 14)));
  // aparte, para que no se funda con los pétalos, que son del mismo negro
  const z = pila(); z.pon('Zócalo', solo(FUEGO.negro), [[-29, 12.4], [29, 12.4], [29, 29], [-29, 29]]);
  z.pon('Zócalo, raya de buril', { linea: FUEGO.crema, w: 0.6 }, [[-29, 12.4], [29, 12.4]]);
  z.pon('Zócalo, zigzag', { linea: FUEGO.miel, w: 0.55 }, Array.from({ length: 47 }, (_, i): Pt => [-28.75 + i * 1.25, i % 2 ? 15.3 : 14]));
  z.pon('Hojitas de unión', { fill: ANILINA.rojo, linea: FUEGO.crema, w: 0.5 }, ...lados.flatMap((y) => [-6, -3, 0, 3, 6].map((x) => hojita([x, y - 2.2], [x, y + 2.2], 1.9, 0, 0.5, 6))));
  z.pon(NOMBRE, solo(FUEGO.crema), ...letras('HUANCAYO', 4.2, 0.74, ([x, y]) => [x, y + 19]));
  // en su lugar, florcitas talladas y pares de hojas, uno y una
  const b = pila(), xs = [-30, -20, -10, 0, 10, 20, 30];
  b.pon(`${FRANJA}, flores`, solo(FUEGO.crema), ...xs.flatMap((x) => Array.from({ length: 8 }, (_, i) => mueve(hojita([0.7, 0], [2.7, 0], 1.15, 0, 0.6, 5), x, 19.1, i * 45))));
  b.pon(`${FRANJA}, hojas`, solo(FUEGO.miel), ...xs.flatMap((x) => [-1, 1].flatMap((s) => [-1, 1].map((d) => hojita([x + 5 + s * 0.2, 19.1], [x + 5 + s * 1.9, 19.1 + d * 1.5], 1.05, 0, 0.55, 5)))));
  return [...l.capas(), ...z.capas(), ...b.capas().map((x) => ({ ...x, hidden: true }))];
};
/** La foto con marco: la cáscara quemada con una guía de hojitas que sale del medio y baja por los lados. */
export const conFoto = (p: Parte): Made => {
  const marco = pila(), filo = pila(), par = [1, -1].map((d) => hojita([-1.1, 0], [1.2, d * 1.15], 0.95, 0, 0.55, 5));
  marco.pon('Marco, hojitas', solo(FUEGO.miel), ...alrededor(p, 2.9).flatMap(({ x, y, g }) => par.map((h) => mueve(h, x, y, g))));
  filo.pon('Marco, filo', { linea: FUEGO.crema, w: 0.7 }, ...contornoFoto(p, 0.3));
  return { bg: bg({ a: FUEGO.negro }), layers: [...marco.capas(), ...union(), ...filo.capas(), foto(p), ...frase(p, FUEGO.crema, FUEGO.negro)] };
};
/** Solo el título: la ciudad en dos renglones tallados, con el corte rojo por el medio de cada trazo, entre estrellitas del buril. */
export const titulo = (): Made => {
  const l = pila(), r = azar(19);
  // cada renglón se lleva a su caja
  const caja = (s: string, g: number, y0: number, y1: number) => { const todo = letras(s, 1, 0.16, (p) => p), xs = todo.flat().map((p) => p[0]), a = Math.min(...xs), b = Math.max(...xs); return letras(s, 1, 0.16, ([x, y]) => [-17.4 + ((x - a) / (b - a)) * 34.8, y0 + (y + 0.5) * (y1 - y0)], g); };
  const R = [['HUAN', -17, -4.2], ['CAYO', -0.6, 10.2]] as const, letra = (g: number) => R.flatMap(([s, a, b]) => caja(s, g, a, b)), gruesa = letra(0.3), puntos: Pt[] = [];
  for (let i = 0; i < 3000 && puntos.length < 46; i++) { const p: Pt = [r(-24, 24), r(-24, 11)]; if ((Math.abs(p[0]) < 8.6 && p[1] < -21.6) || (Math.abs(p[0]) > 18.6 && p[1] > -0.4) || gruesa.flat().some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 2) || puntos.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 2.6) || (Math.abs(p[0]) < 18.4 && p[1] > -18)) continue; puntos.push(p); }
  l.pon('Estrellitas', solo(FUEGO.miel), ...puntos.map(([x, y], i) => estrella(x, y, i % 3 ? 0.7 : 1, i)));
  l.pon(TITULO, solo(FUEGO.crema), ...gruesa); l.pon(`${TITULO}, corte`, solo(ANILINA.rojo), ...letra(0.07));
  return { bg: bg({ a: FUEGO.negro }), layers: [...l.capas(), ...conTitulo(union())] };
};
