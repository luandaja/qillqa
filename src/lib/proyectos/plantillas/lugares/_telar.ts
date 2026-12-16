// Pallay: dibujar como se teje en Cusco. La tela es una cuadrícula y cada cuadro es un hilo flotante (así se diagraman los
// símbolos de Chinchero), con franjas lisas («pampa») y franjas de diseño («pallay»). Las puntas de cada hilo van inclinadas,
// una fila a cada lado, y eso da el borde dentado del tejido de verdad. 75 hilos son los 50 mm que se ven: el corte pasa por el medio
// del hilo 4 y del 79, así que todo lo que se repite va cada 3, 5, 15 o 25 hilos.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { bg, drawing, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE as CIUDAD, TITULO } from '../../rotulo';
import { foto, frase, type Pieza } from './_marco';

/** Tintes de la zona: cochinilla, ch'illka, tarwi, q'olle, lana negra y blanca. */
export const LANA = { r: '#b5152f', f: '#e43a83', n: '#f0742c', v: '#2f7148', a: '#234f8e', m: '#6d2566', k: '#1d1319', c: '#f8ecd3', y: '#f4b731', s: '#7f0f24', g: '#8dbb57' } as const;
export type Hilo = keyof typeof LANA;
const NOMBRE: Record<Hilo, string> = { r: 'cochinilla', f: 'rosado', n: 'naranja', v: 'verde ch’illka', a: 'azul tarwi', m: 'morado', k: 'lana negra', c: 'lana blanca', y: 'amarillo q’olle', s: 'guinda', g: 'verde claro' };
export const N = 84, M = N / 2;
type P = readonly [number, number];

