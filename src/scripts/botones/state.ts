// Estado compartido del editor: diseño abierto, selección, historial, fotos y fuentes.
// Los módulos (lienzo, paneles, inspector) escuchan eventos y no se llaman entre sí.
import { SHAPES } from '../../lib/botones/config';
import { assetFile, assetOf, isAssetRef } from '../../lib/botones/assets';
import { applyFilter, filterKey, plainFilter, tinted, uid, upgrade, type Design, type ImageLayer, type Layer } from '../../lib/botones/model';
import * as store from '../../lib/botones/store';

export type Ev = 'change' | 'select' | 'open' | 'library' | 'photos' | 'view';

export const S = {
  designs: [] as Design[],
  d: undefined as unknown as Design,
  sel: null as string | null,
  guides: true,
};

const subs = new Map<Ev, Set<() => void>>();
export const on = (ev: Ev | Ev[], fn: () => void) => [ev].flat().forEach((e) => (subs.get(e) ?? subs.set(e, new Set()).get(e)!).add(fn));
export const emit = (ev: Ev) => subs.get(ev)?.forEach((fn) => fn());

export const layer = (): Layer | undefined => S.d.layers.find((l) => l.id === S.sel);
export const shape = () => SHAPES[S.d.shape];
export const buttons = () => S.designs.filter((x) => !x.template);
export const templates = () => S.designs.filter((x) => x.template);

export function select(id: string | null) {
  if (S.sel === id) return;
  S.sel = id;
  emit('select');
}

/* ---------- historial ---------- */

let undoStack: string[] = [];
let redoStack: string[] = [];
let last = '';
let lastGroup = '';
let lastTime = 0;

export const history = () => ({ undo: undoStack.length > 0, redo: redoStack.length > 0 });

/** Guarda un paso. Los cambios seguidos con el mismo `group` en menos de 1 s cuentan como uno. */
export function commit(group = '') {
  const now = JSON.stringify(S.d);
  if (now !== last) {
    const merge = group !== '' && group === lastGroup && Date.now() - lastTime < 1000;
    if (!merge) {
      undoStack.push(last);
      if (undoStack.length > 100) undoStack.shift();
    }
    redoStack = [];
    last = now;
    persist();
  }
  lastGroup = group;
  lastTime = Date.now();
  emit('change');
}

function travel(from: string[], to: string[]) {
  const prev = from.pop();
  if (prev === undefined) return;
  to.push(last);
  last = prev;
  lastGroup = '';
  S.d = JSON.parse(prev);
  S.designs = S.designs.map((x) => (x.id === S.d.id ? S.d : x));
  if (S.sel && !layer()) S.sel = null;
  persist();
  void ensurePhotos([S.d]);
  void ensureFonts([S.d]);
  emit('select');
  emit('change');
}
export const undo = () => travel(undoStack, redoStack);
export const redo = () => travel(redoStack, undoStack);

/* ---------- guardar ---------- */

let saveTimer = 0;
function persist() {
  S.d.updated = Date.now();
  clearTimeout(saveTimer);
  const snapshot = S.d;
  saveTimer = window.setTimeout(() => { void store.putDesign(snapshot); emit('library'); }, 300);
}

export function open(id: string) {
  const found = S.designs.find((x) => x.id === id);
  if (!found) return;
  S.d = upgrade(found);
  S.sel = null;
  localStorage.setItem('qillqa:botones:abierto', S.d.id);
  undoStack = [];
  redoStack = [];
  last = JSON.stringify(S.d);
  lastGroup = '';
  emit('open');
  emit('select');
  emit('change');
  emit('library');
  void ensurePhotos(S.designs);
  void ensureFonts(S.designs);
}

export async function addDesign(d: Design, openIt = true) {
  S.designs.push(d);
  await store.putDesign(d);
  if (openIt) open(d.id);
  else emit('library');
}

export async function removeDesign(id: string) {
  await store.dropDesign(id);
  S.designs = S.designs.filter((x) => x.id !== id);
  emit('library');
}

export async function boot(fresh: () => Design) {
  S.designs = (await store.allDesigns().catch(() => [])).map(upgrade);
  if (!buttons().length) await addDesign(fresh(), false);
  const lastId = localStorage.getItem('qillqa:botones:abierto');
  const mine = buttons();
  open((mine.find((x) => x.id === lastId) ?? [...mine].sort((a, b) => b.updated - a.updated)[0]).id);
  // fotos que ya nadie usa y que no están en «Fotos»
  const used = new Set([...S.designs.flatMap((x) => x.layers.flatMap((l) => (l.type === 'image' && l.photo ? [l.photo] : []))), ...photoLibrary()]);
  const all = await store.photoIds().catch(() => []);
  all.filter((k) => !used.has(String(k))).forEach((k) => void store.dropPhoto(String(k)));
}

/* ---------- fotos ---------- */

/** Fotos (ImageBitmap) y assets ya pasados a canvas, por id o `asset:<file>`. */
export type Picture = CanvasImageSource & { width: number; height: number };
export const bitmaps = new Map<string, Picture>();
const pending = new Map<string, Promise<void>>();

