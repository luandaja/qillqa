// Chachapoyas: la piedra y la pintura de los chachapoya. Dos oficios en la misma pieza:
//  1. MURO. Kuélap es de caliza cortada, puesta en hiladas y asentada con barro; nada se talla en bulto: la figura aparece porque las
//     lajas cambian de rumbo o de color. Aquí todo cuerpo se arma igual: se tiende por hiladas que siguen la forma y la junta de barro oscuro
//     es la única línea. No hay bisel, sombra caída ni contorno dibujado;
//  2. FRISO. Las casas redondas llevan bajo la cornisa una faja rehundida de rombo, zigzag o greca, hecha con lajas puestas de canto: el dibujo es la piedra y el
//     fondo, el hueco. Schjellerup halló rombo en el norte y greca en el sur del territorio. Qué querían decir se discute (ojo de felino, serpiente, agua): no se afirma;
//  3. PINTURA. Los sarcófagos de Karajía van con trazos en dos rojos sobre engobe blanco, encima de una arcilla amarillenta (Kauffmann Doig, Lex 14, 2014):
//     de ahí salen el fondo liso de enlucido y los rojos;
//  4. colores de cantera y de tierra: caliza ocre, caliza gris, engobe, dos rojos y el musgo que cubre los muros.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { bg, drawing, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { foto, frase, type Pieza } from './_marco';
import { CAJA, escribe } from './_azulejo';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';

export const P = {
  barro: '#2c211c', enlucido: '#f1e4c8', rojo: '#a5372a', hondo: '#6d231f',
  ocre: ['#dfae5e', '#d09a4a', '#e9c27c', '#c18a3e'], crema: ['#f1e2c0', '#e6d2a8', '#f7ecd3'], gris: ['#b3ab97', '#9d9583', '#c6bfac'], rojos: ['#a5372a', '#b94a35', '#8f2d25'],
  azul: ['#4a6c95', '#3b5880', '#5b80aa'], verdeagua: ['#3f8f86', '#2f776f', '#55a79b'], musgo: ['#73823f', '#5f6d33', '#879650'], violeta: ['#b0407c', '#97326a', '#c45791'], vino: ['#6e1d45', '#822a55'], paja: ['#a9753a', '#94632f', '#bb8848'], amarillo: ['#efb92f', '#e0a41f', '#f6cb55'],
} as const;

const area = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0) / 2;
const derecho = (f: readonly Pt[]) => area(f) < 0 ? [...f].reverse() : [...f];
export const lleva = (pts: readonly Nodo[], x: number, y: number, g = 0, s = 1, espejo = false): Nodo[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return pts.map(([u0, v, e]): Nodo => { const u = espejo ? -u0 : u0, X = x + u * c - v * q, Y = y + u * q + v * c; return e ? [X, Y, 1] : [X, Y]; }); };
export const caja = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const curva = (pts: readonly Nodo[], fino = 5) => derecho(contorno(pts, false, fino));
/** Lo que de `f` cae dentro de la laja `q` (convexa). */
const corta = (f: readonly Pt[], q: readonly Pt[]): Pt[] => { let out = [...f]; const c = derecho(q);
  for (let i = 0; i < c.length && out.length; i++) { const [a, b] = c[i], [u, v] = c[(i + 1) % c.length], lado = ([x, y]: Pt) => (u - a) * (y - b) - (v - b) * (x - a), en = out; out = [];
    en.forEach((p, j) => { const r = en[(j + 1) % en.length], s = lado(p), t = lado(r); if (s >= 0) out.push(p); if ((s > 0 && t < 0) || (s < 0 && t > 0)) { const k = s / (s - t); out.push([p[0] + (r[0] - p[0]) * k, p[1] + (r[1] - p[1]) * k]); } }); }
  return out; };

export type Hiladas = { tonos: readonly string[]; /** Giro de las hiladas, en grados. */ giro?: number; alto?: readonly [number, number]; largo?: readonly [number, number]; junta?: number;
  /** Lleva (a lo largo, a través) al dibujo: para muros curvos, plumas y pétalos. */ mapa?: (u: number, v: number) => Pt; /** Tramo que se recorre con `mapa`. */ u?: readonly [number, number]; v?: readonly [number, number]; filo?: number; base?: string; /** Cuánto se descuadra cada laja (en las unidades del mapa). */ tiembla?: number };