/** Una tela del color `fondo`, que no se teje: es el del imán. Con '' deja ver lo de abajo. `dx`, `dy`: corre lo que se dibuje. */
export const telar = (fondo: Hilo | '', dx = 0, dy = 0) => {
  const g: (Hilo | '')[][] = Array.from({ length: N }, () => Array<Hilo | ''>(N).fill(fondo));
  const t = {
    g,
    p: (x0: number, y0: number, c: Hilo) => { const x = x0 + dx, y = y0 + dy; if (x >= 0 && y >= 0 && x < N && y < N) g[y][x] = c; },
    /** Franja de lado a lado. */
    franja: (y: number, h: number, c: Hilo) => t.caja(0, y, N, h, c),
    caja: (x: number, y: number, w: number, h: number, c: Hilo) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) t.p(i, j, c); },
    /** Cada cuadro que cumpla la condición, entre las filas `y0` e `y1`. */
    donde: (y0: number, y1: number, f: (x: number, y: number) => Hilo | null | undefined | false) => { for (let y = y0; y < y1; y++) for (let x = 0; x < N; x++) { const c = f(x, y); if (c) t.p(x, y, c); } },
    /** Figura escrita en letras de color; el punto no se teje. `espejo`: se repite al otro lado del eje. */
    figura: (x: number, y: number, filas: readonly string[], espejo = false, otra: Partial<Record<string, Hilo>> = {}) => filas.forEach((fila, j) => [...fila].forEach((c, i) => {
      if (c === '.' || c === ' ') return; const h = (otra[c] ?? c) as Hilo;
      t.p(x + i, y + j, h); if (espejo) t.p(N - 1 - x - i, y + j, h);
    })),
    /** Polígono tejido: entra el hilo cuyo centro cae adentro. */
    masa: (pts: readonly P[], c: Hilo | ((x: number, y: number) => Hilo | null), espejo = false) => {
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        let d = false; const X = x + 0.5, Y = y + 0.5;
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [a, b] = pts[i], [u, v] = pts[j]; if (b > Y !== v > Y && X < ((u - a) * (Y - b)) / (v - b) + a) d = !d; }
        const h = d && (typeof c === 'function' ? c(x, y) : c);
        if (h) { t.p(x, y, h); if (espejo) t.p(N - 1 - x, y, h); }
      }
    },
    /** Línea de `w` hilos por los puntos (recta o a 45°). */
    linea: (pts: readonly P[], w: number, c: Hilo, espejo = false) => { for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [u, v] = pts[i], k = Math.max(Math.abs(u - a), Math.abs(v - b), 1);
      for (let s = 0; s <= k; s++) { const x = Math.round(a + ((u - a) * s) / k), y = Math.round(b + ((v - b) * s) / k); t.caja(x, y, w, w, c); if (espejo) t.caja(N - x - w, y, w, w, c); } } },
    /** Contorno de un hilo alrededor de todo lo tejido hasta ahora. */
    borde: (c: Hilo) => { const v = g.map((f) => [...f]), es = (x: number, y: number) => (v[y]?.[x] ?? fondo) !== fondo;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!es(x, y) && (es(x + 1, y) || es(x - 1, y) || es(x, y + 1) || es(x, y - 1))) g[y][x] = c; },
    /** Puntaditas sueltas sobre el fondo liso. */
    punteado: (c: Hilo) => { for (let y = 1; y < 60; y += 4) for (let x = 0; x < N - 1; x++) if ((x + (y % 8 === 1 ? 0 : 5)) % 10 < 2 && g[y][x] === fondo) g[y][x] = c; },
    /** Una capa por color, del que más hay al que menos. Cada una pasa por debajo de las que vienen, así no asoma el fondo entre hilos. */
    capas: (nombre: (c: Hilo) => string = (c) => `Hilo ${NOMBRE[c]}`): Layer[] => {
      const cuenta = new Map<Hilo, number>(); for (const f of g) for (const c of f) if (c && c !== fondo) cuenta.set(c, (cuenta.get(c) ?? 0) + 1);
      const orden = [...cuenta].sort((a, b) => b[1] - a[1]).map(([c]) => c);
      return orden.flatMap((c, i) => {
        type Tramo = { x: number; y: number; k: number; n: number };
        const encima = new Set<Hilo | ''>(orden.slice(i)), sigue = new Map<string, Tramo>(), tramos: Tramo[] = [];
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
          if (g[y][x] !== c) continue; let fin = x; for (let j = x; j < N && encima.has(g[y][j]); j++) if (g[y][j] === c) fin = j;
          const k = fin - x + 1, u = sigue.get(`${x},${k}`); if (u && u.y + u.n === y) u.n++; else { const z = { x, y, k, n: 1 }; sigue.set(`${x},${k}`, z); tramos.push(z); } x = fin; }
        // en medios hilos: baja en zigzag por la derecha y sube igual por la izquierda
        const par = (a: number, b: number) => `${a}${b < 0 ? '' : ' '}${b}`, une = (v: string[]) => v.map((q, j) => (j && q[0] !== '-' ? ` ${q}` : q)).join(''), l = [''];
        for (const { x, y, k, n } of tramos) {
          const baja = Array.from({ length: n }, (_, j) => ((y + j) % 2 ? -1 : 1)), d = `M${par((x - M) * 2 + (y % 2), (y - M) * 2)}h${k * 2}l${une(baja.map((q) => par(q, 2)))}h${-k * 2}${n > 1 ? `l${une(baja.slice(1).reverse().map((q) => par(-q, -2)))}` : ''}z`;
          if (l[l.length - 1].length + d.length > 7900) l.push(''); l[l.length - 1] += d; }
        return l.map((d, j) => drawing(d, [N * 2, N * 2], { name: `${nombre(c)}${j ? ` ${j + 1}` : ''}`, w: 56, h: 56, fill: LANA[c] }));
      });
    },
    // ---- diseños que se repiten
    /** Urqu puntas: la cadena de triángulos que los q'ero leen como cerros, uno cada cinco hilos. */
    cerros: (y: number, c: Hilo) => { for (let x = -1; x <= N; x += 5) for (const j of [0, 1]) t.caja(x - j, y + j, j * 2 + 1, 1, c); },
    /** Rombo de anillos, del borde al corazón; `alto` lo estira. */
    rombo: (cx: number, cy: number, c: readonly Hilo[], alto = 1) => { const r = c.length - 1, h = Math.round(r * alto); for (let j = -h; j <= h; j++) for (let i = -r; i <= r; i++) { const k = Math.floor(Math.abs(i) + Math.abs(j) / alto + 0.01); if (k <= r) t.p(cx + i, cy + j, c[r - k]); } },
    /** Letras tejidas, centradas. */
    rotulo: (s: string, y: number, c: Hilo, sep = 4) => { const ls = [...s].map((l) => LETRA[l]), w = ls.reduce((a, l) => a + l[0].length + sep, -sep); let x = Math.round(M - w / 2); for (const l of ls) { t.figura(x, y, l, false, { '#': c }); x += l[0].length + sep; } },
  };
  return t;
};
const LETRA: Record<string, string[]> = {
  C: ['.#####', '######', '##....', '##....', '##....', '######', '.#####'], U: ['##..##', '##..##', '##..##', '##..##', '##..##', '######', '.####.'],
  S: ['.#####', '######', '##....', '######', '....##', '######', '#####.'], O: ['.####.', '######', '##..##', '##..##', '##..##', '######', '.####.'],
};

/** Los hilos de la urdimbre, encima de todo: una rayita de sombra entre fila y fila y el brillo de la lana. */
const trama = (): Layer[] => {
  const hilo = (name: string, color: string, w: number, dash: number, dy: number, paso: number, opacity: number) => drawing(Array.from({ length: N }, (_, y) => `M${Math.round((-M - ((y * paso) % 6)) * 10) / 10} ${Math.round((y + dy - M) * 100) / 100}H${M}`).join(''), [N, N],
    { name, w: 56, h: 56, filled: false, stroke: w, strokeColor: color, dash, opacity } as Partial<ShapeLayer>);
  return [hilo('Sombra entre hilos', '#16080c', 0.1, 0, 0, 0, 0.34), hilo('Brillo de la lana', '#ffffff', 0.123, 0.9, 0.45, 1.2, 0.2)];
};
const CERCO: readonly Hilo[] = ['c', 'n', 'r', 'k'];
/** Lo que se repite igual en las piezas de Cusco para que encajen en cuadrícula, en cualquier orden: en cada costado, medio rombo de
 *  pallay; arriba y abajo, media hilera de rombos chicos; y el zócalo guinda, con sus urqu puntas y el nombre a la misma altura. */
