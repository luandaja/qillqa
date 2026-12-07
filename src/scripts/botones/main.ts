// Arranque del editor y barra de arriba: nombre, forma, deshacer, zoom, guías, imprimir y atajos.
import { SHAPES, shapeIcon, type ShapeId } from '../../lib/botones/config';
import { framesFit } from '../../lib/botones/frames';
import { newDesign, onFrame } from '../../lib/botones/model';
import { onBand } from '../../lib/botones/templates/kit';
import { S, boot, commit, history, layer, on, redo, say, select, selectMany, shape, toast, undo } from './state';
import { duplicateLayer, duplicatePicked, groupPicked, removeLayer, removePicked, reorder, ungroupPicked } from './ops';
import { fit, render, view, zoomBy } from './stage';
import './inspector';
import './cutout';
import { openCredits, openPanel, saveAsTemplate, startPanels } from './panels';
import { closePop, togglePop } from './controls';
import { downloadPng, openPrint } from './print';
import { backfillThumbs } from './thumbs';
import { openReceive, receiveFromHash, shareCurrent } from './share-ui';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;

const nameInput = $<HTMLInputElement>('[data-name]');
nameInput.addEventListener('input', () => { S.d.name = nameInput.value; commit('name'); });

/* ---------- forma y medida ---------- */

const shapeBtn = $<HTMLButtonElement>('[data-shape-btn]');
const shapeMenu = $('[data-shape-menu]');
// Con el mouse, elegir aplica y cierra. Con el teclado, las flechas solo marcan: se aplica con Enter o al salir,
// y Escape lo deja como estaba (así no hay un paso de «Deshacer» ni un aviso por cada flecha).
let pending: ShapeId | null = null;
let byPointer = false;
const openShapes = () => togglePop({
  trigger: shapeBtn, panel: shapeMenu, width: 330,
  onClose: (how) => {
    const want = pending;
    pending = null;
    if (how === 'esc' || !want) syncTop();
    else setShape(want);
  },
});
shapeBtn.addEventListener('click', () => {
  openShapes();
  if (!shapeMenu.hidden) shapeMenu.querySelector<HTMLInputElement>('[name="forma"]:checked')?.focus();
});
shapeMenu.addEventListener('pointerdown', () => (byPointer = true));
shapeMenu.addEventListener('keydown', (e) => {
  byPointer = false;
  if (e.key === 'Enter') { e.preventDefault(); closePop('done'); }
});
shapeMenu.addEventListener('change', (e) => {
  const r = e.target as HTMLInputElement;
  if (r.name !== 'forma' || !r.checked) return;
  pending = r.value === S.d.shape ? null : (r.value as ShapeId);
  if (byPointer) closePop('done');
  byPointer = false;
});

/** Cambia la forma del botón abierto: lo que llenaba la cara la sigue llenando. */
export function setShape(id: ShapeId) {
  if (id === S.d.shape) return;
  const before = shape();
  const hadFrame = Boolean(S.d.frame) && framesFit(S.d.shape);
  // textos sobre la banda del marco: se vuelven a asentar en la banda de la forma nueva (en arco o rectos)
  const over = S.d.frame ? onFrame(S.d) : () => false;
  const onTheBand = S.d.layers.filter(over);
  S.d.shape = id;
  const k = shape().face / before.face;
  S.d.layers.forEach((l) => {
    l.x *= k; l.y *= k;
    if (l.type === 'image') { l.w *= k; l.mask.size *= k; for (const m of ['x', 'y', 'h'] as const) if (l.mask[m] !== undefined) l.mask[m]! *= k; }
    else if (l.type === 'shape') { l.w *= k; l.h *= k; }
    else { l.size *= k; if (l.curve) l.curve /= k; }
  });
  if (S.d.bg.tile) S.d.bg.tile = Math.round(S.d.bg.tile * k * 100) / 100;
  if (framesFit(id)) for (const l of onTheBand) {
    if (l.type !== 'text' || !S.d.frame) continue;
    const at = onBand(S.d.shape, S.d.frame, l.text, l.y < 0 ? 'top' : 'bottom', { size: l.size });
    Object.assign(l, { x: at.x, y: at.y, curve: at.curve, rot: 0 });
  } else {
    // sin marco, los textos de la banda caerían en la muesca o la punta: rectos, adentro de la parte ancha
    const H = (shape().face * (shape().tall ?? 1)) / 2;
    for (const l of onTheBand) if (l.type === 'text') Object.assign(l, { x: 0, y: l.y < 0 ? -0.55 * H : 0.55 * H, curve: 0, rot: 0, size: Math.min(l.size, 5) });
  }
  commit();
  fit();
  const small = shape().round && shape().face < 58 ? ' Revisa que los textos se lean.' : '';
  if (hadFrame && !framesFit(id)) toast(`El corazón no lleva marco (queda guardado por si vuelves a otra forma)${onTheBand.length ? '; sus textos quedaron rectos, adentro' : ''}.`, undo);
  else if (SHAPES[id].heart) toast('Corazón: el centro de arriba y la punta recortan más que un círculo. Mira las guías.', undo);
  else toast(`Ahora ${SHAPES[id].label.toLowerCase()} de ${SHAPES[id].mm}.${small}`, undo);
}

