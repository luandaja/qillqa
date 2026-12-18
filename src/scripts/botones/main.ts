// Arranque del editor y barra de arriba: nombre, deshacer, zoom, guías, imprimir y atajos.
import { newDesign } from '../../lib/botones/model';
import { S, boot, commit, history, layer, on, receive, redo, say, select, selectMany, toast, undo } from './state';
import { duplicateLayer, duplicatePicked, groupPicked, removeLayer, removePicked, reorder, ungroupPicked } from './ops';
import { fit, render, view, zoomBy } from './stage';
import './surface-menu';
import './inspector';
import './colores-grupo';
import './cutout';
import { openCredits, openPanel, saveAsTemplate, startPanels } from './panels';
import { closePop, togglePop } from './controls';
import { openPrint } from './print';
import { openMake } from './make';
import { downloadPng } from './downloads';
import './preview';
import './pieces';
import './viaje';
import './materials';
import { arrival, forgetArrival, wantsNext } from './arrive';
import { openNext } from './pieces';
import { isSticker } from '../../lib/botones/pieza';
import { isButton } from '../../lib/productos/superficies';
import './mesa';
import './grupo';
import { backfillThumbs } from './thumbs';
import { saveEverything } from './backup';
import { openReceive, receiveFromHash, shareCurrent } from './share-ui';
import { cambiarAgentes, ofrecerAgentes } from './agente';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;

const nameInput = $<HTMLInputElement>('[data-name]');
nameInput.addEventListener('input', () => { S.d.name = nameInput.value; commit('name'); });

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
/** Un botón se imprime; un producto se corta. */
const OUTPUT = {
  button: { label: 'Imprimir', title: 'Imprimir (⌘P)', edge: 'se dobla', open: openPrint },
  sticker: { label: 'Imprimir', title: 'Imprimir y cortar (⌘P)', edge: 'se corta', open: openPrint },
  product: { label: 'Cortar', title: 'Archivos y pasos para hacerlo (⌘P)', edge: 'borde del área', open: openMake },
};
const output = () => OUTPUT[isButton(S.d.shape) ? 'button' : isSticker(S.d.shape) ? 'sticker' : 'product'];
$('[data-open-print]').addEventListener('click', () => output().open());
$('[data-share-current]').addEventListener('click', () => void shareCurrent());

/* ---------- atajos de teclado ---------- */

const keysDialog = $<HTMLDialogElement>('[data-keys]');
const openKeys = () => { closePop('done'); keysDialog.showModal(); };
document.querySelectorAll('[data-open-keys]').forEach((b) => b.addEventListener('click', openKeys));

/* ---------- menú «Más» ---------- */

const more = $<HTMLButtonElement>('[data-more]');
const moreMenu = $('[data-more-menu]');
const items = () => [...moreMenu.querySelectorAll<HTMLButtonElement>('[role^="menuitem"]')].filter((b) => b.offsetParent);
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
const MORE: Record<string, () => unknown> = { template: saveAsTemplate, share: shareCurrent, receive: () => openReceive(), backup: saveEverything, png: downloadPng, agentes: cambiarAgentes, keys: openKeys, credits: openCredits };
moreMenu.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-more-act]');
  if (!b) return;
  closePop('done');
  void MORE[b.dataset.moreAct!]();
});

function syncTop() {
  if (document.activeElement !== nameInput) nameInput.value = S.d.name;
  const { label, title, edge } = output(), safe = isButton(S.d.shape);
  Object.assign($('[data-open-print]'), { textContent: label, title });
  $('[data-legend-fold]').textContent = edge;
  // la zona segura es del doblez del botón
  $('[data-guides="safe"]').hidden = !safe;
  $('[data-legend="safe"]').hidden = !S.guides.safe || !safe;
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
  else if (key === 'p' && mod) { e.preventDefault(); output().open(); }
});

startPanels();
const came = arrival(), adding = wantsNext();
void boot(() => newDesign(), came).then((again) => {
  // un borrador conserva su dirección hasta el primer cambio: recargar no lo pierde
  const settle = () => { if (!S.d.draft || !came?.designs.some((d) => d.id === S.d.id)) forgetArrival(); };
  settle();
  on(['change', 'open'], settle);
  if (again) toast('Ya tenías este proyecto: se abrió el tuyo.', () => void receive(came!), 'Crear otro');
  if (adding) openNext();
  say('Listo.');
  receiveFromHash();
  void ofrecerAgentes();
  // miniaturas para la portada de los botones guardados antes de que existieran
  setTimeout(() => void backfillThumbs(), 1500);
});
