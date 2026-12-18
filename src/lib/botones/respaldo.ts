// La copia en archivo (.qillqa): diseños con sus fotos, para llevarlos a otra computadora o guardarlos aparte. Es un zip
// común: `qillqa.json` y una carpeta `fotos/`. Lo que se lee es de afuera: se limpia y se completa, pero los datos que esta
// versión no conoce se conservan, para que una copia vieja o nueva no pierda nada en el camino.
import { limpiarAjustes } from '../proyectos/ajustes';
import { nearestSurface } from '../productos/superficies';
import { unzip, zipBytes, type ZipFile } from '../print/zip';
import { ASSET_PREFIX } from './assets';
import { escribirGrupos, leerGrupos } from './grupos';
import { pareceMuestra } from './muestras';
import { conocido, limpiarVivo } from './vivos';
import { FIGURES, MASKS, MODES, PATTERNS, newDesign, newImage, newShape, newText, uid, upgrade, type Design, type Layer } from './model';

export const COPY_VERSION = 1;
export const COPY_EXT = 'qillqa';
const APP = 'qillqa', INDEX = 'qillqa.json';

export interface Photo { bytes: Uint8Array; type: string }
export interface Copy {
  designs: Design[];
  photos: Map<string, Photo>;
  /** Las de «Fotos», en orden. */
  library: string[];
  /** Lo demás que recuerda el navegador (calibración, paletas propias, listas). Solo en la copia de todo. */
  settings: Record<string, string>;
}
export interface ReadCopy extends Copy { made: number; notes: string[] }
export type CopyProblem = 'broken' | 'newer';
export class CopyError extends Error {
  constructor(public problem: CopyProblem) { super(problem); }
}

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Ids de las fotos de la persona que usa algo, estén donde estén (capa, relleno, ilustración). */
export function photosOf(v: unknown, found = new Set<string>()): Set<string> {
  if (Array.isArray(v)) v.forEach((x) => photosOf(x, found));
  else if (isObj(v)) for (const [k, x] of Object.entries(v)) {
    if (k === 'photo' && typeof x === 'string') { if (x && !x.startsWith(ASSET_PREFIX)) found.add(x); } else photosOf(x, found);
  }
  return found;
}

/* ---------- lo que recuerda el navegador ---------- */

const PREFIX = 'qillqa:';
/** Cosas de la pantalla de esta computadora: no viajan. */
const HERE = new Set(['abierto', 'fotos', 'panel', 'base', 'grupos', 'proporcion', 'mesa', 'fonts-recent', 'copia', 'juntos-abierto', 'vista'].map((k) => `${PREFIX}botones:${k}`));
const PALETTES = `${PREFIX}botones:paletas`;
/** Los grupos de piezas (`grupos.ts`): como las paletas, se suman los que falten. */
export const GROUPS = `${PREFIX}botones:juntos`;
export const settingsFrom = (store: Pick<Storage, 'length' | 'key' | 'getItem'>) =>
  Object.fromEntries(Array.from({ length: store.length }, (_, i) => store.key(i)!).filter((k) => k.startsWith(PREFIX) && !HERE.has(k)).map((k) => [k, store.getItem(k)!]));
/** Pone lo que aquí falta; lo que ya estaba manda. Las paletas propias se suman. */
export function settingsInto(store: Pick<Storage, 'getItem' | 'setItem'>, settings: Record<string, string>) {
  for (const [k, v] of Object.entries(settings)) {
    const now = store.getItem(k);
    if (now === null) store.setItem(k, v);
    else if (k === PALETTES) {
      try {
        const mine = JSON.parse(now) as { id: string }[], more = (JSON.parse(v) as { id: string }[]).filter((p) => !mine.some((m) => m.id === p.id));
        if (more.length) store.setItem(k, JSON.stringify([...mine, ...more]));
      } catch { /* una lista dañada no se toca */ }
    } else if (k === GROUPS) {
      try {
        const mine = leerGrupos(JSON.parse(now)), more = leerGrupos(JSON.parse(v)).filter((g) => !mine.some((m) => m.id === g.id));
        if (more.length) store.setItem(k, escribirGrupos([...mine, ...more]));
      } catch { /* una lista dañada no se toca */ }
    }
  }
}

/* ---------- escribir ---------- */

const EXT: Record<string, string> = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
export function packCopy({ designs, photos, library, settings }: Copy, made = Date.now()): Uint8Array {
  const files = [...photos].map(([id, { bytes, type }]): ZipFile & { id: string } => ({ id, name: `fotos/${id}.${EXT[type] ?? 'bin'}`, bytes }));
  const index = {
    app: APP, v: COPY_VERSION, made, designs: designs.map(({ draft: _, ...d }) => d),
    photos: files.map(({ id, name }) => ({ id, file: name })), library, settings,
  };
  return zipBytes([{ name: INDEX, bytes: new TextEncoder().encode(JSON.stringify(index)) }, ...files]);
}