$('[data-undo]').addEventListener('click', undo);
$('[data-redo]').addEventListener('click', redo);
$('[data-zoom-in]').addEventListener('click', () => zoomBy(1.25));
$('[data-zoom-out]').addEventListener('click', () => zoomBy(0.8));
$('[data-zoom-fit]').addEventListener('click', fit);
$('[data-recenter]').addEventListener('click', () => { fit(); $('[data-stage] canvas').focus(); });
document.querySelectorAll<HTMLButtonElement>('[data-guides]').forEach((b) => {
  const k = b.dataset.guides as keyof typeof S.guides;
  const legend = $(`[data-legend="${k}"]`);
  const show = () => { b.setAttribute('aria-pressed', String(S.guides[k])); legend.hidden = !S.guides[k]; };
  show();
  b.addEventListener('click', () => {
    S.guides[k] = !S.guides[k];
    show();
    render();
  });
});
$('[data-open-print]').addEventListener('click', openPrint);
$('[data-share-current]').addEventListener('click', () => void shareCurrent());

/* ---------- atajos de teclado ---------- */

const keysDialog = $<HTMLDialogElement>('[data-keys]');
const openKeys = () => { closePop('done'); keysDialog.showModal(); };
document.querySelectorAll('[data-open-keys]').forEach((b) => b.addEventListener('click', openKeys));

/* ---------- menú «Más» ---------- */

const more = $<HTMLButtonElement>('[data-more]');
const moreMenu = $('[data-more-menu]');
const items = () => [...moreMenu.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')];
more.addEventListener('click', () => {
  togglePop({ trigger: more, panel: moreMenu, width: 250 });
  if (!moreMenu.hidden) items()[0].focus();
});
more.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  e.preventDefault();
  if (moreMenu.hidden) togglePop({ trigger: more, panel: moreMenu, width: 250 });
  const list = items();
  list[e.key === 'ArrowDown' ? 0 : list.length - 1].focus();
});
moreMenu.addEventListener('keydown', (e) => {
  const list = items();
  const i = list.indexOf(document.activeElement as HTMLButtonElement);
  const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (d) { e.preventDefault(); list[(i + d + list.length) % list.length].focus(); }
  else if (e.key === 'Home') { e.preventDefault(); list[0].focus(); }
  else if (e.key === 'End') { e.preventDefault(); list[list.length - 1].focus(); }
  else if (e.key === 'Tab') closePop('outside');
});
const MORE: Record<string, () => unknown> = { template: saveAsTemplate, share: shareCurrent, receive: () => openReceive(), png: downloadPng, keys: openKeys, credits: openCredits };
moreMenu.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-more-act]');
  if (!b) return;
  closePop('done');
  void MORE[b.dataset.moreAct!]();
});

function syncTop() {
  if (document.activeElement !== nameInput) nameInput.value = S.d.name;
  document.querySelectorAll<HTMLInputElement>('[name="forma"]').forEach((r) => (r.checked = r.value === S.d.shape));
  const sh = SHAPES[S.d.shape];
  $('[data-size]').textContent = sh.size;
  $('[data-shape-name]').textContent = sh.label;
  $('[data-shape-mm]').textContent = sh.mm;
  shapeBtn.setAttribute('aria-label', `Forma y medida: ${sh.label} ${sh.mm}`);
  if ($('[data-shape-ico]').dataset.id !== S.d.shape) {
    $('[data-shape-ico]').innerHTML = shapeIcon(S.d.shape, 18 / sh.face);
    $('[data-shape-ico]').dataset.id = S.d.shape;
  }
  const h = history();
  $<HTMLButtonElement>('[data-undo]').disabled = !h.undo;
  $<HTMLButtonElement>('[data-redo]').disabled = !h.redo;
}
on(['change', 'open'], syncTop);
on('view', () => {
  $('[data-zoom]').textContent = `${Math.round((view.zoom / 3.78) * 100)} %`;
  $('[data-recenter]').hidden = view.fitted;
});

/* ---------- atajos ---------- */

const typing = (t: EventTarget | null) => t instanceof HTMLElement && t.matches('input:not([type="range"]):not([type="checkbox"]):not([type="radio"]):not([type="color"]), textarea, select, [contenteditable]');

document.addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]')) return;
  const mod = e.metaKey || e.ctrlKey;
  const key = e.key.toLowerCase();
  if (mod && key === 'z' && !typing(e.target)) { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
  if (mod && key === 'y' && !typing(e.target)) { e.preventDefault(); redo(); return; }
  if (typing(e.target)) return;
  const l = layer();
  const many = S.many.length > 1;
  if (mod && key === 'g') { e.preventDefault(); e.shiftKey ? ungroupPicked() : groupPicked(); }
  else if (mod && key === 'a') { e.preventDefault(); selectMany(S.d.layers.filter((x) => !x.hidden && !x.locked).map((x) => x.id)); }
  else if (mod && key === 'd' && many) { e.preventDefault(); duplicatePicked(); }
  else if ((key === 'delete' || key === 'backspace') && many) { e.preventDefault(); removePicked(); }
  else if (mod && key === 'd' && l) { e.preventDefault(); duplicateLayer(); }
  else if ((key === 'delete' || key === 'backspace') && l) { e.preventDefault(); removeLayer(); }
  else if (key === 'escape') select(null);
  else if (key === ']' && l) reorder(l.id, e.shiftKey ? 'top' : 1);
  else if (key === '[' && l) reorder(l.id, e.shiftKey ? 'bottom' : -1);
  else if ((key === '=' || key === '+') && !mod) zoomBy(1.25);
  else if (key === '-' && !mod) zoomBy(0.8);
  else if (key === '0' && !mod) fit();
  else if (key === 't' && !mod) openPanel('texto');
  else if (e.key === '?') { e.preventDefault(); openKeys(); }
  else if (key === 'p' && mod) { e.preventDefault(); openPrint(); }
});

startPanels();
void boot(() => newDesign()).then(() => {
  say('Listo.');
  receiveFromHash();
  // miniaturas para la portada de los botones guardados antes de que existieran
  setTimeout(() => void backfillThumbs(), 1500);
});
