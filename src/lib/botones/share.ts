// Compartir: uno o varios diseños comprimidos en un código de texto (deflate + base64url) que viaja en un enlace
// (`/botones/#c=<código>`) o se copia y pega. Sin servidor: el código ES el diseño.
// Las fotos de la persona nunca salen: quedan como hueco. Lo recibido es input externo y se valida por lista blanca.
import { limpiarAjustes } from '../proyectos/ajustes';
import { TRABAJO_MAX, trabajo } from './carga';
import { ASSETS, ASSET_PREFIX } from './assets';
import { opcionesDe, type CartaOpts } from '../cartas/armado';
import { areaOf, nearestSurface } from '../productos/superficies';
import { TECHS } from '../productos/catalogo';
import { FRAMES, FRAME_GAPS, FRAME_WIDTH } from './frames';
import { limpiarMuestra } from './muestras';
import { CUTS } from './troquel';
import { DATO, limpiarVivo } from './vivos';
import { LETRAS_PLUMON } from '../plumon/texto';
import { esPlumon, type OpCapa } from '../plumon/capa';
import {
  EDGE, FIGURES, FONTS, MASKS, MODES, PATTERNS, newFilter, newImage, newShape, newText, uid, upgrade,
  type Cut, type Design, type Drawing, type Layer,
  type Surface,
} from './model';

export const SHARE_VERSION = 1;
export const CODE_PREFIX = 'qillqa-botones:';
/** Largo máximo de un enlace que WhatsApp y los navegadores abren sin cortar. */
export const LINK_MAX = 8000;
/** Alcanzan para `DESIGNS_MAX` piezas de las más dibujadas (los lugares del Perú pesan hasta 55 KB cada una). */
const CODE_MAX = 800_000;
const JSON_MAX = 2 * 1024 * 1024;
/** Un recurso entra como una capa por color (hasta 35): tienen que caber varios en un mismo diseño. */
const LAYERS_MAX = 400;
const DESIGNS_MAX = 24;

export type ShareProblem = 'broken' | 'newer' | 'empty' | 'heavy';
export class ShareError extends Error {
  constructor(public problem: ShareProblem) { super(problem); }
}

/* ---------- base64url + deflate ---------- */

const toB64url = (bytes: Uint8Array) => {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const fromB64url = (s: string) => {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
};
async function pipe(bytes: Uint8Array, t: CompressionStream | DecompressionStream, max = Infinity) {
  const out: Uint8Array[] = [];
  let size = 0;
  const reader = new Blob([bytes as BlobPart]).stream().pipeThrough(t).getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > max) { await reader.cancel(); throw new ShareError('broken'); }
    out.push(value);
  }
  const all = new Uint8Array(size);
  let at = 0;
  for (const c of out) { all.set(c, at); at += c.length; }
  return all;
}

/* ---------- enviar ---------- */

/** Copia sin lo local: id, copias, fechas, marcas, y sin fotos (quedan como hueco con su forma). */
export function shareable(d: Design) {
  const c = structuredClone(d) as Partial<Design>;
  delete c.id; delete c.updated; delete c.draft; delete c.template; delete c.qty; delete c.project; delete c.button;
  for (const l of c.layers ?? []) {
    delete (l as Partial<Layer>).id;
    delete l.locked; delete l.link; delete l.own;
    if (l.type !== 'text' && l.surface?.kind === 'photo') delete l.surface;
    // al cambiar una foto por un tejido queda su id
    if (l.type !== 'text' && l.surface) delete l.surface.photo;
    if (l.type !== 'image') continue;
    if (!l.photo.startsWith(ASSET_PREFIX)) l.photo = '';
    for (const part of ['accent', 'body'] as const) {
      const f = l.illo?.[part];
      if (f?.kind === 'photo') f.kind = part === 'body' ? 'none' : 'solid';
      delete f?.photo;
    }
  }
  return c;
}
export const hasPhotos = (list: Design[]) => list.some((d) => d.layers.some((l) => (l.type !== 'text' && l.surface?.kind === 'photo') || (l.type === 'image' && (
  (l.photo && !l.photo.startsWith(ASSET_PREFIX)) || l.illo?.accent?.photo || l.illo?.body?.photo))));

