// Trencadís (Barcelona). Por qué esta técnica: Freixa y Salinè («The Starting Point of the Arabic-Andalusi Influence in Gaudí's Ornamental
// Ceramic: The Pavilions Güell (1884-1887)», Manazir Journal 3, Universität Bern, 2021) ponen en los Pabellones Güell de Les Corts el
// momento en que Gaudí empieza a revestir con azulejo roto, hecho de baldosas baratas o recicladas de cocina y de baño, de 13, 15 o 20 cm,
// rotas al azar con una maceta por el revés y puestas a mano, «a puñados», en cemento blando, con juntas a veces de color; y nombran a
// Jujol entre los que lo rodearon (banco del Park Güell, 1911-1914). La Wikipedia en español («Trencadís») dice que lo propuso Gaudí y le
// dio carácter Jujol, con azulejos de desecho de Pujol i Bausis, platos de loza blanca y tazas de café rotos y, en la Pedrera, vidrio de
// botella. Que esto sea la imagen de la ciudad lo estudia la tesis de Teresa Vidal Peig, «El fenomen Barcelona & Gaudí: claus per a
// l'estudi del procés de conformació» (UPC, 2017; leída solo en su resumen de TDX): cómo Gaudí se volvió el reclamo de Barcelona y la
// obra más reconocida del modernismo catalán. En la Casa Batlló, sobre el mortero, van vidrios de colores y unos 330 discos de cerámica
// (Wikipedia en español, «Casa Batlló»). Reglas:
//  1. nada es una mancha: todo color es un trozo roto, de lados rectos y ángulos vivos, y muchos son triángulos. No son celdas: primero se
//     corta la pieza y después se le da un golpe que la parte en dos o en tres (`quiebra`);
//  2. la línea es la junta: mortero claro entre trozo y trozo, y más ancha alrededor de cada figura, que así queda dibujada. No hay raya
//     oscura ni contorno pintado;
//  3. el esmalte es plano: un color por trozo, sin brillo ni sombra; el vidriado solo devuelve la luz (Freixa y Salinè). Cada color trae
//     dos o tres tonos, porque cada azulejo salió distinto del horno. Paleta: blanco de loza, turquesa, verde, verde botella, amarillo,
//     ocre, rojo, granate, rosa, cobalto y marfil;
//  4. algunos trozos son de un plato pintado y traen un filete de otro color en un borde (`pintada`);
//  5. el fondo es un campo de trozos que rodea las figuras con una o dos hileras y luego se reparte como caen;
//  6. un ojo, un disco o un centro es una pieza redonda entera, como los discos de la Casa Batlló, puesta en su anillo de mortero.
// No se pudo confirmar qué platos o tazas exactos se rompieron para cada obra; los colores salen de fotos de la fachada de la Casa Batlló.
import type { Layer } from '../../../botones/model';
import { bg, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { azar, capa, trazo, n, type Pt } from './_dibujo';
import { alrededor, contornoFoto, foto, frase, type Pieza } from './_marco';
import { centro, enPedazos, orilla, type Celda } from './_mullu';
import { dentro, enCapas, type Puesta } from './_negativo';

export { cinta, disco, enCampo, enHileras, enHoja, enPedazos, orilla, siluetaHoja, suave, type Celda, type Curva } from './_mullu';

export const MORTERO = '#e9e2d1';
/** Esmaltes: del tono más usado al menos. */
export const E = {
  blanco: ['#fdfcf6', '#f2f0e6', '#f8f3e6'], marfil: ['#eadcb8', '#f1e6c9', '#e0cfa6'], turquesa: ['#2a9db1', '#3ab2c3', '#1f8799'], celeste: ['#8fd2db', '#a8dfe3', '#7bc4d1'],
  verde: ['#2f9150', '#40a662', '#257a42'], oliva: ['#a6c13c', '#b8cf55', '#93ad30'], botella: ['#155a46', '#1c6a53', '#114c3b'], amarillo: ['#f4c21a', '#f7d24a', '#e8ae0c'],
  ocre: ['#d8862a', '#e59b40', '#c47320'], rojo: ['#d22f2a', '#e2463a', '#b92424'], granate: ['#8d1b2b', '#a32535', '#741624'], rosa: ['#ee93a3', '#f4b0ba', '#e47f92'],
  cobalto: ['#2a4fae', '#3862c4', '#213f94'], gris: ['#8f979a', '#a7adaf', '#7c8487'], perla: ['#cfd3d0', '#dfe1dc', '#c1c6c3'], miga: ['#f1d59c', '#f5dfb0', '#e7c584'],
  tostado: ['#c7853f', '#d69a55', '#b57132'], corteza: ['#86461f', '#9a562a', '#723a18'], negro: ['#1d1b25', '#2a2733', '#15131b'],
} as const;
export type Tonos = readonly string[];
export const ZOCALO = E.botella[0];
/** Lechada de color (Freixa y Salinè: juntas «a veces de color»). Oscura bajo el campo del fondo, la junta clara queda solo alrededor de
 *  las figuras y dentro de ellas: así la forma se lee de lejos sin perder los trozos. En el muro de la Casa Batlló, gris azulada, para que
 *  la loza blanca no se confunda con su propia junta. */
export const LECHADA = { turquesa: '#175f6b', cobalto: '#18275c', muro: '#a9b9b9' } as const;
/** La junta ancha que rodea a todas las figuras juntas: la línea que separa el dibujo del fondo. */
export const HALO = 0.85;

const area = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0) / 2;
/** Todas giran para el mismo lado: donde dos del mismo color se pisan no queda hueco. */
export const derecho = (f: readonly Pt[]): Pt[] => (area(f) < 0 ? [...f].reverse() : [...f]);
const limpia = (f: readonly Pt[]) => f.filter((p, i) => { const z = f[(i + f.length - 1) % f.length]; return Math.hypot(p[0] - z[0], p[1] - z[1]) > 0.05; });
/** La pieza `d` mm más chica por cada lado: lo que se ve de ella entre las juntas. */
export const encoge = (f0: readonly Pt[], d: number): Pt[] | null => {
  const f = derecho(limpia(f0)), k = f.length; if (k < 3) return null;
  const l = f.map((a, i) => { const b = f[(i + 1) % k], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L; return { x: a[0] + nx * d, y: a[1] + ny * d, u: b[0] - a[0], v: b[1] - a[1] }; });
  const g = l.map((b, i): Pt => { const a = l[(i + k - 1) % k], c = a.u * b.v - a.v * b.u; if (Math.abs(c) < 1e-4) return [b.x, b.y]; const t = ((b.x - a.x) * b.v - (b.y - a.y) * b.u) / c; return [a.x + a.u * t, a.y + a.v * t]; });
  const A = area(g), A0 = area(f); return A > 0.06 && A < A0 && g.every((p) => Math.hypot(p[0] - centro(f)[0], p[1] - centro(f)[1]) < Math.sqrt(A0) * 3) ? g : null;
};
/** Parte una pieza convexa con una recta que pasa por `p` con el ángulo `g`. */
const parte = (f: readonly Pt[], p: Pt, g: number): [Pt[], Pt[]] => {
  const dx = Math.cos(g), dy = Math.sin(g), lado = ([x, y]: Pt) => (x - p[0]) * dy - (y - p[1]) * dx, a: Pt[] = [], b: Pt[] = [];
  f.forEach((q, i) => { const r = f[(i + 1) % f.length], A = lado(q), B = lado(r); (A >= 0 ? a : b).push(q); if (A >= 0 !== B >= 0) { const t = A / (A - B), m: Pt = [q[0] + (r[0] - q[0]) * t, q[1] + (r[1] - q[1]) * t]; a.push(m); b.push(m); } });
  return [a, b];
};
/** Ni astilla ni aguja: el trozo tiene cuerpo. */
const macizo = (f: readonly Pt[]) => { const P = f.reduce((s, a, i) => { const b = f[(i + 1) % f.length]; return s + Math.hypot(b[0] - a[0], b[1] - a[1]); }, 0); return Math.abs(area(f)) / (P * P) > 0.036; };
/** El golpe: cada celda más grande que `media` mm² se parte, por una recta cualquiera, hasta quedar en trozos de ese tamaño. */
export const quiebra = (cs: readonly Celda[], media: number, semilla: number): Celda[] => { const r = azar(semilla);
  const rompe = (f: Pt[], hondo: number): Pt[][] => { const A = Math.abs(area(f)); if (A < media * r(0.85, 1.7) || hondo > 3) return [f]; const c = centro(f), e = Math.sqrt(A) * 0.22;
    for (let t = 0; t < 6; t++) { const [a, b] = parte(f, [c[0] + r(-e, e), c[1] + r(-e, e)], r(0, Math.PI)); if (a.length > 2 && b.length > 2 && Math.min(Math.abs(area(a)), Math.abs(area(b))) > A * 0.3 && macizo(a) && macizo(b)) return [...rompe(a, hondo + 1), ...rompe(b, hondo + 1)]; }
    return [f]; };
  return cs.flatMap((c) => rompe([...c.f], 0).map((f) => ({ ...c, f }))); };
