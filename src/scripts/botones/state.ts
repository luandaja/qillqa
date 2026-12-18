// Estado compartido del editor: diseño abierto, selección, historial, fotos y fuentes.
// Los módulos (lienzo, paneles, inspector) escuchan eventos y no se llaman entre sí.
import { shapeOf } from '../../lib/productos/superficies';
import { assetFile, assetOf, assetUrl, isAssetRef, isIlloAsset } from '../../lib/botones/assets';
import { applyFilter, composeIllo, enHoja, fillOf, filterKey, illoParts, newDesign, plainFilter, surfaceFill, surfaced, tinted, uid, upgrade, type IlloParts, type Design, type ImageLayer, type Layer } from '../../lib/botones/model';
import { mainColors, tidyCut } from '../../lib/corte/imagen';
import { inkPaths } from '../../lib/corte/svg';
import * as store from '../../lib/botones/store';
import { isLinked, linkPieces, spread } from '../../lib/proyectos/maestro';
import { projectById } from '../../lib/proyectos';
import { refrescar } from '../../lib/botones/vivos';
import { esMuestra, imagenDe, urlMuestra } from '../../lib/botones/muestras';

/** `drag`: mientras se mueve algo en el lienzo, una vez por cuadro; al soltar llega `change`. */
export type Ev = 'change' | 'drag' | 'select' | 'open' | 'library' | 'photos' | 'view';

export const S = {
  designs: [] as Design[],
  d: undefined as unknown as Design,
  sel: null as string | null,
  /** Varias capas elegidas a la vez (2 o más); entonces `sel` es null. */
  many: [] as string[],
  /** Guías en el lienzo: doblez (borde de lo visible) y zona segura, cada una por su lado. */
  guides: { fold: true, safe: false },
};

const subs = new Map<Ev, Set<() => void>>();
export const on = (ev: Ev | Ev[], fn: () => void) => [ev].flat().forEach((e) => (subs.get(e) ?? subs.set(e, new Set()).get(e)!).add(fn));
export const emit = (ev: Ev) => subs.get(ev)?.forEach((fn) => fn());

export const layer = (): Layer | undefined => S.d.layers.find((l) => l.id === S.sel);
export const shape = () => shapeOf(S.d.shape);
export const buttons = () => S.designs.filter((x) => !x.template);
/** Los botones guardados (sin el borrador abierto). */
export const saved = () => buttons().filter((x) => !x.draft);
const latest = () => [...saved()].sort((a, b) => b.updated - a.updated)[0];
export const templates = () => S.designs.filter((x) => x.template);

export function select(id: string | null) {
  if (S.sel === id && !S.many.length) return;
  S.sel = id;
  S.many = [];
  emit('select');
}

/** Elige varias capas (en el orden de la pila). Con una sola es como `select`. */
export function selectMany(ids: string[]) {
  const set = new Set(ids);
  const list = S.d.layers.filter((l) => set.has(l.id)).map((l) => l.id);
  if (list.length < 2) return select(list[0] ?? null);
  if (!S.sel && list.join() === S.many.join()) return;
  S.sel = null;
  S.many = list;
  emit('select');
}

/** Las capas elegidas: varias, una o ninguna. */
export const picked = (): Layer[] => {
  if (S.many.length) return S.d.layers.filter((l) => S.many.includes(l.id));
  const l = layer();
  return l ? [l] : [];
};
/** Ids elegidos (para sumar o quitar con Mayús/⌘). */
export const pickedIds = () => picked().map((l) => l.id);

/* ---------- historial ---------- */

/** Un paso guarda el diseño abierto y las otras piezas de su proyecto: un cambio en el máster las toca todas. */
type Snap = Map<string, string>;
let undoStack: Snap[] = [];
let redoStack: Snap[] = [];
let last: Snap = new Map();
let lastGroup = '';
let lastTime = 0;

export const history = () => ({ undo: undoStack.length > 0, redo: redoStack.length > 0 });

/** El diseño abierto con las otras piezas de su proyecto. */
export const crew = () => mates(S.d);
/** Como texto, sin la marca de borrador ni la fecha (para comparar y deshacer). */
const snap = (): Snap => new Map(crew().map((d) => [d.id, JSON.stringify(d, (k, v) => (k === 'draft' || k === 'updated' ? undefined : v))]));
/** Ids de las piezas que no son iguales en los dos. */
const changed = (a: Snap, b: Snap) => [...b.keys()].filter((id) => a.get(id) !== b.get(id));