export const cantera = (semilla: number) => {
  const r = azar(semilla), capas: Layer[] = [], usados = new Map<string, number>(); let pon = (p: Pt): Pt => p;
  const echa = (name: string, fill: string, fs: readonly (readonly Pt[])[], filo = 0) => {
    const sale = (d: string) => { const k = (usados.get(name) ?? 0) + 1; usados.set(name, k); capas.push(drawing(d, [CAJA, CAJA], { name: k > 1 ? `${name} ${k}` : name, w: 56, h: 56, fill, ...(filo ? { stroke: filo, strokeColor: fill } : {}) } as Partial<ShapeLayer>)); };
    let d = ''; for (const s of escribe(fs.filter((f) => f.length > 2).map((f) => derecho(f.map(pon))), 0.03)) { if (d.length + s.length > 7700) { sale(d); d = ''; } d += s; } if (d) sale(d);
  };
  const reparte = (name: string, tonos: readonly string[], fs: readonly (readonly Pt[])[]) => { const g = tonos.map((): (readonly Pt[])[] => []); fs.forEach((f) => g[Math.min(tonos.length - 1, Math.floor(r(0, 0.999) * tonos.length))].push(f)); g.forEach((x, i) => x.length && echa(i ? `${name}, tono ${i + 1}` : name, tonos[i], x)); };
  const l = {
    capas, echa, r, reparte,
    /** Encoge (`s` a lo ancho, `sy` a lo alto) y corre todo lo que se arme después. */
    acomoda: (s: number, dx: number, dy: number, sy = s) => { pon = ([x, y]) => [x * s + dx, y * sy + dy]; return l; },
    /** Arma figuras con lajas en hiladas. Todas las del grupo van con los mismos tonos. */
    arma: (name: string, figs: readonly (readonly Pt[])[], o: Hiladas | ((i: number) => Hiladas)) => {
      const opc = (i: number) => (typeof o === 'function' ? o(i) : o), o0 = opc(0), todas: Pt[][] = [];
      echa(`${name}, barro`, o0.base ?? P.barro, figs, o0.filo ?? 0.7);
      figs.forEach((f, i) => { const { giro = 0, alto = [1.3, 1.9], largo = [2.6, 4.6], junta = 0.26, mapa, u, v, tiembla = 0.07 } = opc(i), xs = f.map((p) => p[0]), ys = f.map((p) => p[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, R = Math.max(...f.map(([x, y]) => Math.hypot(x - cx, y - cy))) + 1;
        const a = (giro * Math.PI) / 180, M = mapa ?? ((p: number, q: number): Pt => [cx + p * Math.cos(a) - q * Math.sin(a), cy + p * Math.sin(a) + q * Math.cos(a)]), [u0, u1] = u ?? [-R, R], [v0, v1] = v ?? [-R, R], j = junta / 2;
        for (let y = v0; y < v1;) { const h = Math.min(r(...alto), v1 - y < alto[0] * 1.4 ? v1 - y : 99); for (let x = u0 - r(0, largo[0]); x < u1;) { const w = r(...largo), t = () => r(-tiembla, tiembla); const q = [M(x + j + t(), y + j + t()), M(x + w - j + t(), y + j + t()), M(x + w - j + t(), y + h - j + t()), M(x + j + t(), y + h - j + t())], c = corta(f, q); if (c.length > 2 && Math.abs(area(c)) > 0.12) todas.push(c); x += w; } y += h; } });
      reparte(name, o0.tonos, todas); return l;
    },
    /** Hilada de lajas sueltas entre dos líneas: cornisas, plumas, tallos. `eje` da el centro y `ancho`, el medio ancho. */
    hilera: (name: string, ejes: readonly { eje: readonly Nodo[]; ancho: (t: number) => number; paso: number }[], tonos: readonly string[], junta = 0.2, filo = 0.6, base: string = P.barro) => {
      const bases: Pt[][] = [], ps: Pt[][] = [];
      for (const { eje, ancho, paso } of ejes) { const c = contorno(eje, true, 8), s = [0]; for (let i = 1; i < c.length; i++) s.push(s[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])); const L = s[s.length - 1];
        const en = (d: number, k: number): Pt => { const D = Math.max(0, Math.min(L, d)); let i = 1; while (i < s.length - 1 && s[i] < D) i++; const t = (D - s[i - 1]) / (s[i] - s[i - 1] || 1), [a, b] = c[i - 1], [p, q] = c[i], m = Math.hypot(p - a, q - b) || 1, w = ancho(D / L) * k; return [a + (p - a) * t - ((q - b) / m) * w, b + (q - b) * t + ((p - a) / m) * w]; };
        const K = 26; bases.push([...Array.from({ length: K + 1 }, (_, i) => en((L * i) / K, 1)), ...Array.from({ length: K + 1 }, (_, i) => en(L - (L * i) / K, -1))]);
        for (let d = 0; d < L - 0.05;) { const w = Math.min(paso * r(0.8, 1.25), L - d), e = L - d - w < paso * 0.4 ? L - d : w; ps.push([en(d + junta / 2, 1), en(d + e / 2, 1), en(d + e - junta / 2, 1), en(d + e - junta / 2, -1), en(d + e / 2, -1), en(d + junta / 2, -1)]); d += e; } }
      echa(`${name}, barro`, base, bases, filo); reparte(name, tonos, ps); return l;
    },
    /** Friso de rombos: cuatro brazos de lajas de canto alrededor de una piedra. `M` lo dobla con el muro. */
    rombos: (name: string, x0: number, x1: number, y0: number, y1: number, k: number, o: { brazo: readonly string[]; ojo: string; hueco?: string; M?: (x: number, y: number) => Pt; grueso?: number; /** Dos lajas de otro color en las esquinas que quedan entre rombo y rombo. */ relleno?: readonly string[] }) => {
      const { M = (x: number, y: number): Pt => [x, y], grueso = 0.3 } = o, w = (x1 - x0) / k, cy = (y0 + y1) / 2, h = (y1 - y0) / 2 - 0.15, br: Pt[][] = [], ojos: Pt[][] = [];
      echa(`${name}, hueco`, o.hueco ?? P.barro, [[...Array.from({ length: 13 }, (_, i) => M(x0 + ((x1 - x0) * i) / 12, y0)), ...Array.from({ length: 13 }, (_, i) => M(x1 - ((x1 - x0) * i) / 12, y1))]], 0.2);
      for (let i = 0; i < k; i++) { const cx = x0 + (i + 0.5) * w, a = w * 0.485, g = 1 - grueso;
        for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) for (const [t0, t1] of [[0.02, 0.5], [0.55, 0.98]]) { const e = (t: number, s: number): Pt => M(cx + sx * a * s * (1 - t), cy + sy * h * s * t); br.push([e(t0, 1), e(t1, 1), e(t1, g), e(t0, g)]); }
        ojos.push([[0, -1], [1, 0], [0, 1], [-1, 0]].map(([u, v]) => M(cx + u * a * (g - 0.28), cy + v * h * (g - 0.28)))); }
      if (o.relleno) { const t: Pt[][] = []; for (let i = 0; i <= k; i++) for (const s of [1, -1]) { const x = x0 + i * w, b = cy + s * (h + 0.1), q = w * 0.27; t.push([M(Math.max(x0, x - q), b), M(Math.min(x1, x + q), b), M(x, cy + s * h * 0.46)]); } reparte(`${name}, lajas de relleno`, o.relleno, t); }
      reparte(name, o.brazo, br); echa(`${name}, piedra del medio`, o.ojo, ojos); return l;
    },
    /** Letras de lajas puestas de canto: la A es medio rombo y la O, el rombo entero. `ancho` estira el renglón; `laja`, el largo en que se parte cada palo. */
    letras: (capa: string, palabra: string, y: number, alto: number, tonos: readonly string[], ojo: string, { g = alto * 0.2, aire = 0.2, ancho = 0, laja = 99, barro = 0 } = {}) => {
      type S = readonly [number, number, number, number];
      const L: Record<string, [w: number, ...S[]]> = {
        C: [0.6, [0.1, 0.08, 0.6, 0.08], [0.1, 0.2, 0.1, 0.8], [0.1, 0.92, 0.6, 0.92]], H: [0.66, [0.1, 0, 0.1, 1], [0.56, 0, 0.56, 1], [0.22, 0.5, 0.44, 0.5]],
        A: [0.74, [0.09, 1, 0.34, 0.02], [0.65, 1, 0.4, 0.02], [0.28, 0.7, 0.46, 0.7]], P: [0.62, [0.1, 0, 0.1, 1], [0.22, 0.09, 0.54, 0.09], [0.54, 0.2, 0.54, 0.46], [0.54, 0.57, 0.22, 0.57]],
        O: [0.84, [0.38, 0.06, 0.08, 0.46], [0.46, 0.06, 0.76, 0.46], [0.08, 0.54, 0.38, 0.94], [0.76, 0.54, 0.46, 0.94]], Y: [0.7, [0.08, 0, 0.32, 0.46], [0.62, 0, 0.38, 0.46], [0.35, 0.54, 0.35, 1]],
        S: [0.6, [0.12, 0.09, 0.6, 0.09], [0.1, 0.2, 0.1, 0.4], [0.02, 0.5, 0.6, 0.5], [0.52, 0.6, 0.52, 0.81], [0.02, 0.91, 0.5, 0.91]] };
      const todo = [...palabra].reduce((a, c) => a + L[c][0] + aire, -aire), s = ancho ? ancho / todo : alto, ps: Pt[][] = [], os: Pt[][] = []; let x = (-todo * s) / 2;
      for (const c of palabra) { const [w, ...ss] = L[c], q = (p: number, t: number): Pt => [x + p * s, y + (t - 0.5) * alto];
        for (const [a, b, u, v] of ss) { const [x0, y0] = q(a, b), [x1, y1] = q(u, v), m = Math.hypot(x1 - x0, y1 - y0), nx = (-(y1 - y0) / m) * (g / 2), ny = ((x1 - x0) / m) * (g / 2), k = Math.max(1, Math.round(m / laja)), j = k > 1 ? 0.13 / m : 0;
          for (let i = 0; i < k; i++) { const e = (t: number, d: number): Pt => [x0 + (x1 - x0) * t + nx * d, y0 + (y1 - y0) * t + ny * d], t0 = i / k + (i ? j : 0), t1 = (i + 1) / k - (i < k - 1 ? j : 0); ps.push([e(t0, 1), e(t1, 1), e(t1, -1), e(t0, -1)]); } }
        if (c === 'O') os.push([[0.42, 0.36], [0.54, 0.5], [0.42, 0.64], [0.3, 0.5]].map(([p, t]) => q(p, t))); x += (w + aire) * s; }
      if (barro) echa(`${capa}, barro`, P.barro, [...ps, ...os], barro);
      reparte(capa, tonos, ps); echa(`${capa}, piedra de la O`, ojo, os); return l;
    },
    /** Desconchados del enlucido. */
    gasta: (color: string, k: number, x0 = -27, y0 = -27, x1 = 27, y1 = 27) => { echa('Enlucido gastado', color, Array.from({ length: k }, () => { const x = r(x0, x1), y = r(y0, y1), s = r(0.5, 1.8); return contorno(Array.from({ length: 6 }, (_, j): Nodo => [x + Math.cos(j * 1.047) * s * r(0.6, 1.5), y + Math.sin(j * 1.047) * s * r(0.3, 0.7)]), false, 2); })); return l; },
  };
  return l;
};

