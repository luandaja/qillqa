// Sillar de Arequipa: la talla de la portada de la Compañía (1698) y de sus claustros. El cantero dibuja plano y corta el borde a bisel;
// «es nativa la forma de tallar la piedra, la sensibilidad un tanto plana del relieve». De ahí las reglas:
//  1. toda figura es una tapa plana con un corte inclinado alrededor; no hay línea de contorno, la forma la da el corte;
//  2. la luz viene de arriba a la izquierda: cada cara del corte toma UN tono según a dónde mira (cinco tonos de la misma piedra);
//  3. lo redondo se hace en escalones de corte; lo de adentro, con canales en V: una pared en sombra y la otra en luz;
//  4. se llena el paño: tallos que se cruzan y encierran, hojas lobuladas, rosetas, veneras; nada se apoya en el aire;
//  5. el fondo va hundido y pintado, como los muros del monasterio de Santa Catalina: añil, almagre u ocre, con las hiladas a la vista.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';
import { CAJA, escribe } from './_azulejo';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';

/** Cinco tonos por material, de la cara que mira a la luz a la que le da la espalda; el del medio es la tapa plana. */
export type Piedra = readonly [string, string, string, string, string];
export const BLANCA: Piedra = ['#fffdf5', '#f6eddd', '#e8dbc6', '#c2ad95', '#8f7866'], NEGRA: Piedra = ['#94827a', '#6b5a55', '#4c3f3d', '#382e2e', '#241c1e'],
  ROJA: Piedra = ['#ef8f6c', '#d65a3d', '#bd3c29', '#8f2a20', '#5d1a18'], AZUL: Piedra = ['#8fb0e6', '#4f79c6', '#2b54a6', '#1c3a7c', '#12264f'], OCRE: Piedra = ['#fbdc8c', '#f0bb55', '#e0a036', '#b57425', '#7b481b'];
export const MURO = { anil: ['#2b54a6', '#183270', '#3c66b6'], almagre: ['#a93a29', '#66201a', '#b94c38'], ocre: ['#dfa13f', '#95591f', '#e8b35c'] } as const;

const LX = -0.6, LY = -0.8;
const area = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0) / 2;
const derecho = (f: readonly Pt[]) => area(f) < 0 ? [...f].reverse() : [...f];
/** El mismo contorno, `w` más adentro. */
const adentro = (f: readonly Pt[], w: number): Pt[] => f.map((p, i) => {
  const a = f[(i + f.length - 1) % f.length], b = f[(i + 1) % f.length], la = Math.hypot(p[0] - a[0], p[1] - a[1]) || 1, lb = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1;
  const n1 = [-(p[1] - a[1]) / la, (p[0] - a[0]) / la], n2 = [-(b[1] - p[1]) / lb, (b[0] - p[0]) / lb], m = [n1[0] + n2[0], n1[1] + n2[1]], q = Math.max(0.35, (m[0] * m[0] + m[1] * m[1]) / 2);
  return [p[0] + (m[0] * w) / q, p[1] + (m[1] * w) / q];
});
export const figura = (pts: readonly Nodo[], fino = 4): Pt[] => derecho(contorno(pts, false, fino));
export const bloque = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const disco = (x: number, y: number, r: number, k = 14, ry = r): Pt[] => Array.from({ length: k }, (_, i): Pt => [x + Math.cos((i / k) * 6.2832) * r, y + Math.sin((i / k) * 6.2832) * ry]);
export const lleva = (pts: readonly Nodo[], x: number, y: number, g = 0, s = 1, espejo = false): Nodo[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return pts.map(([u0, v, e]): Nodo => { const u = espejo ? -u0 : u0, X = x + u * c - v * q, Y = y + u * q + v * c; return e ? [X, Y, 1] : [X, Y]; }); };
/** Tallo: cinta de ancho `w` por los puntos; `punta` = ancho en los extremos. */
export const tallo = (pts: readonly Nodo[], w: number, punta: readonly [number, number] = [1, 1], fino = 5): Pt[] => {
  const c = contorno(pts, true, fino), k = c.length, iz: Pt[] = [], de: Pt[] = [];
  c.forEach(([x, y], i) => { const [a, b] = c[Math.max(0, i - 1)], [u, v] = c[Math.min(k - 1, i + 1)], l = Math.hypot(u - a, v - b) || 1, t = i / (k - 1), g = (w / 2) * Math.min(1, punta[0] + t * 3, punta[1] + (1 - t) * 3);
    iz.push([x - ((v - b) / l) * g, y + ((u - a) / l) * g]); de.push([x + ((v - b) / l) * g, y - ((u - a) / l) * g]); });
  return derecho([...iz, ...de.reverse()]);
};