/** Guarda un paso. Los cambios seguidos con el mismo `group` en menos de 1 s cuentan como uno. */
export function commit(group = '') {
  refrescar(S.d);
  const list = crew(), was = last.get(S.d.id);
  if (list.length > 1 && was) spread(JSON.parse(was), S.d, list.filter((d) => d !== S.d), aspectOfPhoto);
  // cada pieza tiene sus propios textos: su QR dice lo suyo
  list.forEach((d) => refrescar(d));
  const now = snap(), ids = changed(last, now);
  if (ids.length) {
    const merge = group !== '' && group === lastGroup && Date.now() - lastTime < 1000;
    if (!merge) {
      undoStack.push(last);
      if (undoStack.length > 100) undoStack.shift();
    }
    redoStack = [];
    last = now;
    persist(ids);
    if (ids.length > 1) void ensureFonts([S.d]);
  }
  lastGroup = group;
  lastTime = Date.now();
  emit('change');
}
const aspectOfPhoto = (l: Layer) => { const b = l.type === 'image' ? bitmaps.get(l.photo) : undefined; return b ? b.width / b.height : 1; };

function travel(from: Snap[], to: Snap[]) {
  const prev = from.pop();
  if (prev === undefined) return;
  to.push(last);
  const ids = changed(last, prev);
  last = prev;
  lastGroup = '';
  S.designs = S.designs.map((x) => (ids.includes(x.id) ? { ...JSON.parse(prev.get(x.id)!), updated: x.updated } : x));
  S.d = S.designs.find((x) => x.id === S.d.id)!;
  if (S.sel && !layer()) S.sel = null;
  S.many = S.many.filter((id) => S.d.layers.some((l) => l.id === id));
  if (S.many.length < 2) S.many = [];
  persist(ids);
  void ensurePhotos(crew());
  void ensureFonts(crew());
  emit('select');
  emit('change');
}
/** El último paso: para que un «Deshacer» que quedó a la vista no deshaga otra cosa hecha después. */
export const pasoActual = (): object => last;
export const undo = () => travel(undoStack, redoStack);
export const redo = () => travel(redoStack, undoStack);

/* ---------- guardar ---------- */

/** Ganchos de otros módulos (miniaturas): se llaman después de guardar. */
export const hooks = { saved: (_d: Design) => {} };

/** Las piezas de su proyecto (o él solo), en orden. */
export const mates = (d: Design) => {
  const id = d.project?.id;
  return id ? S.designs.filter((x) => x.project?.id === id && !x.template).sort((a, b) => a.project!.at - b.project!.at) : [d];
};

const NO_ROOM = 'Este navegador no deja guardar: descarga o comparte el diseño antes de cerrar.';
let asked = false;
const keep = (d: Design) => store.putDesign(d).then(() => {
  hooks.saved(d);
  if (!asked) { asked = true; void store.protect().then(() => emit('library')); }
}, () => toast(NO_ROOM));

let saveTimer = 0;
const unsaved = new Set<string>();
/** Guarda las piezas que cambiaron. El primer cambio convierte el borrador (y su proyecto entero) en diseños de «Mis diseños». */
export function persist(ids = [S.d.id]) {
  const wasDraft = Boolean(S.d.draft);
  for (const x of S.designs) if (ids.includes(x.id)) { x.updated = Date.now(); unsaved.add(x.id); }
  // la abierta también, aunque lo que cambió sea otra (se le sumó una pieza)
  if (wasDraft) unsaved.add(S.d.id);
  delete S.d.draft;
  for (const x of mates(S.d)) if (x.draft) { delete x.draft; unsaved.add(x.id); }
  clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    for (const x of S.designs) if (unsaved.has(x.id)) void keep(x);
    unsaved.clear();
    emit('library');
  }, 300);
  if (wasDraft) emit('library');
}

/** Cambia un dato de una pieza, esté abierta o no (copias, respaldo), y la guarda. */
export function tune(d: Design, group: string, change: Partial<Pick<Design, 'qty' | 'back'>>) {
  Object.assign(d, change);
  if (crew().includes(d)) return commit(group);
  if (d.draft) persist(); // guarda el proyecto entero
  d.updated = Date.now();
  void keep(d);
}

