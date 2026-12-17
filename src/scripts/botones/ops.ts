// Acciones sobre capas que usan el lienzo, los paneles, el inspector y el teclado.
import { paraDibujar } from './plumon';
import { print } from '../../lib/botones/config';
import { assetOf, assetRef, assetUrl, isAssetRef, type Asset } from '../../lib/botones/assets';
import { layersOfRecurso, type Place } from '../../lib/botones/recurso-capas';
import { alinear, centrarEn } from '../../lib/botones/alinear';
import { CURVE_K, coverWidth, layerBox, newImage, uid, type ImageLayer, type Layer } from '../../lib/botones/model';
import { build } from '../../lib/botones/armonia';
import { isCutPhoto, swapCut, type Room } from '../../lib/botones/recorte';
import { moveLayer } from '../../lib/botones/group';
import { faceBox, isButton } from '../../lib/productos/superficies';
import { isLinked, scopeOf, setScope } from '../../lib/proyectos/maestro';
import { tellAdded } from './master';
import { accent } from './paleta';
import { S, bitmaps, commit, crew, cutOf, emit, ensureFonts, ensurePhoto, importPhoto, layer, on, picked, say, select, selectMany, shape, toast, undo } from './state';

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
  paraDibujar(l);
  if (below) {
    // fotos debajo de los textos
    const firstText = S.d.layers.findIndex((x) => x.type === 'text');
    S.d.layers.splice(firstText < 0 ? S.d.layers.length : firstText, 0, l);
  } else S.d.layers.push(l);
  // en un proyecto entra al máster; la foto de una persona es solo de su pieza
  if (isLinked(crew()) && !(l.type === 'image' && l.photo && !isAssetRef(l.photo))) setScope(l, 'master');
  S.sel = l.id;
  S.many = [];
  commit();
  tellAdded(l);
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
  if (scopeOf(gone) === 'master') toast(`${nameOf(gone)}: borrado en todas las piezas.`, undo);
  else say(`${nameOf(gone)} borrado. ⌘Z para recuperarlo.`);
}

export function duplicateLayer(id = S.sel) {
  const l = S.d.layers.find((x) => x.id === id);
  if (!l) return;
  const copy: Layer = { ...structuredClone(l), id: uid(), x: l.x + 3, y: l.y + 3 };
  // la copia de una capa sola no entra al grupo de la original
  delete copy.group;
  S.d.layers.splice(S.d.layers.indexOf(l) + 1, 0, copy);
  commit();
  select(copy.id);
}

/* ---------- varias capas ---------- */

/** Borra las capas elegidas. */
export function removePicked() {
  const gone = new Set(picked().map((l) => l.id));
  if (!gone.size) return;
  const shared = picked().some((l) => scopeOf(l) === 'master');
  S.d.layers = S.d.layers.filter((l) => !gone.has(l.id));
  S.sel = null;
  S.many = [];
  commit();
  emit('select');
  if (shared) return toast('Borrado: lo del máster, en todas las piezas.', undo);
  say(`${gone.size === 1 ? '1 capa borrada' : `${gone.size} capas borradas`}. ⌘Z para recuperar.`);
}

/** Duplica las capas elegidas (corridas 3 mm); los grupos copiados forman grupos nuevos. */
export function duplicatePicked() {
  const list = picked();
  if (list.length < 2) return duplicateLayer(list[0]?.id ?? null);
  const groups = new Map<string, string>();
  const copies = list.map((l) => {
    const copy: Layer = { ...structuredClone(l), id: uid() };
    moveLayer(copy, 3, 3);
    if (l.group) copy.group = groups.get(l.group) ?? groups.set(l.group, uid()).get(l.group)!;
    return copy;
  });
  // encima de la más alta de las originales, en el mismo orden
  const top = Math.max(...list.map((l) => S.d.layers.indexOf(l)));
  S.d.layers.splice(top + 1, 0, ...copies);
  commit();
  selectMany(copies.map((c) => c.id));
  say(`${copies.length} capas duplicadas.`);
}

/** Agrupa las capas elegidas: desde ahora se eligen, mueven y escalan juntas. */
export function groupPicked() {
  const list = picked();
  if (list.length < 2) return;
  const id = uid();
  list.forEach((l) => (l.group = id));
  commit();
  emit('select');
  say(`${list.length} capas agrupadas. Para editar una sola, elígela en Capas.`);
}

/** Desagrupa: cada capa vuelve a ir por su cuenta (siguen elegidas). */
export function ungroupPicked() {
  const list = picked();
  if (!list.some((l) => l.group)) return;
  list.forEach((l) => delete l.group);
  commit();
  emit('select');
  say('Grupo deshecho.');
}

/** ¿Las capas elegidas son exactamente un grupo entero? Lo oculto y lo que tiene candado no se elige al tocarlo: no cuenta. */
export const pickedIsGroup = () => {
  const list = picked();
  const g = list[0]?.group;
  return list.length > 1 && Boolean(g) && list.every((l) => l.group === g) && S.d.layers.filter((l) => l.group === g && ((!l.hidden && !l.locked) || list.includes(l))).length === list.length;
};

