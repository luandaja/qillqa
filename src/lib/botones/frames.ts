// Marcos: una banda decorativa alrededor de la cara visible que va encima de las capas; el contenido se ve por la
// «ventana» del medio. Todo en mm, con el origen en el centro de la pieza. La banda va desde el borde de la cara
// (y sangra hasta el corte, para que el doblez quede cubierto) hasta `width` mm hacia adentro.
import { SHAPES, refOf, type ShapeId } from './config';
import { isButton, shapeOf, type SurfaceId } from '../productos/superficies';
import { mix } from './color';

type Ctx = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
const DEG = Math.PI / 180;

export const FRAME_GAPS = { none: 'Sin hueco', top: 'Hueco arriba', bottom: 'Hueco abajo', both: 'Arriba y abajo' } as const;
export type FrameGap = keyof typeof FRAME_GAPS;

type Ink = 'a' | 'b' | 'c' | 'd';

interface FrameInfo {
  label: string;
  /** Ocasiones en que luce (para filtrar en el panel). */
  tags: readonly string[];
  /** Ancho de banda por defecto (mm). */
  width: number;
  a: string; b: string; c?: string; d?: string;
  /** Qué colores se pueden cambiar (los demás son fijos: arcoíris, wiphala). */
  inks: readonly Ink[];
  /** Acepta un tramo liso para texto (`gap`). */
  gap: boolean;
  /** Color que se lee sobre el tramo liso (por defecto b). */
  text?: Ink;
}

/** Catálogo de marcos: nombre, ocasiones y valores por defecto. */
export const FRAMES = {
  liso: { label: 'Liso con filete', tags: ['todo'], width: 4.5, a: '#1D3557', b: '#F4EDE1', inks: ['a', 'b'], gap: true },
  tocapu: { label: 'Tocapu', tags: ['andino', 'fiestas patrias', 'cultura'], width: 6, a: '#F4EDE1', b: '#B3122E', c: '#1D3557', d: '#F2B705', inks: ['a', 'b', 'c', 'd'], gap: true },
  grada: { label: 'Escalonado', tags: ['andino', 'cultura', 'aniversario'], width: 5.5, a: '#F4EDE1', b: '#B3122E', c: '#1D3557', inks: ['a', 'b', 'c'], gap: true },
  kene: { label: 'Kené', tags: ['amazónico', 'cultura', 'naturaleza'], width: 6, a: '#F3E9D2', b: '#1B1B1B', c: '#D9542B', inks: ['a', 'b', 'c'], gap: true },
  chakana: { label: 'Chakana en las esquinas', tags: ['andino', 'cultura', 'graduación'], width: 5.5, a: '#1D3557', b: '#F2B705', c: '#B3122E', inks: ['a', 'b', 'c'], gap: true },
  wiphala: { label: 'Cuadritos wiphala', tags: ['andino', 'orgullo', 'diversidad'], width: 6, a: '#FFFFFF', b: '#000000', inks: ['a'], gap: true },
  bandera: { label: 'Escarapela rojo y blanco', tags: ['fiestas patrias', 'escuela', 'deportes'], width: 6, a: '#D91023', b: '#FFFFFF', inks: ['a', 'b'], gap: true, text: 'a' },
  flores: { label: 'Guirnalda de flores', tags: ['cumpleaños', 'día de la madre', 'primavera', 'boda'], width: 6, a: '#F7E7CE', b: '#E07A5F', c: '#5E9C76', d: '#F2B705', inks: ['a', 'b', 'c', 'd'], gap: true },
  acebo: { label: 'Acebo navideño', tags: ['navidad'], width: 6.5, a: '#FFFFFF', b: '#1E6B3A', c: '#D62828', inks: ['a', 'b', 'c'], gap: true },
  luces: { label: 'Luces de colores', tags: ['navidad', 'año nuevo', 'fiesta'], width: 6.5, a: '#2E3B7C', b: '#F2B705', c: '#FF4D5A', d: '#3FD0C9', inks: ['a', 'b', 'c', 'd'], gap: true },
  serpentinas: { label: 'Serpentinas y confeti', tags: ['año nuevo', 'cumpleaños', 'fiesta', 'carnaval'], width: 6, a: '#FFFFFF', b: '#FF1F8E', c: '#00A6D6', d: '#F2B705', inks: ['a', 'b', 'c', 'd'], gap: true },
  estrellas: { label: 'Estrellas', tags: ['cumpleaños', 'niños', 'logros', 'navidad', 'noche'], width: 5.5, a: '#1D3557', b: '#F2B705', c: '#FFFFFF', inks: ['a', 'b', 'c'], gap: true },
  corazones: { label: 'Corazones', tags: ['san valentín', 'amistad', 'día de la madre', 'boda'], width: 5.5, a: '#FFE3E8', b: '#D62839', c: '#FF8FAB', inks: ['a', 'b', 'c'], gap: true },
  feston: { label: 'Festón', tags: ['baby shower', 'niños', 'kawaii', 'cumpleaños'], width: 5, a: '#FF8FAB', b: '#FFFFFF', inks: ['a', 'b'], gap: true },
  encaje: { label: 'Encaje', tags: ['boda', 'bautizo', 'primera comunión', 'día de la madre'], width: 6, a: '#FFFFFF', b: '#B79E78', inks: ['a', 'b'], gap: true },
  puntadas: { label: 'Costura', tags: ['hecho a mano', 'escuela', 'kawaii', 'todo'], width: 5, a: '#2F4A7A', b: '#F2B705', inks: ['a', 'b'], gap: true },
  ticket: { label: 'Ticket', tags: ['eventos', 'cine', 'conciertos', 'fiesta'], width: 5.5, a: '#F2B705', b: '#18211D', inks: ['a', 'b'], gap: true },
  pelicula: { label: 'Tira de película', tags: ['cine', 'fotos', 'recuerdos'], width: 6, a: '#2B2B2B', b: '#F4EDE1', inks: ['a', 'b'], gap: true },
  polaroid: { label: 'Polaroid', tags: ['fotos', 'amistad', 'recuerdos', 'viajes'], width: 4.5, a: '#FBFAF6', b: '#D8D3C8', inks: ['a', 'b'], gap: false },
  sello: { label: 'Sello postal', tags: ['viajes', 'cartas', 'amistad', 'vintage'], width: 5.5, a: '#FFFFFF', b: '#B3122E', c: '#1D3557', inks: ['a', 'b', 'c'], gap: false },
  soga: { label: 'Soga', tags: ['campamento', 'náutico', 'rústico', 'scouts'], width: 5, a: '#F4EDE1', b: '#D4A55E', c: '#6B4423', inks: ['a', 'b', 'c'], gap: true },
  laurel: { label: 'Laurel', tags: ['premios', 'graduación', 'deportes', 'logros'], width: 6, a: '#1D3557', b: '#E9C46A', inks: ['a', 'b'], gap: true },
  cuadros: { label: 'Cuadros de meta', tags: ['deportes', 'carreras', 'logros', 'cumpleaños'], width: 5, a: '#FFFFFF', b: '#18211D', inks: ['a', 'b'], gap: true },
  arcoiris: { label: 'Arcoíris', tags: ['orgullo', 'niños', 'cumpleaños', 'alegría'], width: 6.5, a: '#FFFFFF', b: '#000000', inks: ['a'], gap: true },
  neon: { label: 'Neón', tags: ['fiesta', 'noche', 'año nuevo', 'gamer'], width: 5.5, a: '#1B1035', b: '#FF2BD6', c: '#00E5FF', inks: ['a', 'b', 'c'], gap: true },
  halloween: { label: 'Calabazas y velas', tags: ['halloween', 'día de muertos'], width: 6.5, a: '#4B2A6B', b: '#F28C28', c: '#F7E9C8', d: '#9BC53D', inks: ['a', 'b', 'c', 'd'], gap: true },
} satisfies Record<string, FrameInfo>;
export type FrameId = keyof typeof FRAMES;