export function open(id: string) {
  const found = S.designs.find((x) => x.id === id);
  if (!found) return;
  // un borrador que se deja sin tocar desaparece; un proyecto, recién al salir de todas sus piezas
  const prev = S.d as Design | undefined;
  if (prev?.draft && prev.id !== id) {
    const left = mates(prev);
    if (!left.includes(found)) S.designs = S.designs.filter((x) => !left.includes(x));
  }
  S.d = refrescar(upgrade(found));
  S.sel = null;
  S.many = [];
  localStorage.setItem('qillqa:botones:abierto', S.d.id);
  // entre piezas del mismo proyecto se sigue pudiendo deshacer lo hecho en la otra
  const now = snap();
  if (now.size < 2 || [...now.keys()].join() !== [...last.keys()].join() || changed(last, now).length) { undoStack = []; redoStack = []; }
  last = now;
  lastGroup = '';
  emit('open');
  emit('select');
  emit('change');
  emit('library');
  void ensurePhotos(S.designs);
  void ensureFonts(S.designs);
}

/** `draft`: se abre sin guardarse; entra a «Mis diseños» con el primer cambio. */
export async function addDesign(d: Design, openIt = true, draft = false) {
  if (draft) d.draft = true;
  S.designs.push(d);
  if (!draft) await keep(d);
  if (openIt) open(d.id);
  else emit('library');
}

/** Suma piezas al proyecto abierto, lo guarda y abre la primera. */
export function addPieces(list: Design[]) {
  list.forEach((d) => refrescar(d));
  S.designs.push(...list);
  persist(list.map((d) => d.id));
  open(list[0].id);
  toast(list.length === 1 ? 'Pieza agregada.' : `${list.length} piezas agregadas.`, () => {
    const ids = list.map((d) => d.id), left = mates(S.d).find((d) => !ids.includes(d.id));
    if (left && ids.includes(S.d.id)) open(left.id);
    void removeDesigns(ids);
  });
}

/** Borra varios (botones o plantillas propias). Devuelve lo borrado, para «Deshacer». */
export async function removeDesigns(ids: string[]) {
  const gone = S.designs.filter((x) => ids.includes(x.id));
  await Promise.all(gone.map((x) => (x.draft ? null : store.dropDesign(x.id))));
  gone.forEach((x) => void store.dropThumb(x.id).catch(() => {}));
  S.designs = S.designs.filter((x) => !ids.includes(x.id));
  if (ids.includes(S.d.id)) {
    const next = latest();
    if (next) open(next.id);
    else await addDesign(newDesign(S.d.shape), true, true);
  }
  emit('library');
  return gone;
}

export async function restoreDesigns(list: Design[]) {
  for (const d of list) {
    if (S.designs.some((x) => x.id === d.id)) continue;
    delete d.draft;
    S.designs.push(d);
    await store.putDesign(d);
    hooks.saved(d);
  }
  // si quedó abierto un borrador vacío, se vuelve al recuperado
  const back = list.filter((x) => !x.template).sort((a, b) => b.updated - a.updated)[0];
  if (S.d.draft && back) open(back.id);
  emit('library');
}

/** Borra con aviso y «Deshacer» (sin confirm(), que algunos navegadores bloquean). */
export async function removeWithUndo(ids: string[], what: string) {
  const gone = await removeDesigns(ids);
  if (!gone.length) return;
  toast(`${what} ${gone.length === 1 ? 'borrado' : 'borrados'}.`, () => void restoreDesigns(gone));
}

/** Lo que trae el enlace: una plantilla, un producto en blanco o las piezas de un proyecto. */
export interface Arrival {
  designs: Design[];
  /** El proyecto de fábrica. */
  project?: string;
}
/** Agrega lo que trajo el enlace, como borrador (mirar no guarda), y abre lo primero. */
export async function receive({ designs }: Arrival) {
  for (const d of designs) await addDesign(d, false, true);
  open(designs[0].id);
}

/** Los proyectos guardados antes de que hubiera máster lo reciben al abrir el editor. */
function linkSaved() {
  const sets = new Map(S.designs.flatMap((d) => (d.project && !d.template ? [[d.project.id, d.project.from]] : [])));
  for (const [id, from] of sets) {
    const pieces = S.designs.filter((d) => d.project?.id === id && !d.template), p = from ? projectById(from) : undefined;
    if (!p || pieces.length < 2 || isLinked(pieces)) continue;
    linkPieces(pieces, p.kind, p.loose).forEach((d) => void store.putDesign(d).catch(() => {}));
  }
}