/** Un paso dentro de su lista (máster o propias): pasa a la vecina de la misma lista o, si no hay, a la de al lado. */
export function step(id: string, dir: 1 | -1) {
  const list = S.d.layers, i = list.findIndex((l) => l.id === id);
  if (i < 0) return;
  let j = i + dir;
  while (list[j] && scopeOf(list[j]) !== scopeOf(list[i])) j += dir;
  if (!list[j]) j = Math.max(0, Math.min(list.length - 1, i + dir));
  list.splice(j, 0, list.splice(i, 1)[0]);
  commit();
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
  if (key === 'locked' && l.locked && S.many.includes(id)) { S.many = S.many.filter((x) => x !== id); if (S.many.length < 2) S.many = []; }
  commit();
  emit('select');
}

/** Pone una foto: reemplaza la de la imagen elegida (o el hueco) o agrega una capa nueva. */
/** «Elegir foto…» de una ilustración: el próximo toque en «Fotos» rellena esa parte en vez de poner la foto. */
export const fillTarget = { v: null as null | { id: string; part: 'accent' | 'body' | 'surface' } };
on('select', () => { if (fillTarget.v && S.sel !== fillTarget.v.id) fillTarget.v = null; });

/** `drop`: la foto se soltó sobre el lienzo; no reemplaza la capa elegida, va al hueco de debajo o a una capa nueva en `at`. */
export interface PlaceOpts { drop?: boolean; at?: [number, number] }

export async function placePhoto(id: string, target?: Layer, opts: PlaceOpts = {}) {
  await ensurePhoto(id);
  const bmp = bitmaps.get(id);
  if (!bmp) return;
  const want = fillTarget.v;
  const host = want ? S.d.layers.find((x) => x.id === want.id) : undefined;
  if (want?.part === 'surface' && host && host.type !== 'text') {
    // relleno de un elemento teñido o una figura
    host.surface = { ...host.surface, kind: 'photo', photo: id };
    if (host.type === 'image') host.tint ??= accent();
    else { host.filled = true; host.gradient = false; }
    fillTarget.v = null;
    commit();
    select(host.id);
    say(host.type === 'shape' ? 'Foto puesta dentro de la figura.' : 'Foto puesta dentro del elemento.');
    return;
  }
  if (want && want.part !== 'surface' && host?.type === 'image') {
    host.illo ??= {};
    host.illo[want.part] = { ...host.illo[want.part], kind: 'photo', photo: id };
    fillTarget.v = null;
    commit();
    select(host.id);
    say('Foto puesta dentro de la ilustración.');
    return;
  }
  const aspect = bmp.width / bmp.height;
  const t = target ?? (opts.drop ? undefined : layer());
  if (isCutPhoto(S.d, t)) return replaceCut(t, id);
  if (t?.type === 'image') {
    const frame = t.mask.shape !== 'none' ? t.mask : { ...t.mask, shape: 'rect' as const, size: t.w, h: t.w };
    t.photo = id;
    delete t.tint;
    // la foto cubre el hueco o el recorte
    t.w = coverWidth(frame, aspect, t.w);
    commit();
    select(t.id);
    say('Foto puesta. Ajústala en el panel de la derecha.');
    return;
  }
  const l = newImage(id, Math.min(...faceBox(shape())), aspect);
  if (opts.at) [l.x, l.y] = opts.at.map((v) => Math.round(v * 2) / 2);
  addLayer(l, !opts.drop);
  say('Imagen agregada. Ajústala en el panel de la derecha.');
}

/* ---------- recursos: un dibujo de varias capas ---------- */

const drawn = new Map<string, Promise<string>>();
/** El SVG de un recurso, una sola vez; si falla (sin conexión), el próximo toque lo vuelve a pedir. */
function svgOf(a: Asset) {
  const had = drawn.get(a.file);
  if (had) return had;
  const p = fetch(assetUrl(a.file)).then((r) => { if (!r.ok) throw new Error(`${a.file}: ${r.status}`); return r.text(); });
  drawn.set(a.file, p);
  p.catch(() => drawn.delete(a.file));
  return p;
}

/** Pone un recurso como grupo, en un solo paso de deshacer. `over`: la capa que reemplaza (su lugar en la pila, su giro y su alcance). */
async function placeRecurso(a: Asset, place: Place, over?: ImageLayer) {
  const d = S.d;
  let list: Layer[] = [];
  try { list = layersOfRecurso(await svgOf(a), place); } catch { /* se avisa abajo */ }
  if (!list.length) return toast(`No se pudo traer «${a.label}». Revisa la conexión e inténtalo otra vez.`);
  // mientras llegaba se abrió otro diseño, o se borró la capa que iba a cambiar
  const i = over ? d.layers.indexOf(over) : d.layers.length;
  if (S.d !== d || i < 0) return;
  if (isLinked(crew()) && (!over || scopeOf(over) === 'master')) list.forEach((l) => setScope(l, 'master'));
  d.layers.splice(i, over ? 1 : 0, ...list);
  S.sel = null;
  S.many = [];
  commit();
  tellAdded(...list);
  selectMany(list.map((l) => l.id));
  say(over ? `Ahora es ${a.label}.` : `${a.label} agregado.`);
}

