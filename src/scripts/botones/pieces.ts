// Tira «piezas del proyecto»: las piezas de un set, una pareja o un grupo, para pasar de una a otra y sumar personas.
import { areaOf, shapeOf, surfaceClass } from '../../lib/productos/superficies';
import { hasScene } from '../../lib/mockups/producto';
import type { Design } from '../../lib/botones/model';
import { projectById } from '../../lib/proyectos';
import { another, pieceLabel } from '../../lib/proyectos/maestro';
import { closePop, togglePop } from './controls';
import { S, addPieces, ensureFonts, ensurePhotos, esc, mates, on, open, removeWithUndo, say } from './state';
import { productThumb, thumb } from './thumbs';

const strip = document.querySelector<HTMLElement>('[data-pieces]')!;
/** Cambia cuando hay que volver a dibujar las miniaturas. */
const keyOf = (list: Design[]) => list.map((x) => `${x.id}:${x.updated}`).join();
let shown = '';

function draw() {
  const list = mates(S.d), key = keyOf(list);
  strip.hidden = list.length < 2;
  if (key !== shown) { shown = key; build(list); }
  strip.querySelectorAll<HTMLElement>('[data-piece]').forEach((b) => b.setAttribute('aria-current', String(b.dataset.piece === S.d.id)));
}
function build(list: Design[]) {
  if (list.length < 2) return strip.replaceChildren();
  const title = document.createElement('p');
  title.innerHTML = esc(list[0].project!.name);
  // a un grupo se le suman personas; una pareja es de dos y un set es de productos
  const people = projectById(list[0].project!.from ?? '')?.kind === 'familia';
  strip.replaceChildren(title, ...list.map((d) => button(d, people)), ...(people ? [peopleButton()] : []), needsButton());
}
const needsButton = () => {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'piezas-lista', textContent: 'Lo que necesitas' });
  b.dataset.needs = '';
  return b;
};
function button(d: Design, people: boolean) {
  const b = Object.assign(document.createElement('button'), { type: 'button', title: d.name, className: 'pieza' }), label = pieceLabel(d);
  b.dataset.piece = d.id;
  b.setAttribute('aria-label', `Pieza ${label}, ${areaOf(d.shape)?.product.label ?? shapeOf(d.shape).label}`);
  const pic = thumb(d, 40);
  pic.className = surfaceClass(d.shape);
  b.append(pic, Object.assign(document.createElement('span'), { textContent: label }));
  if (hasScene(d)) void productThumb(d, 48, () => pic.isConnected, people ? 'tight' : 'close').then((c) => pic.replaceWith(c)).catch(() => {});
  // un botón se vuelve a pintar cuando ya están sus dibujos y letras
  else void Promise.all([ensurePhotos([d]), ensureFonts([d])]).then(() => { const c = thumb(d, 40); c.className = pic.className; pic.replaceWith(c); });
  b.addEventListener('click', () => open(b.dataset.piece!));
  return b;
}

let timer = 0;
on(['open', 'library', 'photos'], () => { clearTimeout(timer); timer = window.setTimeout(draw, 80); });

/* ---------- personas ---------- */

const MAX = 24;
const panel = document.querySelector<HTMLElement>('[data-people]')!;
const names = panel.querySelector('textarea')!;
const drop = panel.querySelector<HTMLButtonElement>('[data-people-drop]')!;

function peopleButton() {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'piezas-lista', textContent: 'Personas' });
  b.setAttribute('aria-haspopup', 'dialog');
  b.setAttribute('aria-expanded', 'false');
  b.addEventListener('click', () => {
    names.value = '';
    drop.textContent = `Quitar a ${pieceLabel(S.d)}`;
    drop.hidden = mates(S.d).length < 3;
    togglePop({ trigger: b, panel, width: 300 });
    if (!panel.hidden) names.focus();
  });
  return b;
}
panel.querySelector('form')!.addEventListener('submit', (e) => {
  e.preventDefault();
  const list = names.value.split('\n').map((x) => x.trim().slice(0, 40)).filter(Boolean);
  if (!list.length) return names.focus();
  const now = mates(S.d), at = now.at(-1)!.project!.at + 1;
  const fresh = list.slice(0, Math.max(0, MAX - now.length)).map((name, i) => another(S.d, at + i, name));
  closePop('done');
  if (!fresh.length) return say(`Un proyecto lleva hasta ${MAX} piezas.`);
  addPieces(fresh);
});
drop.addEventListener('click', () => {
  const gone = S.d, list = mates(gone), i = list.indexOf(gone);
  closePop('done');
  open((list[i + 1] ?? list[i - 1]).id);
  void removeWithUndo([gone.id], `«${pieceLabel(gone)}»`);
});