export interface Frame {
  id: FrameId;
  /** Ancho de la banda en mm, desde el borde de la cara hacia adentro (3–9). */
  width: number;
  /** a = base de la banda (y lo que se dobla), b = motivo, c y d = acentos (ver `FRAMES[id].inks`). */
  a: string; b: string; c?: string; d?: string;
  /** Tramo liso (sin motivos) arriba y/o abajo, para escribir encima. */
  gap?: FrameGap;
  /** Largo del tramo liso (1 = normal). */
  gapSize?: number;
  /** Cuántos motivos caben (1 = normal; más = más juntos y chicos de paso). */
  dens?: number;
  /** Filete en el borde de adentro: grosor en mm (0 = sin filete) y su color. */
  line?: number; lineColor?: string;
  /** Sombra suave hacia la ventana, como si el marco estuviera encima. */
  shade?: boolean;
  /** Opacidad del marco (0.3–1). */
  alpha?: number;
}

/** Marcos en los que «Motivos» no cambia nada (bandas lisas o cuadrículas fijas). */
export const FRAME_FIXED: readonly FrameId[] = ['liso', 'chakana', 'wiphala', 'polaroid', 'cuadros', 'arcoiris', 'neon'];
export const FRAME_DENS = { min: 0.6, max: 1.6 } as const;
export const FRAME_GAP_SIZE = { min: 0.6, max: 1.3 } as const;

export const FRAME_WIDTH = { min: 3, max: 9 } as const;

/** Marco nuevo con los valores por defecto del catálogo. */
export function newFrame(id: FrameId, o: Partial<Omit<Frame, 'id'>> = {}): Frame {
  const f: FrameInfo = FRAMES[id];
  const out: Frame = { id, width: f.width, a: f.a, b: f.b, ...(f.c ? { c: f.c } : {}), ...(f.d ? { d: f.d } : {}), ...o };
  return out;
}

/* ---------- geometría ---------- */

interface G {
  round: boolean;
  /** Radio (o medio lado) de la cara visible. */
  R: number;
  side: number;
  /** Ancho real de la banda. */
  w: number;
  a: string; b: string; c: string; d: string;
  top: boolean; bottom: boolean;
  /** Huecos: medio ángulo arriba y abajo (círculo, en grados) y fracción del lado (cuadrado). */
  gt: number; gb: number; gs: number;
  /** Multiplicador de motivos. */
  dens: number;
  /** px por mm (para desenfoques). */
  k: number;
}

/** Ventana: el hueco por donde se ve el contenido. x, y = centro; w, h = tamaño (en el círculo, w = h = diámetro). */
export interface FrameWindow { x: number; y: number; w: number; h: number; round: boolean; /** medio lado o radio útil */ r: number }

/** Huecos: medio ángulo en el círculo y fracción del lado en el cuadrado. */
export const FRAME_GAP = { top: 54, bottom: 46, square: 0.72 } as const;


const clampTo = (v: number, r: { min: number; max: number }) => Math.max(r.min, Math.min(r.max, Number.isFinite(v) ? v : 1));
const gapsOf = (fr: Frame) => {
  const k = clampTo(fr.gapSize ?? 1, FRAME_GAP_SIZE);
  return { gt: Math.min(88, FRAME_GAP.top * k), gb: Math.min(88, FRAME_GAP.bottom * k), gs: Math.min(0.95, FRAME_GAP.square * k) };
};

/** Los tamaños chicos usan el marco de su familia escalado entero (motivos, ancho y aire), como un dibujo. */
export const frameUnit = (shape: SurfaceId) => (isButton(shape) ? SHAPES[shape].face / SHAPES[refOf(shape)].face : 1);

function geo(fr: Frame, shape: ShapeId, k = 1): G {
  const u = frameUnit(shape);
  const { face, round } = SHAPES[refOf(shape)];
  const side = SHAPES[shape].side / u;
  const info: FrameInfo = FRAMES[fr.id];
  const gap = info.gap ? fr.gap ?? 'none' : 'none';
  const g: G = {
    round, R: face / 2, side,
    w: Math.max(FRAME_WIDTH.min, Math.min(FRAME_WIDTH.max, fr.width || info.width)),
    a: fr.a, b: fr.b, c: fr.c ?? info.c ?? fr.b, d: fr.d ?? info.d ?? fr.c ?? fr.b,
    top: gap === 'top' || gap === 'both', bottom: gap === 'bottom' || gap === 'both', k,
    ...gapsOf(fr), dens: clampTo(fr.dens ?? 1, FRAME_DENS),
  };
  PAINTERS[fr.id]?.fit?.(g);
  return g;
}

/** Color para escribir sobre el tramo liso de la banda. */
export const frameInk = (fr: Frame): string => {
  const k = (FRAMES[fr.id] as FrameInfo | undefined)?.text ?? 'b';
  return fr[k] ?? fr.b;
};

/** Ancho real de la banda (algunos marcos lo ajustan para que sus cuadros calcen justo). */
export const frameWidth = (shape: ShapeId, fr: Frame) => (FRAMES[fr.id] && !SHAPES[shape].heart ? geo(fr, shape).w * frameUnit(shape) : 0);
/** El corazón no lleva marco: sus bandas siguen un círculo o un cuadrado. */
export const framesFit = (shape: SurfaceId): shape is Exclude<ShapeId, 'heart'> => isButton(shape) && !SHAPES[shape].heart;

const windowOf = (g: G, id: FrameId): FrameWindow => {
  const own = PAINTERS[id]?.win?.(g);
  if (own) return own;
  const h = g.R - g.w;
  return { x: 0, y: 0, w: 2 * h, h: 2 * h, round: g.round, r: h };
};

/** Ventana del marco (sin marco: la cara entera). Para ubicar el contenido de una plantilla. */
export function frameWindow(shape: SurfaceId, fr?: Frame): FrameWindow {
  const { face, round, tall = 1 } = shapeOf(shape);
  if (!fr || !FRAMES[fr.id] || !framesFit(shape)) return { x: 0, y: 0, w: face, h: face * tall, round, r: (face * tall) / 2 };
  const u = frameUnit(shape), v = windowOf(geo(fr, shape), fr.id);
  return { ...v, x: v.x * u, y: v.y * u, w: v.w * u, h: v.h * u, r: v.r * u };
}

/* ---------- recorridos: la banda como una pista ---------- */

interface Pt { x: number; y: number; rot: number; corner: boolean }
interface Track { L: number; at: (s: number) => Pt; gaps: [number, number][]; corners: number[] }

/**
 * Pista a `inset` mm del borde de la cara, recorrida en sentido horario desde arriba al centro.
 * En cada punto, el eje x local sigue la pista y el y local apunta hacia adentro (−y = hacia el borde).
 * En el cuadrado, `rc` redondea las esquinas; con rc = 0 la esquina exacta da `corner` (giro de 45°).
 */
function track(g: G, inset: number, rc = 0): Track {
  const m = g.R - inset;
  if (g.round) {
    const gaps: [number, number][] = [];
    if (g.top) gaps.push([0, g.gt * DEG * m]);
    if (g.bottom) gaps.push([Math.PI * m, g.gb * DEG * m]);
    return {
      L: TAU * m, gaps, corners: [],
      at: (s) => { const t = s / m; return { x: m * Math.sin(t), y: -m * Math.cos(t), rot: t, corner: false }; },
    };
  }
  const r = Math.max(0, Math.min(rc, m)), e = m - r, q = (Math.PI * r) / 2, Q = 2 * e + q, L = 4 * Q;
  const half = (g.R - g.w) * g.gs;
  const gaps: [number, number][] = [];
  if (g.top) gaps.push([0, half]);
  if (g.bottom) gaps.push([L / 2, half]);
  const at = (s0: number): Pt => {
    const s = ((s0 % L) + L) % L;
    const k = Math.floor(s / Q + 1e-9) % 4, u = s - k * Q;
    let x: number, y: number, rot: number, corner = false;
    if (!r && Math.abs(u - e) < 1e-6) { x = m; y = -m; rot = Math.PI / 4; corner = true; }
    else if (u <= e) { x = u; y = -m; rot = 0; }
    else if (u < e + q) { const f = (u - e) / r; x = e + r * Math.sin(f); y = -e - r * Math.cos(f); rot = f; }
    else { x = m; y = -e + (u - e - q); rot = Math.PI / 2; }
    const turn = [[x, y], [-y, x], [-x, -y], [y, -x]][k];
    return { x: turn[0], y: turn[1], rot: rot + (k * Math.PI) / 2, corner };
  };
  return { L, at, gaps, corners: r ? [] : [0, 1, 2, 3].map((k) => e + k * Q) };
}