/** Si lo último guardado está dañado, el editor igual arranca, con una pieza nueva. */
function abreBien(id: string) {
  try { open(id); return true; } catch (e) { console.error(e); toast('No se pudo abrir el último diseño. Sigue en «Mis diseños».'); return false; }
}
/** Abre lo que trae el enlace o, si no trae nada, lo último. `true`: ya tenía ese proyecto y se abrió el suyo. */
export async function boot(fresh: () => Design, arrival?: Arrival) {
  S.designs = (await store.allDesigns().catch(() => [])).map(upgrade);
  linkSaved();
  // ?abrir=<id> o ?nuevo: desde la portada
  const url = new URL(location.href);
  const want = url.searchParams.get('abrir');
  const blank = url.searchParams.has('nuevo');
  if (want || blank) { url.searchParams.delete('abrir'); url.searchParams.delete('nuevo'); window.history.replaceState(null, '', url); }
  const lastId = want ?? localStorage.getItem('qillqa:botones:abierto');
  const pick = blank ? undefined : saved().find((x) => x.id === lastId) ?? latest();
  const mine = arrival?.project ? saved().filter((x) => x.project?.from === arrival.project).sort((a, b) => b.updated - a.updated)[0] : undefined;
  if (mine) open(mine.id);
  else if (arrival?.designs.length) await receive(arrival);
  else if (!pick || !abreBien(pick.id)) await addDesign(fresh(), true, true);
  // fotos que ya nadie usa y que no están en «Fotos»
  const used = new Set([...S.designs.flatMap((x) => x.layers.flatMap((l) => (l.type === 'image' ? [l.photo, ...fillPhotos(l)].filter(Boolean) : fillPhotos(l)))), ...photoLibrary()]);
  const all = await store.photoIds().catch(() => []);
  all.filter((k) => !used.has(String(k))).forEach((k) => void store.dropPhoto(String(k)));
  return Boolean(mine);
}

/* ---------- fotos ---------- */

/** Fotos (ImageBitmap) y assets ya pasados a canvas, por id o `asset:<file>`. */
export type Picture = CanvasImageSource & { width: number; height: number };
export const bitmaps = new Map<string, Picture>();
const pending = new Map<string, Promise<void>>();

/** Lado largo con que se rasteriza un asset: 1200 px ≈ 600 dpi a 50 mm, sobra para imprimir. */
let assetPx = 1200;
/** La galería solo muestra miniaturas: con menos le alcanza y no llena la memoria del teléfono. */
export const rasterAssets = (px: number) => { assetPx = px; };

/** Un asset de la biblioteca: el SVG público pasado a canvas. No va a IndexedDB ni a «Fotos». */
async function loadAsset(id: string) {
  const file = assetFile(id);
  if (!file) return;
  const img = new Image();
  img.decoding = 'async';
  // y no decode(): en una pestaña de fondo no termina
  await new Promise((done, fail) => { Object.assign(img, { onload: done, onerror: fail, src: assetUrl(file) }); });
  const a = assetOf(id);
  const aspect = a ? a.w / a.h : (img.naturalWidth || 1) / (img.naturalHeight || 1);
  const c = Object.assign(document.createElement('canvas'), {
    width: Math.round(aspect >= 1 ? assetPx : assetPx * aspect),
    height: Math.round(aspect >= 1 ? assetPx / aspect : assetPx),
  });
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, c.width, c.height);
  return c;
}

async function loadMuestra(id: string) {
  const img = new Image();
  await new Promise((done, fail) => { Object.assign(img, { onload: done, onerror: fail, src: urlMuestra(id) }); });
  const c = Object.assign(document.createElement('canvas'), { width: img.naturalWidth, height: img.naturalHeight });
  c.getContext('2d')!.drawImage(img, 0, 0);
  return c;
}

export const ensurePhoto = (id: string) => {
  if (!id || bitmaps.has(id)) return Promise.resolve();
  if (!pending.has(id)) {
    const job = isAssetRef(id)
      ? loadAsset(id).then((c) => { if (c) { bitmaps.set(id, c); emit('photos'); } })
      : esMuestra(id) ? loadMuestra(id).then((c) => { bitmaps.set(id, c); emit('photos'); })
      : store.getPhoto(id).then(async (blob) => {
        if (blob) { bitmaps.set(id, await createImageBitmap(blob)); emit('photos'); }
      });
    // sin conexión (o un archivo que ya no está): se salta, y se reintenta la próxima vez
    pending.set(id, job.catch(() => { pending.delete(id); }));
  }
  return pending.get(id)!;
};

/** Fotos usadas como relleno de una ilustración, un elemento teñido o una figura. */
const fillPhotos = (l: Layer) => [
  l.type === 'image' ? l.illo?.accent?.photo : undefined, l.type === 'image' ? l.illo?.body?.photo : undefined,
  l.type !== 'text' && l.surface?.kind === 'photo' ? l.surface.photo : undefined,
].filter((p): p is string => Boolean(p));