export async function encodeDesigns(list: Design[]) {
  const json = JSON.stringify({ v: SHARE_VERSION, d: list.map(shareable) });
  return toB64url(await pipe(new TextEncoder().encode(json), new CompressionStream('deflate-raw')));
}
export const shareLink = (code: string, base: string) => `${base}#c=${code}`;
export const shareText = (code: string) => `${CODE_PREFIX}${SHARE_VERSION}:${code}`;

/* ---------- recibir ---------- */

/** Saca el código de lo que se pegó: el enlace, el mensaje entero de WhatsApp, el texto con prefijo o el código solo. */
export function extractCode(text: string): string | null {
  const t = text.trim();
  const m = /#c=([A-Za-z0-9_-]+)/.exec(t) ?? /qillqa-botones:\d+:([A-Za-z0-9_-]+)/.exec(t) ?? /^([A-Za-z0-9_-]{16,})$/.exec(t);
  return m ? m[1] : null;
}

export interface Received { designs: Design[]; notes: string[] }

export async function decodeDesigns(input: string): Promise<Received> {
  const code = extractCode(input);
  if (!code) throw new ShareError(input.trim() ? 'broken' : 'empty');
  if (code.length > CODE_MAX) throw new ShareError('broken');
  let data: unknown;
  try {
    const bytes = await pipe(fromB64url(code), new DecompressionStream('deflate-raw'), JSON_MAX);
    data = JSON.parse(new TextDecoder().decode(bytes));
  } catch (e) {
    if (e instanceof ShareError) throw e;
    throw new ShareError('broken');
  }
  if (!isObj(data) || typeof data.v !== 'number' || !Array.isArray(data.d)) throw new ShareError('broken');
  if (data.v > SHARE_VERSION) throw new ShareError('newer');
  const notes = new Set<string>();
  const designs = data.d.slice(0, DESIGNS_MAX).map((x) => cleanDesign(x, notes)).filter((d): d is Design => Boolean(d));
  if (!designs.length) throw new ShareError('broken');
  if (designs.reduce((n, d) => n + trabajo(d), 0) > TRABAJO_MAX) throw new ShareError('heavy');
  return { designs, notes: [...notes] };
}

/* ---------- validación por lista blanca ---------- */

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const HEX = /^#[0-9a-fA-F]{6}$|^#[0-9a-fA-F]{3}$/;
const color = (v: unknown, def: string) => (typeof v === 'string' && HEX.test(v) ? v : def);
/** En un degradado, un color también puede ser transparente (la penumbra bajo una letra). */
const fade = (v: unknown, def: string) => (typeof v === 'string' && /^#[0-9a-fA-F]{8}$/.test(v) ? v : color(v, def));
/** Lo más grande que puede medir algo: la banda de una luneta pasa de 600. */
const MAX_MM = 1000;
const num = (v: unknown, def: number, min = -500, max = 500) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(min, Math.min(max, v)) : def);
/** Una raya más corta que esto no se ve, y miles de ellas traban la página. */
const RAYA_MIN = 0.2;
const raya = (v: unknown) => { const n = num(v, 0, 0, 50); return n < RAYA_MIN ? 0 : n; };
const bool = (v: unknown, def: boolean) => (typeof v === 'boolean' ? v : def);
const str = (v: unknown, def: string, max = 300) => (typeof v === 'string' ? v.slice(0, max) : def);
const oneOf = <T extends string>(v: unknown, keys: readonly T[] | Record<T, unknown>, def: T): T => {
  const list = (Array.isArray(keys) ? keys : Object.keys(keys)) as T[];
  return typeof v === 'string' && list.includes(v as T) ? (v as T) : def;
};
const ASSET_FILES = new Set(ASSETS.map((a) => a.file));
const FAMILIES = [...FONTS.map((f) => f.family), ...LETRAS_PLUMON.map((f) => f.family)];

