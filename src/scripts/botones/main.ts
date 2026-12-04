// Arranque del editor y barra de arriba: nombre, forma, deshacer, zoom, guías, imprimir y atajos.
import { SHAPES, type ShapeId } from '../../lib/botones/config';
import { newDesign } from '../../lib/botones/model';
import { S, boot, commit, history, layer, on, redo, say, select, shape, undo } from './state';
import { duplicateLayer, removeLayer, reorder } from './ops';
import { fit, render, view, zoomBy } from './stage';
import './inspector';
import './cutout';
import { openPanel, startPanels } from './panels';
import { downloadPng, openPrint } from './print';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;

const nameInput = $<HTMLInputElement>('[data-name]');
nameInput.addEventListener('input', () => { S.d.name = nameInput.value; commit('name'); });

document.querySelectorAll<HTMLInputElement>('[name="forma"]').forEach((r) => r.addEventListener('change', () => {
  if (!r.checked) return;
  const before = shape();
  S.d.shape = r.value as ShapeId;
  // lo que llenaba la cara la sigue llenando
  const k = shape().face / before.face;
  S.d.layers.forEach((l) => {
    l.x *= k; l.y *= k;
    if (l.type === 'image') { l.w *= k; l.mask.size *= k; }
    else if (l.type === 'shape') { l.w *= k; l.h *= k; }
    else { l.size *= k; if (l.curve) l.curve /= k; }
  });
  commit();
  fit();
}));

$('[data-undo]').addEventListener('click', undo);
$('[data-redo]').addEventListener('click', redo);
$('[data-zoom-in]').addEventListener('click', () => zoomBy(1.25));
$('[data-zoom-out]').addEventListener('click', () => zoomBy(0.8));
$('[data-zoom-fit]').addEventListener('click', fit);
$<HTMLInputElement>('[data-guides]').addEventListener('change', (e) => { S.guides = (e.target as HTMLInputElement).checked; render(); });
$('[data-open-print]').addEventListener('click', openPrint);
$('[data-download-png]').addEventListener('click', () => void downloadPng());

function syncTop() {
  if (document.activeElement !== nameInput) nameInput.value = S.d.name;
  document.querySelectorAll<HTMLInputElement>('[name="forma"]').forEach((r) => (r.checked = r.value === S.d.shape));
  $('[data-size]').textContent = SHAPES[S.d.shape].size;
  const h = history();
  $<HTMLButtonElement>('[data-undo]').disabled = !h.undo;
  $<HTMLButtonElement>('[data-redo]').disabled = !h.redo;
}
on(['change', 'open'], syncTop);
on('view', () => { $('[data-zoom]').textContent = `${Math.round((view.zoom / 3.78) * 100)} %`; });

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
  if (mod && key === 'd' && l) { e.preventDefault(); duplicateLayer(); }
  else if ((key === 'delete' || key === 'backspace') && l) { e.preventDefault(); removeLayer(); }
  else if (key === 'escape') select(null);
  else if (key === ']' && l) reorder(l.id, e.shiftKey ? 'top' : 1);
  else if (key === '[' && l) reorder(l.id, e.shiftKey ? 'bottom' : -1);
  else if ((key === '=' || key === '+') && !mod) zoomBy(1.25);
  else if (key === '-' && !mod) zoomBy(0.8);
  else if (key === '0' && !mod) fit();
  else if (key === 't' && !mod) openPanel('texto');
  else if (key === 'p' && mod) { e.preventDefault(); openPrint(); }
});

startPanels();
void boot(() => newDesign()).then(() => say('Listo.'));
