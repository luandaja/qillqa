// Sillar de Arequipa: la talla de la portada de la Compañía (1698) y de sus claustros. El cantero dibuja plano y corta el borde a bisel;
// «es nativa la forma de tallar la piedra, la sensibilidad un tanto plana del relieve». De ahí las reglas:
//  1. toda figura es una tapa plana con un corte inclinado alrededor; no hay línea de contorno, la forma la da el corte;
//  2. la luz viene de arriba a la izquierda: cada cara del corte toma UN tono según a dónde mira (cinco tonos de la misma piedra);
//  3. lo redondo se hace en escalones de corte; lo de adentro, con canales en V: una pared en sombra y la otra en luz;
//  4. se llena el paño: tallos que se cruzan y encierran, hojas lobuladas, rosetas, veneras; nada se apoya en el aire;
//  5. el fondo va hundido y pintado, como los muros del monasterio de Santa Catalina: añil, almagre u ocre, con las hiladas a la vista.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { bg, drawing, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { CAJA, escribe } from './_azulejo';
import { azar, contorno, n, trazo, type Nodo, type Pt } from './_dibujo';
import { contornoFoto, foto, frase, type Pieza } from './_marco';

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

// ---- lo que encaja con la pieza vecina
/** Alto de hilada: siete en 50 mm, contadas desde el zócalo. */
const HILADA = 50 / 7, SUELO = 12.4;
/** El mismo trazo con la mitad de finura, 0,08 mm: en el imán no se nota y ocupa un cuarto menos. */
const grueso = (l: Layer): Layer => { if (l.type !== 'shape' || !l.drawing) return l;
  const d = l.drawing.d.split('M').slice(1).map((s) => { const v = s.match(/-?\d+/g)!.map(Number); let x = v[0], y = v[1], X = Math.round(x / 2), Y = Math.round(y / 2), o = `M${X} ${Y}l`, k = 0;
    for (let i = 2; i < v.length; i += 2) { x += v[i]; y += v[i + 1]; const a = Math.round(x / 2) - X, b = Math.round(y / 2) - Y; if (!a && !b) continue; o += `${k++ && a >= 0 ? ' ' : ''}${a}${b < 0 ? '' : ' '}${b}`; X += a; Y += b; }
    return k > 1 ? `${o}z` : ''; }).join('');
  return { ...l, drawing: { ...l.drawing, d, box: [CAJA / 2, CAJA / 2] } }; };
/** Muro de Arequipa: las hiladas caen a la misma altura en todas las piezas y ningún bloque termina en el corte, así el muro sigue en la
 *  pieza vecina. `liso`: dónde empieza el bloque sin juntas de la esquina de arriba, para escribir; negativo a la izquierda. Devuelve la
 *  losa para tallar encima: todo sale `s` veces más chico y lo que está en y = `piso` queda en el zócalo. */
export const muro = (color: keyof typeof MURO, semilla: number, { liso = 0, s = 1, piso = SUELO } = {}) => {
  const l = losa(color, semilla, 0), r = azar(semilla), juntas: string[] = [], manchas: Pt[][] = [], a = liso < 0 ? liso : -28, b = liso > 0 ? liso : 28;
  for (let i = 0; i < 6; i++) { const y = SUELO - HILADA * i, tapa = liso && y < -10; if (i) juntas.push(`M${tapa ? a : -28} ${n(y)}H${tapa ? b : 28}`);
    for (let x = -21.5 + (i % 2 ? 6 : 0.5) + r(0, 2); x < 21.5; x += r(10, 14)) if (!(liso && y < -3) || (x > a + 3 && x < b - 3)) juntas.push(`M${n(x)} ${n(y - HILADA)}V${n(y)}`); }
  if (liso) juntas.push(`M${liso} -28V${n(SUELO - HILADA * 3)}`);
  for (let i = 0; i < 4; i++) { const x = r(-18, 18), y = r(-8, 9), q = r(2, 4); manchas.push(contorno(Array.from({ length: 8 }, (_, j): Nodo => [x + Math.cos(j * 0.785) * q * r(0.6, 1.4), y + Math.sin(j * 0.785) * q * r(0.3, 0.8)]), false, 1)); }
  const pared = [capa('Pintura gastada', MURO[color][2], manchas), trazo('Juntas del muro', l.hondo, 0.24, ...juntas)];
  const dy = SUELO - piso * s, pt = (f: readonly Pt[]) => f.map(([x, y]): Pt => [x * s, y * s + dy]), nodo = (f: readonly Nodo[]) => f.map(([x, y, e]): Nodo => (e ? [x * s, y * s + dy, e] : [x * s, y * s + dy]));
  const m = {
    fondo: l.fondo, hondo: l.hondo, capas: () => [...pared, ...l.capas().map(grueso)],
    echa: (name: string, fill: string, fs: readonly (readonly Pt[])[]) => { l.echa(name, fill, fs.map(pt)); return m; },
    talla: (name: string, fs: readonly (readonly Pt[])[], o: NonNullable<Parameters<typeof l.talla>[2]> = {}) => { l.talla(name, fs.map(pt), { ...o, cortes: (o.cortes ?? [0.5]).map((w) => w * s), sombra: o.sombra === false ? false : (o.sombra ?? 0.75) * s }); return m; },
    canal: (name: string, ls: readonly (readonly Nodo[])[], w: number, p: Piedra = BLANCA, fino = 3) => { l.canal(name, ls.map(nodo), w * s, p, fino); return m; },
    poros: (k: number, donde?: (x: number, y: number) => boolean) => { l.poros(k, donde); return m; },
  };
  return m;
};
/** Talla corta, de un solo corte: las caras a la luz y las que quedan en sombra. */
const corte = (figs: readonly (readonly Pt[])[], w: number) => { const luz: Pt[][] = [], sombra: Pt[][] = [];
  for (const f of figs) { const g = derecho(f), q = adentro(g, w), k = g.length, clara = g.map((a, i) => { const b = g[(i + 1) % k]; return (b[1] - a[1]) * LX - (b[0] - a[0]) * LY > 0; }), ini = Math.max(0, clara.findIndex((c, i) => c !== clara[(i + k - 1) % k]));
    for (let i = 0; i < k;) { const c = clara[(ini + i) % k]; let n = 1; while (i + n < k && clara[(ini + i + n) % k] === c) n++; const ix = Array.from({ length: n + 1 }, (_, j) => (ini + i + j) % k); (c ? luz : sombra).push([...ix.map((j) => g[j]), ...ix.reverse().map((j) => q[j])]); i += n; } }
  return { luz, sombra }; };
