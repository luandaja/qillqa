// Tira «piezas del proyecto»: las piezas de un set, una pareja, un grupo o una colección, para pasar de una a otra,
// sumar personas o agregar la que sigue.
import { areaOf, shapeOf, surfaceClass } from '../../lib/productos/superficies';
import { hasScene } from '../../lib/mockups/producto';
import type { Design } from '../../lib/botones/model';
import { SERIE_MAX, isSerie, nextPiece, paceOf, projectById, serieLabel, templateById, type SerieProject } from '../../lib/proyectos';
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
  strip.hidden = list.length < 2 && !serieOf(S.d);
  if (key !== shown) { shown = key; build(list); }
  strip.querySelectorAll<HTMLElement>('[data-piece]').forEach((b) => b.setAttribute('aria-current', String(b.dataset.piece === S.d.id)));
  // en una colección larga, la abierta queda a la vista
  const now = strip.querySelector<HTMLElement>('[aria-current="true"]');
  if (now) { const a = now.getBoundingClientRect(), b = strip.getBoundingClientRect(); if (a.right > b.right || a.left < b.left + 120) strip.scrollLeft += a.left - b.left - b.width / 2; }
}
/** La colección a la que pertenece una pieza, si es de una. */
function serieOf(d: Design): SerieProject | undefined {
  const p = projectById(d.project?.from ?? '');
  return isSerie(p) ? p : undefined;
}
const labelOf = (d: Design) => { const p = serieOf(d); return p ? serieLabel(d, p.serie) : pieceLabel(d); };
function build(list: Design[]) {
  const serie = serieOf(list[0]);
  if (list.length < 2 && !serie) return strip.replaceChildren();
  const title = document.createElement('p');
  title.innerHTML = esc(list[0].project!.name);
  if (serie) return strip.replaceChildren(title, nextButton(serie), ...list.map((d) => button(d, false)), needsButton());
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
  const b = Object.assign(document.createElement('button'), { type: 'button', title: d.name, className: 'pieza' }), label = labelOf(d);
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

/* ---------- la que sigue en una colección ---------- */

const next = document.querySelector<HTMLElement>('[data-next]')!;
const form = next.querySelector('form')!;
const molds = next.querySelector<HTMLElement>('[data-next-molds]')!;
const fields = next.querySelector<HTMLElement>('[data-next-fields]')!;
const note = next.querySelector<HTMLElement>('[data-next-note]')!;
const dropOne = next.querySelector<HTMLButtonElement>('[data-next-drop]')!;
const inputs = () => [...fields.querySelectorAll<HTMLInputElement>('input')];
const written = () => Object.fromEntries(inputs().map((i) => [i.name, i.value]));
const chosen = () => molds.querySelector<HTMLInputElement>('input:checked')!.value;

function nextButton(p: SerieProject) {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'piezas-lista sumar', textContent: p.serie.add });
  b.dataset.add = '';
  b.setAttribute('aria-haspopup', 'dialog');
  b.setAttribute('aria-expanded', 'false');
  b.addEventListener('click', () => {
    if (next.hidden) fill(p);
    togglePop({ trigger: b, panel: next, width: 340, tall: 620 });
    if (!next.hidden) inputs()[0].focus();
  });
  return b;
}
/** Abre la ficha de la pieza que sigue (desde la galería). */
export function openNext() {
  draw();
  strip.querySelector<HTMLButtonElement>('[data-add]')?.click();
}

function fill(p: SerieProject) {
  const list = mates(S.d), { ask, molds: kinds } = p.serie;
  next.setAttribute('aria-label', p.serie.add);
  // el modelo que toca después del último: así no salen dos iguales seguidos
  const at = (kinds.findIndex((m) => m.template === list.at(-1)!.project!.mold) + 1) % kinds.length;
  molds.hidden = kinds.length < 2;
  molds.querySelector('div')!.replaceChildren(...kinds.map((m, i) => {
    const l = document.createElement('label');
    l.innerHTML = `<input type="radio" name="molde" value="${m.template}"${i === at ? ' checked' : ''} /><span class="molde-cara" data-mold="${m.template}"></span>${esc(m.label)}`;
    return l;
  }));
  fields.replaceChildren(...ask.map((a, i) => {
    const l = document.createElement('label');
    l.innerHTML = `${esc(a.label)}<input name="${esc(a.layer)}" maxlength="40" autocomplete="off" placeholder="${esc(a.hint)}"${i ? '' : ' required'} />`;
    return l;
  }));
  dropOne.textContent = `Quitar ${labelOf(S.d)}`;
  dropOne.hidden = list.length < 2;
  preview(p);
}
let turn = 0;
/** Cada modelo como va a quedar, con lo que se va escribiendo (o el ejemplo, mientras no haya nada). */
function preview(p: SerieProject) {
  const list = mates(S.d), now = written(), mine = ++turn;
  const shownAs = Object.fromEntries(p.serie.ask.map((a) => [a.layer, now[a.layer] || a.hint]));
  const made = p.serie.molds.map((m) => nextPiece(list, p, templateById, m.template, shownAs));
  const put = () => made.forEach((d, i) => {
    const pic = thumb(d, 88);
    pic.className = surfaceClass(d.shape);
    molds.querySelectorAll('[data-mold]')[i].replaceChildren(pic);
  });
  put();
  void Promise.all([ensurePhotos(made), ensureFonts(made)]).then(() => { if (mine === turn && !next.hidden) put(); });
  const pace = paceOf(now.Distancia ?? '', now.Tiempo ?? '');
  note.textContent = !('Tiempo' in now) ? '' : pace ? `Ritmo: ${pace} por kilómetro.` : now.Tiempo && now.Distancia ? 'Escribe el tiempo como 1:58:40 o 52:10 para calcular el ritmo.' : 'Con distancia y tiempo, el ritmo sale calculado.';
  note.hidden = !note.textContent;
}
let wait = 0;
form.addEventListener('input', () => {
  clearTimeout(wait);
  wait = window.setTimeout(() => { const p = serieOf(S.d); if (p && !next.hidden) preview(p); }, 160);
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const p = serieOf(S.d), list = mates(S.d);
  if (!p) return;
  if (list.length >= SERIE_MAX) { closePop('done'); return say(`Una colección lleva hasta ${SERIE_MAX} piezas.`); }
  const d = nextPiece(list, p, templateById, chosen(), written());
  closePop('done');
  addPieces([d]);
});
dropOne.addEventListener('click', () => {
  const gone = S.d, list = mates(gone), i = list.indexOf(gone), name = labelOf(gone);
  closePop('done');
  open((list[i + 1] ?? list[i - 1]).id);
  void removeWithUndo([gone.id], `«${name}»`);
});
