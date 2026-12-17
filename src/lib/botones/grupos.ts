// Grupos: varias piezas puestas lado a lado para ver cómo quedan juntas antes de imprimir (los imanes de la refri,
// los pines de la mochila, los stickers de la laptop). Un grupo no es un diseño: guarda qué piezas van y dónde.
// Una pieza es un diseño de «Mis diseños» (el mismo: editarlo lo cambia también aquí) o una foto de «Fotos».
// Todo en mm del tapete, sin depender del navegador: se prueba en `tests/grupos.test.ts`.

/** Un diseño guardado, por su id. */
export interface PiezaDiseno { kind: 'diseno'; design: string; x: number; y: number }
/** Una foto de «Fotos», impresa a `w` mm de lado largo (la proporción es la de la foto). */
export interface PiezaFoto { kind: 'foto'; photo: string; w: number; x: number; y: number }
export type Pieza = PiezaDiseno | PiezaFoto;

export type FondoId = 'tapete' | 'refri' | 'laptop' | 'mochila' | 'cuadro';

/** El imán: al soltar cerca de otra pieza (o del borde de la superficie) se pega a `gap` mm. Apagado, queda donde se suelta. */
export interface Iman { on: boolean; gap: number }
export const IMAN_GAPS = [0, 2, 5, 10] as const;
export const IMAN: Iman = { on: true, gap: 2 };

export interface Grupo {
  id: string;
  name: string;
  /** Cada pieza con su esquina de arriba a la izquierda, en mm desde el centro de la superficie. La última queda encima. */
  items: Pieza[];
  iman: Iman;
  /** `w`, `h`: la medida propia de la superficie, en mm (sin ellas, la de siempre de FONDOS). */
  fondo: { kind: FondoId; color?: string; w?: number; h?: number };
  updated: number;
  /** Un grupo de la versión con órdenes fijos: se acomoda (o se centra, si era «libre») la primera vez que se ve. */
  legado?: 'acomodar' | 'centrar';
}

/** Las superficies donde se ponen: medidas reales aproximadas y sus colores (el primero es el de siempre). */
export interface Fondo { label: string; w: number; h: number; colors: readonly (readonly [hex: string, name: string])[] }
export const FONDOS: Record<FondoId, Fondo | undefined> = {
  tapete: undefined,
  refri: { label: 'Refri', w: 560, h: 640, colors: [['#eef0ee', 'Blanca'], ['#c3c8cb', 'Acero'], ['#2a2d2f', 'Negra'], ['#a9cbe0', 'Celeste']] },
  laptop: { label: 'Laptop', w: 304, h: 212, colors: [['#c4c7ca', 'Plata'], ['#55595e', 'Grafito'], ['#1f2123', 'Negra'], ['#e7d3c4', 'Arena']] },
  mochila: { label: 'Mochila', w: 290, h: 410, colors: [['#23262a', 'Negra'], ['#26354f', 'Azul marino'], ['#56603f', 'Verde olivo'], ['#c79a3a', 'Mostaza'], ['#c9898f', 'Palo rosa']] },
  // un cuadro de pines: marco de madera de 40 × 30 cm por fuera y tela tensada adentro (el color es el de la tela)
  cuadro: { label: 'Cuadro', w: 400, h: 300, colors: [['#e4dccb', 'Lino'], ['#b98d5f', 'Corcho'], ['#8e9196', 'Fieltro gris'], ['#2b2c2e', 'Fieltro negro'], ['#3f5a4a', 'Fieltro verde']] },
};
export const FONDO_IDS = Object.keys(FONDOS) as FondoId[];
/** Lo que no se puede tapar en cada superficie, en mm desde su borde: el marco del cuadro. */
export const MARCO: Partial<Record<FondoId, number>> = { cuadro: 24 };

/** Hasta cuántas piezas: más ya no se ven en el lienzo. */
export const GRUPO_MAX = 60;
export const FOTO_LADOS = [50, 75, 100, 150] as const;