const wrap = (d: number, L: number) => ((((d + L / 2) % L) + L) % L) - L / 2;
const inGap = (t: Track, s: number, margin = 0) => t.gaps.some(([c, h]) => Math.abs(wrap(s - c, t.L)) < h + margin);

/** Tramos de la pista fuera de los huecos ([desde, hasta], hasta puede pasar de L). null = pista cerrada. */
function runs(t: Track): [number, number][] | null {
  if (!t.gaps.length) return null;
  const gs = t.gaps.map(([c, h]) => [c - h, c + h]).sort((p, q) => p[0] - q[0]);
  return gs.map((gp, i) => {
    const next = gs[(i + 1) % gs.length];
    return [gp[1], next[0] + (i + 1 === gs.length ? t.L : 0)] as [number, number];
  });
}

/** Traza la pista entre s0 y s1 (con las esquinas exactas). */
function pathRun(ctx: Ctx, t: Track, s0: number, s1: number, offset?: (s: number) => number) {
  const list = new Set<number>([s0, s1]);
  const step = 0.3;
  for (let s = s0; s < s1; s += step) list.add(s);
  for (const c of t.corners) for (const c2 of [c - t.L, c, c + t.L]) if (c2 > s0 && c2 < s1) list.add(c2);
  [...list].sort((p, q) => p - q).forEach((s, i) => {
    const p = t.at(s);
    const o = offset ? offset(s) : 0;
    const x = p.x - Math.sin(p.rot) * o, y = p.y + Math.cos(p.rot) * o;
    if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
  });
}

/** Contorno cerrado a `inset` mm del borde de la cara. */
function loop(ctx: Ctx, g: G, inset: number, rc = 0) {
  const m = g.R - inset;
  if (g.round) { ctx.moveTo(m, 0); ctx.arc(0, 0, m, 0, TAU); }
  else if (rc > 0) ctx.roundRect(-m, -m, 2 * m, 2 * m, Math.min(rc, m));
  else ctx.rect(-m, -m, 2 * m, 2 * m);
}

interface LineOpts { rc?: number; cap?: CanvasLineCap; dash?: number[]; offset?: (s: number) => number }

/** Línea a lo largo de la banda (se corta en los huecos). */
function line(ctx: Ctx, g: G, inset: number, width: number, color: string, o: LineOpts = {}) {
  const t = track(g, inset, o.rc);
  ctx.save();
  Object.assign(ctx, { strokeStyle: color, lineWidth: width, lineJoin: o.rc ? 'round' : 'miter', lineCap: o.cap ?? 'butt', miterLimit: 4 });
  if (o.dash) ctx.setLineDash(o.dash);
  ctx.beginPath();
  const rs = runs(t);
  if (!rs && !o.offset) loop(ctx, g, inset, o.rc);
  else if (!rs) { pathRun(ctx, t, 0, t.L, o.offset); ctx.closePath(); }
  else rs.forEach(([a, b]) => pathRun(ctx, t, a, b, o.offset));
  ctx.stroke();
  ctx.restore();
}

/** Franja entre dos distancias al borde de la cara (negativo = hacia afuera, hasta el corte). */
function strip(ctx: Ctx, g: G, i0: number, i1: number, color: string) {
  if (!g.top && !g.bottom) {
    ctx.beginPath();
    loop(ctx, g, i0);
    loop(ctx, g, i1);
    ctx.fillStyle = color;
    ctx.fill('evenodd');
  } else line(ctx, g, (i0 + i1) / 2, i1 - i0, color);
}

const base = (ctx: Ctx, g: G, color = g.a) => { ctx.fillStyle = color; ctx.fillRect(-g.side, -g.side, 2 * g.side, 2 * g.side); };
const bleed = (g: G) => g.side / 2 - g.R + 2;

interface AlongOpts { mult?: [number, number]; phase?: number; rc?: number; margin?: number; keep?: boolean }
interface Spot { i: number; n: number; p: number; corner: boolean; x: number; y: number; s: number; /** giro de la pista (para enderezar motivos) */ rot: number }

/** Reparte `n` motivos a lo largo de la pista (n múltiplo de `mult`: [cuadrado, círculo]), saltando los huecos. */
function along(ctx: Ctx, g: G, inset: number, pitch: number, fn: (o: Spot) => void, o: AlongOpts = {}) {
  const t = track(g, inset, o.rc ?? 0);
  pitch /= g.dens;
  const mult = (o.mult ?? [8, 4])[g.round ? 1 : 0];
  const n = Math.max(mult, Math.round(t.L / pitch / mult) * mult);
  const p = t.L / n;
  for (let i = 0; i < n; i++) {
    const s = (i + (o.phase ?? 0)) * p;
    if (!o.keep && inGap(t, s, (o.margin ?? 0.5) * p)) continue;
    const q = t.at(s);
    ctx.save();
    ctx.translate(q.x, q.y);
    ctx.rotate(q.rot);
    fn({ i, n, p, corner: q.corner, x: q.x, y: q.y, s, rot: q.rot });
    ctx.restore();
  }
  return { n, p, t };
}

interface Cell {
  i: number; n: number;
  /** Índice simétrico (desde la punta más cercana de su lado), para que cada lado sea un espejo. */
  j: number;
  /** Ancho de la celda a media banda. */
  cw: number;
  corner: boolean;
  /** Traza la celda (sangra hacia afuera hasta el corte), achicada `pad` mm por los lados de adentro. */
  box: (pad?: number) => void;
}

/**
 * Celdas que llenan la banda. Cuadrado: una celda w × w en cada esquina y celdas enteras en cada lado.
 * Círculo: n sectores iguales (n múltiplo de mult[1]). El origen queda al centro de la parte visible de la celda.
 */
function cells(ctx: Ctx, g: G, pitch: number, fn: (c: Cell) => void, o: { mult?: number; corners?: boolean } = {}) {
  const { R, w } = g;
  const out = bleed(g);
  pitch /= g.dens;
  if (g.round) {
    const m = R - w / 2, mult = o.mult ?? 4;
    const n = Math.max(mult, Math.round((TAU * m) / pitch / mult) * mult);
    const da = TAU / n, t = track(g, w / 2);
    for (let i = 0; i < n; i++) {
      const th = i * da;
      if (inGap(t, th * m, 0.45 * da * m)) continue;
      ctx.save();
      ctx.rotate(th);
      ctx.translate(0, -m);
      const box = (pad = 0) => {
        const ro = R + out, ri = R - w + pad;
        const ao = da / 2 - Math.asin(Math.min(1, pad / ro)), ai = da / 2 - Math.asin(Math.min(1, pad / ri));
        ctx.beginPath();
        ctx.arc(0, m, ro, -Math.PI / 2 - ao, -Math.PI / 2 + ao);
        ctx.arc(0, m, ri, -Math.PI / 2 + ai, -Math.PI / 2 - ai, true);
        ctx.closePath();
      };
      fn({ i, n, j: i, cw: da * m, corner: false, box });
      ctx.restore();
    }
    return;
  }
  const h = R - w;
  const n = Math.max(1, Math.round((2 * h) / pitch));
  const cw = (2 * h) / n;
  const half = h * g.gs;
  for (let k = 0; k < 4; k++) {
    ctx.save();
    ctx.rotate((k * Math.PI) / 2);
    const bare = (k === 0 && g.top) || (k === 2 && g.bottom);
    for (let i = 0; i < n; i++) {
      const x = -h + (i + 0.5) * cw;
      if (bare && Math.abs(x) < half + cw * 0.45) continue;
      ctx.save();
      ctx.translate(x, -R + w / 2);
      const box = (pad = 0) => { ctx.beginPath(); ctx.rect(-cw / 2 + pad, -w / 2 - out, cw - 2 * pad, w + out - pad); };
      fn({ i, n, j: Math.min(i, n - 1 - i), cw, corner: false, box });
      ctx.restore();
    }
    if (o.corners !== false) {
      ctx.save();
      ctx.translate(R - w / 2, -R + w / 2);
      const box = (pad = 0) => { ctx.beginPath(); ctx.rect(-w / 2 + pad, -w / 2 - out, w + out - pad, w + out - pad); };
      fn({ i: k, n: 4, j: -1, cw: w, corner: true, box });
      ctx.restore();
    }
    ctx.restore();
  }
}