const capa = (name: string, fill: string, fs: readonly (readonly Pt[])[]): Layer => drawing(escribe(fs, 0.04).join(''), [CAJA, CAJA], { name, w: 56, h: 56, fill } as Partial<ShapeLayer>);
/** Sombra en el fondo, tapa, luz y sombra de unas figuras: una capa cada una. */
const relieve = (name: string, figs: readonly (readonly Pt[])[], w: number, p: Piedra, [cae, color]: readonly [number, string]): Layer[] => { const c = corte(figs, w);
  return [capa(`${name}, sombra`, color, figs.map((f) => f.map(([x, y]): Pt => [x + cae * 0.8, y + cae]))), capa(name, p[2], figs.map(derecho)), capa(`${name}, cara a la luz`, p[0], c.luz), capa(`${name}, cara en sombra`, p[4], c.sombra)]; };
const k24 = (v: number) => Math.round(v * 24);
/** Discos, y lo que vaya del mismo color en la misma capa. */
const redondos = (name: string, fill: string, cs: readonly (readonly [number, number, number])[], mas = ''): Layer => drawing(cs.map(([x, y, r]) => `M${k24(x - r)} ${k24(y)}a${k24(r)} ${k24(r)} 0 1 0 ${k24(2 * r)} 0a${k24(r)} ${k24(r)} 0 1 0 ${-k24(2 * r)} 0z`).join('') + mas, [CAJA, CAJA], { name, w: 56, h: 56, fill } as Partial<ShapeLayer>);
/** Punta: pétalo o diamante de dos vertientes, la de la luz y la de sombra. */
const puntas = (cs: readonly (readonly [x: number, y: number, r: number])[], k: number, g: number, desde: number, w: number) => { const luz: Pt[][] = [], sombra: Pt[][] = [];
  for (const [x, y, r] of cs) for (let i = 0; i < k; i++) { const a = ((g + (i * 360) / k) * Math.PI) / 180, en = (u: number, v: number): Pt => [x + (Math.cos(a) * u - Math.sin(a) * v) * r, y + (Math.sin(a) * u + Math.cos(a) * v) * r], lado = (s: number) => [en(desde, 0), en(0.55, s * w * 0.85), en(0.8, s * w), en(0.95, s * w * 0.65), en(1, 0)], claro = Math.sin(a) * LX - Math.cos(a) * LY > 0 ? -1 : 1;
    luz.push(lado(claro)); sombra.push(lado(-claro)); }
  return { luz, sombra }; };
/** Medallón: aro de sillar, fondo de añil y una roseta tallada. Con su sombra van los dentículos del zócalo y, con su luz, el filo. */
const medallones = (cs: readonly (readonly [x: number, y: number, r: number])[], denticulos: string, filo: string): Layer[] => { const N = 'Roseta de unión', f = puntas(cs.map(([x, y, r]) => [x, y, r * 0.76]), 8, 22.5, 0.2, 0.22);
  return [redondos(`${N}, sombra`, BLANCA[4], cs.map(([x, y, r]) => [x + 0.4, y + 0.55, r]), denticulos), redondos(`${N}, filo a la luz`, BLANCA[0], cs, filo), redondos(`${N}, aro`, BLANCA[2], cs.map(([x, y, r]) => [x + 0.16, y + 0.2, r - 0.28])), redondos(`${N}, añil`, AZUL[2], cs.map(([x, y, r]) => [x, y, r * 0.83])),
    grueso(capa(N, BLANCA[0], f.luz)), grueso(capa(`${N}, vertiente en sombra`, BLANCA[3], f.sombra)), redondos(`${N}, botón`, OCRE[2], cs.map(([x, y, r]) => [x, y, r * 0.17]))]; };
