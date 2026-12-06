// Acciones sobre capas que usan el lienzo, los paneles, el inspector y el teclado.
import { print } from '../../lib/botones/config';
import { assetOf, assetRef, isAssetRef, type Asset } from '../../lib/botones/assets';
import { CURVE_K, coverWidth, layerBox, newImage, uid, type ImageLayer, type Layer } from '../../lib/botones/model';
import { S, bitmaps, commit, emit, ensureFonts, ensurePhoto, importPhoto, layer, on, say, select, shape } from './state';

/** Nombre visible de una capa. `named` lo pone el inspector cuando la persona la renombra a mano. */
export const nameOf = (l: Layer) =>
  (l as Layer & { named?: boolean }).named && l.name.trim() ? l.name
  : l.type === 'text' ? l.text.split('\n')[0].trim() || 'Texto'
  : l.type === 'image' ? (isAssetRef(l.photo) ? assetOf(l.photo)?.label ?? 'Elemento' : l.photo ? 'Imagen' : 'Hueco para foto') : l.name;

/** ¿La capa es un elemento de la biblioteca (emoji, icono, bandera, ilustración)? */
export const isAsset = (l?: Layer): l is ImageLayer => l?.type === 'image' && isAssetRef(l.photo);

export const aspectOf = (l: Layer) => {
  if (l.type !== 'image') return 1;
  // los assets conocen su proporción antes de cargar
  const a = isAssetRef(l.photo) ? assetOf(l.photo) : undefined;
  if (a) return a.w / a.h;
  const b = bitmaps.get(l.photo);
  return b ? b.width / b.height : 1;
};
export const boxOf = (l: Layer) => layerBox(l, aspectOf(l));

export function addLayer(l: Layer, below = false) {
  if (below) {
    // fotos debajo de los textos
    const firstText = S.d.layers.findIndex((x) => x.type === 'text');
    S.d.layers.splice(firstText < 0 ? S.d.layers.length : firstText, 0, l);
  } else S.d.layers.push(l);
  S.sel = l.id;
  commit();
  emit('select');
  void ensureFonts([S.d]);
}

export function removeLayer(id = S.sel) {
  const i = S.d.layers.findIndex((l) => l.id === id);
  if (i < 0) return;
  const [gone] = S.d.layers.splice(i, 1);
  if (S.sel === id) S.sel = null;
  commit();
  emit('select');
  say(`${nameOf(gone)} borrado. ⌘Z para recuperarlo.`);
}

export function duplicateLayer(id = S.sel) {
  const l = S.d.layers.find((x) => x.id === id);
  if (!l) return;
  const copy: Layer = { ...structuredClone(l), id: uid(), x: l.x + 3, y: l.y + 3 };
  S.d.layers.splice(S.d.layers.indexOf(l) + 1, 0, copy);
  commit();
  select(copy.id);
}

/** Mueve una capa en el orden: +1 sube, -1 baja, 'top' / 'bottom' al extremo. */
export function reorder(id: string, to: 1 | -1 | 'top' | 'bottom') {
  const i = S.d.layers.findIndex((l) => l.id === id);
  if (i < 0) return;
  const [l] = S.d.layers.splice(i, 1);
  const j = to === 'top' ? S.d.layers.length : to === 'bottom' ? 0 : Math.max(0, Math.min(S.d.layers.length, i + to));
  S.d.layers.splice(j, 0, l);
  commit();
}

export function toggle(id: string, key: 'hidden' | 'locked') {
  const l = S.d.layers.find((x) => x.id === id);
  if (!l) return;
  l[key] = !l[key];
  if (key === 'locked' && l.locked && S.sel === id) S.sel = null;
  commit();
  emit('select');
}

/** Pone una foto: reemplaza la de la imagen elegida (o el hueco) o agrega una capa nueva. */
/** «Elegir foto…» de una ilustración: el próximo toque en «Fotos» rellena esa parte en vez de poner la foto. */
export const fillTarget = { v: null as null | { id: string; part: 'accent' | 'body' } };
on('select', () => { if (fillTarget.v && S.sel !== fillTarget.v.id) fillTarget.v = null; });