/** Cuadrícula de `rows` filas de celdas que sangran hacia afuera. color(i, j, ring) → color o null. */
function grid(ctx: Ctx, g: G, rows: number, color: (i: number, j: number) => string | null, o: { mult?: number } = {}) {
  const { R, w } = g;
  const s = w / rows, out = bleed(g);
  if (g.round) {
    const m = R - w / 2, mult = o.mult ?? 2;
    const n = Math.max(mult, Math.round((TAU * m) / s / mult) * mult);
    const da = TAU / n, t = track(g, w / 2);
    for (let i = 0; i < n; i++) {
      if (inGap(t, i * da * m, 0.45 * da * m)) continue;
      for (let j = 0; j < rows; j++) {
        const col = color(i, j);
        if (!col) continue;
        const ro = j ? R - j * s : R + out, ri = R - (j + 1) * s;
        const a0 = -Math.PI / 2 + (i - 0.5) * da, a1 = a0 + da;
        ctx.beginPath();
        ctx.arc(0, 0, ro, a0, a1);
        ctx.arc(0, 0, ri, a1, a0, true);
        ctx.closePath();
        ctx.fillStyle = col;
        ctx.fill();
        // costura invisible entre sectores vecinos
        ctx.strokeStyle = col; ctx.lineWidth = 0.05; ctx.stroke();
      }
    }
    return;
  }
  const k = Math.round((2 * R) / s), c = (2 * R) / k;
  const half = (R - w) * g.gs;
  for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) {
    if (i >= rows && j >= rows && i < k - rows && j < k - rows) continue;
    let x = -R + i * c, y = -R + j * c, cwid = c, chei = c;
    const cx = x + c / 2, cy = y + c / 2;
    const onTop = j < rows && i >= rows && i < k - rows, onBottom = j >= k - rows && i >= rows && i < k - rows;
    if ((onTop && g.top) || (onBottom && g.bottom)) if (Math.abs(cx) < half + c * 0.45) continue;
    const col = color(i, j);
    if (!col) continue;
    if (i === 0) { x -= out; cwid += out; }
    if (i === k - 1) cwid += out;
    if (j === 0) { y -= out; chei += out; }
    if (j === k - 1) chei += out;
    ctx.fillStyle = col;
    // un pelo más grande: sin rendijas entre celdas vecinas
    ctx.fillRect(x - 0.02, y - 0.02, cwid + 0.04, chei + 0.04);
    void cy;
  }
}

/* ---------- piezas de dibujo ---------- */

const CHAKANA = [[-0.5, -2.5], [0.5, -2.5], [0.5, -1.5], [1.5, -1.5], [1.5, -0.5], [2.5, -0.5], [2.5, 0.5], [1.5, 0.5], [1.5, 1.5], [0.5, 1.5], [0.5, 2.5], [-0.5, 2.5], [-0.5, 1.5], [-1.5, 1.5], [-1.5, 0.5], [-2.5, 0.5], [-2.5, -0.5], [-1.5, -0.5], [-1.5, -1.5], [-0.5, -1.5]];

const poly = (ctx: Ctx, pts: number[][], k = 1, x = 0, y = 0) => {
  pts.forEach(([p, q], i) => (i ? ctx.lineTo(x + p * k, y + q * k) : ctx.moveTo(x + p * k, y + q * k)));
  ctx.closePath();
};
const disc = (ctx: Ctx, x: number, y: number, r: number) => { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); };

/** Chakana de `size` mm de lado (con un hueco cuadrado al centro si `hole`). */
function chakana(ctx: Ctx, size: number, hole = 0) {
  ctx.beginPath();
  poly(ctx, CHAKANA, size / 5);
  if (hole) ctx.rect(-hole / 2, -hole / 2, hole, hole);
}

/** Glifos de tocapu en un cuadro de `s` mm. */
function glyph(ctx: Ctx, kind: number, s: number) {
  const u = s / 8;
  ctx.beginPath();
  if (kind === 0) {
    ctx.rect(-3 * u, -3 * u, 6 * u, 6 * u); ctx.rect(-1.8 * u, -1.8 * u, 3.6 * u, 3.6 * u); ctx.rect(-0.8 * u, -0.8 * u, 1.6 * u, 1.6 * u);
    ctx.fill('evenodd');
    return;
  }
  if (kind === 1) poly(ctx, CHAKANA, u * 1.2);
  else if (kind === 2) { for (let p = -1; p <= 1; p++) for (let q = -1; q <= 1; q++) if (!((p + q) & 1)) ctx.rect((p * 2 - 1) * u, (q * 2 - 1) * u, 2 * u, 2 * u); }
  else if (kind === 3) {
    for (let k = -2; k <= 2; k++) { ctx.rect((k * 1.4 - 0.7) * u, (k * 1.4 - 0.7) * u, 1.4 * u, 1.4 * u); if (k) ctx.rect((k * 1.4 - 0.7) * u, (-k * 1.4 - 0.7) * u, 1.4 * u, 1.4 * u); }
  } else {
    poly(ctx, [[-3, -3], [3, -3], [0, 0]], u);
    poly(ctx, [[-3, 3], [3, 3], [0, 0]], u);
  }
  ctx.fill();
}

/** Estrella de n puntas, una apuntando hacia −y. */
function star(ctx: Ctx, x: number, y: number, r: number, inner = 0.45, n = 5) {
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * inner : r;
    if (i) ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); else ctx.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
  }
  ctx.closePath();
}

/** Corazón de `s` mm, lóbulos hacia −y. */
function heart(ctx: Ctx, x: number, y: number, s: number) {
  const r = s / 2;
  ctx.moveTo(x, y + r * 0.95);
  ctx.bezierCurveTo(x - r * 1.25, y + r * 0.1, x - r * 0.75, y - r * 1.05, x, y - r * 0.45);
  ctx.bezierCurveTo(x + r * 0.75, y - r * 1.05, x + r * 1.25, y + r * 0.1, x, y + r * 0.95);
  ctx.closePath();
}

/** Hoja en punta: nace en (0,0) y crece hacia `ang`. */
function leaf(ctx: Ctx, len: number, wid: number, ang: number, x = 0, y = 0) {
  const c = Math.cos(ang), s = Math.sin(ang);
  const P = (u: number, v: number) => [x + u * c - v * s, y + u * s + v * c];
  const [x0, y0] = P(0, 0), [x1, y1] = P(len, 0), [ax, ay] = P(len * 0.45, wid), [bx, by] = P(len * 0.45, -wid);
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo(ax, ay, x1, y1);
  ctx.quadraticCurveTo(bx, by, x0, y0);
  ctx.closePath();
}

/** Hoja de acebo con púas: nace en (0,0) hacia `ang`. */
function holly(ctx: Ctx, len: number, wid: number, ang: number) {
  const c = Math.cos(ang), s = Math.sin(ang);
  const P = (u: number, v: number) => [u * c - v * s, u * s + v * c];
  const env = (t: number) => Math.sin(Math.PI * Math.min(1, t * 1.08)) ** 0.7;
  const pts: number[][] = [[0, 0]];
  const spikes = 3;
  for (const side of [1, -1]) {
    const seq: number[][] = [];
    for (let k = 0; k <= spikes * 2; k++) {
      const t = 0.1 + (k / (spikes * 2)) * 0.85;
      const tip = k % 2 === 1;
      seq.push([t * len, side * wid * env(t) * (tip ? 1.15 : 0.62)]);
    }
    if (side === 1) pts.push(...seq, [len, 0]);
    else pts.push(...seq.reverse());
  }
  pts.forEach(([u, v], i) => { const [px, py] = P(u, v); if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); });
  ctx.closePath();
}