export const ensurePhotos = (list: Design[]) =>
  Promise.all(list.flatMap((x) => x.layers.flatMap((l) => [...(l.type === 'image' ? [ensurePhoto(imagenDe(l))] : []), ...fillPhotos(l).map(ensurePhoto)])));

/* ---------- ilustraciones por partes ---------- */

/** Ilustraciones (línea + acento) que se pueden recolorear y rellenar por partes. */
export const isIllo = (id: string) => isAssetRef(id) && isIlloAsset(assetOf(id));
const parts = new Map<string, IlloParts>();
const partsJobs = new Map<string, Promise<void>>();
export function ensureParts(id: string) {
  if (parts.has(id) || !isIllo(id)) return Promise.resolve();
  if (!partsJobs.has(id)) {
    const a = assetOf(id)!;
    const aspect = a.w / a.h;
    const W = Math.round(aspect >= 1 ? assetPx : assetPx * aspect), H = Math.round(aspect >= 1 ? assetPx / aspect : assetPx);
    const job = fetch(assetUrl(a.file))
      .then((r) => r.text())
      .then((svg) => illoParts(svg, W, H))
      .then((p) => { parts.set(id, p); emit('photos'); });
    partsJobs.set(id, job.catch(() => { partsJobs.delete(id); }));
  }
  return partsJobs.get(id)!;
}
/** Lo que hace falta para una miniatura definitiva: también los dibujos recoloreados, que sin sus partes salen con sus colores de fábrica. */
export const ensurePictures = (list: Design[]) =>
  Promise.all([ensurePhotos(list), ensureFonts(list), ...list.flatMap((x) => x.layers.flatMap((l) => (l.type === 'image' && l.illo ? [ensureParts(l.photo)] : [])))]);
const composed = new Map<string, { key: string; canvas: HTMLCanvasElement }>();
function illoSource(l: ImageLayer): Picture | undefined {
  const p = parts.get(l.photo);
  if (!p) { void ensureParts(l.photo); return; }
  fillPhotos(l).forEach((id) => void ensurePhoto(id));
  const key = `${JSON.stringify(l.illo)}|${Math.round(l.w)}|${fillPhotos(l).map((id) => bitmaps.has(id)).join()}`;
  let hit = composed.get(l.id);
  if (hit?.key !== key) composed.set(l.id, (hit = { key, canvas: composeIllo(p, l.illo!, l.w, (id) => bitmaps.get(id)) }));
  return hit.canvas;
}

/** Una foto guardada si ya cargó (si no, la pide y avisa con 'photos' cuando llega). */
const photoOf = (id: string) => { const b = bitmaps.get(id); if (!b) void ensurePhoto(id); return b; };

/** Elemento teñido: color parejo o, con `surface`/`grain`, relleno de tejido, foto o textura. */
const surfaces = new Map<string, { key: string; canvas: HTMLCanvasElement }>();
function tintOf(l: ImageLayer, raw: Picture): [Picture, string] {
  const tint = l.tint!;
  if (!l.surface && !l.grain) return [tinted(raw, tint), tint];
  const ph = l.surface?.kind === 'photo' ? l.surface.photo : undefined;
  const key = `${l.photo}|${tint}|${JSON.stringify(l.surface)}|${l.grain ?? 0}|${Math.round(l.w)}|${ph ? Boolean(photoOf(ph)) : ''}|${raw.width}`;
  let hit = surfaces.get(l.id);
  if (hit?.key !== key) {
    const f = l.surface ? surfaceFill(l.surface, tint) : fillOf({}, 'solid', tint);
    surfaces.set(l.id, (hit = { key, canvas: surfaced(raw, f, l.w, photoOf, l.grain) }));
  }
  return [hit.canvas, key];
}

/** La imagen de una capa antes del filtro (teñida, o la ilustración armada) y lo que la identifica junto con su filtro. */
function unfiltered(l: ImageLayer): [Picture, string] | undefined {
  let raw = bitmaps.get(l.photo);
  if (!raw) return;
  if (l.illo && isIllo(l.photo)) raw = illoSource(l) ?? raw;
  const [bmp, tintKey] = l.tint ? tintOf(l, raw) : [raw, ''];
  return [bmp, `${l.photo}|${tintKey}|${filterKey(l.filter)}|${l.illo ? composed.get(l.id)?.key : ''}`];
}

const filtered = new Map<string, { key: string; canvas: HTMLCanvasElement }>();
/** La imagen de una capa lista para pintar: teñida (assets de una tinta) y con su filtro. */
export const sourceOf = (l: ImageLayer): Picture | undefined => {
  const got = unfiltered(l);
  if (!got) return;
  const [bmp, key] = got;
  if (plainFilter(l.filter)) return bmp;
  let hit = filtered.get(l.id);
  if (hit?.key !== key) filtered.set(l.id, (hit = { key, canvas: applyFilter(bmp, l.filter) }));
  return hit.canvas;
};