export function cleanBg(b: unknown) {
  const o = isObj(b) ? b : {};
  return {
    kind: oneOf(o.kind, ['none', 'solid', 'gradient', 'pattern'] as const, 'solid'),
    a: color(o.a, '#b3124c'), b: color(o.b, '#f6dbe3'), angle: num(o.angle, 90, -360, 720),
    pattern: oneOf(o.pattern, PATTERNS, 'rombos'), tile: num(o.tile, 8, 1, 60),
    ...(o.c !== undefined ? { c: color(o.c, '#f4cc2e') } : {}),
    ...(o.rot !== undefined ? { rot: num(o.rot, 0, -360, 360) } : {}),
    ...(o.alpha !== undefined ? { alpha: num(o.alpha, 1, 0, 1) } : {}),
    ...(o.grain !== undefined ? { grain: num(o.grain, 0, 0, 1) } : {}),
  };
}

function cleanFill(f: unknown) {
  if (!isObj(f)) return undefined;
  return {
    kind: oneOf(f.kind, ['none', 'solid', 'gradient', 'pattern'] as const, 'none'),
    a: color(f.a, '#ffffff'), b: color(f.b, '#f4cc2e'), angle: num(f.angle, 135, -360, 720),
    pattern: oneOf(f.pattern, PATTERNS, 'lunares'), tile: num(f.tile, 6, 1, 60),
  };
}

/** Relleno de tejido o degradado (las fotos no viajan). */
function cleanSurface(x: Obj): { surface?: Surface; grain?: number } {
  const s = x.surface, grain = x.grain !== undefined ? { grain: num(x.grain, 0, 0, 1) } : {};
  if (!isObj(s) || (s.kind !== 'gradient' && s.kind !== 'pattern')) return grain;
  return {
    ...grain,
    surface: { kind: s.kind, b: color(s.b, '#f4cc2e'), angle: num(s.angle, 135, -360, 720), pattern: oneOf(s.pattern, PATTERNS, 'lunares'), tile: num(s.tile, 6, 1, 60) },
  };
}

/** Solo datos de trazo SVG (letras de comando y números): nada que se pueda ejecutar ni cargar. */
const PATH = /^[MmLlHhVvCcSsQqTtAaZz\d\s.,eE+-]{1,60000}$/;
function cleanDrawing(v: unknown): { drawing?: Drawing } {
  if (!isObj(v) || typeof v.d !== 'string' || !PATH.test(v.d) || !Array.isArray(v.box)) return {};
  return { drawing: { d: v.d, box: [num(v.box[0], 100, 0.1, 4000), num(v.box[1], 100, 0.1, 4000)], ...(v.holes === true ? { holes: true } : {}), ...(typeof v.fondo === 'string' && HEX.test(v.fondo) ? { fondo: v.fondo } : {}) } };
}