/* ---------- los marcos ---------- */

interface Painter {
  /** Pinta la banda (ya recortada a «pieza menos ventana»). */
  draw: (ctx: Ctx, g: G) => void;
  /** Encima, sin recorte (puede entrar en la ventana: muescas del ticket). */
  over?: (ctx: Ctx, g: G) => void;
  /** Ventana propia (polaroid). */
  win?: (g: G) => FrameWindow;
  /** Ajusta el ancho para que las celdas calcen. */
  fit?: (g: G) => void;
}

const WIPHALA = ['#D52B1E', '#F28C28', '#F7D117', '#FFFFFF', '#1E9C3E', '#1F5FAD', '#6B2C91'];
const RAINBOW = ['#E63946', '#F4882A', '#F7C52B', '#3BA55C', '#2F7BD8', '#7B3FB8'];

const PAINTERS: Record<FrameId, Painter> = {
  liso: {
    draw: (ctx, g) => {
      base(ctx, g);
      line(ctx, g, g.w - 1.1, 0.6, g.b);
    },
  },

  tocapu: {
    draw: (ctx, g) => {
      base(ctx, g);
      const GL = [0, 2, 4, 3];
      cells(ctx, g, g.w * 1.05, (c) => {
        c.box(0.25);
        ctx.fillStyle = c.corner ? g.d : (g.round ? c.i : c.j) & 1 ? g.c : g.b;
        ctx.fill();
        ctx.fillStyle = g.a;
        const s = Math.min(c.cw, g.w) - 1.5;
        if (c.corner) glyph(ctx, 1, s);
        else glyph(ctx, GL[(g.round ? c.i : c.j) % 4], s);
      });
    },
  },

  grada: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      const rail = 0.7, outer = 0.8, gp = 0.55;
      strip(ctx, g, -bleed(g), outer, g.b);
      strip(ctx, g, w - rail, w, g.c);
      const y0 = -w / 2 + outer, y1 = w / 2 - rail - gp, H = (y1 - y0) / 3;
      cells(ctx, g, w * 1.55, (c) => {
        if (c.corner) {
          ctx.fillStyle = g.c;
          chakana(ctx, w - 1.8);
          ctx.fill();
          return;
        }
        const W = c.cw - 2 * gp;
        // pirámide escalonada que sube desde el borde
        ctx.fillStyle = g.b;
        ctx.beginPath();
        for (let k = 0; k < 3; k++) {
          const ww = (W * (3 - k)) / 3;
          ctx.rect(-ww / 2, y0 + k * H - 0.02, ww, H + 0.04);
        }
        ctx.fill();
        // gradas invertidas que cuelgan del filete, entre pirámides
        if (c.i > 0 || g.round) {
          ctx.fillStyle = g.c;
          ctx.beginPath();
          const x = -c.cw / 2;
          const w1 = c.cw - W / 3 - 2 * gp, w2 = c.cw - (2 * W) / 3 - 2 * gp;
          ctx.rect(x - w1 / 2, y1 - H + gp, w1, H - gp + 0.6);
          if (w2 > 0.6) ctx.rect(x - w2 / 2, y1 - 2 * H + gp, w2, H + 0.04);
          ctx.fill();
        }
      });
    },
  },

  kene: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      line(ctx, g, 0.75, 0.6, g.b);
      line(ctx, g, w - 0.75, 0.6, g.b);
      line(ctx, g, w / 2, 0.5, g.b);
      const d = (w - 2.9) / 2;
      along(ctx, g, w / 2, w * 1.35, (o) => {
        if (o.corner) ctx.rotate(-Math.PI / 4);
        // rombo escalonado con su cruz
        const u = d / 3;
        const pts = [[0, -3], [1, -3], [1, -2], [2, -2], [2, -1], [3, -1], [3, 1], [2, 1], [2, 2], [1, 2], [1, 3], [-1, 3], [-1, 2], [-2, 2], [-2, 1], [-3, 1], [-3, -1], [-2, -1], [-2, -2], [-1, -2], [-1, -3]];
        ctx.beginPath();
        poly(ctx, pts.map(([p, q]) => [p, q === -3 ? -3 : q]), u);
        ctx.fillStyle = g.a;
        ctx.fill();
        Object.assign(ctx, { strokeStyle: g.b, lineWidth: 0.5, lineJoin: 'miter' });
        ctx.stroke();
        ctx.fillStyle = g.c;
        ctx.beginPath();
        ctx.rect(-u * 0.9, -u * 0.9, u * 1.8, u * 1.8);
        ctx.fill();
      }, { mult: [8, 4] });
    },
  },

  chakana: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w, R } = g;
      line(ctx, g, 0.9, 0.5, g.b);
      line(ctx, g, w - 0.9, 0.5, g.b);
      const size = w - 0.9;
      const put = (x: number, y: number) => {
        ctx.save();
        ctx.translate(x, y);
        chakana(ctx, size + 1.2);
        ctx.fillStyle = g.a; ctx.fill();
        chakana(ctx, size, size * 0.24);
        ctx.fillStyle = g.b; ctx.fill('evenodd');
        ctx.beginPath(); ctx.rect(-size * 0.09, -size * 0.09, size * 0.18, size * 0.18);
        ctx.fillStyle = g.c; ctx.fill();
        ctx.restore();
      };
      const m = R - w / 2;
      for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
        if (g.round) put((sx * m) / Math.SQRT2, (sy * m) / Math.SQRT2);
        else put(sx * m, sy * m);
      }
      // rombitos en el centro de cada lado
      const dia = (x: number, y: number) => {
        ctx.save(); ctx.translate(x, y);
        ctx.beginPath(); poly(ctx, [[0, -1], [1, 0], [0, 1], [-1, 0]], 1.9);
        ctx.fillStyle = g.a; ctx.fill();
        ctx.beginPath(); poly(ctx, [[0, -1], [1, 0], [0, 1], [-1, 0]], 1.3);
        ctx.fillStyle = g.b; ctx.fill();
        ctx.restore();
      };
      if (!g.top) dia(0, -m);
      if (!g.bottom) dia(0, m);
      dia(m, 0); dia(-m, 0);
    },
  },

  wiphala: {
    fit: (g) => { if (!g.round) { const k = Math.round((2 * g.R) / (g.w / 2)); g.w = ((2 * g.R) / k) * 2; } },
    draw: (ctx, g) => {
      base(ctx, g);
      grid(ctx, g, 2, (i, j) => WIPHALA[(((g.round ? i + j : i - j) % 7) + 7) % 7], { mult: 14 });
    },
  },

  bandera: {
    draw: (ctx, g) => {
      const { w } = g;
      base(ctx, g, g.b);
      const a1 = w * 0.36, a2 = w * 0.64;
      strip(ctx, g, -bleed(g), a1, g.a);
      strip(ctx, g, a2, w, g.a);
      // pliegues de la escarapela
      along(ctx, g, a1 / 2 + 0.2, 1.7, (o) => {
        void o;
        ctx.beginPath();
        ctx.moveTo(0, -a1 / 2 + 0.2); ctx.lineTo(0, a1 / 2 - 0.5);
        Object.assign(ctx, { strokeStyle: mix(g.a, '#000000', 0.28), lineWidth: 0.4, lineCap: 'round' });
        ctx.stroke();
      }, { mult: [8, 4], keep: false, margin: 0 });
    },
  },

  flores: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      const rc = w * 0.9;
      line(ctx, g, w / 2, 0.55, g.c, { rc });
      const r = w * 0.38;
      along(ctx, g, w / 2, w * 2, (o) => {
        // dos hojas a los lados
        ctx.fillStyle = g.c;
        ctx.beginPath();
        leaf(ctx, w * 0.42, w * 0.13, -0.5, r * 0.75, 0);
        leaf(ctx, w * 0.42, w * 0.13, Math.PI + 0.5, -r * 0.75, 0);
        ctx.fill();
        // flor de cinco pétalos
        ctx.fillStyle = g.b;
        ctx.beginPath();
        for (let k = 0; k < 5; k++) {
          const m = -Math.PI / 2 + (k * TAU) / 5 + (o.i & 1 ? Math.PI / 5 : 0);
          const px = Math.cos(m) * r * 0.52, py = Math.sin(m) * r * 0.52;
          ctx.moveTo(px + Math.cos(m) * r * 0.5, py + Math.sin(m) * r * 0.5);
          ctx.ellipse(px, py, r * 0.5, r * 0.36, m, 0, TAU);
        }
        ctx.fill();
        ctx.fillStyle = g.d;
        ctx.beginPath(); disc(ctx, 0, 0, r * 0.3); ctx.fill();
      }, { rc, mult: [8, 4] });
    },
  },

  acebo: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      along(ctx, g, w / 2, w * 2.05, () => {
        ctx.fillStyle = g.b;
        ctx.beginPath();
        holly(ctx, w * 0.74, w * 0.24, -0.3);
        holly(ctx, w * 0.74, w * 0.24, Math.PI + 0.3);
        ctx.fill();
        ctx.strokeStyle = mix(g.b, '#ffffff', 0.35); ctx.lineWidth = 0.3;
        ctx.beginPath();
        for (const a of [-0.3, Math.PI + 0.3]) { ctx.moveTo(Math.cos(a) * 0.6, Math.sin(a) * 0.6); ctx.lineTo(Math.cos(a) * w * 0.62, Math.sin(a) * w * 0.62); }
        ctx.stroke();
        ctx.fillStyle = g.c;
        ctx.beginPath();
        const br = w * 0.12;
        disc(ctx, -br * 1.05, -br * 0.2, br); disc(ctx, br * 1.05, -br * 0.2, br); disc(ctx, 0, br * 1.55, br);
        ctx.fill();
        ctx.fillStyle = 'rgb(255 255 255 / 0.7)';
        ctx.beginPath();
        disc(ctx, -br * 1.35, -br * 0.5, br * 0.28); disc(ctx, br * 0.75, -br * 0.5, br * 0.28); disc(ctx, -br * 0.3, br * 1.25, br * 0.28);
        ctx.fill();
      }, { rc: w, mult: [8, 4] });
    },
  },

  luces: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      const rc = w;
      const hi = 0.9, lo = 2.0;
      const res = along(ctx, g, lo, w * 1.05, (o) => {
        const col = [g.b, g.c, g.d][o.i % 3];
        ctx.rotate(((o.i & 1 ? 1 : -1) * 8 * Math.PI) / 180);
        const cy = 0.55 + 1.5;
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = col;
        ctx.beginPath(); disc(ctx, 0, cy, 2.0); ctx.fill();
        ctx.globalAlpha = 1;
        ctx.beginPath(); ctx.ellipse(0, cy, 0.95, 1.45, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = '#B8BDB5';
        ctx.beginPath(); ctx.roundRect(-0.55, -0.15, 1.1, 0.8, 0.15); ctx.fill();
        ctx.fillStyle = 'rgb(255 255 255 / 0.75)';
        ctx.beginPath(); ctx.ellipse(-0.35, cy - 0.35, 0.22, 0.5, 0.2, 0, TAU); ctx.fill();
      }, { rc, mult: [24, 6] });
      // cable que cuelga entre foco y foco
      const { p } = res;
      line(ctx, g, lo, 0.5, mix(g.a, '#ffffff', 0.5), {
        rc, cap: 'round',
        offset: (s) => -(lo - hi) * (0.5 - 0.5 * Math.cos((TAU * s) / p)),
      });
    },
  },

  serpentinas: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      const ink = [g.b, g.c, g.d];
      along(ctx, g, w / 2, w * 1.45, (o) => {
        const col = ink[o.i % 3], col2 = ink[(o.i + 1) % 3], col3 = ink[(o.i + 2) % 3];
        if (o.i & 1) ctx.scale(-1, 1);
        // serpentina rizada (trocoide) en diagonal
        ctx.save();
        ctx.rotate(-0.5);
        ctx.beginPath();
        const A = w * 0.11, B = w * 0.16, T = 2.6 * TAU;
        for (let k = 0; k <= 90; k++) {
          const t = (k / 90) * T;
          const x = (A * t) / 1.0 - B * Math.sin(t) - (A * T) / 2, y = B * Math.cos(t) - B * 0.0;
          if (k) ctx.lineTo(x * 0.62, y * 0.62); else ctx.moveTo(x * 0.62, y * 0.62);
        }
        Object.assign(ctx, { strokeStyle: col, lineWidth: 0.6, lineCap: 'round', lineJoin: 'round' });
        ctx.stroke();
        ctx.restore();
        // confeti
        ctx.fillStyle = col2;
        ctx.beginPath(); disc(ctx, o.p * 0.34, w * 0.27, 0.55); ctx.fill();
        ctx.fillStyle = col3;
        ctx.save(); ctx.translate(-o.p * 0.36, -w * 0.24); ctx.rotate(0.7);
        ctx.beginPath(); ctx.rect(-0.8, -0.35, 1.6, 0.7); ctx.fill();
        ctx.restore();
      }, { mult: [8, 4] });
    },
  },

  estrellas: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      along(ctx, g, w / 2, w * 0.95, (o) => {
        ctx.beginPath();
        if (o.i % 2 === 0) { star(ctx, 0, w * 0.03, w * 0.4, 0.45); ctx.fillStyle = g.b; }
        else { star(ctx, 0, 0, w * 0.2, 0.4, 4); ctx.fillStyle = g.c; }
        ctx.fill();
      }, { mult: [16, 4] });
    },
  },

  corazones: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      along(ctx, g, w / 2, w * 0.98, (o) => {
        ctx.rotate(-o.rot); // siempre derechos
        ctx.beginPath();
        if (o.i % 2 === 0) { heart(ctx, 0, 0.1, w * 0.62); ctx.fillStyle = g.b; }
        else { disc(ctx, 0, 0, w * 0.1); ctx.fillStyle = g.c; }
        ctx.fill();
      }, { mult: [16, 4] });
    },
  },

  feston: {
    draw: (ctx, g) => {
      const { w } = g;
      const r = Math.min(w * 0.42, 2.4);
      // la banda llega hasta donde empiezan las ondas; las ondas, hasta la ventana
      ctx.fillStyle = g.a;
      ctx.beginPath(); loop(ctx, g, -bleed(g)); loop(ctx, g, w - r); ctx.fill('evenodd');
      const t = track(g, w - r);
      const n0 = Math.ceil(t.L / (2 * r * 0.98));
      const mult = g.round ? 4 : 8;
      const pitch = t.L / (Math.ceil(n0 / mult) * mult) + 1e-9;
      along(ctx, g, w - r, pitch, (o) => {
        ctx.fillStyle = g.a;
        ctx.beginPath(); disc(ctx, 0, 0, r); ctx.fill();
        ctx.fillStyle = g.b;
        ctx.beginPath(); disc(ctx, 0, r * 0.3, Math.max(0.45, r * 0.22)); ctx.fill();
        void o;
      }, { mult: [8, 4], keep: true });
      if (g.top || g.bottom) {
        // tramo liso: tapa las ondas con una banda recta
        const h = (g.R - w) * g.gs;
        ctx.fillStyle = g.a;
        for (const [on, sg] of [[g.top, -1], [g.bottom, 1]] as const) {
          if (!on) continue;
          if (g.round) {
            const ang = (sg < 0 ? g.gt : g.gb) * DEG, c = sg < 0 ? -Math.PI / 2 : Math.PI / 2;
            ctx.beginPath(); ctx.arc(0, 0, g.R - w, c - ang, c + ang); ctx.arc(0, 0, g.R + 1, c + ang, c - ang, true); ctx.fill();
          } else { ctx.beginPath(); ctx.rect(-h, sg < 0 ? -g.R - 1 : g.R - w, 2 * h, w + 1); ctx.fill(); }
        }
      }
    },
  },

  encaje: {
    draw: (ctx, g) => {
      const { w } = g;
      const r = Math.min(w * 0.3, 1.9);
      const body = w - r;
      ctx.fillStyle = g.a;
      ctx.beginPath(); loop(ctx, g, -bleed(g)); loop(ctx, g, body); ctx.fill('evenodd');
      const t = track(g, body);
      const mult = g.round ? 4 : 8;
      const pitch = t.L / (Math.ceil(t.L / (2 * r * 0.95) / mult) * mult) + 1e-9;
      // ondas: primero el relleno, luego el borde de cada una y su calado
      along(ctx, g, body, pitch, () => { ctx.fillStyle = g.a; ctx.beginPath(); disc(ctx, 0, 0, r); ctx.fill(); }, { mult: [8, 4], keep: true });
      along(ctx, g, body, pitch, () => {
        Object.assign(ctx, { strokeStyle: g.b, lineWidth: 0.45, lineCap: 'round' });
        ctx.beginPath(); ctx.arc(0, 0, r - 0.22, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
        ctx.fillStyle = g.b;
        ctx.beginPath(); disc(ctx, 0, r * 0.25, 0.42); ctx.fill();
      }, { mult: [8, 4], keep: true });
      // fila de ojales
      along(ctx, g, body * 0.5, 1.9, () => {
        ctx.fillStyle = g.b;
        ctx.beginPath(); disc(ctx, 0, 0, 0.42); ctx.fill();
      }, { mult: [8, 4], margin: 0 });
    },
  },

  puntadas: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      const L = 1.7, sw = 0.6;
      for (const inset of [1.2, w - 1.2]) {
        along(ctx, g, inset, 2.8, (o) => {
          if (o.corner) ctx.rotate(-Math.PI / 4);
          Object.assign(ctx, { strokeStyle: g.b, lineWidth: sw, lineCap: 'round', lineJoin: 'round' });
          ctx.beginPath();
          if (o.corner) { ctx.moveTo(-L / 2, 0); ctx.lineTo(0, 0); ctx.lineTo(0, L / 2); }
          else { ctx.moveTo(-L / 2, 0); ctx.lineTo(L / 2, 0); }
          ctx.stroke();
        }, { mult: [8, 4], margin: 0.2 });
      }
    },
  },

  ticket: {
    draw: (ctx, g) => {
      base(ctx, g);
      along(ctx, g, g.w * 0.45, 1.45, () => {
        ctx.fillStyle = g.b;
        ctx.beginPath(); disc(ctx, 0, 0, 0.38); ctx.fill();
      }, { mult: [8, 4], margin: 0 });
    },
    over: (ctx, g) => {
      // muescas redondas en las esquinas de la ventana (en el círculo, a los lados)
      const h = g.R - g.w, rn = g.w * 0.85;
      const spots = g.round ? [[h, 0], [-h, 0]] : [[h, h], [-h, h], [h, -h], [-h, -h]];
      ctx.save();
      ctx.beginPath(); loop(ctx, g, g.w); ctx.clip();
      ctx.fillStyle = g.a;
      ctx.beginPath();
      for (const [x, y] of spots) disc(ctx, x, y, rn);
      ctx.fill();
      ctx.strokeStyle = g.b; ctx.lineWidth = 0.5;
      ctx.setLineDash([0.9, 0.6]);
      ctx.beginPath();
      for (const [x, y] of spots) disc(ctx, x, y, rn + 0.0);
      ctx.stroke();
      ctx.restore();
    },
  },

  pelicula: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      const hw = Math.min(1.5, w * 0.26), hh = Math.min(2.3, w * 0.4);
      cells(ctx, g, 2.9, (c) => {
        if (c.corner) return;
        ctx.fillStyle = g.b;
        ctx.beginPath(); ctx.roundRect(-hw / 2, -hh / 2, hw, hh, 0.35); ctx.fill();
      }, { mult: 4 });
    },
  },

  polaroid: {
    win: (g) => {
      const t = g.w * 0.9, b = g.w * 2.7;
      if (g.round) {
        const r = g.R - (t + b) / 2;
        return { x: 0, y: -g.R + t + r, w: 2 * r, h: 2 * r, round: true, r };
      }
      const s = g.R - g.w, top = -g.R + t, bot = g.R - b;
      return { x: 0, y: (top + bot) / 2, w: 2 * s, h: bot - top, round: false, r: Math.min(s, (bot - top) / 2) };
    },
    draw: (ctx, g) => {
      base(ctx, g);
      // sombra fina del borde de la foto
      const v = PAINTERS.polaroid.win!(g);
      ctx.strokeStyle = g.b; ctx.lineWidth = 1.2;
      ctx.beginPath();
      if (v.round) ctx.arc(v.x, v.y, v.r, 0, TAU); else ctx.rect(v.x - v.w / 2, v.y - v.h / 2, v.w, v.h);
      ctx.stroke();
    },
  },

  sello: {
    draw: (ctx, g) => {
      const { w } = g;
      base(ctx, g, g.c);
      ctx.fillStyle = g.a;
      ctx.beginPath(); loop(ctx, g, 0); ctx.fill();
      // perforaciones: medio agujero en el borde de la cara (en el cuadrado, una justo en cada esquina)
      along(ctx, g, 0, 2.7, () => {
        ctx.fillStyle = g.c;
        ctx.beginPath(); disc(ctx, 0, 0, 0.95); ctx.fill();
      }, { mult: [8, 4], keep: true });
      strip(ctx, g, w - 1.1, w, g.b);
    },
  },

  soga: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      const th = Math.min(3.4, w * 0.66);
      const strand = () => {
        ctx.rotate(-0.75);
        ctx.beginPath();
        ctx.ellipse(0, 0, th * 0.58, th * 0.27, 0, 0, TAU);
        ctx.fillStyle = g.b; ctx.fill();
        ctx.strokeStyle = g.c; ctx.lineWidth = 0.45; ctx.stroke();
      };
      const o = { rc: w * 1.1, mult: [8, 4] as [number, number], margin: 0.2 };
      const res = along(ctx, g, w / 2, 1.45, strand, o);
      if (!g.top && !g.bottom) {
        // costura: la primera hebra vuelve a ir encima de la última (solo su mitad de atrás)
        const q = res.t.at(0);
        ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.rot);
        ctx.beginPath(); ctx.rect(-res.p * 3, -w, res.p * 3, 2 * w); ctx.clip();
        strand();
        ctx.restore();
      }
    },
  },

  laurel: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      const rc = w * 1.1;
      const res = along(ctx, g, w / 2, w * 0.9, (o) => {
        const dir = o.x > 0 ? -1 : 1; // las ramas crecen de abajo hacia arriba
        if (o.s < 0.75 * o.p || o.s > (o.n - 0.75) * o.p) return; // punta abierta arriba
        ctx.scale(dir, 1);
        ctx.strokeStyle = g.b; ctx.lineWidth = 0.55; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-o.p * 0.55, 0); ctx.lineTo(o.p * 0.45, 0); ctx.stroke();
        ctx.fillStyle = g.b;
        ctx.beginPath();
        leaf(ctx, w * 0.52, w * 0.17, -0.52, 0, 0);
        leaf(ctx, w * 0.52, w * 0.17, 0.52, 0, 0);
        ctx.fill();
      }, { rc, mult: [8, 4], phase: 0.5 });
      if (!g.bottom) {
        // lazo donde se juntan las ramas
        const q = res.t.at(res.t.L / 2);
        ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.rot);
        ctx.fillStyle = g.b;
        ctx.beginPath(); disc(ctx, 0, 0, 0.9); ctx.fill();
        ctx.beginPath(); disc(ctx, 0, 0, 0.9); ctx.strokeStyle = g.a; ctx.lineWidth = 0.4; ctx.stroke();
        ctx.restore();
      }
    },
  },

  cuadros: {
    fit: (g) => {
      if (g.round) return;
      let k = Math.round((2 * g.R) / (g.w / 2));
      if (!(k & 1)) k += (2 * g.R) / (g.w / 2) > k ? 1 : -1;
      g.w = ((2 * g.R) / k) * 2;
    },
    draw: (ctx, g) => {
      base(ctx, g);
      grid(ctx, g, 2, (i, j) => ((i + j) & 1 ? null : g.b), { mult: 2 });
    },
  },

  arcoiris: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      const u = w / 6.3;
      RAINBOW.forEach((col, k) => {
        const i1 = w - (5 - k) * u;
        strip(ctx, g, k ? w - (6 - k) * u : -bleed(g), i1, col);
      });
    },
  },

  neon: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      const tube = (inset: number, col: string, rc: number) => {
        ctx.save();
        ctx.shadowColor = col;
        ctx.shadowBlur = 1.4 * g.k;
        line(ctx, g, inset, 1.0, col, { rc, cap: 'round' });
        ctx.shadowBlur = 0.6 * g.k;
        line(ctx, g, inset, 1.0, col, { rc, cap: 'round' });
        ctx.restore();
        line(ctx, g, inset, 0.4, mix(col, '#ffffff', 0.7), { rc, cap: 'round' });
      };
      tube(1.5, g.b, 3.5);
      tube(w - 1.4, g.c, 3.5 - (w - 2.9));
    },
  },

  halloween: {
    draw: (ctx, g) => {
      base(ctx, g);
      const { w } = g;
      along(ctx, g, w / 2, w * 1.15, (o) => {
        ctx.rotate(-o.rot); // derechos, con la llama hacia arriba
        if (o.i % 2 === 0) {
          // calabaza
          const S = w * 0.74, cy = 0.45;
          ctx.fillStyle = g.d;
          ctx.beginPath(); ctx.roundRect(-0.35, cy - S * 0.62, 0.7, S * 0.3, 0.2); ctx.fill();
          ctx.fillStyle = g.b;
          ctx.beginPath();
          ctx.ellipse(-S * 0.22, cy, S * 0.3, S * 0.4, 0, 0, TAU);
          ctx.ellipse(S * 0.22, cy, S * 0.3, S * 0.4, 0, 0, TAU);
          ctx.fill();
          ctx.beginPath(); ctx.ellipse(0, cy, S * 0.3, S * 0.44, 0, 0, TAU); ctx.fill();
          ctx.strokeStyle = mix(g.b, '#000000', 0.3); ctx.lineWidth = 0.35; ctx.stroke();
          // carita
          ctx.fillStyle = g.a;
          ctx.beginPath();
          poly(ctx, [[-1, -0.6], [-0.4, -0.6], [-0.7, -1.2]], S * 0.18, 0, cy);
          poly(ctx, [[1, -0.6], [0.4, -0.6], [0.7, -1.2]], S * 0.18, 0, cy);
          poly(ctx, [[-1.1, 0.4], [1.1, 0.4], [0.6, 1.0], [0, 0.75], [-0.6, 1.0]], S * 0.18, 0, cy);
          ctx.fill();
        } else {
          // vela con su llama
          const cw = w * 0.24, ch = w * 0.46, y0 = w * 0.44 - ch;
          ctx.fillStyle = g.c;
          ctx.beginPath(); ctx.roundRect(-cw / 2, y0, cw, ch, 0.25); ctx.fill();
          ctx.fillStyle = '#FFD23F';
          ctx.beginPath();
          ctx.moveTo(0, y0 - w * 0.36);
          ctx.quadraticCurveTo(w * 0.16, y0 - w * 0.12, 0, y0 - 0.35);
          ctx.quadraticCurveTo(-w * 0.16, y0 - w * 0.12, 0, y0 - w * 0.36);
          ctx.fill();
        }
      }, { mult: [16, 4] });
    },
  },
};