/** Lado largo con que se rasteriza un asset: 1200 px ≈ 600 dpi a 50 mm, sobra para imprimir. */
const ASSET_PX = 1200;

/** Un asset de la biblioteca: el SVG público pasado a canvas. No va a IndexedDB ni a «Fotos». */
async function loadAsset(id: string) {
  const file = assetFile(id);
  if (!file) return;
  const img = new Image();
  img.decoding = 'async';
  img.src = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/botones/assets/${file}`;
  await img.decode();
  const a = assetOf(id);
  const aspect = a ? a.w / a.h : (img.naturalWidth || 1) / (img.naturalHeight || 1);
  const c = Object.assign(document.createElement('canvas'), {
    width: Math.round(aspect >= 1 ? ASSET_PX : ASSET_PX * aspect),
    height: Math.round(aspect >= 1 ? ASSET_PX / aspect : ASSET_PX),
  });
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, c.width, c.height);
  return c;
}

export const ensurePhoto = (id: string) => {
  if (!id || bitmaps.has(id)) return Promise.resolve();
  if (!pending.has(id)) {
    const job = isAssetRef(id)
      ? loadAsset(id).then((c) => { if (c) { bitmaps.set(id, c); emit('photos'); } })
      : store.getPhoto(id).then(async (blob) => {
        if (blob) { bitmaps.set(id, await createImageBitmap(blob)); emit('photos'); }
      });
    // sin conexión (o un archivo que ya no está): se salta, y se reintenta la próxima vez
    pending.set(id, job.catch(() => { pending.delete(id); }));
  }
  return pending.get(id)!;
};

export const ensurePhotos = (list: Design[]) =>
  Promise.all(list.flatMap((x) => x.layers.filter((l): l is ImageLayer => l.type === 'image').map((l) => ensurePhoto(l.photo))));

const filtered = new Map<string, { key: string; canvas: HTMLCanvasElement }>();
/** La imagen de una capa lista para pintar: teñida (assets de una tinta) y con su filtro. */
export const sourceOf = (l: ImageLayer): Picture | undefined => {
  const raw = bitmaps.get(l.photo);
  if (!raw) return;
  const bmp = l.tint ? tinted(raw, l.tint) : raw;
  if (plainFilter(l.filter)) return bmp;
  const key = `${l.photo}|${l.tint ?? ''}|${filterKey(l.filter)}`;
  let hit = filtered.get(l.id);
  if (hit?.key !== key) filtered.set(l.id, (hit = { key, canvas: applyFilter(bmp, l.filter) }));
  return hit.canvas;
};
export const sources = { image: sourceOf };

const toBlob = (c: HTMLCanvasElement, type: string, q?: number) =>
  new Promise<Blob>((done, fail) => c.toBlob((b) => (b ? done(b) : fail(new Error('toBlob'))), type, q));
export { toBlob };

export async function savePhoto(c: HTMLCanvasElement, alpha: boolean) {
  const id = uid();
  await store.putPhoto(id, await toBlob(c, alpha ? 'image/png' : 'image/jpeg', 0.92));
  bitmaps.set(id, await createImageBitmap(c));
  return id;
}

/** Fotos subidas por la persona (las versiones sin fondo no entran aquí). */
const LIB_KEY = 'qillqa:botones:fotos';
export const photoLibrary = (): string[] => JSON.parse(localStorage.getItem(LIB_KEY) ?? '[]');
const setLibrary = (ids: string[]) => { localStorage.setItem(LIB_KEY, JSON.stringify(ids)); emit('photos'); };

export async function importPhoto(file: File): Promise<string | undefined> {
  if (!file.type.startsWith('image/')) return;
  let bmp: ImageBitmap;
  try { bmp = await createImageBitmap(file); } catch { return; }
  // 2000 px alcanzan para acercar 2–3 veces a 300 dpi
  const k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
  const c = Object.assign(document.createElement('canvas'), { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) });
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  const id = await savePhoto(c, !/jpe?g/.test(file.type));
  setLibrary([id, ...photoLibrary()]);
  return id;
}

export function forgetPhoto(id: string) {
  setLibrary(photoLibrary().filter((x) => x !== id));
  const used = S.designs.some((x) => x.layers.some((l) => l.type === 'image' && l.photo === id));
  if (!used) { void store.dropPhoto(id); bitmaps.delete(id); }
}

/* ---------- fuentes ---------- */

const loadedFonts = new Set<string>();
export async function ensureFonts(list: Design[]) {
  const wanted = list.flatMap((x) => x.layers.flatMap((l) => (l.type === 'text' ? [`${l.weight} 40px "${l.font}"`] : [])));
  const fresh = [...new Set(wanted)].filter((f) => !loadedFonts.has(f));
  if (!fresh.length) return;
  await Promise.all(fresh.map((f) => document.fonts.load(f).catch(() => [])));
  fresh.forEach((f) => loadedFonts.add(f));
  emit('change');
  emit('library');
}

/* ---------- utilidades ---------- */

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