/** Las capas salen por material y tono, no por figura: cada pieza baja a la última capa de su color que no tenga nada encima de ella. */
const MATERIALES: Record<string, string> = Object.fromEntries([[BLANCA, 'Sillar'], [NEGRA, 'Piedra negra'], [ROJA, 'Almagre'], [AZUL, 'Añil'], [OCRE, 'Ocre']].flatMap(([p, m]) => [...(p as Piedra)].map((c, i) => [c, `${m}, ${['filo a la luz', 'cara clara', 'tapa', 'cara de lado', 'cara en sombra'][i]}`])));
type Caja = readonly [number, number, number, number];
/** ¿Se pisan de verdad dos piezas? Compartir un filo, como el bisel y su tapa, no cuenta. */
const dentro = ([x, y]: Pt, f: readonly Pt[]) => { let d = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [u, v] = f[j], l = Math.hypot(u - a, v - b) || 1, t = ((x - a) * (u - a) + (y - b) * (v - b)) / (l * l);
  if (t >= 0 && t <= 1 && Math.abs((x - a) * (v - b) - (y - b) * (u - a)) / l < 0.03) return false; if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) d = !d; } return d; };
const pisa = (f: readonly Pt[], g: readonly Pt[]) => {
  const lado = (a: Pt, b: Pt, c: Pt) => ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1), E = 0.02;
  for (let i = 0; i < f.length; i++) for (let j = 0; j < g.length; j++) { const a = f[i], b = f[(i + 1) % f.length], c = g[j], d = g[(j + 1) % g.length], p = lado(a, b, c), q = lado(a, b, d), u = lado(c, d, a), v = lado(c, d, b);
    if (((p > E && q < -E) || (p < -E && q > E)) && ((u > E && v < -E) || (u < -E && v > E))) return true; }
  const medio = (h: readonly Pt[]) => h.map((a, i): Pt => { const b = h[(i + 1) % h.length]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; });
  return [...f, ...medio(f)].some((p) => dentro(p, g)) || [...g, ...medio(g)].some((p) => dentro(p, f));
};
const caja = (f: readonly Pt[]): Caja => { let a = 99, b = 99, c = -99, d = -99; for (const [x, y] of f) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c, d]; };