/** Lajas de canto entre dos puntos: `k` piedras de grueso `g`, con su junta. */
const canto = ([x0, y0]: Pt, [x1, y1]: Pt, k: number, g: number): Pt[][] => { const m = Math.hypot(x1 - x0, y1 - y0), nx = (-(y1 - y0) / m) * (g / 2), ny = ((x1 - x0) / m) * (g / 2), e = (t: number, d: number): Pt => [x0 + (x1 - x0) * t + nx * d, y0 + (y1 - y0) * t + ny * d]; return Array.from({ length: k }, (_, i) => { const a = i / k + 0.14 / m, b = (i + 1) / k - 0.14 / m; return [e(a, 1), e(b, 1), e(b, -1), e(a, -1)]; }); };
const rombo = (x: number, y: number, a: number, b: number): Pt[] => [[x, y - b], [x + a, y], [x, y + b], [x - a, y]];
/** Anillo de un rombo hecho de lajas: las juntas de las puntas van en inglete. */
const anillo = (x: number, y: number, a: number, b: number, q: number, k: number): Pt[][] => rombo(x, y, a, b).flatMap((p, i, f) => { const r = f[(i + 1) % 4], d = rombo(x, y, a * q, b * q), u = d[i], v = d[(i + 1) % 4], en = (m: Pt, n: Pt, t: number): Pt => [m[0] + (n[0] - m[0]) * t, m[1] + (n[1] - m[1]) * t]; return Array.from({ length: k }, (_, j) => { const s = j / k + 0.02, e = (j + 1) / k - 0.02; return [en(p, r, s), en(p, r, e), en(u, v, e), en(u, v, s)]; }); });