export async function placePhoto(id: string, target?: Layer) {
  await ensurePhoto(id);
  const bmp = bitmaps.get(id);
  if (!bmp) return;
  const want = fillTarget.v;
  const host = want ? S.d.layers.find((x) => x.id === want.id) : undefined;
  if (want && host?.type === 'image') {
    host.illo ??= {};
    host.illo[want.part] = { ...host.illo[want.part], kind: 'photo', photo: id };
    fillTarget.v = null;
    commit();
    select(host.id);
    say('Foto puesta dentro de la ilustración.');
    return;
  }
  const aspect = bmp.width / bmp.height;
  const t = target ?? layer();
  if (t?.type === 'image') {
    const frame = t.mask.shape !== 'none' ? t.mask : { ...t.mask, shape: 'rect' as const, size: t.w, h: t.w };
    t.photo = id;
    delete t.tint;
    // la foto cubre el hueco o el recorte
    t.w = coverWidth(frame, aspect, t.w);
    commit();
    say('Foto puesta.');
    return;
  }
  const l = newImage(id, shape().face, aspect);
  addLayer(l, true);
  say('Imagen agregada.');
}

/** Agrega un elemento de la biblioteca: lado largo ≈ 45 % de la cara, centrado (o donde se soltó). Un paso de deshacer. */
export function addAsset(a: Asset, at: [number, number] = [0, 0]) {
  const long = shape().face * 0.45;
  const aspect = a.w / a.h;
  const l: ImageLayer = { ...newImage(assetRef(a), long, aspect), name: a.label, w: aspect >= 1 ? long : long * aspect, x: at[0], y: at[1] };
  void ensurePhoto(l.photo);
  addLayer(l);
  say(`${a.label} agregado.`);
}

/** Cambia el elemento de una capa conservando su lado largo, su lugar y su color (si el nuevo se puede teñir). */
export function swapAsset(l: ImageLayer, a: Asset) {
  const before = aspectOf(l);
  const long = before >= 1 ? l.w : l.w / before;
  const aspect = a.w / a.h;
  l.photo = assetRef(a);
  l.w = aspect >= 1 ? long : long * aspect;
  if (!a.recolor) delete l.tint;
  if (!(l as Layer & { named?: boolean }).named) l.name = a.label;
  void ensurePhoto(l.photo);
  commit();
  say(`Ahora es ${a.label}.`);
}

export async function addFile(file: File, target?: Layer) {
  const id = await importPhoto(file);
  if (!id) return say('No pude abrir esa imagen.');
  await placePhoto(id, target);
}

/* ---------- acciones del inspector ---------- */

export const ACTIONS: Record<string, (l: Layer) => void> = {
  'arc-top': (l) => arcTo(l, 'top'),
  'arc-bottom': (l) => arcTo(l, 'bottom'),
  'arc-flat': (l) => { if (l.type === 'text') { l.curve = 0; commit(); } },
  fit: (l) => {
    if (l.type !== 'image') return;
    const a = aspectOf(l);
    Object.assign(l, { x: l.mask.x ?? 0, y: l.mask.y ?? 0, rot: 0, w: coverWidth(l.mask, a, shape().face) });
    commit();
  },
  center: (l) => { Object.assign(l, { x: 0, y: 0 }); commit(); },
  duplicate: (l) => duplicateLayer(l.id),
  remove: (l) => removeLayer(l.id),
  front: (l) => reorder(l.id, 'top'),
  back: (l) => reorder(l.id, 'bottom'),
  'replace-photo': (l) => pickFile(l),
};

function arcTo(l: Layer, where: 'top' | 'bottom') {
  if (l.type !== 'text') return;
  const R = shape().face / 2 - print.safe - l.size * 0.6 * l.text.split('\n').length;
  const up = where === 'top';
  Object.assign(l, { curve: (up ? 1 : -1) * (CURVE_K / R), x: 0, y: up ? -R : R, rot: 0 });
  commit();
}

export function pickFile(target?: Layer) {
  const input = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*' });
  input.addEventListener('change', () => { const f = input.files?.[0]; if (f) void addFile(f, target); });
  input.click();
}

export const isImage = (l?: Layer): l is ImageLayer => l?.type === 'image';