const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const clampMm = (v: unknown) => (isNum(v) ? Math.max(-5000, Math.min(5000, v)) : 0);
const isId = (v: unknown): v is string => typeof v === 'string' && /^[\w:.-]{1,80}$/.test(v);
const isHex = (v: unknown): v is string => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
/** Una medida de superficie que se puede escribir: de 5 cm a 3 m, al medio milímetro. */
export const medidaFondo = (mm: number) => Math.round(Math.max(50, Math.min(3000, mm)) * 2) / 2;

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
    const f = (o.fondo && typeof o.fondo === 'object' ? o.fondo : {}) as Record<string, unknown>;
    const kind = typeof f.kind === 'string' && f.kind in FONDOS ? (f.kind as FondoId) : 'tapete';
    const m = (o.iman && typeof o.iman === 'object' ? o.iman : {}) as Record<string, unknown>;
    const iman = { on: typeof m.on === 'boolean' ? m.on : IMAN.on, gap: isNum(m.gap) ? Math.max(0, Math.min(30, m.gap)) : IMAN.gap };
    // sin `iman`: de la versión con órdenes fijos. «libre» tenía sus lugares (contados desde arriba a la izquierda); los demás se acomodan
    const legado = o.legado === 'acomodar' || o.legado === 'centrar' ? o.legado : o.iman === undefined ? (o.layout === 'libre' ? 'centrar' : 'acomodar') : undefined;
    return [{
      id: o.id, name: typeof o.name === 'string' && o.name.trim() ? o.name.slice(0, 60) : 'Grupo', items, iman,
      fondo: { kind, ...(isHex(f.color) ? { color: f.color.toLowerCase() } : {}), ...(FONDOS[kind] && isNum(f.w) && isNum(f.h) ? { w: medidaFondo(f.w), h: medidaFondo(f.h) } : {}) },
      updated: isNum(o.updated) ? o.updated : 0,
      ...(legado && items.length ? { legado } : {}),
    }];
  });
}
export const escribirGrupos = (list: Grupo[]) => JSON.stringify({ v: 2, grupos: list });

/** La clave de una pieza en el grupo: un diseño o una foto van una sola vez. */
export const claveDe = (p: Pieza) => (p.kind === 'diseno' ? `d:${p.design}` : `f:${p.photo}`);

/** El color de la superficie: el elegido si es de las suyas, o el primero. */
export function colorDe(g: Grupo) {
  const f = FONDOS[g.fondo.kind];
  if (!f) return undefined;
  return f.colors.find(([c]) => c === g.fondo.color)?.[0] ?? f.colors[0][0];
}

/* ---------- lugares ---------- */

export type Medida = [w: number, h: number];
export interface Caja { x: number; y: number; w: number; h: number }