/* ---------- fotos que dan la silueta de un sticker ---------- */

const rooms = new Map<string, Room>(), roomKey = (l: ImageLayer) => `${l.id}|${l.photo}|${l.w}`;
/** El lugar que tenía la primera foto: una ancha y después una alta no la van achicando. Si la capa se cambió a mano, ya no vale. */
export const roomFor = (l: ImageLayer) => rooms.get(roomKey(l));
export const keepRoom = (l: ImageLayer, room: Room) => void rooms.set(roomKey(l), room);

export const EMPTY_CUT = 'Esa imagen está vacía: todo es transparente.';
/** Sin nada transparente, el borde sale como rectángulo: se avisa y se ofrece quitarle el fondo. */
export const offerCutout = (l: Layer) => toast('Esa imagen tiene fondo: el borde sale como rectángulo.', () => {
  select(l.id);
  document.dispatchEvent(new CustomEvent('qillqa:cutout'));
}, 'Quitar fondo');

async function replaceCut(l: ImageLayer, id: string) {
  const d = S.d, cut = await cutOf(id).catch(() => undefined);
  // mientras tanto se abrió otro diseño o se borró la capa
  if (S.d !== d || !d.layers.includes(l)) return;
  if (!cut) return toast('No pude poner esa foto. Inténtalo otra vez.');
  if (cut === 'empty') return toast(EMPTY_CUT);
  const room = roomFor(l) ?? boxOf(l);
  swapCut(l, cut.photo, cut.aspect, room);
  keepRoom(l, room);
  // el borde no cambia; los colores de la foto quedan a la mano. En un proyecto la paleta es de todas las piezas: no se toca
  if (cut.colors.length && crew().length < 2) d.palette = build(cut.colors, true).colors;
  commit();
  select(l.id);
  if (cut.solid) offerCutout(l); else say('Foto puesta. El borde sigue su silueta.');
}

/** Agrega un elemento de la biblioteca: lado largo ≈ 45 % de la cara, centrado (o donde se soltó). Un paso de deshacer. */
export function addAsset(a: Asset, at: [number, number] = [0, 0]) {
  const long = Math.min(...faceBox(shape())) * 0.45;
  if (a.pack === 'recursos') return void placeRecurso(a, { long, x: at[0], y: at[1] });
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
  if (a.pack === 'recursos') return void placeRecurso(a, { long, x: l.x, y: l.y, rot: l.rot }, l);
  const aspect = a.w / a.h;
  l.photo = assetRef(a);
  l.w = aspect >= 1 ? long : long * aspect;
  if (!a.recolor) delete l.tint;
  if (!(l as Layer & { named?: boolean }).named) l.name = a.label;
  void ensurePhoto(l.photo);
  commit();
  say(`Ahora es ${a.label}.`);
}

export async function addFile(file: File, target?: Layer, opts: PlaceOpts = {}) {
  const id = await importPhoto(file);
  if (!id) return say('No pude abrir esa imagen.');
  await placePhoto(id, target, opts);
}

/* ---------- acciones del inspector ---------- */

export const ACTIONS: Record<string, (l: Layer) => void> = {
  'arc-top': (l) => arcTo(l, 'top'),
  'arc-bottom': (l) => arcTo(l, 'bottom'),
  'arc-flat': (l) => { if (l.type === 'text') { l.curve = 0; delete l.corner; commit(); } },
  fit: (l) => {
    if (l.type !== 'image') return;
    const a = aspectOf(l);
    Object.assign(l, { x: l.mask.x ?? 0, y: l.mask.y ?? 0, rot: l.mask.shape === 'none' ? 0 : (l.mask.rot ?? 0), w: coverWidth(l.mask, a, shape().face) });
    commit();
  },
  center: (l) => { centrarEn(l, { x: 0, y: 0 }); commit(); },
  duplicate: (l) => duplicateLayer(l.id),
  remove: (l) => removeLayer(l.id),
  front: (l) => reorder(l.id, 'top'),
  back: (l) => reorder(l.id, 'bottom'),
  'replace-photo': (l) => pickFile(l),
};

function arcTo(l: Layer, where: 'top' | 'bottom') {
  if (l.type !== 'text') return;
  // en curva va siempre centrado
  alinear(l, undefined);
  delete l.corner;
  if (!isButton(S.d.shape)) {
    // en un producto no hay borde redondo que seguir: se curva donde está
    l.curve = ((where === 'top' ? 1 : -1) * CURVE_K) / (shape().face * 0.6);
    commit();
    return;
  }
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