/* ---------- leer ---------- */

/** Textos que escribe la persona: pueden llevar cualquier letra (en pantalla siempre van escapados). */
const WRITTEN = new Set(['name', 'text', 'extra', 'have', 'forma', 'dice', 'rotulo']);
const ID = /^[\w-]{1,64}$/;
/** Copia un dato de afuera sin nada que se pueda colar en la página: los textos que no escribe la persona van sin signos de HTML. */
function clean(v: unknown, key = '', depth = 0): unknown {
  if (typeof v === 'number' || typeof v === 'boolean' || v === null) return v;
  if (typeof v === 'string') return WRITTEN.has(key) ? v.slice(0, 4000) : /[<>"'`\\]|^\s*(https?:|\/\/)/i.test(v) ? undefined : v;
  if (depth > 12) return undefined;
  if (Array.isArray(v)) return v.map((x) => clean(x, key, depth + 1)).filter((x) => x !== undefined);
  if (!isObj(v)) return undefined;
  return Object.fromEntries(Object.entries(v).filter(([k]) => ID.test(k) && k !== '__proto__').map(([k, x]) => [k, clean(x, k, depth + 1)]).filter(([, x]) => x !== undefined));
}
/** `got` completado con lo que le falte (o venga de otro tipo) de `base`. */
const filled = <T extends object>(base: T, got: unknown): T => {
  const o: Obj = isObj(got) ? { ...got } : {};
  for (const [k, v] of Object.entries(base)) if (typeof o[k] !== typeof v || Array.isArray(o[k]) !== Array.isArray(v)) o[k] = v;
  return o as T;
};
const known = <T extends string>(v: T, list: readonly T[] | Partial<Record<T, unknown>>, def: T) => ((Array.isArray(list) ? list.includes(v) : Object.hasOwn(list, v)) ? v : def);

function layerFrom(x: unknown): Layer | undefined {
  if (!isObj(x)) return;
  if (x.type === 'text') {
    const l = filled(newText(), x);
    if (l.gradient !== undefined && typeof l.gradient !== 'boolean') delete l.gradient;
    if (l.fill2 !== undefined && !/^#[0-9a-f]{6}$/i.test(String(l.fill2))) delete l.fill2;
    return l;
  }
  if (x.type === 'shape') { const l = filled(newShape('circle'), x); return { ...l, figure: known(l.figure, FIGURES, 'circle') }; }
  if (x.type !== 'image') return;
  const base = newImage('', 40, 1), l = filled(base, x);
  l.filter = filled(base.filter, l.filter);
  l.mask = filled(base.mask, l.mask);
  l.filter.mode = known(l.filter.mode, MODES, 'color');
  l.mask.shape = known(l.mask.shape, MASKS, 'none');
  if (l.muestra !== undefined && !pareceMuestra(l.muestra)) delete l.muestra;
  return l;
}
function designFrom(raw: unknown, notes: Set<string>): Design | undefined {
  const x = clean(raw);
  if (!isObj(x) || !Array.isArray(x.layers)) return;
  const near = nearestSurface(x.shape), shape = near ?? 'square', base = newDesign(shape);
  if (!near) notes.add('Viene de un producto que esta versión no conoce: se abrió como botón.');
  else if (shape !== x.shape) notes.add('Una medida ya no existe: se abrió en la más cercana.');
  const layers = x.layers.map(layerFrom).filter((l): l is Layer => Boolean(l));
  // un dato vivo de una versión más nueva se conserva tal cual; uno conocido pero dañado se quita y queda su dibujo
  for (const l of layers) if (l.vivo !== undefined && conocido(l.vivo)) { const v = limpiarVivo(l.vivo, l.type); if (v) l.vivo = v; else delete l.vivo; }
  if (layers.length < x.layers.length) notes.add('Alguna capa es de una versión más nueva del editor y no se pudo abrir.');
  const d = filled({ id: uid(), name: base.name, qty: 1, updated: Date.now(), bg: base.bg }, x) as Design;
  Object.assign(d, { shape, layers, bg: filled(base.bg, d.bg) });
  d.bg.pattern = known(d.bg.pattern, PATTERNS, 'rombos');
  if (!ID.test(d.id)) d.id = uid();
  for (const l of layers) if (!ID.test(l.id)) l.id = uid();
  const p = d.project as unknown;
  if (p !== undefined && !(isObj(p) && typeof p.id === 'string' && ID.test(p.id) && typeof p.at === 'number')) delete d.project;
  else if (d.project) d.project = filled({ id: '', at: 0, name: d.name }, d.project);
  if (d.ajustes !== undefined) { const a = limpiarAjustes(d.ajustes); if (a) d.ajustes = a; else delete d.ajustes; }
  delete d.draft;
  return upgrade(d);
}
/** Qué imagen es, por sus primeros bytes: el nombre no alcanza. */
function imageType(b: Uint8Array): string | undefined {
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'image/png';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (String.fromCharCode(...b.subarray(0, 4)) === 'RIFF' && String.fromCharCode(...b.subarray(8, 12)) === 'WEBP') return 'image/webp';
}
function settingFrom(k: string, v: unknown): [string, string][] {
  if (!/^qillqa:[\w:.-]{1,80}$/.test(k) || HERE.has(k) || typeof v !== 'string') return [];
  try { return [[k, JSON.stringify(clean(JSON.parse(v)) ?? null)]]; } catch { const t = clean(v); return typeof t === 'string' ? [[k, t]] : []; }
}

export async function readCopy(bytes: Uint8Array): Promise<ReadCopy> {
  let index: unknown, files: Map<string, Uint8Array>;
  try {
    files = await unzip(bytes);
    index = JSON.parse(new TextDecoder().decode(files.get(INDEX)!));
  } catch { throw new CopyError('broken'); }
  if (!isObj(index) || index.app !== APP || typeof index.v !== 'number' || !Array.isArray(index.designs)) throw new CopyError('broken');
  if (index.v > COPY_VERSION) throw new CopyError('newer');
  const notes = new Set<string>(), photos = new Map<string, Photo>();
  for (const p of Array.isArray(index.photos) ? index.photos : []) {
    if (!isObj(p) || typeof p.id !== 'string' || !ID.test(p.id) || typeof p.file !== 'string') continue;
    const b = files.get(p.file), type = b && imageType(b);
    if (b && type) photos.set(p.id, { bytes: b, type });
  }
  const designs = index.designs.map((d) => designFrom(d, notes)).filter((d): d is Design => Boolean(d));
  if ([...photosOf(designs)].some((id) => !photos.has(id))) notes.add('Alguna foto no venía en el archivo: su lugar queda vacío.');
  return {
    designs, photos, notes: [...notes], made: typeof index.made === 'number' ? index.made : 0,
    library: (Array.isArray(index.library) ? index.library : []).filter((id): id is string => typeof id === 'string' && photos.has(id)),
    settings: Object.fromEntries(isObj(index.settings) ? Object.entries(index.settings).flatMap(([k, v]) => settingFrom(k, v)) : []),
  };
}

/* ---------- juntar con lo que ya hay ---------- */

/** Un diseño suelto o un proyecto entero: se compara y se trae completo. */
export interface Unit { come: Design[]; have: Design[] }
export interface Plan { fresh: Unit[]; same: Unit[]; changed: Unit[] }
const unitOf = (d: Design) => (d.project && !d.template ? `p:${d.project.id}` : `d:${d.id}`);
/** El contenido, sin fechas y con los datos siempre en el mismo orden. */
const content = (list: Design[]) => JSON.stringify([...list].sort((a, b) => (a.id < b.id ? -1 : 1)), (k, v) =>
  k === 'updated' || k === 'draft' ? undefined : isObj(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v);

export function planCopy(come: Design[], have: Design[]): Plan {
  const plan: Plan = { fresh: [], same: [], changed: [] };
  for (const [key, list] of Map.groupBy(come, unitOf)) {
    const mine = have.filter((d) => unitOf(d) === key || list.some((x) => x.id === d.id));
    plan[!mine.length ? 'fresh' : content(mine) === content(list) ? 'same' : 'changed'].push({ come: list, have: mine });
  }
  return plan;
}
/** Los mismos diseños como otros nuevos: ids propios y «(copia)» en el nombre. */
export function renewed(list: Design[]): Design[] {
  const ids = new Map<string, string>(), fresh = (id: string) => ids.get(id) ?? ids.set(id, uid()).get(id)!;
  return list.map((d) => ({
    ...structuredClone(d), id: uid(), name: `${d.name} (copia)`,
    layers: d.layers.map((l) => ({ ...structuredClone(l), id: uid() })),
    ...(d.project ? { project: { ...d.project, id: fresh(d.project.id), name: `${d.project.name} (copia)` } } : {}),
  }));
}
export type Clash = 'ambos' | 'reciente';
const newest = (list: Design[]) => Math.max(0, ...list.map((d) => d.updated));
/** Qué se agrega y qué se quita. Con los que cambiaron en los dos lados: quedarse con ambos, o con el más reciente. */
export function mergeCopy({ fresh, changed }: Plan, clash: Clash) {
  const add = fresh.flatMap((u) => u.come), drop: Design[] = [];
  for (const u of changed) {
    if (clash === 'ambos') add.push(...renewed(u.come));
    else if (newest(u.come) > newest(u.have)) { add.push(...u.come); drop.push(...u.have); }
  }
  return { add, drop };
}