/** Las últimas usadas de un mapa: se mueve al final al leerla y se suelta la más vieja al pasarse de `max`. */
function lru<T>(map: Map<string, T>, key: string, max: number, make: () => T): T {
  const hit = map.get(key) ?? make();
  map.delete(key);
  map.set(key, hit);
  if (map.size > max) map.delete(map.keys().next().value!);
  return hit;
}

const toned = new Map<string, HTMLCanvasElement>(), TONED = 40;
/** La muestra de un hueco sin foto, con el filtro de la capa. Muchas plantillas comparten muestra y tono: se guardan las últimas. */
function muestraOf(l: ImageLayer): Picture | undefined {
  const id = imagenDe(l), raw = photoOf(id);
  if (!raw || plainFilter(l.filter)) return raw;
  return lru(toned, `${id}|${filterKey(l.filter)}`, TONED, () => applyFilter(raw, l.filter));
}

/* En pantalla: filtrar la foto entera (hasta 2000 px) para pintarla en 100 px era lo que trababa el panel de paletas,
   que rehace decenas de miniaturas a la vez, y el lienzo tampoco la muestra entera. Se filtra una copia achicada al
   tamaño en que se verá, y se guarda por contenido (no por capa: las miniaturas de paletas tienen las mismas capas
   que el diseño abierto y se pisaban con él). Lo que se imprime o se descarga sigue con la foto entera. */
const shrunk = new WeakMap<object, Map<number, HTMLCanvasElement>>();
/** La imagen con su lado largo en `side` px (o tal cual, si ya es más chica). */
function shrink(src: Picture, side: number): Picture {
  const long = Math.max(src.width, src.height);
  if (long <= side) return src;
  let bySide = shrunk.get(src);
  if (!bySide) shrunk.set(src, (bySide = new Map()));
  let c = bySide.get(side);
  if (!c) {
    const k = side / long;
    c = Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(src.width * k)), height: Math.max(1, Math.round(src.height * k)) });
    const ctx = c.getContext('2d')!;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, 0, 0, c.width, c.height);
    bySide.set(side, c);
  }
  return c;
}
const small = new Map<string, HTMLCanvasElement>(), SMALL = 120;
/** Lado que alcanza para pintar `l` a `k` px/mm, en pasos de √2 para reusarlo al acercar o alejar un poco. */
const sideFor = (l: ImageLayer, src: Picture, k: number) => Math.round(2 ** (Math.ceil(2 * Math.log2(Math.max(64, l.w * k * Math.max(1, src.height / src.width)))) / 2));

/** Las fuentes para pintar en pantalla a `k` px/mm: la foto con filtro sale de una copia achicada a ese tamaño. */
export function sourcesAt(k: number): typeof sources {
  return {
    ...sources,
    image: (l) => {
      if (plainFilter(l.filter)) return sourceOf(l);
      const got = unfiltered(l);
      if (!got) return;
      const [bmp, key] = got, side = sideFor(l, bmp, k);
      if (side >= Math.max(bmp.width, bmp.height)) return sourceOf(l);
      return lru(small, `${side}|${key}`, SMALL, () => applyFilter(shrink(bmp, side), l.filter));
    },
    muestra: (l) => {
      const id = imagenDe(l), raw = photoOf(id);
      if (!raw || plainFilter(l.filter)) return raw;
      const side = sideFor(l, raw, k);
      if (side >= Math.max(raw.width, raw.height)) return muestraOf(l);
      return lru(small, `${side}|${id}|${filterKey(l.filter)}`, SMALL, () => applyFilter(shrink(raw, side), l.filter));
    },
  };
}
const bordes = new Map<string, { key: string; path: Path2D }>();
/**
 * El borde de una imagen que dibuja el plumón, en mm y centrado en la capa: lo mismo que se trazará al bajar el SVG
 * (lo que no es transparente). Se calcula una vez por imagen y tamaño.
 */