export const losa = (muro: keyof typeof MURO, semilla: number, hiladas = 7, /** Dónde empieza el bloque liso de la esquina de arriba, para escribir: en mm desde el centro, negativo a la izquierda; 0 = no hay. */ liso = 0) => {
  const r = azar(semilla), [fondo, hondo, gasto] = MURO[muro], pila: { fill: string; name: string; fs: (readonly Pt[])[]; cs: Caja[] }[] = [];
  const echa = (name: string, fill: string, fs: readonly (readonly Pt[])[]) => {
    const cs = fs.map(caja), tope = pila.length; let nueva: (typeof pila)[number] | undefined;
    fs.forEach((f, i) => { const [a, b, c, d] = cs[i]; let k = tope - 1, va = -1;
      for (; k >= 0; k--) { if (pila[k].fill === fill) va = k; if (pila[k].cs.some(([x, y, u, v], j) => x < c && u > a && y < d && v > b && pisa(f, pila[k].fs[j]))) break; }
      if (va < 0) { if (!nueva) pila.push((nueva = { fill, name: MATERIALES[fill] ?? name, fs: [], cs: [] })); nueva.fs.push(f); nueva.cs.push(cs[i]); } else { pila[va].fs.push(f); pila[va].cs.push(cs[i]); } });
  };
  const capas = (): Layer[] => { const out: Layer[] = [], usados = new Map<string, number>();
    const sale = (c: (typeof pila)[number], d: string) => { const v = (usados.get(c.name) ?? 0) + 1; usados.set(c.name, v); out.push(drawing(d, [CAJA, CAJA], { name: v > 1 ? `${c.name} ${v}` : c.name, w: 56, h: 56, fill: c.fill } as Partial<ShapeLayer>)); };
    for (const c of pila) { let d = ''; for (const s of escribe(c.fs, 0.05)) { if (d.length + s.length > 7800) { sale(c, d); d = ''; } d += s; } if (d) sale(c, d); } return out; };
  // el muro: bloques con la pintura gastada a manchas y la junta de cal hundida
  const juntas: Pt[][] = [], manchas: Pt[][] = [];
  for (let y = -28, i = 0; hiladas && y < 28; y += hiladas, i++) { const tapa = liso && y + hiladas > -28 && y < -14.5 ? 1 : 0; if (y > -27.9) juntas.push(tapa && y < -14.5 ? bloque(liso < 0 ? liso : -28, y - 0.12, liso < 0 ? 28 : liso, y + 0.12) : bloque(-28, y - 0.12, 28, y + 0.12)); for (let x = -28 + (i % 2 ? 4 : 9) + r(-1, 1); x < 28; x += r(10, 14)) if (!tapa || x * Math.sign(liso) < Math.abs(liso) - 3) juntas.push(bloque(x - 0.11, y, x + 0.11, y + hiladas)); if (tapa) juntas.push(bloque(liso - 0.11, y, liso + 0.11, Math.min(y + hiladas, -14))); }
  for (let i = 0; hiladas && i < 8; i++) { const x = r(-25, 25), y = r(-25, 25), s = r(1.6, 4); manchas.push(contorno(Array.from({ length: 8 }, (_, j): Nodo => [x + Math.cos(j * 0.785) * s * r(0.6, 1.4), y + Math.sin(j * 0.785) * s * r(0.3, 0.8)]), false, 2)); }
  if (hiladas) { echa('Pintura gastada', gasto, manchas); echa('Juntas del muro', hondo, juntas); }
  const l = {
    capas, fondo, hondo, echa,
    /** Talla un grupo de figuras que no se pisan. `cortes`: ancho de cada escalón de bisel, de afuera hacia adentro; el de un solo escalón se queda en luz y sombra. */
    talla: (name: string, figs: readonly (readonly Pt[])[], o: { p?: Piedra; cortes?: readonly number[]; sombra?: number | false; sobre?: string } = {}) => {
      const p = o.p ?? BLANCA, cortes = o.cortes ?? [0.5], s = o.sombra ?? 0.75, tonos: Pt[][][] = [[], [], [], [], []], chico = cortes.length === 1;
      if (s !== false) echa(`${name}, sombra`, o.sobre ?? hondo, figs.flatMap((f) => { const g = derecho(f); return [g.map(([x, y]): Pt => [x + s * 0.8, y + s])]; }));
      const tapas: Pt[][] = [];
      for (const f of figs) { let g = derecho(f);
        cortes.forEach((w, e) => { const q = adentro(g, w), k = g.length, inc = 1 - e / cortes.length;
          const tono = g.map((a, i) => { const b = g[(i + 1) % k], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, luz = ((b[1] - a[1]) / m) * LX - ((b[0] - a[0]) / m) * LY; const q = Math.round(luz * 2.3 * inc); return Math.max(0, Math.min(4, 2 - (q || (e ? 0 : luz < 0 ? -1 : 1)) * (chico ? 2 : 1))); });
          // caras seguidas del mismo tono, en una sola pieza
          let ini = tono.findIndex((t, i) => t !== tono[(i + k - 1) % k]); if (ini < 0) ini = 0;
          for (let i = 0; i < k;) { const t = tono[(ini + i) % k]; let n = 1; while (i + n < k && tono[(ini + i + n) % k] === t) n++;
            const ix = Array.from({ length: n + 1 }, (_, j) => (ini + i + j) % k); tonos[t].push([...ix.map((j) => g[j]), ...ix.reverse().map((j) => q[j])]); i += n; }
          g = q; });
        tapas.push(derecho(f)); }
      // la tapa va entera debajo de sus cortes: ninguna rendija deja ver el muro
      echa(`${name}, tapa`, p[2], tapas);
      for (const t of [1, 3, 0, 4]) echa(`${name}, ${['cara a la luz', 'cara clara', '', 'cara de lado', 'cara en sombra'][t]}`, p[t], tonos[t]);
      return l;
    },
    /** Canales en V: la pared de arriba queda en sombra y la de abajo recibe la luz. */
    canal: (name: string, lineas: readonly (readonly Nodo[])[], w: number, p: Piedra = BLANCA, fino = 3) => {
      const luz: Pt[][] = [], sombra: Pt[][] = [];
      for (const pts of lineas) { const c = contorno(pts, true, fino), k = c.length;
        const borde = (s: number) => c.map(([x, y], i): Pt => { const [a, b] = c[Math.max(0, i - 1)], [u, v] = c[Math.min(k - 1, i + 1)], m = Math.hypot(u - a, v - b) || 1, t = i / (k - 1), g = (w / 2) * Math.min(1, 0.25 + 4 * Math.min(t, 1 - t)) * s; return [x - ((v - b) / m) * g, y + ((u - a) / m) * g]; });
        for (const s of [1, -1]) { const q = borde(s); const [a, b] = c[0], [u, v] = c[k - 1], m = [-(v - b) * s, (u - a) * s]; (m[0] * LX + m[1] * LY > 0 ? sombra : luz).push([...c, ...q.reverse()]); } }
      echa(`${name}, pared en sombra`, p[4], sombra); echa(`${name}, pared en luz`, p[0], luz); return l;
    },
    /** Los poros de la piedra volcánica, solo donde diga `donde`. */
    poros: (k: number, donde: (x: number, y: number) => boolean = () => true, color = BLANCA[3]) => { const f: Pt[][] = []; for (let i = 0; i < k * 4 && f.length < k; i++) { const x = r(-25, 25), y = r(-25, 25), s = r(0.1, 0.26); if (donde(x, y)) f.push([[x - s, y], [x, y - s * 0.8], [x + s * 1.2, y + s * 0.1], [x + s * 0.1, y + s * 0.8]]); } echa('Poros del sillar', color, f); return l; },
  };
  return l;
};