/** Pinta el marco encima de todo. El contexto viene en mm con el origen arriba a la izquierda de la pieza. */
export function paintFrame(ctx: Ctx, fr: Frame | undefined, shape: SurfaceId) {
  if (!fr || !PAINTERS[fr.id] || !framesFit(shape)) return;
  const m = ctx.getTransform(), u = frameUnit(shape);
  const g = geo(fr, shape, Math.hypot(m.a, m.b) * u);
  const p = PAINTERS[fr.id];
  const v = windowOf(g, fr.id);
  ctx.save();
  ctx.scale(u, u);
  ctx.translate(g.side / 2, g.side / 2);
  ctx.save();
  ctx.beginPath();
  ctx.rect(-g.side / 2, -g.side / 2, g.side, g.side);
  if (v.round) { ctx.moveTo(v.x + v.w / 2, v.y); ctx.ellipse(v.x, v.y, v.w / 2, v.h / 2, 0, 0, TAU); }
  else ctx.rect(v.x - v.w / 2, v.y - v.h / 2, v.w, v.h);
  ctx.clip('evenodd');
  ctx.globalAlpha = Math.max(0.3, Math.min(1, fr.alpha ?? 1));
  p.draw(ctx, g);
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = Math.max(0.3, Math.min(1, fr.alpha ?? 1));
  p.over?.(ctx, g);
  ctx.restore();
  extras(ctx, fr, g, v);
  ctx.restore();
}

