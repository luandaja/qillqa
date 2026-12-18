// Compartir y recibir botones: el diálogo que arma el enlace/código y el que lo abre (desde `#c=`, `#d=` o pegado).
import { surfaceClass } from '../../lib/productos/superficies';
import type { Design } from '../../lib/botones/model';
import {
  LINK_MAX, ShareError, decodeDesigns, encodeDesigns, hasPhotos, shareable, shareLink, shareText, type ShareProblem,
} from '../../lib/botones/share';
import { esPedido } from '../../lib/agente/pedido-forma';
import type { Fallas } from '../../lib/agente/fallas';
import { S, addDesign, ensurePictures, esc, open, removeDesigns, saved, say, toast } from './state';
import { faceThumb } from './thumbs';
import { applyCopy, openCopy, saveFile, type Opened } from './backup';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;

const PROBLEM: Record<ShareProblem, string> = {
  broken: 'Este código está incompleto o dañado. Pide que te lo copien otra vez, completo.',
  newer: 'Este diseño se hizo con una versión más nueva del editor. Recarga la página e inténtalo otra vez.',
  heavy: 'Este diseño tiene tantos tejidos, sombras o códigos QR que trabaría el navegador. Pide una versión más simple.',
  empty: 'Pega primero el enlace o el código.',
};
const PREVIEW_MAX = 8;
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Miniaturas (solo la cara) de unos diseños, con su nombre. */
async function preview(ul: HTMLElement, list: Design[]) {
  ul.replaceChildren();
  await ensurePictures(list).catch(() => {});
  for (const d of list.slice(0, PREVIEW_MAX)) {
    const li = document.createElement('li');
    li.className = surfaceClass(d.shape);
    li.append(faceThumb(d, 144));
    li.insertAdjacentHTML('beforeend', `<span>${esc(d.name)}</span>`);
    ul.append(li);
  }
  if (list.length > PREVIEW_MAX) ul.insertAdjacentHTML('beforeend', `<li class="mas">y ${list.length - PREVIEW_MAX} más</li>`);
}

async function copy(text: string, b: HTMLButtonElement) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // sin permiso de portapapeles: se deja el código a la vista y seleccionado
    const details = $<HTMLDetailsElement>('.compartir-codigo');
    details.open = true;
    $<HTMLTextAreaElement>('[data-share-code]').select();
    say('No se pudo copiar solo. El código quedó seleccionado: cópialo con ⌘C o Ctrl+C.');
    return;
  }
  const label = b.textContent;
  b.textContent = '✓ Copiado';
  say(b.dataset.shareCopy === 'link' ? 'Enlace copiado.' : 'Código copiado.');
  setTimeout(() => (b.textContent = label), 1800);
}

/* ---------- enviar ---------- */

const shareDialog = $<HTMLDialogElement>('[data-share]');
let outgoing = { link: '', text: '', count: 0, list: [] as Design[] };

export async function openShare(list: Design[]) {
  if (!list.length) return;
  const code = await encodeDesigns(list);
  const link = shareLink(code, location.origin + location.pathname);
  const fits = link.length <= LINK_MAX;
  outgoing = { link, text: shareText(code), count: list.length, list };
  $('[data-share-title]').textContent = list.length === 1 ? `Compartir «${list[0].name}»` : `Compartir ${list.length} diseños`;
  const photos = hasPhotos(list);
  $('[data-share-photos]').hidden = !photos;
  $('[data-share-file]').textContent = photos ? 'Descargar con fotos' : 'Descargar archivo';
  $('[data-share-size]').textContent = fits ? '' : 'Es muy largo para un enlace: copia el código y que lo abra en «Más → Abrir código o archivo».';
  $<HTMLTextAreaElement>('[data-share-code]').value = outgoing.text;
  $<HTMLButtonElement>('[data-share-copy="link"]').hidden = !fits;
  $<HTMLButtonElement>('[data-share-send]').hidden = !fits || !navigator.canShare?.({ url: link });
  // el botón principal: Enviar si hay hoja de compartir, si no Copiar enlace, si no Copiar código
  const primary = !fits ? 'code' : 'link';
  for (const b of shareDialog.querySelectorAll<HTMLButtonElement>('[data-share-copy]')) b.classList.toggle('acento', b.dataset.shareCopy === primary && $<HTMLButtonElement>('[data-share-send]').hidden === true);
  $<HTMLDetailsElement>('.compartir-codigo').open = false;
  shareDialog.showModal();
  await preview($('[data-share-thumbs]'), list);
}