/** Recorta `f` (cualquier forma) a una pieza convexa `q`. */
const corta = (f: readonly Pt[], q: readonly Pt[]): Pt[] => { const s = area(q) < 0 ? -1 : 1; let p = [...f];
  for (let i = 0; i < q.length && p.length; i++) { const [ax, ay] = q[i], [bx, by] = q[(i + 1) % q.length], lado = ([x, y]: Pt) => s * ((bx - ax) * (y - ay) - (by - ay) * (x - ax)), o: Pt[] = [];
    for (let j = 0; j < p.length; j++) { const a = p[j], b = p[(j + 1) % p.length], A = lado(a), B = lado(b); if (A >= 0) o.push(a); if (A >= 0 !== B >= 0) { const t = A / (A - B); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } p = o; }
  return p; };
/** El filete de un plato: lo que queda de la pieza a `w` mm de su lado más largo. */
const filete = (f: readonly Pt[], w: number): Pt[] | null => { let i = 0, L = 0; f.forEach((a, j) => { const b = f[(j + 1) % f.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > L) { L = l; i = j; } });
  const a = f[i], b = f[(i + 1) % f.length], c = centro(f), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, s = (c[0] - a[0]) * nx + (c[1] - a[1]) * ny > 0 ? 1 : -1, [x, y] = [a[0] + nx * s * w, a[1] + ny * s * w];
  const [p, q] = parte(f, [x, y], Math.atan2(b[1] - a[1], b[0] - a[0])), lado = (g: Pt[]) => g.some((z) => z === a || z === b); const o = lado(p) ? p : q; return o.length > 2 && Math.abs(area(o)) > 0.12 ? o : null; };

/** Tira de trozos a lo largo de un trazo (letras, tallos, aristas): `w` de ancho, partida cada `paso` mm con cortes sesgados y `aire` de junta. */
export const tira = (pts: readonly Pt[], w: number, paso: number, semilla: number, aire = 0.32, cerrada = false): Pt[][] => {
  const r = azar(semilla), P = cerrada ? [...pts, pts[0]] : pts, k = P.length, h = w / 2;
  const normal = (a: Pt, b: Pt): Pt => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
  const lados = P.map((p, i): [Pt, Pt] => { const a = i ? normal(P[i - 1], p) : cerrada ? normal(P[k - 2], p) : null, b = i < k - 1 ? normal(p, P[i + 1]) : cerrada ? normal(P[0], P[1]) : null, m = a && b ? [a[0] + b[0], a[1] + b[1]] : (a ?? b)!, l = Math.hypot(m[0], m[1]) || 1, u: Pt = [m[0] / l, m[1] / l], c = Math.min(1.7, 1 / Math.max(0.3, u[0] * (a ?? b)![0] + u[1] * (a ?? b)![1]));
    return [[p[0] + u[0] * h * c, p[1] + u[1] * h * c], [p[0] - u[0] * h * c, p[1] - u[1] * h * c]]; });
  const en = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  return P.slice(1).flatMap((q, i) => { const l = Math.hypot(q[0] - P[i][0], q[1] - P[i][1]), m = Math.max(1, Math.round(l / paso)), g = aire / 2 / l, [L0, R0] = lados[i], [L1, R1] = lados[i + 1];
    const cortes = Array.from({ length: m - 1 }, (_, j) => { const t = (j + 1) / m + r(-0.12, 0.12) / m, s = r(-0.3, 0.3) * Math.min(1, w / l); return [t + s, t - s]; });
    const ts: [number, number][] = [[i || cerrada ? g : 0, i || cerrada ? g : 0], ...cortes.flatMap(([a, b]): [number, number][] => [[a - g, b - g], [a + g, b + g]]), [i < k - 2 || cerrada ? 1 - g : 1, i < k - 2 || cerrada ? 1 - g : 1]];
    return Array.from({ length: m }, (_, j) => derecho([en(L0, L1, ts[2 * j][0]), en(L0, L1, ts[2 * j + 1][0]), en(R0, R1, ts[2 * j + 1][1]), en(R0, R1, ts[2 * j][1])])); }); };

/** Puntos cada `paso` mm a lo largo de un contorno: cada tramo será un trozo de la tira. */
export const reparte = (f: readonly Pt[], paso: number, cerrada = true): Pt[] => { const P = cerrada ? [...f, f[0]] : [...f], s = [0]; for (let i = 1; i < P.length; i++) s.push(s[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const L = s[s.length - 1], k = Math.max(cerrada ? 3 : 1, Math.round(L / paso)); let i = 0;
  return Array.from({ length: cerrada ? k : k + 1 }, (_, j): Pt => { const d = (L * j) / k; while (i < P.length - 2 && s[i + 1] < d) i++; const t = (d - s[i]) / (s[i + 1] - s[i] || 1); return [P[i][0] + (P[i + 1][0] - P[i][0]) * t, P[i][1] + (P[i + 1][1] - P[i][1]) * t]; }); };
/** Un disco entero, pieza redonda. */
export const redonda = (x: number, y: number, rx: number, ry = rx, k = 16, giro = 0): Pt[] => Array.from({ length: k }, (_, i): Pt => { const t = (i / k) * Math.PI * 2, a = Math.cos(t) * rx, b = Math.sin(t) * ry; return [x + a * Math.cos(giro) - b * Math.sin(giro), y + a * Math.sin(giro) + b * Math.cos(giro)]; });
/** Corona entre dos radios partida en `k` trozos desparejos; `golpe` parte algunos más. */
export const corona = (x: number, y: number, r0: number, r1: number, k: number, semilla: number, giro = 0, ry = 1): Pt[][] => { const r = azar(semilla), as = Array.from({ length: k + 1 }, (_, i) => giro + ((i + (i % k ? r(-0.22, 0.22) : 0)) / k) * Math.PI * 2);
  return as.slice(1).map((b, i) => { const a = as[i], m = Math.max(2, Math.round(((b - a) * r1) / 1.7)), arco = (q: number, s: number) => Array.from({ length: m + 1 }, (_, j): Pt => { const t = a + ((b - a) * j) / m; return [x + Math.cos(t) * q, y + Math.sin(t) * q * ry]; }), d = r(-0.15, 0.15);
    return derecho([...arco(r0 + d, 0), ...arco(r1, 0).reverse()]); }); };

/** `k` encoge el dibujo hacia su piso `y0`, que queda a la altura `piso`, y `dx` lo corre. `libre()`/`encaja()`: lo que va entre ellos ya
 *  está en su medida final (el fondo, que rodea las figuras y los motivos de unión). */
export const obra = (semilla: number, k = 1, y0 = 0, piso = y0, dx = 0, junta = 0.42) => {
  const mide = (f: readonly Pt[]) => f.map(([x, y]): Pt => [x * k + dx, (y - y0) * k + piso]); let suelto = false, nivel = '', orden = 0;
  const r = azar(semilla), ps: Puesta[] = [], pon = (f: readonly Pt[], color: string, name: string, o = orden) => ps.push({ m: [derecho(suelto ? f : mide(f))], color, name, orden: o });
  const m = {
    mide, libre: () => { suelto = true; return m; }, encaja: () => { suelto = false; return m; },
    /** Empieza una capa de trozos encima de lo anterior. */
    nivel: (name: string) => { nivel = name; orden++; return m; },
    /** La junta ancha que rodea una figura: su silueta crecida `d` mm, en mortero. Es la línea del dibujo. */
    junta: (name: string, fs: readonly (readonly Pt[])[], d = 0.45, color = MORTERO) => { orden++; for (const f of fs) pon(d ? orilla(f, d) : f, color, name); return m; },
    /** Asienta trozos. `tonos`: un esmalte, o una función que lo elige por la celda. `figura`: se recortan a esa forma. `tapa`: no se ponen
     *  los que quedarían debajo. `rompe`: tamaño de trozo, en mm², al que se quiebran. `pintada`: cuántos traen filete, y de qué. */
    pega: (cs: readonly Celda[], tonos: Tonos | ((c: Celda, z: () => number) => Tonos | null), o: { figura?: readonly Pt[]; tapa?: readonly (readonly Pt[])[]; rompe?: number; junta?: number; pintada?: readonly [number, Tonos] } = {}) => {
      const j = (o.junta ?? junta) / 2, todas = o.rompe ? quiebra(cs, o.rompe, semilla + orden) : cs, filetes: [Pt[], string][] = [];
      for (const c of todas) { const t = typeof tonos === 'function' ? tonos(c, () => r()) : tonos, z = r(); if (!t) continue; let f = encoge(c.f, j); if (!f) continue;
        if (o.figura) { f = corta(o.figura, f); if (f.length < 3 || Math.abs(area(f)) < 0.14) continue; }
        const fin = suelto ? f : mide(f); if (fin.every(([x, y]) => Math.abs(x) > 28.2 || y < -28.2 || y > 12.6) || o.tapa?.some((s) => f!.every((p) => dentro(p, s)))) continue;
        const color = t[z < 0.55 ? 0 : z < 0.85 ? 1 % t.length : 2 % t.length]; pon(f, color, `${nivel}, ${material(color)}`);
        if (o.pintada && r() < o.pintada[0]) { const g = filete(f, r(0.42, 0.6)), c2 = o.pintada[1][Math.floor(r() * o.pintada[1].length)]; if (g && c2 !== color) filetes.push([g, c2]); } }
      // los filetes, encima de todos los trozos
      if (filetes.length) { orden++; for (const [g, c2] of filetes) pon(g, c2, `${nivel}, filete ${material(c2)}`); }
      return m; },
    /** Piezas ya cortadas (discos, pétalos, una tira): cada una con su junta. */
    suelta: (fs: readonly (readonly Pt[])[], tonos: Tonos, d = junta / 2) => { fs.forEach((f, i) => { const g = d ? encoge(f, d) : derecho(f); if (g) pon(g, tonos[i % tonos.length], `${nivel}, ${material(tonos[i % tonos.length])}`); }); return m; },
    /** Lo que quedó entero debajo de una junta ancha no se guarda. */
    capas: () => { const camas = ps.filter((p) => p.color === MORTERO), tapada = (p: Puesta) => { const f = p.m[0], c = centro(f), e = camas.filter((q) => q.orden > p.orden); return e.length > 0 && [c, ...f, ...f.map(([x, y]): Pt => [(x + c[0]) / 2, (y + c[1]) / 2])].every((q) => e.some((k) => dentro(q, k.m[0]))); };
      return enCapas(ps.filter((p) => p.color === MORTERO || !tapada(p)), 0.045); },
  };
  return m;
};
const material = (c: string) => Object.entries(E).find(([, v]) => (v as readonly string[]).includes(c))?.[0] ?? (c === MORTERO ? 'mortero' : 'trozo');

// ---- letras: cada una, trazos que se parten en trozos
const h = 0.105;
const LETRA: Record<string, { w: number; t: Pt[][]; cerrada?: true }> = {
  B: { w: 0.64, t: [[[-0.215, -0.5], [-0.215, 0.5]], [[-0.11, -0.395], [0.07, -0.395], [0.165, -0.3], [0.165, -0.1], [0.07, -0.005], [-0.11, -0.005]], [[0.06, -0.005], [0.215, 0.11], [0.215, 0.3], [0.11, 0.395], [-0.11, 0.395]]] },
  A: { w: 0.7, t: [[[-0.3, 0.5], [-0.09, -0.395], [0.09, -0.395], [0.3, 0.5]], [[-0.16, 0.13], [0.16, 0.13]]] },
  R: { w: 0.64, t: [[[-0.215, -0.5], [-0.215, 0.5]], [[-0.11, -0.395], [0.08, -0.395], [0.185, -0.3], [0.185, -0.11], [0.08, -0.01], [-0.11, -0.01]], [[0.03, 0.05], [0.25, 0.5]]] },
  C: { w: 0.62, t: [[[0.31, -0.37], [0.2, -0.395], [-0.09, -0.395], [-0.205, -0.28], [-0.205, 0.28], [-0.09, 0.395], [0.2, 0.395], [0.31, 0.37]]] },
  E: { w: 0.56, t: [[[-0.175, -0.5], [-0.175, 0.5]], [[-0.07, -0.395], [0.28, -0.395]], [[-0.07, 0], [0.2, 0]], [[-0.07, 0.395], [0.28, 0.395]]] },
  L: { w: 0.52, t: [[[-0.155, -0.5], [-0.155, 0.395], [0.26, 0.395]]] },
  O: { w: 0.7, t: [[[-0.1, -0.395], [0.1, -0.395], [0.245, -0.25], [0.245, 0.25], [0.1, 0.395], [-0.1, 0.395], [-0.245, 0.25], [-0.245, -0.25]]], cerrada: true },
  N: { w: 0.68, t: [[[-0.235, 0.5], [-0.235, -0.5]], [[-0.15, -0.43], [0.15, 0.43]], [[0.235, -0.5], [0.235, 0.5]]] },
};
/** La palabra, centrada en `y`, de `alto` mm: los trozos de cada letra. */
export const palabra = (t: string, y: number, alto: number, semilla: number, aire = 0.16, junta = 0.3): Pt[][] => { const cs = [...t]; let x = -(cs.reduce((s, c) => s + LETRA[c].w, 0) + aire * (cs.length - 1)) / 2;
  return cs.flatMap((c, i) => { const l = LETRA[c], cx = x + l.w / 2; x += l.w + aire; return l.t.flatMap((s, j) => tira(s.map(([a, b]): Pt => [(cx + a) * alto, y + b * alto]), 2 * h * alto, alto * 0.34, semilla + i * 7 + j, junta, l.cerrada)); }); };

// ---- lo que encaja
/** Va suelto, capa por capa, para que cada una conserve su nombre. */
const suelta = (name: string, color: string, fs: readonly (readonly Pt[])[]): Layer[] => enCapas([{ m: fs.map(derecho), color, name, orden: 1 }]);
const corre = (fs: readonly (readonly Pt[])[], x: number, y: number) => fs.map((f) => f.map(([a, b]): Pt => [a + x, b + y]));
const LADOS = [-25, 25], Y = 3;
const parteTodo = (fs: readonly Pt[][], j: number) => fs.map((f) => encoge(f, j)).filter((f): f is Pt[] => !!f);
// el plato roto de los costados: ala verde partida en nueve, fondo de loza en seis cuñas y un disco ocre al centro
const ALA = parteTodo(corona(0, 0, 4.05, 5.45, 9, 3, 0.2), 0.19), FONDO = parteTodo(corona(0, 0, 1.55, 4.05, 6, 4, 0.6).flatMap((f, i) => (i % 2 ? quiebra([{ f, u: 0, v: 0, i, j: 0 }], 2.6, 40 + i).map((c) => c.f) : [f])), 0.19), OMBLIGO = [redonda(0, 0, 1.3)];
// arriba y abajo, un óvalo de cerámica roja partido a golpes, con un disco amarillo
const OVALO = (() => { const o = redonda(0, 0, 6.25, 2.75, 28), xs = [-6.4, -3.6, -1.6, 1.6, 3.7, 6.4], g = [0.3, -0.25, 0.2, -0.3]; return parteTodo(xs.slice(1).map((b, i) => corta(o, derecho([[xs[i] + (i ? g[i - 1] : 0), -3], [b + (i < 4 ? g[i] : 0), -3], [b - (i < 4 ? g[i] : 0), 3], [xs[i] - (i ? g[i - 1] : 0), 3]]))).flatMap((f, i) => (i === 2 ? [] : [f])), 0.17); })();
/** Lo que ocupan los motivos de unión: el fondo de cada pieza los rodea, como a cualquier otra figura. */
export const UNION: readonly (readonly Pt[])[] = [...LADOS.map((x) => redonda(x, Y, 6.15, 6.15, 24)), redonda(0, -25, 6.95, 3.45, 24)];
const ZOC = 12.4;
/** Lo que se repite igual en las piezas de Barcelona para que encajen en cuadrícula: en cada costado, medio plato roto, con su anillo de
 *  mortero; arriba y abajo, medio óvalo de trozos rojos; abajo, el zócalo de esmalte verde botella con su filo de trozos (doce cada 50 mm) y
 *  el nombre en trozos de loza blanca. */
export const union = (): Layer[] => {
  const en = (fs: readonly Pt[][]) => LADOS.flatMap((x) => corre(fs, x, Y)), arribaAbajo = (fs: readonly Pt[][]) => [-25, 25].flatMap((y) => corre(fs, 0, y));
  // el filo: doce trozos cada 50 mm, del mismo golpe en todas; se repite a los lados para el sangrado
  const r = azar(77), filo = Array.from({ length: 12 }, (_, i) => { const x0 = -25 + i * (50 / 12), x1 = x0 + 50 / 12, a = r(-0.5, 0.5), b = r(-0.5, 0.5), q: Pt[] = [[x0 + 0.17, ZOC + 0.25], [x1 - 0.17, ZOC + 0.25], [x1 - 0.17 + b * 0.3, ZOC + 1.85], [x0 + 0.17 + a * 0.3, ZOC + 1.85]]; return i % 3 === 1 ? parte(q, [(x0 + x1) / 2 + a, ZOC + 1.05], 1.1 + b).map((f) => encoge(f, 0.13)!).filter(Boolean) : [q]; });
  const tono = (i: number) => (i % 3 === 0 ? 0 : i % 3 === 1 ? 1 : 2), filos = (t: number) => [-50, 0, 50].flatMap((d) => filo.flatMap((fs, i) => (tono(i) === t ? corre(fs, d, 0) : []))).filter((f) => f.some(([x]) => Math.abs(x) < 29.5));
  const letras = palabra('BARCELONA', 18.15, 4.3, 5), discos = Array.from({ length: 10 }, (_, i) => -25 - 3.125 + i * 6.25).map((x, i) => ({ x, i: (i + 7) % 4 })), disco = (x: number, i: number) => parte(redonda(x, 18.2, 2.35, 2.35, 18), [x + 0.3 * ((i % 3) - 1), 18.2], 0.6 + i * 0.7).map((f) => encoge(f, 0.15)!).filter(Boolean);
  return [
    ...suelta('Plato de unión, mortero', MORTERO, en([redonda(0, 0, 6.15, 6.15, 32)])), ...suelta('Plato de unión, ala', E.verde[0], en(ALA)), ...suelta('Plato de unión, loza', E.blanco[0], en(FONDO)), ...suelta('Plato de unión, centro', E.ocre[0], en(OMBLIGO)),
    capa('Zócalo', ZOCALO, 'M-29 12.4H29V29H-29z'), ...suelta('Zócalo, filo', E.amarillo[0], filos(0)), ...suelta('Zócalo, filo turquesa', E.turquesa[1], filos(1)), ...suelta('Zócalo, filo blanco', E.blanco[0], filos(2)),
    ...suelta('Óvalo de unión, mortero', MORTERO, arribaAbajo([redonda(0, 0, 6.95, 3.45, 32)])), ...suelta('Óvalo de unión, rojo', E.rojo[0], arribaAbajo(OVALO)), ...suelta('Óvalo de unión, disco', E.amarillo[0], arribaAbajo([redonda(0, 0, 1.25, 1.25, 14)])),
    ...suelta(NOMBRE, E.blanco[0], letras.filter((_, i) => i % 5 !== 2)), ...suelta(`${NOMBRE}, otro tono`, E.marfil[1], letras.filter((_, i) => i % 5 === 2)),
    // en su lugar, discos de cerámica como los de la Casa Batlló, ocho por pieza: el corte pasa entre dos
    ...[...suelta(FRANJA, E.ocre[0], discos.filter((d) => d.i === 0).flatMap((d) => disco(d.x, d.i))), ...suelta(`${FRANJA}, blanco`, E.blanco[0], discos.filter((d) => d.i % 2).flatMap((d) => disco(d.x, d.i))), ...suelta(`${FRANJA}, turquesa`, E.turquesa[0], discos.filter((d) => d.i === 2).flatMap((d) => disco(d.x, d.i)))].map((l) => ({ ...l, hidden: true })),
  ];
};
const linea = (f: readonly Pt[]) => `M${f.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}`;
/** La foto con marco: una vuelta de trozos rotos de cuatro esmaltes, ninguno igual al de al lado. */
export const conFoto = (p: Pieza): Made => {
  const r = azar(9), j = () => r(-0.22, 0.22), tonos = [E.verde[0], E.blanco[0], E.ocre[0], E.turquesa[0]];
  const trozos = alrededor(p, 2.7).flatMap(({ x, y, g, esquina }, i) => { const [a, b] = esquina ? [1.25, 1.25] : g === 90 ? [1.05, 1.1] : [1.1, 1.05], cx = esquina ? Math.sign(x) * (Math.abs(x) + 0.5) : x, cy = esquina ? y - 0.5 : y, q: Pt[] = [[cx - a + j(), cy - b + j()], [cx + a + j(), cy - b + j()], [cx + a + j(), cy + b + j()], [cx - a + j(), cy + b + j()]], t = (i * 3 + (i % 2)) % 4;
    return (i % 4 === 2 ? parte(q, [cx + j(), cy + j()], r(0, 3)).map((f) => encoge(f, 0.12)).filter((f): f is Pt[] => !!f) : [q]).map((f) => ({ f, t, x, y, esquina: !!esquina })); });
  const libres = trozos.filter((a) => a.esquina || !trozos.some((b) => b.esquina && Math.abs(a.x - b.x) < 2.1 && Math.abs(a.y - b.y) < 2.1));
  return { bg: bg({ a: MORTERO }), layers: [...tonos.flatMap((c, t) => suelta(`Marco, ${['verde', 'loza', 'ocre', 'turquesa'][t]}`, c, libres.filter((q) => q.t === t).map((q) => q.f))), ...union(), trazo('Marco, filo', ZOCALO, 0.6, ...contornoFoto(p, 0.3).map(linea)), foto(p), ...frase(p, E.blanco[0], ZOCALO)] };
};
/** Solo el título: BARCE y LONA en trozos grandes, rojos y amarillos, sobre un campo turquesa. */
export const titulo = (): Made => {
  const m = obra(61), a = palabra('BARCE', -10, 9.4, 11, 0.2, 0.42), b = palabra('LONA', 4.6, 9.4, 12, 0.2, 0.42);
  m.libre().nivel('Fondo').pega(enPedazos(-27, -27, 27, 12.6, 4.4, 12, UNION), (_, z) => (z() < 0.7 ? E.turquesa.slice(0, 1) : E.turquesa.slice(2, 3)), { rompe: 9 }).junta('Junta de las letras', [...a, ...b], 0.7).encaja();
  return { bg: bg({ a: LECHADA.turquesa }), layers: [...m.capas(), ...suelta(TITULO, E.rojo[0], a), ...suelta(`${TITULO}, segundo renglón`, E.amarillo[0], b), ...conTitulo(union())] };
};
