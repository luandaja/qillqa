// Chalhuanca: la pintura rupestre de la puna de Apurímac. Reglas tomadas del artículo sobre el abrigo de Pintasq'a (Grau, la provincia
// vecina) y de los capítulos de Guffroy sobre pintura de camélidos:
//  1. se pinta con tierra de color (taku) sobre la pared clara: granate, rojo anaranjado, ocre, blanco y carbón; el verde es raro y apagado;
//  2. la figura es una mancha llena, sin contorno y sin volumen; el pintor usa el dedo o un hisopo: todo trazo es una dedada;
//  3. el borde tiembla, la pintura se seca al final de la dedada y con los años se descascara: por ahí asoma la piedra;
//  4. animales de perfil y en fila, con cuello largo y una o dos orejas; gente chica, de palitos, en movimiento;
//  5. el fondo es la pared: manchas de agua, sales y grietas curvas, distinta en cada pieza. Nada de facetas ni de picado.
import { pasos } from './_bordado';
import { derecho, pliegos } from './_pliegos';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';

export const TAKU = { granate: '#7a1f1c', rojo: '#b5351f', naranja: '#d9662b', ocre: '#dd9a2c', blanco: '#fbf5e6', carbon: '#33262a', verde: '#5f6e37', musgo: '#3f4f2c' } as const;
/** Pared: [piedra, mancha clara, mancha oscura, grieta]. */
export type Pared = readonly [string, string, string, string];
export const PARED = { crema: ['#ecd9b3', '#f2e3c3', '#e3cca2', '#b08d5d'], gris: ['#d3ccbe', '#dcd6ca', '#c7bfaf', '#8d8270'], rosada: ['#e9bd9f', '#efcab0', '#e0ae90', '#a96c50'], ocre: ['#e6bd6c', '#ecc97f', '#dcae58', '#a5772c'] } as const satisfies Record<string, Pared>;

const dentro = (x: number, y: number, f: readonly Pt[]) => { let d = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [u, v] = f[j]; if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) d = !d; } return d; };
export const poner = (pts: readonly Nodo[], x: number, y: number, s = 1, espejo = false, g = 0): Nodo[] => { const c = Math.cos(g) * s, q = Math.sin(g) * s; return pts.map(([u0, v, e]): Nodo => { const u = espejo ? -u0 : u0, X = x + u * c - v * q, Y = y + u * q + v * c; return e ? [X, Y, 1] : [X, Y]; }); };

export type Dedada = readonly [eje: readonly Nodo[], ancho: number, fin?: number];