shareDialog.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
  if (!b) return;
  if (b.dataset.shareCopy) void copy(b.dataset.shareCopy === 'link' ? outgoing.link : outgoing.text, b);
  if (b.matches('[data-share-file]')) void saveFile(outgoing.list).then(() => shareDialog.close());
  if (b.matches('[data-share-send]')) {
    const what = outgoing.count === 1 ? 'un diseño' : `${outgoing.count} diseños`;
    navigator.share({ title: 'Botones de qillqa', text: `Te paso ${what} de qillqa. Ábrelos aquí:`, url: outgoing.link })
      .then(() => shareDialog.close())
      .catch((err: unknown) => { if ((err as Error).name !== 'AbortError') void copy(outgoing.link, $('[data-share-copy="link"]')); });
  }
});

export const shareCurrent = () => openShare([S.d]);

/* ---------- recibir ---------- */

const receiveDialog = $<HTMLDialogElement>('[data-receive]');
const input = $<HTMLTextAreaElement>('[data-receive-input]');
const go = $<HTMLButtonElement>('[data-receive-go]');
let incoming: Design[] = [];
/** Lo que trajo un archivo: se junta con lo que ya hay, con sus fotos. */
let copied: Opened | null = null;
const clash = $<HTMLFieldSetElement>('[data-receive-clash]'), file = $<HTMLInputElement>('[data-receive-file]');

function showError(problem: ShareProblem | null, text = problem ? PROBLEM[problem] : '') {
  const el = $('[data-receive-error]');
  el.hidden = !text;
  el.textContent = text;
}

function pasteMode() {
  incoming = [];
  copied = null;
  clash.hidden = true;
  go.disabled = false;
  $('[data-receive-pick]').hidden = false;
  $('[data-receive-title]').textContent = 'Abrir un código o un archivo';
  $('[data-receive-paste]').hidden = false;
  $('[data-receive-thumbs]').hidden = true;
  $('[data-receive-notes]').hidden = true;
  go.textContent = 'Ver';
  showError(null);
}

/** Un código comprimido (`#c=`) o un pedido escrito a mano o por una IA (`#d=` y JSON). */
async function decode(text: string) {
  const pedido = esPedido(text);
  if (!pedido) return decodeDesigns(text);
  const [{ leerPedido }, { armar }, { taller }] = await Promise.all([import('../../lib/agente/pedido'), import('../../lib/agente/abrir'), import('./agente-taller')]);
  return { designs: await armar(leerPedido(text), taller), notes: [] as string[] };
}

async function read(text: string) {
  try {
    const { designs, notes } = await decode(text);
    incoming = designs;
    showError(null);
    $('[data-receive-title]').textContent = designs.length === 1 ? 'Te compartieron un diseño' : `Te compartieron ${designs.length} diseños`;
    $('[data-receive-paste]').hidden = true;
    $('[data-receive-pick]').hidden = true;
    const ul = $('[data-receive-notes]');
    ul.innerHTML = notes.map((n) => `<li>${esc(n)}</li>`).join('');
    ul.hidden = !notes.length;
    $('[data-receive-thumbs]').hidden = false;
    go.textContent = 'Guardar en Mis diseños';
    await preview($('[data-receive-thumbs]'), designs);
    go.focus();
  } catch (e) {
    pasteMode();
    const dicho = e instanceof Error && 'lista' in e ? (e as Fallas).lista[0] : undefined;
    if (dicho) showError(null, `${dicho.problema}${dicho.opciones ? ` Puede ser: ${dicho.opciones.slice(0, 300)}.` : ''}`);
    else showError(e instanceof ShareError ? e.problem : 'broken');
    $('[data-receive-paste]').hidden = false;
    input.focus();
  }
}

