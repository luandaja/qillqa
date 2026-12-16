// Chachapoyas: la piedra y la pintura de los chachapoya. Dos oficios en la misma pieza:
//  1. MURO. Kuélap es de caliza cortada, puesta en hiladas y asentada con barro; nada se talla en bulto: la figura aparece porque las
//     lajas cambian de rumbo o de color. Aquí todo cuerpo se arma igual: se tiende por hiladas que siguen la forma y la junta de barro oscuro
//     es la única línea. No hay bisel, sombra caída ni contorno dibujado;
//  2. FRISO. Las casas redondas llevan bajo la cornisa una faja rehundida de rombo, zigzag o greca, hecha con lajas puestas de canto: el dibujo es la piedra y el
//     fondo, el hueco. Schjellerup halló rombo en el norte y greca en el sur del territorio. Qué querían decir se discute (ojo de felino, serpiente, agua): no se afirma;
//  3. PINTURA. Los sarcófagos de Karajía van con trazos en dos rojos sobre engobe blanco, encima de una arcilla amarillenta (Kauffmann Doig, Lex 14, 2014):
//     de ahí salen el fondo liso de enlucido y los rojos;
//  4. colores de cantera y de tierra: caliza ocre, caliza gris, engobe, dos rojos, pizarra y el musgo que cubre los muros.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';
import { CAJA, escribe } from './_azulejo';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';

export const P = {
  barro: '#2c211c', enlucido: '#f1e4c8', rojo: '#a5372a', hondo: '#6d231f', pizarra: '#34495f',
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
  const r = azar(semilla), capas: Layer[] = [], usados = new Map<string, number>();
  const echa = (name: string, fill: string, fs: readonly (readonly Pt[])[], filo = 0) => {
    const sale = (d: string) => { const k = (usados.get(name) ?? 0) + 1; usados.set(name, k); capas.push(drawing(d, [CAJA, CAJA], { name: k > 1 ? `${name} ${k}` : name, w: 56, h: 56, fill, ...(filo ? { stroke: filo, strokeColor: fill } : {}) } as Partial<ShapeLayer>)); };
    let d = ''; for (const s of escribe(fs.filter((f) => f.length > 2).map(derecho), 0.03)) { if (d.length + s.length > 7700) { sale(d); d = ''; } d += s; } if (d) sale(d);
  };
  const reparte = (name: string, tonos: readonly string[], fs: readonly (readonly Pt[])[]) => { const g = tonos.map((): (readonly Pt[])[] => []); fs.forEach((f) => g[Math.min(tonos.length - 1, Math.floor(r(0, 0.999) * tonos.length))].push(f)); g.forEach((x, i) => x.length && echa(i ? `${name}, tono ${i + 1}` : name, tonos[i], x)); };
  const l = {
    capas, echa, r, reparte,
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
    /** Friso de zigzag: dos filas de lajas inclinadas que se topan. */
    zigzag: (name: string, x0: number, x1: number, y0: number, y1: number, k: number, tonos: readonly string[], hueco: string = P.barro, grueso = 0.42) => {
      const w = (x1 - x0) / k, h = y1 - y0, ps: Pt[][] = []; echa(`${name}, hueco`, hueco, [caja(x0, y0, x1, y1)]);
      for (let i = 0; i < k; i++) for (const s of [0, 1]) { const a = x0 + (i + s * 0.5) * w, up = !s, g = h * grueso, e = (t: number, d: number): Pt => [a + t * w * 0.5, (up ? y1 - t * (h - g) : y0 + g + t * (h - g)) - d * g]; for (const [t, u] of [[0.03, 0.48], [0.54, 0.97]]) ps.push([e(t, 0), e(u, 0), e(u, 1), e(t, 1)]); }
      reparte(name, tonos, ps); return l;
    },
    /** El nombre, en lajas puestas de canto: la A es medio rombo y la O, el rombo entero. */
    nombre: (y: number, alto: number, tinta: string, ojo: string) => {
      type S = readonly [number, number, number, number]; const g = 0.2;
      const L: Record<string, [w: number, ...S[]]> = {
        C: [0.6, [0.1, 0.08, 0.6, 0.08], [0.1, 0.2, 0.1, 0.8], [0.1, 0.92, 0.6, 0.92]], H: [0.66, [0.1, 0, 0.1, 1], [0.56, 0, 0.56, 1], [0.22, 0.5, 0.44, 0.5]],
        A: [0.74, [0.09, 1, 0.34, 0.02], [0.65, 1, 0.4, 0.02], [0.28, 0.7, 0.46, 0.7]], P: [0.62, [0.1, 0, 0.1, 1], [0.22, 0.09, 0.54, 0.09], [0.54, 0.2, 0.54, 0.46], [0.54, 0.57, 0.22, 0.57]],
        O: [0.84, [0.38, 0.06, 0.08, 0.46], [0.46, 0.06, 0.76, 0.46], [0.08, 0.54, 0.38, 0.94], [0.76, 0.54, 0.46, 0.94]], Y: [0.7, [0.08, 0, 0.32, 0.46], [0.62, 0, 0.38, 0.46], [0.35, 0.54, 0.35, 1]],
        S: [0.6, [0.12, 0.09, 0.6, 0.09], [0.1, 0.2, 0.1, 0.4], [0.02, 0.5, 0.6, 0.5], [0.52, 0.6, 0.52, 0.81], [0.02, 0.91, 0.5, 0.91]] };
      const aire = 0.2, palabra = 'CHACHAPOYAS', ancho = ([...palabra].reduce((a, c) => a + L[c][0] + aire, -aire)) * alto, ps: Pt[][] = [], os: Pt[][] = []; let x = -ancho / 2;
      for (const c of palabra) { const [w, ...ss] = L[c]; for (const [a, b, u, v] of ss) { const m = Math.hypot(u - a, v - b), nx = (-(v - b) / m) * (g / 2), ny = ((u - a) / m) * (g / 2), q = (p: number, t: number): Pt => [x + p * alto, y + (t - 0.5) * alto]; ps.push([q(a + nx, b + ny), q(u + nx, v + ny), q(u - nx, v - ny), q(a - nx, b - ny)]); }
        if (c === 'O') os.push([[0.42, 0.36], [0.54, 0.5], [0.42, 0.64], [0.3, 0.5]].map(([p, t]): Pt => [x + p * alto, y + (t - 0.5) * alto])); x += (w + aire) * alto; }
      echa('Chachapoyas', tinta, ps); echa('Chachapoyas, piedra de la O', ojo, os); return l;
    },
    /** Desconchados del enlucido. */
    gasta: (color: string, k: number, x0 = -27, y0 = -27, x1 = 27, y1 = 27) => { echa('Enlucido gastado', color, Array.from({ length: k }, () => { const x = r(x0, x1), y = r(y0, y1), s = r(0.5, 1.8); return contorno(Array.from({ length: 6 }, (_, j): Nodo => [x + Math.cos(j * 1.047) * s * r(0.6, 1.5), y + Math.sin(j * 1.047) * s * r(0.3, 0.7)]), false, 2); })); return l; },
  };
  return l;
};