export function cleanLayer(x: unknown, notes: Set<string>): Layer | undefined {
  if (!isObj(x)) return;
  const vivo = x.vivo === undefined || typeof x.type !== 'string' ? undefined : limpiarVivo(x.vivo, x.type as Layer['type']);
  const base = {
    id: uid(), name: str(x.name, 'Capa', 80), x: num(x.x, 0), y: num(x.y, 0), rot: num(x.rot, 0, -360, 360),
    hidden: bool(x.hidden, false), opacity: num(x.opacity, 1, 0, 1),
    ...(typeof x.group === 'string' && /^[\w-]{1,40}$/.test(x.group) ? { group: x.group } : {}),
    ...(vivo ? { vivo } : {}), ...(x.type === 'text' && typeof x.dato === 'string' && DATO.test(x.dato) ? { dato: x.dato } : {}),
    ...(x.op === 'cortar' || x.op === 'dibujar' ? { op: x.op as OpCapa } : {}), ...(esPlumon(x.plumon) ? { plumon: x.plumon } : {}),
  };
  if (x.type === 'text') {
    const t = newText();
    let font = str(x.font, t.font, 80);
    if (!(FAMILIES as readonly string[]).includes(font)) { notes.add(`La letra «${font}» no está disponible; usamos otra.`); font = t.font; }
    return {
      ...t, ...base, text: str(x.text, '', 400), font, weight: num(x.weight, 400, 100, 900), size: num(x.size, 9, 0.5, 400),
      color: color(x.color, t.color), spacing: num(x.spacing, 0, -20, 50), curve: num(x.curve, 0, -5000, 5000),
      outline: num(x.outline, 0, 0, 20), outlineColor: color(x.outlineColor, t.outlineColor),
      shadow: num(x.shadow, 0, 0, 20), shadowColor: color(x.shadowColor, t.shadowColor),
      ...(x.corner !== undefined ? { corner: num(x.corner, 0, -100, 100) } : {}),
      ...(x.align === 'left' || x.align === 'right' ? { align: x.align } : {}),
      ...(x.gradient !== undefined ? { gradient: bool(x.gradient, false), ...(x.fill2 !== undefined ? { fill2: color(x.fill2, t.color) } : {}) } : {}),
      ...(x.maxW !== undefined ? { maxW: num(x.maxW, 100, 1, 1000) } : {}),
      ...(x.shadowX !== undefined ? { shadowX: num(x.shadowX, 0, -20, 20) } : {}),
      ...(x.shadowY !== undefined ? { shadowY: num(x.shadowY, 0, -20, 20) } : {}),
      ...(x.shadowBlur !== undefined ? { shadowBlur: num(x.shadowBlur, 0, 0, 20) } : {}),
    };
  }
  if (x.type === 'shape') {
    const s = newShape(oneOf(x.figure, FIGURES, 'circle'));
    return {
      ...s, ...base, w: num(x.w, s.w, 0.1, MAX_MM), h: num(x.h, s.h, 0.1, MAX_MM), filled: bool(x.filled, true),
      fill: (x.gradient === true ? fade : color)(x.fill, s.fill), stroke: num(x.stroke, 0, 0, 50), strokeColor: color(x.strokeColor, s.strokeColor),
      ...(x.dash !== undefined ? { dash: raya(x.dash) } : {}),
      ...(x.gradient !== undefined ? { gradient: bool(x.gradient, false), fill2: fade(x.fill2, s.fill) } : {}),
      ...(x.points !== undefined ? { points: Math.round(num(x.points, 5, 3, 60)) } : {}),
      ...(x.inner !== undefined ? { inner: num(x.inner, 0.5, 0, 1) } : {}),
      ...cleanDrawing(x.drawing),
      ...cleanSurface(x),
    };
  }
  if (x.type === 'image') {
    let photo = str(x.photo, '', 300);
    if (photo && !(photo.startsWith(ASSET_PREFIX) && ASSET_FILES.has(photo.slice(ASSET_PREFIX.length)))) {
      if (photo.startsWith(ASSET_PREFIX)) notes.add('Algún elemento no existe en esta versión. Recarga la página para actualizarla.');
      photo = '';
    }
    const i = newImage(photo, 40, 1);
    const m = isObj(x.mask) ? x.mask : {};
    const f = isObj(x.filter) ? x.filter : {};
    const def = newFilter();
    const il = isObj(x.illo) ? x.illo : undefined, muestra = limpiarMuestra(x.muestra);
    const accent = cleanFill(il?.accent), body = cleanFill(il?.body);
    return {
      ...i, ...base, w: num(x.w, 40, 0.5, MAX_MM), flip: bool(x.flip, false), ...(muestra ? { muestra } : {}), ...(Array.isArray(x.part) ? { part: [num(x.part[0], 0), num(x.part[1], 0)] as [number, number] } : {}),
      mask: {
        shape: oneOf(m.shape, MASKS, 'none'), size: num(m.size, 40, 0.5, MAX_MM), stroke: num(m.stroke, 0, 0, 20), color: color(m.color, '#ffffff'),
        ...(m.x !== undefined ? { x: num(m.x, 0) } : {}), ...(m.y !== undefined ? { y: num(m.y, 0) } : {}), ...(m.h !== undefined ? { h: num(m.h, 40, 0.5, MAX_MM) } : {}), ...(m.rot !== undefined ? { rot: num(m.rot, 0, -360, 360) } : {}),
      },
      filter: {
        bright: num(f.bright, 0, -100, 100), contrast: num(f.contrast, 0, -100, 100), sat: num(f.sat, 0, -100, 100), mode: oneOf(f.mode, MODES, 'color'),
        dark: color(f.dark, def.dark), light: color(f.light, def.light), levels: Math.round(num(f.levels, 4, 2, 12)),
        ...(f.mid !== undefined ? { mid: color(f.mid, def.dark) } : {}), ...(f.cut !== undefined ? { cut: num(f.cut, 50, 0, 100) } : {}), ...(f.dots !== undefined ? { dots: num(f.dots, 60, 10, 200) } : {}),
        ...(Array.isArray(f.inks) ? { inks: f.inks.slice(0, 8).map((c: unknown) => color(c, '#000000')) } : {}),
      },
      ...(x.tint !== undefined ? { tint: color(x.tint, '#18211d'), ...cleanSurface(x) } : {}),
      ...(il ? { illo: { ...(il.line !== undefined ? { line: color(il.line, '#000000') } : {}), ...(accent ? { accent } : {}), ...(body ? { body } : {}) } } : {}),
    };
  }
  notes.add('Alguna capa es de una versión más nueva del editor y no se pudo abrir. Recarga la página para actualizarla.');
}