/** Un archivo `.qillqa`: qué trae, qué ya estaba y, si algo cambió en los dos lados, con cuál quedarse. */
async function readFile(f: File) {
  try {
    const got = (copied = await openCopy(f));
    showError(null);
    $('[data-receive-title]').textContent = got.title;
    $('[data-receive-paste]').hidden = true;
    $('[data-receive-pick]').hidden = true;
    const ul = $('[data-receive-notes]');
    ul.innerHTML = got.lines.map((n) => `<li>${esc(n)}</li>`).join('');
    ul.hidden = false;
    clash.hidden = !got.plan.changed.length;
    $('[data-receive-clash-title]').textContent = got.clash;
    go.textContent = got.empty ? 'Listo' : 'Agregar a Mis diseños';
    $('[data-receive-thumbs]').hidden = false;
    await preview($('[data-receive-thumbs]'), got.show);
    go.focus();
  } catch (e) {
    pasteMode();
    showError(null, (e as { problem?: string }).problem === 'newer' ? PROBLEM.newer : 'Este archivo no es una copia de qillqa o está dañado. Elige el que termina en .qillqa.');
  }
}
file.addEventListener('change', () => { const f = file.files?.[0]; file.value = ''; if (f) void readFile(f); });
async function keepFile(got: Opened) {
  go.disabled = true;
  const how = clash.querySelector<HTMLInputElement>('input:checked')!.value as 'ambos' | 'reciente';
  try { await applyCopy(got, how); receiveDialog.close(); } catch { showError(null, 'No hay espacio en este navegador para guardar la copia.'); } finally { go.disabled = false; }
}

/** Abre el diálogo de recibir: con un enlace/código ya puesto (desde `#c=` o `#d=`), o vacío para pegar. */
export function openReceive(text = '') {
  pasteMode();
  input.value = /^#[cd]=/.test(text) ? '' : text;
  receiveDialog.showModal();
  if (text) void read(text);
  else input.focus();
}

/** El mismo contenido que ya está guardado (sin contar ids ni fechas) no se guarda dos veces. */
const fingerprint = (d: Design) => JSON.stringify(shareable(d));

async function keep() {
  const have = new Set(saved().map(fingerprint));
  const fresh = incoming.filter((d) => !have.has(fingerprint(d)));
  const repeated = incoming.length - fresh.length;
  receiveDialog.close();
  if (!fresh.length) { toast(repeated === 1 ? 'Ese diseño ya está en Mis diseños.' : 'Esos diseños ya están en Mis diseños.'); return; }
  for (const d of fresh) await addDesign(d, false);
  open(fresh[0].id);
  const ids = fresh.map((d) => d.id);
  const extra = repeated ? ` (${plural(repeated, 'ya estaba', 'ya estaban')})` : '';
  toast(`${fresh.length === 1 ? 'Guardado' : `${fresh.length} guardados`} en Mis diseños${extra}.`, () => void removeDesigns(ids));
}

go.addEventListener('click', () => void (copied ? keepFile(copied) : incoming.length ? keep() : read(input.value)));
$('[data-receive-cancel]').addEventListener('click', () => receiveDialog.close());
input.addEventListener('paste', () => setTimeout(() => void read(input.value)));
input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void read(input.value); } });

/** Un enlace `#c=…` o `#d=…` al cargar o al pegarlo en la misma pestaña. El código sale de la barra de direcciones. */
export function receiveFromHash() {
  if (!/^#[cd]=/.test(location.hash)) return;
  const hash = location.hash;
  window.history.replaceState(null, '', location.pathname + location.search);
  openReceive(hash);
}
window.addEventListener('hashchange', receiveFromHash);

$('[data-restore]').addEventListener('click', () => openReceive());