/** Lo que se repite igual en las piezas de Chachapoyas para que encajen en cuadrícula: en cada costado, medio rombo de lajas del friso de
 *  las casas; abajo, la faja con su cornisa (las mismas diez lajas cada 50 mm) y el nombre a la misma altura; arriba y abajo, medio tramo
 *  del friso en zigzag, con la junta de las lajas justo en el corte. La otra mitad está en la pieza vecina. */
export const union = (): Layer[] => {
  const l = cantera(1), Y = 3.5, lados = (f: (x: number) => Pt[][]) => [-25, 25].flatMap(f), turna = (fs: Pt[][], k: number) => fs.filter((_, i) => i % 2 === k);
  l.echa('Rombo de unión, barro', P.barro, lados((x) => [rombo(x, Y, 5.9, 7.5)]));
  for (const k of [0, 1]) l.echa(`Rombo de unión, lajas ${k + 1}`, k ? P.crema[1] : P.crema[2], lados((x) => turna(anillo(x, Y, 5.3, 6.75, 0.67, 3), k)));
  l.echa('Rombo de unión, ocre', P.ocre[0], lados((x) => anillo(x, Y, 3.05, 3.9, 0.55, 1))); l.echa('Rombo de unión, piedra', P.rojo, lados((x) => [rombo(x, Y, 1.25, 1.6)]));
  l.echa('Zócalo', P.hondo, [caja(-29, 12.4, 29, 29)]); l.echa('Zócalo, barro', P.barro, [caja(-29, 12, 29, 14.1)]);
  // diez lajas desparejas, las mismas a los dos lados del corte
  const J = [0, 4.4, 10.2, 14.6, 20.4, 25.2, 29.4, 35.6, 40, 45.6], lajas = [-50, 0, 50].flatMap((d) => J.map((a, i) => caja(d - 23 + a + 0.12, 12.4, d - 23 + (J[i + 1] ?? 50) - 0.12, 13.75)));
  for (const k of [0, 1]) l.echa(`Zócalo, lajas ${k + 1}`, P.crema[k], turna(lajas, k).filter((f) => f[1][0] > -29 && f[0][0] < 29));
  const pico: Pt[] = [-6.4, -3.2, 0, 3.2, 6.4].map((x, i): Pt => [x, i % 2 ? 1.6 : -1.6]), zig = [-25, 25].flatMap((y) => pico.slice(1).flatMap((q, i) => canto([pico[i][0], y + pico[i][1]], [q[0], y + q[1]], 2, 1.5)));
  l.echa('Zigzag de unión, barro', P.barro, zig, 1.5); for (const k of [0, 1]) l.echa(`Zigzag de unión, lajas ${k + 1}`, k ? P.ocre[2] : P.crema[0], turna(zig, k));
  l.letras(NOMBRE, 'CHACHAPOYAS', 18.2, 4, [P.enlucido], P.ocre[2]);
  // en su lugar, el friso de rombos de las casas, diez por pieza
  const b = cantera(2), xs = Array.from({ length: 12 }, (_, i) => -27.5 + i * 5), C = 18.05;
  b.echa(`${FRANJA}, hueco`, P.barro, [caja(-29, C - 2.9, 29, C + 2.9)]);
  b.echa(`${FRANJA}, rombos`, P.crema[0], xs.flatMap((x) => anillo(x, C, 2.4, 2.45, 0.6, 2))); b.echa(`${FRANJA}, piedras`, P.rojos[1], xs.map((x) => rombo(x, C, 0.95, 1)));
  b.echa(`${FRANJA}, relleno`, P.ocre[1], [...xs, 32.5].flatMap((x): Pt[][] => [[[x - 4, C - 2.6], [x - 1, C - 2.6], [x - 2.5, C - 1.05]], [[x - 4, C + 2.6], [x - 1, C + 2.6], [x - 2.5, C + 1.05]]]));
  return [...l.capas, ...b.capas.map((x) => ({ ...x, hidden: true }))];
};
/** La foto con marco: el vano de una puerta, con dintel de dos hiladas y jambas de lajas trabadas, que siguen igual en la otra mitad. */
export const conFoto = (p: Pieza): Made => {
  const l = cantera(4), L = 19.6, T = -17.6, i = p !== 'derecha', d = p !== 'izquierda', a = i ? -L - 4.1 : -29, b = d ? L + 4.1 : 29, ps: Pt[][] = [], fin = p === 'arriba' ? 29 : 12.3, ini = p === 'abajo' ? -29 : T;
  const base: Pt[][] = []; if (p !== 'abajo') base.push([[a + (i ? 1.3 : 0), T - 4.4], [b - (d ? 1.3 : 0), T - 4.4], [b + (d ? 0.3 : 0), T - 3.1], [b + (d ? 0.3 : 0), T], [a - (i ? 0.3 : 0), T], [a - (i ? 0.3 : 0), T - 3.1]]);
  for (const s of [...(i ? [-1] : []), ...(d ? [1] : [])]) base.push(caja(s < 0 ? -L - 4.4 : L, ini - 0.1, s < 0 ? -L : L + 4.4, fin));
  l.echa('Marco, barro', P.barro, base);
  // dintel: las juntas de una hilada caen al medio de las lajas de la otra
  if (p !== 'abajo') [[T - 4.1, T - 2.35, 0], [T - 2.1, T - 0.5, 2.6]].forEach(([y0, y1, corre], h) => { const js = Array.from({ length: 16 }, (_, k) => -37.5 + k * 5 + corre + [0, 0.9, -0.7, 0.5, -0.5][((k % 5) + 5) % 5]).filter((x) => x > a + 1.6 && x < b - 1.6), xs = [a, ...js, b];
    xs.slice(1).forEach((x1, k) => { const x0 = xs[k], q0 = k ? 0.12 : 0, q1 = k < xs.length - 2 ? 0.12 : 0, c0 = !h && !k && i ? 1.2 : 0, c1 = !h && k === xs.length - 2 && d ? 1.2 : 0; ps.push([[x0 + q0 + c0, y0], [x1 - q1 - c1, y0], ...(c1 ? [[x1, y0 + c1] as Pt] : []), [x1 - q1, y1], [x0 + q0, y1], ...(c0 ? [[x0, y0 + c0] as Pt] : [])]); }); });
  // jambas: una laja entera y una partida
  const H = 50 / 24; for (const s of [...(i ? [-1] : []), ...(d ? [1] : [])]) for (let k = -12; k < 24; k++) { const y0 = T + k * H + 0.1, y1 = Math.min(fin, T + (k + 1) * H - 0.12), m = ((k % 4) + 4) % 4, x = (v: number) => s * (L + v); if (y1 - y0 < 0.4 || (p !== 'abajo' && k < 0) || y0 < -30) continue;
    for (const [u, v] of m % 2 ? [[0.5, 4.1]] : m ? [[0.5, 1.7], [1.95, 4.1]] : [[0.5, 2.7], [2.95, 4.1]]) ps.push(caja(Math.min(x(u), x(v)), y0, Math.max(x(u), x(v)), y1)); }
  const tonos = [P.ocre[0], P.ocre[2], P.ocre[1]]; tonos.forEach((c, k) => l.echa(`Marco, lajas ${k + 1}`, c, ps.filter((_, n) => [0, 1, 0, 2, 1, 0, 1, 2][n % 8] === k)));
  return { bg: bg({ a: P.enlucido }), layers: [...l.capas, ...union(), foto(p), ...frase(p, P.hondo, P.enlucido)] };
};
/** Solo el título: la ciudad en dos renglones de lajas asentadas con barro, sobre el rojo. */
export const titulo = (): Made => {
  const l = cantera(17).gasta('#97301f', 16, -26, -26, 26, 11), o = { g: 1.8, aire: 0.25, laja: 3.4, barro: 0.9 };
  l.letras(TITULO, 'CHACHA', -12, 11.4, [P.crema[2], P.crema[0], P.crema[1]], P.ocre[0], { ...o, ancho: 37 }); l.letras(`${TITULO}, segundo renglón`, 'POYAS', 3.4, 11.4, [P.ocre[2], P.ocre[0]], P.enlucido, { ...o, ancho: 35 });
  return { bg: bg({ a: P.rojo }), layers: [...l.capas, ...conTitulo(union())] };
};