/** Lo que vale para cualquier marco: sombra hacia la ventana y filete en el borde de adentro. */
function extras(ctx: Ctx, fr: Frame, g: G, v: FrameWindow) {
  const edge = () => {
    ctx.beginPath();
    if (v.round) ctx.ellipse(v.x, v.y, v.w / 2, v.h / 2, 0, 0, TAU);
    else ctx.rect(v.x - v.w / 2, v.y - v.h / 2, v.w, v.h);
  };
  if (fr.shade) {
    // solo adentro de la ventana: un anillo grueso fuera de ella, con su sombra cayendo hacia el centro
    ctx.save();
    edge();
    ctx.clip();
    ctx.beginPath();
    ctx.rect(-g.side, -g.side, 2 * g.side, 2 * g.side);
    if (v.round) { ctx.moveTo(v.x + v.w / 2, v.y); ctx.ellipse(v.x, v.y, v.w / 2, v.h / 2, 0, 0, TAU); }
    else ctx.rect(v.x - v.w / 2, v.y - v.h / 2, v.w, v.h);
    Object.assign(ctx, { fillStyle: '#000000', shadowColor: 'rgb(0 0 0 / 0.45)', shadowBlur: 1.6 * g.k, shadowOffsetX: 0, shadowOffsetY: 0.35 * g.k });
    ctx.fill('evenodd');
    ctx.restore();
  }
  const lw = fr.line ?? 0;
  if (lw > 0) {
    ctx.save();
    edge();
    Object.assign(ctx, { strokeStyle: fr.lineColor ?? frameInk(fr), lineWidth: lw });
    ctx.stroke();
    ctx.restore();
  }
}

