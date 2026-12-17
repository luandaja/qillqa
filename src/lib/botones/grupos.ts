// Grupos: varias piezas puestas lado a lado para ver cómo quedan juntas antes de imprimir (los imanes de la refri,
// los pines de la mochila, los stickers de la laptop). Un grupo no es un diseño: guarda qué piezas van y dónde.
// Una pieza es un diseño de «Mis diseños» (el mismo: editarlo lo cambia también aquí) o una foto de «Fotos».
// Todo en mm del tapete, sin depender del navegador: se prueba en `tests/grupos.test.ts`.

/** Un diseño guardado, por su id. */
export interface PiezaDiseno { kind: 'diseno'; design: string; x: number; y: number }
/** Una foto de «Fotos», impresa a `w` mm de lado largo (la proporción es la de la foto). */
export interface PiezaFoto { kind: 'foto'; photo: string; w: number; x: number; y: number }
export type Pieza = PiezaDiseno | PiezaFoto;

/** Cómo se ordenan. `libre`: cada una queda donde se suelta. */
export type Disposicion = 'fila' | 'cuadricula' | 'rompecabezas' | 'libre';
export type FondoId = 'tapete' | 'refri' | 'laptop' | 'mochila';

export interface Grupo {
  id: string;
  name: string;
  /** En orden de lectura; en `libre`, la última queda encima. */
  items: Pieza[];
  layout: Disposicion;
  fondo: { kind: FondoId; color?: string };
  updated: number;
}

export const DISPOSICIONES: Record<Disposicion, { label: string; gap: number }> = {
  fila: { label: 'Fila', gap: 6 },
  cuadricula: { label: 'Cuadrícula', gap: 6 },
  // juntas, como un rompecabezas en la refri
  rompecabezas: { label: 'Rompecabezas', gap: 0 },
  libre: { label: 'Libre', gap: 6 },
};

/** Las superficies donde se ponen: medidas reales aproximadas y sus colores (el primero es el de siempre). */
export interface Fondo { label: string; w: number; h: number; colors: readonly (readonly [hex: string, name: string])[] }
export const FONDOS: Record<FondoId, Fondo | undefined> = {
  tapete: undefined,
  refri: { label: 'Refri', w: 560, h: 640, colors: [['#eef0ee', 'Blanca'], ['#c3c8cb', 'Acero'], ['#2a2d2f', 'Negra'], ['#a9cbe0', 'Celeste']] },
  laptop: { label: 'Laptop', w: 304, h: 212, colors: [['#c4c7ca', 'Plata'], ['#55595e', 'Grafito'], ['#1f2123', 'Negra'], ['#e7d3c4', 'Arena']] },
  mochila: { label: 'Mochila', w: 290, h: 410, colors: [['#23262a', 'Negra'], ['#26354f', 'Azul marino'], ['#56603f', 'Verde olivo'], ['#c79a3a', 'Mostaza'], ['#c9898f', 'Palo rosa']] },
};
export const FONDO_IDS = Object.keys(FONDOS) as FondoId[];

/** Hasta cuántas piezas: más ya no se ven en el lienzo. */
export const GRUPO_MAX = 60;
export const FOTO_LADOS = [50, 75, 100, 150] as const;

const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const clampMm = (v: unknown) => (isNum(v) ? Math.max(-5000, Math.min(5000, v)) : 0);
const isId = (v: unknown): v is string => typeof v === 'string' && /^[\w:.-]{1,80}$/.test(v);
const isHex = (v: unknown): v is string => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);

/** Lo guardado, revisado campo por campo: lo que no se entiende se deja fuera y lo que falta toma su valor de siempre. */
export function leerGrupos(raw: unknown): Grupo[] {
  const list = Array.isArray(raw) ? raw : raw && typeof raw === 'object' && Array.isArray((raw as { grupos?: unknown }).grupos) ? (raw as { grupos: unknown[] }).grupos : [];
  return list.flatMap((g): Grupo[] => {
    if (!g || typeof g !== 'object') return [];
    const o = g as Record<string, unknown>;
    if (!isId(o.id)) return [];
    const items = (Array.isArray(o.items) ? o.items : []).flatMap((p): Pieza[] => {
      if (!p || typeof p !== 'object') return [];
      const q = p as Record<string, unknown>, at = { x: clampMm(q.x), y: clampMm(q.y) };
      if (q.kind === 'foto' && isId(q.photo)) return [{ kind: 'foto', photo: q.photo, w: isNum(q.w) ? Math.max(20, Math.min(400, q.w)) : 100, ...at }];
      // sin `kind`: de una versión que solo tenía diseños
      if ((q.kind === 'diseno' || q.kind === undefined) && isId(q.design)) return [{ kind: 'diseno', design: q.design, ...at }];
      return [];
    }).slice(0, GRUPO_MAX);
    const layout = typeof o.layout === 'string' && o.layout in DISPOSICIONES ? (o.layout as Disposicion) : 'cuadricula';
    const f = (o.fondo && typeof o.fondo === 'object' ? o.fondo : {}) as Record<string, unknown>;
    const kind = typeof f.kind === 'string' && f.kind in FONDOS ? (f.kind as FondoId) : 'tapete';
    return [{
      id: o.id, name: typeof o.name === 'string' && o.name.trim() ? o.name.slice(0, 60) : 'Grupo', items, layout,
      fondo: isHex(f.color) ? { kind, color: f.color.toLowerCase() } : { kind },
      updated: isNum(o.updated) ? o.updated : 0,
    }];
  });
}
export const escribirGrupos = (list: Grupo[]) => JSON.stringify({ v: 1, grupos: list });