export function cleanFrame(f: unknown) {
  if (!isObj(f) || typeof f.id !== 'string' || !Object.hasOwn(FRAMES, f.id)) return undefined;
  const out: Obj = { id: f.id, width: num(f.width, 5, FRAME_WIDTH.min, FRAME_WIDTH.max), a: color(f.a, '#1D3557'), b: color(f.b, '#F4EDE1') };
  for (const k of ['c', 'd', 'lineColor'] as const) if (f[k] !== undefined) out[k] = color(f[k], '#ffffff');
  if (f.gap !== undefined) out.gap = oneOf(f.gap, FRAME_GAPS, 'none');
  for (const [k, lo, hi] of [['gapSize', 0.3, 2], ['dens', 0.3, 3], ['line', 0, 5], ['alpha', 0, 1]] as const) if (f[k] !== undefined) out[k] = num(f[k], 1, lo, hi);
  if (f.shade !== undefined) out.shade = bool(f.shade, false);
  return out as unknown as Design['frame'];
}

/** Lo de la carta, campo por campo; lo que no se conoce vuelve a lo de siempre. */
function cleanCarta(c: Obj): CartaOpts {
  const o = opcionesDe(c as CartaOpts);
  return { armado: o.armado, doblez: o.doblez, ...(o.sobre ? { sobre: true } : {}), ...(o.hecha ? { hecha: true } : {}) };
}

function cleanDesign(x: unknown, notes: Set<string>): Design | undefined {
  if (!isObj(x) || !Array.isArray(x.layers)) return;
  const layers = x.layers.slice(0, LAYERS_MAX).map((l) => cleanLayer(l, notes)).filter((l): l is Layer => Boolean(l));
  if (layers.some((l) => l.type === 'image' && !l.photo)) notes.add('Los huecos de foto llegan vacíos: toca uno para poner tu foto.');
  const frame = cleanFrame(x.frame);
  const near = nearestSurface(x.shape), shape = near ?? 'square';
  if (!near && x.shape !== undefined) notes.add('Viene de un producto que esta versión no conoce: se abrió como botón.');
  else if (near && shape !== x.shape) notes.add('Una medida ya no existe: se abrió en la más cercana.');
  return upgrade({
    id: uid(), name: str(x.name, 'Botón compartido', 80) || 'Botón compartido', shape,
    qty: 1, bg: cleanBg(x.bg), layers, updated: Date.now(), ...(frame ? { frame } : {}),
    ...(Array.isArray(x.palette) && x.palette.length === 5 && x.palette.every((c) => typeof c === 'string' && HEX.test(c)) ? { palette: x.palette as string[] } : {}),
    ...(areaOf(shape) && x.base !== undefined ? { base: color(x.base, '#ffffff') } : {}),
    ...(areaOf(shape)?.product.contour && x.edge !== undefined ? { edge: num(x.edge, EDGE.def, 0, EDGE.max) } : {}),
    ...(areaOf(shape)?.product.contour && typeof x.cut === 'string' && Object.hasOwn(CUTS, x.cut) ? { cut: x.cut as Cut } : {}),
    ...(areaOf(shape) && x.tech !== undefined ? { tech: oneOf(x.tech, TECHS, 'impreso') } : {}),
    ...(limpiarAjustes(x.ajustes) ? { ajustes: limpiarAjustes(x.ajustes) } : {}),
    ...(areaOf(shape)?.product.id === 'carta' && isObj(x.carta) ? { carta: cleanCarta(x.carta) } : {}),
  });
}