export const pared = (roca: Pared, semilla: number) => {
  const P = pliegos(), r = azar(semilla), [piedra, clara, oscura, grieta] = roca;
  /** Borde que tiembla: se recorre la mancha y se corre un poco cada punto. */
  const tiembla = (f: readonly Pt[], m: number, paso: number): Pt[] => { const g = derecho(f); return pasos([...g, g[0]], paso).slice(0, -1).map(({ x, y, nx, ny }): Pt => { const d = r(-m, m); return [x + nx * d, y + ny * d]; }); };
  const D = {
    capas: P.capas, piedra,
    masa: (n: string, c: string, f: readonly (readonly Pt[])[]) => { P.masa(n, c, f); return D; },
    /** La pared: manchas grandes de borde suave, chorreras de agua y grietas. */
    fondo: (manchas: readonly (readonly [x: number, y: number, rx: number, ry: number, clara: 0 | 1])[], chorros: readonly (readonly [x: number, y: number, largo: number, w: number])[], grietas: readonly (readonly Nodo[])[]) => {
      const m = (c: 0 | 1) => manchas.filter((q) => q[4] === c).map(([x, y, rx, ry]) => contorno(Array.from({ length: 10 }, (_, i): Nodo => { const a = i * 0.6283, s = r(0.78, 1.18); return [x + Math.cos(a) * rx * s, y + Math.sin(a) * ry * s]; }), false, 3));
      P.masa('Pared, manchas claras', clara, m(1)); P.masa('Pared, manchas de agua', oscura, [...m(0), ...chorros.map(([x, y, l, w]) => contorno([[x - w, y, 1], [x + w, y, 1], [x + w * 0.7, y + l * 0.5], [x + w * 0.3, y + l], [x - w * 0.5, y + l * 0.8], [x - w * 0.6, y + l * 0.4]], false, 3))]);
      const gr = Array.from({ length: 46 }, (): Pt[] => { const x = r(-26, 26), y = r(-26, 26), q = r(0.15, 0.42); return [[x - q, y + q * 0.3], [x - q * 0.2, y - q * 0.8], [x + q, y - q * 0.2], [x + q * 0.3, y + q * 0.7]]; });
      P.masa('Pared, granos', oscura, gr);
      const g = grietas.map((e) => { const q = contorno(e, true, 4), k = q.length; return [...q.map(([x, y]): Pt => [x + r(-0.15, 0.15), y + r(-0.15, 0.15)]), ...[...q].reverse().map(([x, y], i): Pt => { const w = 0.12 + 0.34 * Math.sin(((i + 1) / k) * 3.14); return [x + w, y + w]; })]; });
      P.masa('Grietas', grieta, g); return D;
    },
    mancha: (n: string, c: string, fs: readonly (readonly Nodo[])[], m = 0.11, paso = 0.75) => { P.masa(n, c, fs.map((f) => tiembla(contorno(f, false, 5), m, paso))); return D; },
    /** Dedadas: empiezan redondas y acaban secas, en dos o tres hilachas (`fin` = largo de la hilacha). */
    dedadas: (n: string, c: string, ds: readonly Dedada[], m = 0.1) => {
      P.masa(n, c, ds.map(([e, w, fin = 0.5]) => { const q = pasos(contorno(e, true, 5), 1), k = q.length - 1, h = w / 2, a = q[0], z = q[k], tx = z.ny, ty = -z.nx, l: Pt[] = [], o: Pt[] = [];
        q.forEach(({ x, y, nx, ny }, i) => { const g = h * (0.94 + 0.12 * Math.sin((i / k) * 3.14)); l.push([x + nx * (g + r(-m, m)), y + ny * (g + r(-m, m))]); o.push([x - nx * (g + r(-m, m)), y - ny * (g + r(-m, m))]); });
        const pico = (s: number, d: number): Pt => [z.x + z.nx * h * s + tx * d, z.y + z.ny * h * s + ty * d];
        return [[a.x - a.ny * h * 0.7 + a.nx * h * 0.55, a.y + a.nx * h * 0.7 + a.ny * h * 0.55], ...l, pico(0.8, fin * r(0.6, 1)), pico(0.4, fin * 0.15), pico(0.05, fin * r(0.9, 1.3)), pico(-0.35, fin * 0.2), pico(-0.75, fin * r(0.5, 0.9)), ...o.reverse(), [a.x - a.ny * h * 0.7 - a.nx * h * 0.55, a.y + a.nx * h * 0.7 - a.ny * h * 0.55]] as Pt[]; })); return D;
    },
    /** Yemas: puntos hechos con la punta del dedo. */
    yemas: (n: string, c: string, ps: readonly (readonly [x: number, y: number, r?: number])[]) => { P.masa(n, c, ps.map(([x, y, s = 0.6]) => Array.from({ length: s > 1 ? 13 : 8 }, (_, i): Pt => { const a = i * (s > 1 ? 0.4833 : 0.7854) + 0.3, q = s * (s > 1 ? r(0.93, 1.07) : r(0.84, 1.14)); return [x + Math.cos(a) * q, y + Math.sin(a) * q * 1.12]; }))); return D; },
    /** Lo que se descascaró: escamas de piedra dentro de una figura, echadas en el sentido de la dedada (`g`). */
    gasta: (n: string, f: readonly Nodo[], k: number, g = 0, s = 1) => { const p = contorno(f, false, 4), xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), out: Pt[][] = []; for (let i = 0; out.length < k && i < k * 12; i++) { const x = r(Math.min(...xs), Math.max(...xs)), y = r(Math.min(...ys), Math.max(...ys)); if (!dentro(x, y, p)) continue; const l = s * r(0.5, 1.7), h = s * r(0.12, 0.3), a = g + r(-0.2, 0.2), c = Math.cos(a), q = Math.sin(a); out.push(([[-l, 0], [-l * 0.3, -h], [l * 0.5, -h * 0.7], [l, h * 0.2], [l * 0.1, h]] as Pt[]).map(([u, v]): Pt => [x + u * c - v * q, y + u * q + v * c])); } P.masa(n, piedra, out); return D; },
    /** Gente de palitos: cabeza de yema, cuerpo y piernas de dedadas finas. `o` = lado al que mira. */
    gente: (n: string, c: string, gs: readonly (readonly [x: number, y: number, s: number, o: 1 | -1, brazos?: 'alza' | 'jala' | 'palo'])[]) => {
      const ds: Dedada[] = [], cab: [number, number, number][] = [];
      for (const [x, y, s, o, b = 'jala'] of gs) { const p = (u: number, v: number): Nodo => [x + u * s * o, y + v * s]; cab.push([x + 0.3 * s * o, y - 7.1 * s, 0.85 * s]);
        ds.push([[p(0.1, -6), p(0, -3)], 1.35 * s, 0.1], [[p(-0.1, -3.4), p(-0.9, -1.6), p(-1.5, 0.2)], 0.85 * s, 0.2], [[p(0.1, -3.4), p(1, -1.7), p(1.1, 0.2)], 0.85 * s, 0.2]);
        ds.push(...(b === 'alza' ? [[[p(0, -5.6), p(1.7, -6.2), p(2.4, -8)], 0.7 * s, 0.2], [[p(0, -5.6), p(-1.6, -5), p(-2.2, -3.6)], 0.7 * s, 0.2]] : b === 'palo' ? [[[p(0, -5.5), p(1.6, -4.6), p(3, -5)], 0.7 * s, 0.1], [[p(0, -5.3), p(-1.3, -4.2), p(-0.9, -3)], 0.7 * s, 0.1]] : [[[p(0, -5.5), p(1.5, -4.8), p(2.8, -5.2)], 0.7 * s, 0.2], [[p(0, -5.5), p(-1.5, -4.8), p(-2.6, -5.4)], 0.7 * s, 0.2]]) as Dedada[]); }
      D.dedadas(n, c, ds, 0.05); return D.yemas(`${n}, cabezas`, c, cab);
    },
    /** El nombre, escrito con el dedo. */
    nombre: (y: number, color: string, alto = 5) => {
      const G: Record<string, Nodo[][]> = { C: [[[0.92, 0.16], [0.5, -0.02], [0.08, 0.3], [0.08, 0.7], [0.5, 1.02], [0.94, 0.84]]], H: [[[0.04, 0], [0, 1]], [[0.94, 0], [0.96, 1]], [[0.08, 0.5], [0.9, 0.47]]], A: [[[0.5, 0.02], [0.24, 0.52], [0, 1]], [[0.52, 0.02], [0.78, 0.52], [1, 1]], [[0.26, 0.68], [0.76, 0.66]]], L: [[[0.06, 0], [0.04, 0.96]], [[0.04, 0.98], [0.94, 0.96]]], U: [[[0.02, 0], [0.04, 0.66], [0.5, 1.02], [0.94, 0.66], [0.96, 0]]], N: [[[0.04, 1], [0.04, 0]], [[0.06, 0.04], [0.92, 0.98]], [[0.94, 1], [0.94, 0]]] };
      const a = 2.75, paso = 4.22, x0 = -(9 * paso + a) / 2;
      return D.dedadas('Chalhuanca', color, [...'CHALHUANCA'].flatMap((c, i) => G[c].map((l): Dedada => [l.map(([u, v]): Nodo => [x0 + i * paso + u * a, y + v * alto + (i % 3 === 1 ? 0.15 : i % 3 === 2 ? -0.1 : 0)]), 1.12, 0.12])), 0.06);
    },
  };
  return D;
};
/** Vicuña de perfil hacia la derecha, con las patas en y = 12,4. */
export const VICUNA: readonly Nodo[] = [[14.2, -14.2, 1], [13.4, -16], [11.4, -17], [11, -20.4, 1], [9.9, -17.6], [9, -20, 1], [8.4, -16.6], [7.7, -12.6], [6.5, -8], [4.2, -5.6], [0, -5], [-5, -5.7], [-9.6, -5.2], [-12, -3], [-13.8, 0.4, 1], [-12.6, 0.4, 1], [-12, 1.6], [-10.9, 4.6], [-11.8, 7.6], [-11.4, 12.4, 1], [-9.8, 12.4, 1], [-9.9, 8], [-7.8, 4.4], [-4, 3], [1, 3.2], [5, 2.6], [6.3, 6], [6, 12.4, 1], [7.6, 12.4, 1], [8, 6], [8.8, 1.2], [9.7, -2.6], [9.6, -7], [10.4, -12], [11.8, -13.4], [13.2, -13.2]];
export const VICUNA_LEJOS: readonly (readonly Nodo[])[] = [[[-8.2, 2.6], [-6.4, 6.6], [-7, 12.2]], [[4.2, 1.8], [3.9, 6.6], [2.9, 12.2]]];
export const VICUNA_PECHO: readonly Nodo[] = [[7.4, -2.4], [9, -4.4], [10.4, -2.6], [10.7, 1], [10.1, 4.8, 1], [9.2, 2], [8.4, 4.2, 1], [7.6, 1.4], [6.9, 2.8, 1], [6.6, 0]];