function contornoOf(l: ImageLayer): Path2D | undefined {
  const raw = sourceOf(l);
  if (!raw) return;
  const key = `${l.photo}|${Math.round(l.w * 10)}|${l.tint ?? ''}|${raw.width}x${raw.height}`;
  let hit = bordes.get(l.id);
  if (hit?.key !== key) {
    const h = (l.w * raw.height) / raw.width, ppmm = Math.min(12, 1600 / Math.max(l.w, h)), W = Math.ceil(l.w * ppmm) + 2, H = Math.ceil(h * ppmm) + 2;
    const c = Object.assign(document.createElement('canvas'), { width: W, height: H }), ctx = c.getContext('2d', { willReadFrequently: true })!;
    ctx.drawImage(raw, 1, 1, W - 2, H - 2);
    const px = ctx.getImageData(0, 0, W, H).data, at = new Float32Array(W * H);
    for (let i = 0; i < at.length; i++) at[i] = px[i * 4 + 3] / 255;
    const path = new Path2D();
    for (const loop of inkPaths({ w: W, h: H, at }, ppmm)) {
      loop.forEach(([x, y], i) => (i ? path.lineTo(x - W / ppmm / 2, y - H / ppmm / 2) : path.moveTo(x - W / ppmm / 2, y - H / ppmm / 2)));
      path.closePath();
    }
    bordes.set(l.id, (hit = { key, path }));
  }
  return hit.path;
}
export const sources = { image: sourceOf, photo: photoOf, muestra: muestraOf, contorno: contornoOf };
/** Para lo que se imprime o se descarga: un hueco sin foto sale en gris, no con su muestra. */
export const paperSources = enHoja(sources);
/** Para pintar una copia con otros colores: solo los elementos teñidos, sin tocar lo guardado del diseño abierto. */
export const flatSources = {
  image: (l: ImageLayer) => { const raw = bitmaps.get(l.photo); return raw && l.tint ? tinted(raw, l.tint) : raw; },
  photo: photoOf,
};

const toBlob = (c: HTMLCanvasElement, type: string, q?: number) =>
  new Promise<Blob>((done, fail) => c.toBlob((b) => (b ? done(b) : fail(new Error('toBlob'))), type, q));
export { toBlob };

export async function savePhoto(c: HTMLCanvasElement, alpha: boolean) {
  const id = uid();
  await store.putPhoto(id, await toBlob(c, alpha ? 'image/png' : 'image/jpeg', 0.92));
  bitmaps.set(id, await createImageBitmap(c));
  return id;
}

/** Deja a mano una foto que vino en un archivo, antes de guardarla. */
export const showPhoto = async (id: string, blob: Blob) => { if (!bitmaps.has(id)) { bitmaps.set(id, await createImageBitmap(blob)); pending.delete(id); } };

/** Fotos subidas por la persona (las versiones sin fondo no entran aquí). */
const LIB_KEY = 'qillqa:botones:fotos';
export const photoLibrary = (): string[] => JSON.parse(localStorage.getItem(LIB_KEY) ?? '[]');
const setLibrary = (ids: string[]) => { localStorage.setItem(LIB_KEY, JSON.stringify(ids)); emit('photos'); };

/** Suma a «Fotos» las que falten. */
export const addToLibrary = (ids: string[]) => { const now = photoLibrary(); setLibrary([...now, ...ids.filter((id) => !now.includes(id))]); };

/** La imagen de un archivo en un lienzo, ya achicada; nada si no es una imagen que se pueda abrir. */
async function readImage(file: File) {
  if (!file.type.startsWith('image/')) return;
  let bmp: ImageBitmap;
  try { bmp = await createImageBitmap(file); } catch { return; }
  // 2000 px alcanzan para acercar 2–3 veces a 300 dpi
  const k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
  const c = Object.assign(document.createElement('canvas'), { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) });
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  return c;
}

export async function importPhoto(file: File): Promise<string | undefined> {
  const c = await readImage(file);
  if (!c) return;
  const id = await savePhoto(c, !/jpe?g/.test(file.type));
  setLibrary([id, ...photoLibrary()]);
  return id;
}

/** Una foto lista para cortarse por su silueta. `solid`: no tenía nada transparente. `box`: qué parte de la original es (0–1). */
export interface CutPhoto { photo: string; aspect: number; solid: boolean; colors: string[]; box: [x: number, y: number, w: number, h: number] }

/** La guarda sin velo, sin polvo y sin el aire de alrededor. `same`: su id, si ya estaba guardada y no hay nada que quitarle. */
export async function saveCut(c: HTMLCanvasElement, same?: string): Promise<CutPhoto | 'empty'> {
  const { width: W, height: H } = c, img = c.getContext('2d', { willReadFrequently: true })!.getImageData(0, 0, W, H), cut = tidyCut(img.data, W, H);
  if (!cut) return 'empty';
  const [x, y, w, h] = cut.box, out = Object.assign(document.createElement('canvas'), { width: w, height: h });
  out.getContext('2d')!.putImageData(img, -x, -y);
  const photo = cut.solid && same ? same : await savePhoto(out, !cut.solid);
  return { photo, aspect: w / h, solid: cut.solid, colors: mainColors(img.data), box: [x / W, y / H, w / W, h / H] };
}