/** La clave de una pieza en el grupo: un diseño o una foto van una sola vez. */
export const claveDe = (p: Pieza) => (p.kind === 'diseno' ? `d:${p.design}` : `f:${p.photo}`);

/** El color de la superficie: el elegido si es de las suyas, o el primero. */
export function colorDe(g: Grupo) {
  const f = FONDOS[g.fondo.kind];
  if (!f) return undefined;
  return f.colors.find(([c]) => c === g.fondo.color)?.[0] ?? f.colors[0][0];
}

/* ---------- disposición ---------- */

export type Medida = [w: number, h: number];
export interface Caja { x: number; y: number; w: number; h: number }

const columnasDe = (n: number) => Math.max(1, Math.ceil(Math.sqrt(n)));

/** Dónde va cada pieza (esquina de arriba a la izquierda, en mm) según la disposición. `libre` respeta lo guardado. */
export function disponer(g: Pick<Grupo, 'items' | 'layout'>, sizes: Medida[]): Caja[] {
  const { layout } = g, gap = DISPOSICIONES[layout].gap, n = sizes.length;
  if (layout === 'libre') return g.items.map((p, i) => ({ x: p.x, y: p.y, w: sizes[i][0], h: sizes[i][1] }));
  if (layout === 'fila') {
    const tall = Math.max(0, ...sizes.map((s) => s[1]));
    let x = 0;
    return sizes.map(([w, h]) => { const c = { x, y: (tall - h) / 2, w, h }; x += w + gap; return c; });
  }
  const cols = columnasDe(n);
  if (layout === 'cuadricula') {
    // celdas iguales, del tamaño de la más grande: cada pieza al centro de la suya
    const cw = Math.max(0, ...sizes.map((s) => s[0])), ch = Math.max(0, ...sizes.map((s) => s[1]));
    return sizes.map(([w, h], i) => ({ x: (i % cols) * (cw + gap) + (cw - w) / 2, y: Math.floor(i / cols) * (ch + gap) + (ch - h) / 2, w, h }));
  }
  // rompecabezas: sin aire, cada una con su ancho; las filas del alto de la más alta, alineadas arriba
  const out: Caja[] = [];
  let y = 0;
  for (let r = 0; r * cols < n; r++) {
    const row = sizes.slice(r * cols, r * cols + cols), tall = Math.max(...row.map((s) => s[1]));
    let x = 0;
    row.forEach(([w, h]) => { out.push({ x, y, w, h }); x += w; });
    y += tall;
  }
  return out;
}

/** La caja que encierra a todas. */
export function caja(list: Caja[]): Caja {
  if (!list.length) return { x: 0, y: 0, w: 0, h: 0 };
  const x0 = Math.min(...list.map((c) => c.x)), y0 = Math.min(...list.map((c) => c.y));
  const x1 = Math.max(...list.map((c) => c.x + c.w)), y1 = Math.max(...list.map((c) => c.y + c.h));
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/** Guarda en cada pieza el lugar donde se ve: al pasar a `libre`, nada salta. */
export function fijar(g: Grupo, cajas: Caja[]) {
  g.items.forEach((p, i) => { if (cajas[i]) { p.x = Math.round(cajas[i].x * 10) / 10; p.y = Math.round(cajas[i].y * 10) / 10; } });
}

/** En orden de lectura (de arriba abajo, de izquierda a derecha), con filas de `fila` mm: al volver de `libre` a un orden. */
export function enLectura(g: Grupo, sizes: Medida[], fila = 30) {
  const order = g.items.map((p, i) => ({ p, s: sizes[i], row: Math.round((p.y + sizes[i][1] / 2) / fila) }));
  order.sort((a, b) => a.row - b.row || a.p.x - b.p.x);
  return { items: order.map((o) => o.p), sizes: order.map((o) => o.s) };
}

/** Mueve la pieza `from` al lugar `to`, corriendo las demás. */
export function mover<T>(list: T[], from: number, to: number): T[] {
  const out = [...list], [x] = out.splice(from, 1);
  out.splice(Math.max(0, Math.min(out.length, to)), 0, x);
  return out;
}

/** El lugar más cercano a un punto (para soltar una pieza que se arrastra y reordenar). */
export function lugarMasCerca(cajas: Caja[], x: number, y: number) {
  let best = 0, d = Infinity;
  cajas.forEach((c, i) => {
    const dx = c.x + c.w / 2 - x, dy = c.y + c.h / 2 - y, k = dx * dx + dy * dy;
    if (k < d) { d = k; best = i; }
  });
  return best;
}

/** Dónde entra una pieza nueva en `libre`: a la derecha de todo, arriba. */
export function alLado(cajas: Caja[], gap = 6) {
  const b = caja(cajas);
  return cajas.length ? { x: b.x + b.w + gap, y: b.y } : { x: 0, y: 0 };
}

/** Un nombre que todavía no se usa: «Grupo», «Grupo 2»… */
export function nombreLibre(base: string, usados: string[]) {
  const taken = new Set(usados.map((n) => n.trim().toLowerCase()));
  if (!taken.has(base.trim().toLowerCase())) return base;
  for (let i = 2; ; i++) if (!taken.has(`${base} ${i}`.toLowerCase())) return `${base} ${i}`;
}
