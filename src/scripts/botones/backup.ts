// La copia en archivo: guardar uno, varios o todo (con fotos y ajustes) y juntar lo que trae un archivo con lo que hay aquí.
import type { Design } from '../../lib/botones/model';
import { COPY_EXT, mergeCopy, packCopy, photosOf, planCopy, readCopy, settingsFrom, settingsInto, type Clash, type Photo, type Plan, type ReadCopy } from '../../lib/botones/respaldo';
import * as store from '../../lib/botones/store';
import { S, addDesign, addToLibrary, downloadBlob, emit, on, open, photoLibrary, removeDesigns, restoreDesigns, saved, say, showPhoto, templates, toast } from './state';
import { fileName } from './downloads';
import { reloadPalettes } from './paleta';
import { reloadGroups } from './grupo';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const LAST = 'qillqa:botones:copia';
const many = (n: number, one: string, some: string) => `${n} ${n === 1 ? one : some}`;
const day = (t: number) => new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'long', year: 'numeric' }).format(t);

/* ---------- guardar ---------- */

async function pack(designs: Design[], library: string[], settings: Record<string, string>) {
  const photos = new Map<string, Photo>();
  for (const id of new Set([...photosOf(designs), ...library])) {
    const blob = await store.getPhoto(id);
    if (blob) photos.set(id, { bytes: new Uint8Array(await blob.arrayBuffer()), type: blob.type });
  }
  return { photos: photos.size, blob: new Blob([packCopy({ designs, photos, library, settings }) as BlobPart], { type: 'application/octet-stream' }) };
}
/** Estos diseños con sus fotos, para pasárselos a alguien. */
export async function saveFile(list: Design[]) {
  const { blob, photos } = await pack(list, [], {});
  downloadBlob(blob, `${list.length === 1 ? fileName(list[0].name) : `qillqa-${list.length}-disenos`}.${COPY_EXT}`);
  toast(`Archivo descargado${photos ? `, con ${many(photos, 'foto', 'fotos')}` : ''}. Se abre en «Más → Abrir código o archivo».`);
}
/** Todo lo que hay en este navegador. */
export async function saveEverything() {
  const list = [...saved(), ...templates()];
  if (!list.length && !photoLibrary().length) { toast('Todavía no tienes diseños guardados.'); return; }
  say('Preparando la copia…');
  const { blob, photos } = await pack(list, photoLibrary(), settingsFrom(localStorage)), d = new Date();
  downloadBlob(blob, `qillqa-copia-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.${COPY_EXT}`);
  localStorage.setItem(LAST, String(Date.now()));
  void drawKept();
  toast(`Copia descargada: ${many(list.length, 'diseño', 'diseños')} y ${many(photos, 'foto', 'fotos')}.`);
}

/* ---------- abrir ---------- */

export interface Opened { copy: ReadCopy; plan: Plan; title: string; lines: string[]; clash: string; show: Design[]; empty: boolean }
const blobOf = (p: Photo) => new Blob([p.bytes as BlobPart], { type: p.type });
/** Lee el archivo y lo compara con lo que hay, sin guardar nada. */
export async function openCopy(file: File): Promise<Opened> {
  const copy = await readCopy(new Uint8Array(await file.arrayBuffer())), plan = planCopy(copy.designs, [...saved(), ...templates()]);
  const count = (u: Plan['fresh']) => u.reduce((n, x) => n + x.come.length, 0), fresh = count(plan.fresh), same = count(plan.same), changed = count(plan.changed);
  const show = [...plan.fresh, ...plan.changed, ...plan.same].flatMap((u) => u.come);
  // las primeras se ven en la vista previa antes de guardarlas
  for (const id of photosOf(show.slice(0, 8))) { const p = copy.photos.get(id); if (p) await showPhoto(id, blobOf(p)).catch(() => {}); }
  return {
    copy, plan, show, empty: !fresh && !changed && !Object.keys(copy.settings).length && !copy.library.length,
    title: copy.made ? `Copia del ${day(copy.made)}` : 'Copia de qillqa',
    lines: [
      `${many(copy.designs.length, 'diseño', 'diseños')} y ${many(copy.photos.size, 'foto', 'fotos')}.`,
      ...(same ? [`${many(same, 'ya lo tienes igual: no se repite', 'ya los tienes iguales: no se repiten')}.`] : []),
      ...copy.notes,
    ],
    clash: `${many(changed, 'diseño no es igual', 'diseños no son iguales')} aquí y en el archivo`,
  };
}
export async function applyCopy({ copy, plan }: Opened, how: Clash) {
  const { add, drop } = mergeCopy(plan, how), have = new Set((await store.photoIds()).map(String));
  // primero las fotos: si no entran, los diseños no quedan a medias
  for (const [id, p] of copy.photos) if (!have.has(id)) await store.putPhoto(id, blobOf(p));
  if (copy.library.length) addToLibrary(copy.library);
  if (drop.length) {
    // sin abrir otra cosa entremedio: la abierta vuelve con el mismo id
    const ids = new Set(drop.map((d) => d.id));
    for (const d of drop) if (!add.some((x) => x.id === d.id)) await store.dropDesign(d.id);
    S.designs = S.designs.filter((d) => !ids.has(d.id));
  }
  const was = S.d;
  for (const d of add) await addDesign(d, false);
  // los ajustes van al final: un grupo suelta las piezas que no encuentra, y sus diseños entran de a uno
  settingsInto(localStorage, copy.settings);
  reloadPalettes();
  reloadGroups();
  if (add.length) open(add.find((d) => d.id === was.id)?.id ?? add.find((d) => !d.template)?.id ?? was.id);
  emit('library');
  if (!add.length) { toast('Ya tenías todo lo de este archivo.'); return; }
  toast(`${many(add.length, 'diseño agregado', 'diseños agregados')} a Mis diseños.`, () => void removeDesigns(add.map((d) => d.id)).then(() => (drop.length ? restoreDesigns(drop) : null)));
}

/* ---------- cómo está guardado ---------- */

const ago = (t: number) => { const n = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / 864e5); return n <= 0 ? 'hoy' : n === 1 ? 'ayer' : `hace ${n} días`; };
async function drawKept() {
  const last = Number(localStorage.getItem(LAST)), safe = await store.isProtected();
  $('[data-kept]').textContent = [
    safe ? 'Protegidos: el navegador no los borra por su cuenta.' : 'Si le falta espacio, el navegador podría borrarlos.',
    last ? `Última copia: ${ago(last)}.` : 'Todavía no guardaste una copia.',
  ].join(' ');
}
on('library', () => void drawKept());
$('[data-backup]').addEventListener('click', () => void saveEverything());