// ---- vocabulario de la portada
/** Roseta de `k` pétalos, cada uno tallado aparte, y su botón. */
export const roseta = (x: number, y: number, s: number, k = 8, g = 0): Pt[][] => [...Array.from({ length: k }, (_, i) => figura(lleva([[0.34, 0, 1], [0.6, -0.22], [0.92, -0.18], [1, 0], [0.92, 0.18], [0.6, 0.22]], x, y, g + (i * 360) / k, s), 2)), disco(x, y, s * 0.27, 8)];
/** Hoja lobulada con la punta vuelta, la que sale de los tallos en toda la portada. Nace en el origen y va a la derecha. */
export const HOJA: Nodo[] = [[0, 0, 1], [1.4, -1.7], [3.2, -2.5], [4.2, -1.5, 1], [5.4, -2.9], [7.2, -2.7], [7.5, -1.2, 1], [8.8, -1.8], [10.2, -0.9], [10, 0.5], [8.8, 0.7], [7, 1.7], [4.4, 2.3], [1.8, 1.5]];
export const NERVIO: Nodo[] = [[1, 0], [4, 0], [6.6, -0.5], [8.7, -0.6]];

// ---- letras: capital romana labrada, como las cartelas de la portada («EL AÑO DE 1698»). Cada trazo es un polígono en un cuadro de alto 1.
const V = (...p: Pt[]) => p;
const LETRA: Record<string, [ancho: number, ...Pt[][]]> = {
  A: [0.86, V([0.36, 0], [0.54, 0], [0.82, 0.92], [0.9, 1], [0.58, 1], [0.62, 0.9], [0.55, 0.68], [0.28, 0.68], [0.21, 0.9], [0.27, 1], [-0.04, 1], [0.05, 0.92]), V([0.42, 0.22], [0.33, 0.52], [0.5, 0.52])],
  R: [0.8, V([0, 0], [0.48, 0], [0.7, 0.1], [0.74, 0.3], [0.66, 0.47], [0.5, 0.55], [0.74, 0.92], [0.86, 1], [0.6, 1], [0.32, 0.58], [0.27, 0.58], [0.27, 0.92], [0.34, 1], [0, 1], [0.07, 0.92], [0.07, 0.08]), V([0.27, 0.14], [0.27, 0.44], [0.42, 0.43], [0.51, 0.29], [0.42, 0.15])],
  E: [0.66, V([0, 0], [0.6, 0], [0.62, 0.24], [0.5, 0.14], [0.27, 0.14], [0.27, 0.42], [0.5, 0.42], [0.5, 0.57], [0.27, 0.57], [0.27, 0.86], [0.52, 0.86], [0.66, 0.74], [0.63, 1], [0, 1], [0.07, 0.92], [0.07, 0.08])],
  Q: [0.92, V([0.44, 0], [0.7, 0.07], [0.87, 0.3], [0.88, 0.6], [0.76, 0.86], [0.98, 1.1], [0.96, 1.2], [0.66, 1.1], [0.48, 0.98], [0.2, 0.93], [0.02, 0.7], [0, 0.36], [0.16, 0.09]), V([0.43, 0.13], [0.26, 0.22], [0.2, 0.5], [0.28, 0.77], [0.46, 0.86], [0.62, 0.76], [0.68, 0.48], [0.6, 0.22])],
  U: [0.84, V([0, 0], [0.33, 0], [0.26, 0.08], [0.26, 0.64], [0.34, 0.82], [0.5, 0.84], [0.64, 0.7], [0.66, 0.08], [0.58, 0], [0.86, 0], [0.79, 0.08], [0.78, 0.7], [0.64, 0.94], [0.42, 1.02], [0.18, 0.95], [0.07, 0.72], [0.07, 0.08])],
  I: [0.34, V([0, 0], [0.34, 0], [0.27, 0.08], [0.27, 0.92], [0.34, 1], [0, 1], [0.07, 0.92], [0.07, 0.08])],
  P: [0.74, V([0, 0], [0.46, 0], [0.7, 0.1], [0.75, 0.32], [0.66, 0.52], [0.46, 0.61], [0.27, 0.61], [0.27, 0.92], [0.34, 1], [0, 1], [0.07, 0.92], [0.07, 0.08]), V([0.27, 0.14], [0.27, 0.47], [0.42, 0.46], [0.52, 0.31], [0.43, 0.15])],
};
/** El nombre, de afuera y de adentro (`huecos`), para tallar o pintar. `pon` lo lleva a su sitio: derecho o por la curva de un arco. */
export const nombre = (s: string, alto: number, aire: number, pon: (x: number, y: number) => Pt): { llenos: Pt[][]; huecos: Pt[][] } => {
  const ancho = [...s].reduce((a, c) => a + LETRA[c][0] * alto + aire, -aire), llenos: Pt[][] = [], huecos: Pt[][] = []; let x = -ancho / 2;
  for (const c of s) { const [w, ...ps] = LETRA[c]; ps.forEach((p, i) => (i ? huecos : llenos).push(derecho(p.map(([a, b]) => pon(x + a * alto, (b - 0.5) * alto))))); x += w * alto + aire; }
  return { llenos, huecos };
};
/** Letra labrada: relieve bajo con su corte, y los ojos abiertos hasta el fondo. */
export const cartela = (l: ReturnType<typeof losa>, s: string, alto: number, aire: number, pon: (x: number, y: number) => Pt, p: Piedra, hueco: string) => { const { llenos, huecos } = nombre(s, alto, aire, pon); l.talla('Arequipa', llenos, { p, cortes: [0.16], sombra: 0.34, sobre: hueco }); l.echa('Arequipa, ojos', hueco, huecos); };