/** Un archivo para hacerlo sticker: queda en «Fotos», ya sin aire. */
export async function importCut(file: File): Promise<CutPhoto | 'empty' | undefined> {
  const c = await readImage(file), cut = c && (await saveCut(c));
  if (cut && cut !== 'empty') setLibrary([cut.photo, ...photoLibrary()]);
  return cut;
}

const cuts = new Map<string, Promise<CutPhoto | 'empty'>>();
/** Lo mismo con una foto de «Fotos», que se queda como estaba. Una vez por foto: tocarla de nuevo no guarda otra copia. */
export function cutOf(id: string) {
  const raw = bitmaps.get(id);
  if (!raw) return Promise.resolve(undefined);
  if (!cuts.has(id)) {
    const c = Object.assign(document.createElement('canvas'), { width: raw.width, height: raw.height });
    c.getContext('2d')!.drawImage(raw, 0, 0);
    const job = saveCut(c, id);
    cuts.set(id, job);
    job.catch(() => cuts.delete(id));
  }
  return cuts.get(id)!;
}

export function forgetPhoto(id: string) {
  setLibrary(photoLibrary().filter((x) => x !== id));
  const used = S.designs.some((x) => x.layers.some((l) => l.type === 'image' && (l.photo === id || fillPhotos(l).includes(id))));
  if (!used) { void store.dropPhoto(id); bitmaps.delete(id); }
}

/* ---------- fuentes ---------- */

const loadedFonts = new Set<string>();
const fontLoads = new Map<string, Promise<unknown>>();
/** Trae las letras que falten. Dice si faltaba alguna: lo que se dibujó antes hay que volver a dibujarlo. */
export async function loadFonts(list: Design[]): Promise<boolean> {
  // las de un trazo no son fuentes del navegador: las dibuja lib/plumon
  const wanted = list.flatMap((x) => x.layers.flatMap((l) => (l.type === 'text' && !l.font.startsWith('plumon:') ? [`${l.weight} 40px "${l.font}"`] : [])));
  const missing = [...new Set(wanted)].filter((f) => !loadedFonts.has(f));
  await Promise.all(missing.map((f) => {
    if (!fontLoads.has(f)) fontLoads.set(f, document.fonts.load(f).catch(() => []).then(() => loadedFonts.add(f)));
    return fontLoads.get(f);
  }));
  return missing.length > 0;
}
/** Lo mismo, y avisa a la pantalla para que se redibuje. */
export async function ensureFonts(list: Design[]) {
  if (!(await loadFonts(list))) return;
  emit('change');
  emit('library');
}

/* ---------- utilidades ---------- */

let toastTimer = 0;
/** Aviso abajo, con un botón opcional («Deshacer», si no se dice otra cosa). Va en la capa de arriba: se ve también sobre los diálogos. */
export function toast(text: string, undo?: () => void, label = 'Deshacer') {
  say(text);
  const el = document.querySelector<HTMLElement>('[data-toast]');
  if (!el) return;
  const hide = () => { clearTimeout(toastTimer); if (el.matches(':popover-open')) el.hidePopover(); };
  el.querySelector('[data-toast-text]')!.textContent = text;
  const b = el.querySelector<HTMLButtonElement>('[data-toast-undo]')!;
  b.hidden = !undo;
  b.textContent = label;
  b.onclick = () => { hide(); undo?.(); if (label === 'Deshacer') say('Recuperado.'); };
  hide();
  // con un diálogo abierto, fuera de él nada se puede tocar: el aviso va adentro para que «Deshacer» funcione
  const dlg = document.querySelector<HTMLDialogElement>('dialog[open]'), home = dlg ?? document.body;
  if (el.parentElement !== home) home.append(el);
  dlg?.addEventListener('close', () => {
    if (el.parentElement !== dlg) return;
    const seen = el.matches(':popover-open');
    document.body.append(el);
    if (seen) el.showPopover();
  }, { once: true });
  el.showPopover();
  toastTimer = window.setTimeout(hide, 8000);
}

export const say = (t: string) => {
  const live = document.querySelector<HTMLElement>('[data-say]');
  if (!live) return;
  live.textContent = '';
  requestAnimationFrame(() => (live.textContent = t));
};

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export const downloadBlob = (blob: Blob, name: string) => {
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
};
