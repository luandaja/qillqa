// Compartir y recibir botones: el diálogo que arma el enlace/código y el que lo abre (desde `#c=` o pegado).
import { SHAPES } from '../../lib/botones/config';
import type { Design } from '../../lib/botones/model';
import {
  LINK_MAX, ShareError, decodeDesigns, encodeDesigns, hasPhotos, shareable, shareLink, shareText, type ShareProblem,
} from '../../lib/botones/share';
import { S, addDesign, ensureFonts, ensurePhotos, esc, open, removeDesigns, saved, say, toast } from './state';
import { faceThumb } from './thumbs';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;

const PROBLEM: Record<ShareProblem, string> = {
  broken: 'Este código está incompleto o dañado. Pide que te lo copien otra vez, completo.',
  newer: 'Este diseño se hizo con una versión más nueva del editor. Recarga la página e inténtalo otra vez.',
  empty: 'Pega primero el enlace o el código.',
};
const PREVIEW_MAX = 8;
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Miniaturas (solo la cara) de unos diseños, con su nombre. */
async function preview(ul: HTMLElement, list: Design[]) {
  ul.replaceChildren();
  await Promise.all([ensureFonts(list), ensurePhotos(list)]).catch(() => {});
  for (const d of list.slice(0, PREVIEW_MAX)) {
    const li = document.createElement('li');
    if (!SHAPES[d.shape].round) li.className = 'cuadrado';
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
let outgoing = { link: '', text: '', count: 0 };

export async function openShare(list: Design[]) {
  if (!list.length) return;
  const code = await encodeDesigns(list);
  const link = shareLink(code, location.origin + location.pathname);
  const fits = link.length <= LINK_MAX;
  outgoing = { link, text: shareText(code), count: list.length };
  $('[data-share-title]').textContent = list.length === 1 ? `Compartir «${list[0].name}»` : `Compartir ${list.length} botones`;
  $('[data-share-photos]').hidden = !hasPhotos(list);
  $('[data-share-size]').textContent = fits ? '' : 'Es muy largo para un enlace: copia el código y que lo pegue en «Mis botones → Pegar código».';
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
  if (b.matches('[data-share-send]')) {
    const what = outgoing.count === 1 ? 'un botón' : `${outgoing.count} botones`;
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

function showError(problem: ShareProblem | null) {
  const el = $('[data-receive-error]');
  el.hidden = !problem;
  el.textContent = problem ? PROBLEM[problem] : '';
}

function pasteMode() {
  incoming = [];
  $('[data-receive-title]').textContent = 'Abrir un código';
  $('[data-receive-paste]').hidden = false;
  $('[data-receive-thumbs]').hidden = true;
  $('[data-receive-notes]').hidden = true;
  go.textContent = 'Ver';
  showError(null);
}

async function read(text: string) {
  try {
    const { designs, notes } = await decodeDesigns(text);
    incoming = designs;
    showError(null);
    $('[data-receive-title]').textContent = designs.length === 1 ? 'Te compartieron un botón' : `Te compartieron ${designs.length} botones`;
    $('[data-receive-paste]').hidden = true;
    const ul = $('[data-receive-notes]');
    ul.innerHTML = notes.map((n) => `<li>${esc(n)}</li>`).join('');
    ul.hidden = !notes.length;
    $('[data-receive-thumbs]').hidden = false;
    go.textContent = 'Guardar en Mis botones';
    await preview($('[data-receive-thumbs]'), designs);
    go.focus();
  } catch (e) {
    pasteMode();
    showError(e instanceof ShareError ? e.problem : 'broken');
    $('[data-receive-paste]').hidden = false;
    input.focus();
  }
}

/** Abre el diálogo de recibir: con un enlace/código ya puesto (desde `#c=`), o vacío para pegar. */
export function openReceive(text = '') {
  pasteMode();
  input.value = text.startsWith('#c=') ? '' : text;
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
  if (!fresh.length) { toast(repeated === 1 ? 'Ese botón ya está en Mis botones.' : 'Esos botones ya están en Mis botones.'); return; }
  for (const d of fresh) await addDesign(d, false);
  open(fresh[0].id);
  const ids = fresh.map((d) => d.id);
  const extra = repeated ? ` (${plural(repeated, 'ya estaba', 'ya estaban')})` : '';
  toast(`${fresh.length === 1 ? 'Guardado' : `${fresh.length} guardados`} en Mis botones${extra}.`, () => void removeDesigns(ids));
}

go.addEventListener('click', () => void (incoming.length ? keep() : read(input.value)));
$('[data-receive-cancel]').addEventListener('click', () => receiveDialog.close());
input.addEventListener('paste', () => setTimeout(() => void read(input.value)));
input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void read(input.value); } });
$('[data-receive-open]').addEventListener('click', () => openReceive());

/** Un enlace `#c=…` al cargar o al pegarlo en la misma pestaña. El código sale de la barra de direcciones. */
export function receiveFromHash() {
  if (!location.hash.startsWith('#c=')) return;
  const hash = location.hash;
  window.history.replaceState(null, '', location.pathname + location.search);
  openReceive(hash);
}
window.addEventListener('hashchange', receiveFromHash);