/** Combinaciones de color listas para cualquier marco (a = base, b = motivo, c y d = acentos). */
export const FRAME_PALETTES: { id: string; label: string; a: string; b: string; c: string; d: string }[] = [
  { id: 'clasico', label: 'Azul y crema', a: '#1D3557', b: '#F4EDE1', c: '#F2B705', d: '#B3122E' },
  { id: 'cantuta', label: 'Cantuta', a: '#B3124C', b: '#F6DBE3', c: '#F4CC2E', d: '#25594B' },
  { id: 'bosque', label: 'Bosque', a: '#25594B', b: '#F4CC2E', c: '#EFE4C8', d: '#E5762C' },
  { id: 'noche', label: 'Noche', a: '#18211D', b: '#F2B705', c: '#FFFFFF', d: '#FF4D5A' },
  { id: 'papel', label: 'Papel', a: '#FBFAF6', b: '#18211D', c: '#B3124C', d: '#2E3B7C' },
  { id: 'rosa', label: 'Rosa', a: '#FFE3E8', b: '#D62839', c: '#FF8FAB', d: '#F2B705' },
  { id: 'dorado', label: 'Dorado', a: '#F4EDE1', b: '#B79E78', c: '#1D3557', d: '#E9C46A' },
  { id: 'fiesta', label: 'Fiesta', a: '#2E3B7C', b: '#FF1F8E', c: '#3FD0C9', d: '#F2B705' },
];