/** La caja que encierra a todas. */
export function caja(list: Caja[]): Caja {
  if (!list.length) return { x: 0, y: 0, w: 0, h: 0 };
  const x0 = Math.min(...list.map((c) => c.x)), y0 = Math.min(...list.map((c) => c.y));
  const x1 = Math.max(...list.map((c) => c.x + c.w)), y1 = Math.max(...list.map((c) => c.y + c.h));
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

type FondoDe = FondoId | Grupo['fondo'];
const fondoDe = (f: FondoDe) => (typeof f === 'string' ? { kind: f } : f);
/** Lo que mide la superficie: la medida propia del grupo o la de siempre. */
export function medidaDe(f: FondoDe): Medida | undefined {
  const o = fondoDe(f), base = FONDOS[o.kind];
  return base && [o.w ?? base.w, o.h ?? base.h];
}
/** La superficie, centrada en el mm 0; sin superficie (el tapete), nada. */
export function superficie(f: FondoDe): Caja | undefined {
  const m = medidaDe(f);
  return m && { x: -m[0] / 2, y: -m[1] / 2, w: m[0], h: m[1] };
}
/** Dónde se pueden poner las piezas: la superficie sin su marco. */
export function zonaUtil(f: FondoDe): Caja | undefined {
  const s = superficie(f), m = MARCO[fondoDe(f).kind] ?? 0;
  return s && { x: s.x + m, y: s.y + m, w: s.w - 2 * m, h: s.h - 2 * m };
}

const r1 = (v: number) => Math.round(v * 10) / 10;

/**
 * Las acomoda en filas, en el orden dado, a `gap` mm entre sí y centradas en el mm 0: cada fila tan ancha como `ancho`
 * (la superficie) o, sin superficie, como un cuadrado. Es el «Acomodar» de abajo, y lo que hace un grupo viejo la primera vez.
 */
export function acomodar(sizes: Medida[], gap: number, ancho?: number): Caja[] {
  if (!sizes.length) return [];
  const area = sizes.reduce((a, [w, h]) => a + (w + gap) * (h + gap), 0);
  const max = Math.max(ancho ?? Math.sqrt(area) * 1.15, ...sizes.map((s) => s[0]));
  const rows: { items: number[]; w: number; h: number }[] = [];
  sizes.forEach(([w, h], i) => {
    const row = rows.at(-1);
    if (row && row.w + gap + w <= max + 0.01) { row.items.push(i); row.w += gap + w; row.h = Math.max(row.h, h); }
    else rows.push({ items: [i], w, h });
  });
  const total = rows.reduce((a, r) => a + r.h, 0) + gap * (rows.length - 1);
  const out: Caja[] = [];
  let y = -total / 2;
  for (const row of rows) {
    let x = -row.w / 2;
    for (const i of row.items) {
      const [w, h] = sizes[i];
      out[i] = { x: r1(x), y: r1(y + (row.h - h) / 2), w, h };
      x += w + gap;
    }
    y += row.h + gap;
  }
  return out;
}

/** Corre todas para que su conjunto quede centrado en el mm 0 (un grupo «libre» viejo contaba desde arriba a la izquierda). */
export function centrar(cajas: Caja[]): Caja[] {
  const b = caja(cajas), dx = -(b.x + b.w / 2), dy = -(b.y + b.h / 2);
  return cajas.map((c) => ({ ...c, x: r1(c.x + dx), y: r1(c.y + dy) }));
}

/** Una línea de guía del imán: vertical (`x`) u horizontal (`y`), en mm. */
export interface Guia { eje: 'x' | 'y'; at: number }

/**
 * El imán: dónde queda `c` si se suelta cerca de otra pieza o del borde de la zona. En cada eje, por separado, busca el
 * lugar más cercano a menos de `tol` mm: al lado de otra a `gap` mm (si se cruzan en el otro eje), alineada con su borde
 * o su centro, o contra el borde de la zona (a `gap`) y su centro. Lo que no está cerca queda donde estaba.
 */
export function imantar(c: Caja, otras: Caja[], gap: number, tol: number, zona?: Caja): { x: number; y: number; guias: Guia[] } {
  const eje = (pos: 'x' | 'y') => {
    const lado = pos === 'x' ? 'w' : 'h', otro = pos === 'x' ? 'y' : 'x', otroLado = pos === 'x' ? 'h' : 'w';
    const v = c[pos], len = c[lado];
    // [dónde iría, dónde se dibuja la guía]
    const cands: [number, number][] = [];
    for (const o of otras) {
      const cerca = c[otro] < o[otro] + o[otroLado] + tol && c[otro] + c[otroLado] > o[otro] - tol;
      const a = o[pos], b = o[pos] + o[lado];
      if (cerca) cands.push([b + gap, b + gap / 2], [a - gap - len, a - gap / 2]);
      // alineadas: mismo borde o mismo centro (sirve también lejos, para una fila pareja)
      cands.push([a, a], [b - len, b], [(a + b) / 2 - len / 2, (a + b) / 2]);
    }
    if (zona) {
      const a = zona[pos], b = zona[pos] + zona[lado];
      cands.push([a + gap, a + gap], [b - gap - len, b - gap], [(a + b) / 2 - len / 2, (a + b) / 2]);
    }
    let best: [number, number] | undefined, d = tol;
    for (const k of cands) { const e = Math.abs(k[0] - v); if (e <= d) { d = e; best = k; } }
    return best;
  };
  const x = eje('x'), y = eje('y'), guias: Guia[] = [];
  if (x) guias.push({ eje: 'x', at: x[1] });
  if (y) guias.push({ eje: 'y', at: y[1] });
  return { x: r1(x?.[0] ?? c.x), y: r1(y?.[0] ?? c.y), guias };
}

/** Los índices en orden de lectura (de arriba abajo en filas de `fila` mm, de izquierda a derecha): para «Acomodar». */
export function enLectura(cajas: Caja[], fila = 30): number[] {
  const row = (c: Caja) => Math.round((c.y + c.h / 2) / fila);
  return cajas.map((_, i) => i).sort((a, b) => row(cajas[a]) - row(cajas[b]) || cajas[a].x - cajas[b].x);
}

/** Dónde entra una pieza nueva: a la derecha de todo, arriba, a `gap` mm; la primera, al centro. */
export function alLado(cajas: Caja[], size: Medida, gap = IMAN.gap) {
  if (!cajas.length) return { x: r1(-size[0] / 2), y: r1(-size[1] / 2) };
  const b = caja(cajas);
  return { x: r1(b.x + b.w + gap), y: r1(b.y) };
}

/** Un nombre que todavía no se usa: «Grupo», «Grupo 2»… */
export function nombreLibre(base: string, usados: string[]) {
  const taken = new Set(usados.map((n) => n.trim().toLowerCase()));
  if (!taken.has(base.trim().toLowerCase())) return base;
  for (let i = 2; ; i++) if (!taken.has(`${base} ${i}`.toLowerCase())) return `${base} ${i}`;
}