export const union = (): Layer[] => {
  const r = telar(''), z = telar(''), c = telar(''), n = telar(''), b = telar('');
  for (const x of [4, 79]) r.rombo(x, 48, ['c', 'k', 'y', 'r', 'f', 'c', 'k'], 1.5);
  z.franja(60, 24, 's'); z.franja(60, 1, 'y'); z.cerros(62, 'c'); z.franja(64, 1, 'y');
  for (const y of [4, 79]) for (const x of [34, 41, 48]) c.rombo(x, y, CERCO);
  n.rotulo('CUSCO', 67, 'c');
  // en su lugar, la cadena de rombos: el corte pasa por el medio de uno
  for (let x = 4; x < N; x += 15) { b.rombo(x, 70, ['c', 'f', 'k', 'n']); for (const k of [7, 8]) b.rombo(x + k, 70, ['g', 'g', 'v']); }
  return [...r.capas((h) => `Rombo de unión, ${NOMBRE[h]}`), ...z.capas((h) => (h === 's' ? 'Zócalo' : `Zócalo, ${NOMBRE[h]}`)), ...c.capas((h) => `Rombitos de unión, ${NOMBRE[h]}`), ...n.capas(() => CIUDAD),
    ...b.capas((h) => `${FRANJA}, ${NOMBRE[h]}`).map((x) => ({ ...x, hidden: true })), ...trama()];
};
/** La tela con su unión y, debajo de la sombra entre hilos, la cantonera, para que también se vea tejida. */
export const conUnion = (tela: Layer[], pie: Layer[]): Layer[] => { const u = union(); return [...tela, ...u.slice(0, -2), ...pie.slice(0, -1), ...u.slice(-2), ...pie.slice(-1)]; };
/** La foto con marco: una cadena de rombitos tejidos entre dos líneas. */
export const conFoto = (p: Pieza): Made => {
  const t = telar(''), i = p !== 'derecha', d = p !== 'izquierda', arriba = p !== 'abajo', TONO: readonly Hilo[] = ['f', 'n', 'g'];
  const x0 = i ? 12 : -9, x1 = d ? 71 : N + 9, y0 = arriba ? 15 : -9;
  for (const k of [0, 6]) { const a = x0 - k, b = x1 + k, c = y0 - k; if (arriba) t.caja(a, c, b - a + 1, 1, 'y'); if (i) t.caja(a, c, 1, N, 'y'); if (d) t.caja(b, c, 1, N, 'y'); }
  const pon = (x: number, y: number, k: number) => { const c = TONO[(k + 30) % 3]; t.rombo(x, y, [c, c, 'c']); };
  if (arriba) for (let x = i ? 9 : -1; x <= (d ? 74 : 84); x += 5) pon(x, 12, (x + 1) / 5);
  // los que tocaría el rombo de unión no se tejen
  for (const x of [...(i ? [9] : []), ...(d ? [74] : [])]) for (let y = arriba ? 17 : 2; y < 85; y += 5) if (y < 37 || y > 59) pon(x, y, (y - 12) / 5);
  return { bg: bg({ a: LANA.s }), layers: [...t.capas((h) => `Marco, ${NOMBRE[h]}`), ...union(), foto(p), ...frase(p, LANA.c, LANA.s)] };
};
// letras grandes del título, de trazo de cinco hilos: por dónde pasa el medio del trazo, en una caja de 17 × 19
const ANCHA: Record<string, readonly P[]> = { C: [[14, 2], [4, 2], [2, 4], [2, 14], [4, 16], [14, 16]], U: [[2, 2], [2, 14], [4, 16], [12, 16], [14, 14], [14, 2]], S: [[14, 2], [4, 2], [2, 4], [2, 7], [4, 9], [12, 9], [14, 11], [14, 14], [12, 16], [2, 16]], O: [[4, 2], [12, 2], [14, 4], [14, 14], [12, 16], [4, 16], [2, 14], [2, 4], [4, 2]] };
/** Solo el título: la ciudad en dos renglones tejidos, con un hilo de cochinilla por el medio de cada trazo. */
export const titulo = (): Made => {
  const t = telar(''), o = telar('');
  for (const x of [17, 66]) o.rombo(x, 48, CERCO);
  const letra = (q: string, x: number, y: number) => { const c = ANCHA[q].map(([a, b]): P => [x + a, y + b]); t.linea(c.map(([a, b]): P => [a - 2, b - 2]), 5, 'c'); t.linea(c, 1, 'r'); };
  [...'CUS'].forEach((q, i) => letra(q, 14 + i * 20, 14)); [...'CO'].forEach((q, i) => letra(q, 24 + i * 20, 37));
  return { bg: bg({ a: LANA.s }), layers: [...o.capas((h) => `Rombos, ${NOMBRE[h]}`), ...t.capas((h) => (h === 'c' ? TITULO : `${TITULO}, hilo`)), ...conTitulo(union())] };
};
