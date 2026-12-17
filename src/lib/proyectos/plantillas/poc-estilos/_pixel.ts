// POC de estilo: pixel art. La figura se dibuja en una grilla de píxeles de 0,625 mm (68 × 72 = la cara entera de la pieza, sin la
// cartela) y sale en una capa por color: cada fila, en tramos del mismo color, como rectángulos en un solo trazo.
import type { Layer } from '../../../botones/model';
import { bg, text, type Made } from '../../../botones/templates/kit';
import { lienzo, type Lienzo } from '../lugares/_retablo';

export const PX = 0.625;
export interface Grilla {
  g: (string | null)[][]; w: number; h: number;
  set(x: number, y: number, c: string | null): Grilla;
  get(x: number, y: number): string | null;
  rect(x0: number, y0: number, x1: number, y1: number, c: string): Grilla;
  elipse(cx: number, cy: number, rx: number, ry: number, c: string, si?: (x: number, y: number) => boolean): Grilla;
  linea(x0: number, y0: number, x1: number, y1: number, c: string): Grilla;
  par(x: number, y: number, c: string | null): Grilla;
  dibujo(x0: number, y0: number, filas: readonly string[], espejo?: boolean): Grilla;
}
export const grilla = (w: number, h: number): Grilla => {
  const g: (string | null)[][] = Array.from({ length: h }, () => Array<string | null>(w).fill(null));
  const set = (x: number, y: number, c: string | null) => { x = Math.round(x); y = Math.round(y); if (y >= 0 && y < h && x >= 0 && x < w) g[y][x] = c; };
  const api: Grilla = {
    g, w, h,
    set: (x: number, y: number, c: string | null) => { set(x, y, c); return api; },
    get: (x: number, y: number) => g[y]?.[x] ?? null,
    rect: (x0: number, y0: number, x1: number, y1: number, c: string) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); return api; },
    elipse: (cx: number, cy: number, rx: number, ry: number, c: string, si: (x: number, y: number) => boolean = () => true) => {
      for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1 && si(x, y)) set(x, y, c);
      return api;
    },
    linea: (x0: number, y0: number, x1: number, y1: number, c: string) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
      for (let i = 0; i <= n; i++) set(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, c);
      return api;
    },
    /** Lo que se pinta en `x` se pinta también en el espejo, respecto del eje del medio. */
    par: (x: number, y: number, c: string | null) => { set(x, y, c); set(w - 1 - x, y, c); return api; },
    /** Filas escritas a mano: cada letra un color (`.` = nada), desde (x0, y0). */
    dibujo: (x0: number, y0: number, filas: readonly string[], espejo = false) => {
      filas.forEach((f, j) => [...f].forEach((c, i) => { if (c !== '.') { set(x0 + i, y0 + j, c); if (espejo) set(w - 1 - (x0 + i), y0 + j, c); } }));
      return api;
    },
  };
  return api;
};
/** Pasa la grilla al lienzo: una capa por letra de la paleta, en el orden de la paleta (de atrás hacia adelante). */
export const pixeles = (l: Lienzo, gr: Grilla, paleta: readonly (readonly [letra: string, nombre: string, color: string])[], x0: number, y0: number, px = PX) => {
  for (const [letra, nombre, color] of paleta) {
    const d: string[] = [];
    gr.g.forEach((fila, j) => {
      for (let i = 0; i < fila.length; i++) {
        if (fila[i] !== letra) continue;
        let k = i; while (k + 1 < fila.length && fila[k + 1] === letra) k++;
        // un pelo más ancho y alto, para que no se vea la costura entre píxeles vecinos
        d.push(`M${+(x0 + i * px).toFixed(3)} ${+(y0 + j * px).toFixed(3)}h${+((k - i + 1) * px + 0.03).toFixed(3)}v${px + 0.03}h${-+((k - i + 1) * px + 0.03).toFixed(3)}Z`);
        i = k;
      }
    });
    if (d.length) l.pinta(nombre, color, ...d);
  }
};
/** La pieza: fondo con un tramado de píxeles, la figura, una flor de píxeles partida en cada costado y la cartela con letra de 8 bits. */
export const piezaPixel = (o: { fondo: string; tramado: string; figura: (l: Lienzo) => void; nombre: string; que: string }): Made => {
  const l = lienzo();
  // tramado del fondo: un punto cada seis, en diagonal
  const t = grilla(92, 92);
  for (let y = 0; y < 92; y++) for (let x = 0; x < 92; x++) if ((x + y * 3) % 12 === 0 && y % 3 === 0) t.set(x, y, 't');
  pixeles(l, t, [['t', 'Fondo, tramado', o.tramado]], -28.75, -28.75);
  o.figura(l);
  // la flor de unión, de píxeles, partida por el borde
  const f = grilla(15, 15).dibujo(0, 0, [
    '.....ooooo.....',
    '...ooyyyyyoo...',
    '..oyyyyoyyyyo..',
    '.oyyyyoYoyyyyo.',
    '.oyyyoYYYoyyyo.',
    'oyyyooooooooyyo',
    'oyoYYorrrroYYoo',
    'oyoYYorRRroYYyo',
    'oyoYYorrrroYYoo',
    'oyyyooooooooyyo',
    '.oyyyoYYYoyyyo.',
    '.oyyyyoYoyyyyo.',
    '..oyyyyoyyyyo..',
    '...ooyyyyyoo...',
    '.....ooooo.....',
  ]);
  for (const x of [-25 - 7.5 * PX, 25 - 7.5 * PX]) pixeles(l, f, [['o', 'Flor de unión', '#5a2a10'], ['y', 'Flor de unión, pétalos', '#f5c431'], ['Y', 'Flor de unión, luz', '#ffe48a'], ['r', 'Flor de unión, centro', '#cf2a2f'], ['R', 'Flor de unión, brillo', '#ff7b6b']], x, -4 - 7.5 * PX);
  // cartela: banda negra con borde de píxeles dorados en damero
  const c = grilla(92, 22);
  c.rect(0, 0, 91, 21, 'k');
  for (let x = 0; x < 92; x++) for (const y of [2, 3, 4, 5]) c.set(x, y, (Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? 'o' : 'O');
  pixeles(l, c, [['k', 'Cartela', '#1a1214'], ['o', 'Cartela, borde', '#e9b949'], ['O', 'Cartela, borde oscuro', '#9a6a1c']], -28.75, 14.4);
  const layers: Layer[] = [
    ...l.capas(),
    text(o.nombre, { name: 'Danza', font: 'Press Start 2P', size: 3.2, color: '#f5c431', y: 20.6, maxW: 42 }),
    text(o.que, { name: 'Qué es', font: 'Press Start 2P', size: 1.9, color: '#f7f1e3', y: 23.6, maxW: 42 }),
  ];
  return { bg: bg({ a: o.fondo }), layers };
};