/** Lo que se repite igual en las piezas de Arequipa para que encajen en cuadrícula, en cualquier orden: en cada costado, medio medallón con
 *  la roseta de la portada; arriba y abajo, otro más chico; y el zócalo de sillar con sus dentículos y el nombre labrado en añil. */
export const union = (): Layer[] => {
  const lados = [-25, 25], t = nombre('AREQUIPA', 4, 1.2, (x, y) => [x, 17.9 + y]), cae = (fs: readonly (readonly Pt[])[], k: number) => fs.map((f) => f.map(([x, y]): Pt => [x + k * 0.75, y + k]));
  // en lugar del nombre, rosetas y puntas de diamante: el corte pasa por el medio de una
  const flor = puntas([-20, -10, 0, 10, 20].map((x) => [x, 17.9, 2.5] as const), 6, 0, 0.2, 0.22), punta = [-25, -15, -5, 5, 15, 25].map((x) => [[x - 2, 17.9], [x, 15.9], [x + 2, 17.9], [x, 19.9]] as Pt[]);
  const luz = [...flor.luz, ...punta.map(([a, b, c]) => [a, b, c])], sombra = [...flor.sombra, ...punta.map(([a, , c, d]) => [a, c, d])];
  return [
    capa('Zócalo', BLANCA[2], [bloque(-29, SUELO, 29, 29)]),
    ...medallones([...lados.map((x) => [x, 0, 5.2] as const), ...lados.map((y) => [0, y, 2.9] as const)], `M-704 ${k24(13)}${'v31h29v-28h31v-3'.repeat(24)}z`, `M-696 ${k24(SUELO)}h1392v15h-1392z`),
    ...[capa(NOMBRE, AZUL[4], cae(t.llenos, 0.24)), capa(`${NOMBRE}, tapa`, AZUL[2], t.llenos), capa(`${NOMBRE}, ojos`, BLANCA[2], t.huecos)].map(grueso),
    ...[capa(FRANJA, AZUL[4], cae(sombra, 0.24)), capa(`${FRANJA}, vertiente a la luz`, AZUL[1], luz), capa(`${FRANJA}, vertiente en sombra`, AZUL[3], sombra)].map((l) => ({ ...grueso(l), hidden: true })),
  ];
};
/** La foto con marco: el zigzag de las columnas de la Compañía, blanco sobre almagre, en un muro de sillar. */
export const conFoto = (p: Pieza): Made => {
  const i = p !== 'derecha', d = p !== 'izquierda', arriba = p !== 'abajo', T = 1.25, K = 2.35, zig = (a: number, b: number, en: (u: number, k: number) => Pt) => { const pts: Nodo[] = []; for (let j = Math.round(a / T); j * T <= b + 0.01; j++) pts.push([...en(j * T, K + (j % 2 ? -0.75 : 0.75)), 1]); return tallo(pts, 0.95, [1, 1], 1); };
  const bandas: Pt[][] = [], linea = (k: number) => contornoFoto(p, k).map((f) => f.map(([x, y], j) => `${j ? 'L' : 'M'}${x} ${y}`).join(''));
  if (arriba) bandas.push(zig(i ? -18.75 : -30, d ? 18.75 : 30, (u, k) => [u, -17.6 - k]));
  for (const s of [...(i ? [-1] : []), ...(d ? [1] : [])]) { bandas.push(zig(arriba ? -16.25 : -30, 30, (u, k) => [s * (19.6 + k), u])); if (arriba) bandas.push(...roseta(s * (19.6 + K), -17.6 - K, 1.5, 4, 0)); }
  return { bg: bg({ a: BLANCA[2] }), layers: [
    capa('Marco, hiladas', BLANCA[3], [1, 2, 3, 4, 5].map((k) => bloque(-28, SUELO - HILADA * k - 0.1, 28, SUELO - HILADA * k + 0.1))), trazo('Marco, canal en sombra', BLANCA[4], 3.5, ...linea(K)), trazo('Marco, canal', ROJA[2], 2.9, ...linea(K)),
    ...relieve('Marco, zigzag', bandas, 0.24, BLANCA, [0.3, ROJA[4]]), trazo('Marco, filo', BLANCA[0], 0.7, ...linea(0.25)),
    ...union(), foto(p), ...frase(p, AZUL[3], BLANCA[2])] };
};
/** Solo el título: la ciudad en dos renglones, labrada en blanco sobre el muro de añil. */
export const titulo = (): Made => {
  const l = muro('anil', 64), a = nombre('ARE', 12, 2.1, (x, y) => [x, -12.2 + y]), b = nombre('QUIPA', 8.4, 1.2, (x, y) => [x, 4.1 + y]);
  return { bg: bg({ a: l.fondo }), layers: [...l.capas(), ...relieve(TITULO, [...a.llenos, ...b.llenos], 0.5, BLANCA, [0.9, l.hondo]), capa(`${TITULO}, ojos`, l.fondo, [...a.huecos, ...b.huecos]), ...conTitulo(union())] };
};
