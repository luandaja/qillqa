// Pallay: dibujar como se teje en Cusco. La tela es una cuadrícula y cada cuadro es un hilo flotante (así se diagraman los
// símbolos de Chinchero), con franjas lisas («pampa») y franjas de diseño («pallay»). Las puntas de cada hilo van inclinadas,
// una fila a cada lado, y eso da el borde dentado del tejido de verdad.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';

/** Tintes de la zona: cochinilla, ch'illka, tarwi, q'olle, lana negra y blanca. */
export const LANA = { r: '#b5152f', f: '#e43a83', n: '#f0742c', v: '#2f7148', a: '#234f8e', m: '#6d2566', k: '#1d1319', c: '#f8ecd3', y: '#f4b731', s: '#7f0f24', g: '#8dbb57' } as const;
export type Hilo = keyof typeof LANA;
const NOMBRE: Record<Hilo, string> = { r: 'cochinilla', f: 'rosado', n: 'naranja', v: 'verde ch’illka', a: 'azul tarwi', m: 'morado', k: 'lana negra', c: 'lana blanca', y: 'amarillo q’olle', s: 'guinda', g: 'verde claro' };
export const N = 84, M = N / 2;
type P = readonly [number, number];

export const telar = (fondo: Hilo) => {
  const g: Hilo[][] = Array.from({ length: N }, () => Array<Hilo>(N).fill(fondo));
  const t = {
    g,
    p: (x: number, y: number, c: Hilo) => { if (x >= 0 && y >= 0 && x < N && y < N) g[y][x] = c; },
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
    /** Contorno de un hilo alrededor de todo lo que no es `fondos`, dentro de las filas dadas. */
    borde: (y0: number, y1: number, fondos: readonly Hilo[], c: Hilo) => {
      const v = g.map((f) => [...f]), es = (x: number, y: number) => y >= y0 && y < y1 && x >= 0 && x < N && !fondos.includes(v[y][x]);
      t.donde(y0, y1, (x, y) => !es(x, y) && (es(x + 1, y) || es(x - 1, y) || es(x, y + 1) || es(x, y - 1)) && c);
    },
    capas: (): Layer[] => {
      const d = new Map<Hilo, string[]>();
      for (let y = 0; y < N; y++) for (let x = 0; x < N;) {
        const c = g[y][x]; let k = 1; while (x + k < N && g[y][x + k] === c) k++;
        if (c !== fondo) { const l = d.get(c) ?? ['']; if (l[l.length - 1].length > 7900) l.push(''); l[l.length - 1] += y % 2 ? `M${x + 0.5 - M} ${y - M}h${k}l-.5 1h-${k}z` : `M${x - M} ${y - M}h${k}l.5 1h-${k}z`; d.set(c, l); }
        x += k;
      }
      const hilo = (name: string, color: string, w: number, dash: number, dy: number, paso: number, opacity: number) => drawing(Array.from({ length: N }, (_, y) => `M${Math.round((-M - ((y * paso) % 6)) * 10) / 10} ${Math.round((y + dy - M) * 100) / 100}H${M}`).join(''), [N, N],
        { name, w: 56, h: 56, filled: false, stroke: w, strokeColor: color, dash, opacity } as Partial<ShapeLayer>);
      return [...[...d].flatMap(([c, l]) => l.map((s, i) => drawing(s, [N, N], { name: `Hilo ${NOMBRE[c]}${i ? ` ${i + 1}` : ''}`, w: 56, h: 56, fill: LANA[c] }))),
        hilo('Sombra entre hilos', '#16080c', 0.1, 0, 0, 0, 0.34), hilo('Brillo de la lana', '#ffffff', 0.13, 0.9, 0.45, 1.2, 0.2)];
    },
    // ---- diseños que se repiten
    /** Urqu puntas: la cadena de triángulos que los q'ero leen como cerros. */
    cerros: (y: number, h: number, c: readonly Hilo[], alReves = false) => t.donde(y, y + h, (x, j) => { const w = h * 2, dx = Math.abs(((x - M + w * 50) % w) + 0.5 - h), alto = alReves ? j - y : y + h - 1 - j, k = h - dx - alto - 0.5; return k >= 0 ? c[Math.min(c.length - 1, Math.floor(k / 2))] : null; }),
    /** Inti: rombos partidos en dos, la mitad de luz y la mitad de sombra. */
    inti: (y: number, h: number, luz: Hilo, sombra: Hilo, linea: Hilo, ancho = h) => t.donde(y, y + h, (x, j) => {
      const u = (x - M + ancho * 50 + ancho / 2) % ancho, dx = Math.abs(u + 0.5 - ancho / 2) * (h / ancho), dy = Math.abs(j - y + 0.5 - h / 2), k = h / 2 - dx - dy;
      const arriba = j - y < h / 2; if (k < 0) return arriba ? sombra : luz; return Math.floor(k / 1.5) % 2 ? linea : arriba ? luz : sombra; }),
    /** Rurukuna: el damero que es grano de maíz. */
    damero: (y: number, h: number, a: Hilo, b: Hilo, k = 2) => t.donde(y, y + h, (x, j) => (Math.floor((x - M + 400) / k) + Math.floor((j - y) / k)) % 2 ? a : b),
    /** Zigzag de un color, de `w` hilos. */
    zigzag: (y: number, alto: number, c: Hilo, w = 1) => t.donde(y, y + alto + w, (x, j) => { const p = alto * 2, u = Math.abs(((x - M + p * 50) % p) - alto); return j - y >= u && j - y < u + w && c; }),
    /** Letras tejidas, centradas. */
    rotulo: (s: string, y: number, c: Hilo, sep = 3) => { const ls = [...s].map((l) => LETRA[l]), w = ls.reduce((a, l) => a + l[0].length + sep, -sep); let x = Math.round(M - w / 2); for (const l of ls) { t.figura(x, y, l, false, { '#': c }); x += l[0].length + sep; } },
  };
  return t;
};
/** Pone la cantonera y su texto debajo de la sombra entre hilos, para que también se vea tejida. */
export const conPie = (tela: Layer[], pie: Layer[]): Layer[] => [...tela.slice(0, -2), ...pie.slice(0, -1), ...tela.slice(-2), ...pie.slice(-1)];
const LETRA: Record<string, string[]> = {
  C: ['.#####', '######', '##....', '##....', '##....', '######', '.#####'], U: ['##..##', '##..##', '##..##', '##..##', '##..##', '######', '.####.'],
  S: ['.#####', '######', '##....', '######', '....##', '######', '#####.'], O: ['.####.', '######', '##..##', '##..##', '##..##', '######', '.####.'],
};
