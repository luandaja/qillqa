// Tira «piezas del proyecto»: las piezas de un set, una pareja, un grupo o una colección, para pasar de una a otra,
// sumar personas o agregar la que sigue.
import { areaOf, shapeOf, surfaceClass } from '../../lib/productos/superficies';
import { hasScene } from '../../lib/mockups/producto';
import type { Design } from '../../lib/botones/model';
import { plain } from '../../lib/texto';
import { SERIE_MAX, turnPiece, viasDe, viasOf, hasPair, isPair, isSerie, nextPiece, paceOf, pairPieces, pairsOf, placeOf, projectById, serieLabel, templateById, type SerieProject } from '../../lib/proyectos';
import { another, pieceLabel } from '../../lib/proyectos/maestro';
import { canName, hasName, isTitle, middle, onlyOne, putName, samePlace } from '../../lib/proyectos/rotulo';
import { RECTA, VIAS, plano, recorrido, siguiente, trazo, viaOf, type Via } from '../../lib/proyectos/vias';
import { closePop, togglePop } from './controls';
import { S, addPieces, commit, emit, select, ensureFonts, ensurePhotos, esc, mates, on, open, removeWithUndo, say } from './state';
import { faceThumb, productThumb, thumb } from './thumbs';

const strip = document.querySelector<HTMLElement>('[data-pieces]')!;
/** Cambia cuando hay que volver a dibujar las miniaturas. */
const keyOf = (list: Design[]) => list.map((x) => `${x.id}:${x.updated}`).join();
let shown = '';

function draw() {
  const list = mates(S.d), key = keyOf(list);
  strip.hidden = list.length < 2 && !serieOf(S.d);
  if (key !== shown) { shown = key; build(list); }
  strip.querySelectorAll<HTMLElement>('[data-piece]').forEach((b) => b.setAttribute('aria-current', String(b.dataset.piece === S.d.id)));
  titleButton.hidden = samePlace(list, S.d).length < 2;
  reveal();
}
/** En una colección larga, la pieza abierta queda a la vista: sin cortar, ni debajo del botón fijo de agregar. */
function reveal() {
  const now = strip.querySelector<HTMLElement>('[aria-current="true"]');
  if (!now || !strip.clientWidth) return;
  const a = now.getBoundingClientRect(), b = strip.getBoundingClientRect();
  const from = b.left + (strip.querySelector<HTMLElement>('.piezas-fijas')?.offsetWidth ?? 0) + 6, room = b.right - from;
  if (a.left < from || a.right > b.right) strip.scrollLeft += a.left - from - Math.max(0, (room - a.width) / 2);
}
// la tira puede dibujarse antes de tener su ancho final, y cambia al girar el teléfono
new ResizeObserver(reveal).observe(strip);
/** La colección a la que pertenece una pieza, si es de una. */
function serieOf(d: Design): SerieProject | undefined {
  const p = projectById(d.project?.from ?? '');
  return isSerie(p) ? p : undefined;
}
const labelOf = (d: Design) => { const p = serieOf(d); return p ? serieLabel(d, p.serie) : pieceLabel(d); };
/** Lo que queda a la vista aunque la tira se desplace. */
function fixed(...buttons: HTMLElement[]) {
  const box = Object.assign(document.createElement('div'), { className: 'piezas-fijas' });
  box.append(...buttons);
  return box;
}
function build(list: Design[]) {
  const serie = serieOf(list[0]);
  if (list.length < 2 && !serie) return strip.replaceChildren();
  const title = document.createElement('p');
  title.innerHTML = esc(list[0].project!.name);
  if (serie) return strip.replaceChildren(title, fixed(nextButton(serie), ...(isRoute(serie) ? [routeButton] : [])), titleButton, ...list.map((d) => button(d, false)), needsButton());
  // a un grupo se le suman personas; una pareja es de dos y un set es de productos
  const people = projectById(list[0].project!.from ?? '')?.kind === 'familia';
  strip.replaceChildren(title, titleButton, ...list.map((d) => button(d, people)), ...(people ? [peopleButton()] : []), needsButton());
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

/* ---------- el nombre de la ciudad ---------- */

const titles = document.querySelector<HTMLElement>('[data-title]')!, board = titles.querySelector<HTMLElement>('[data-title-board]')!;
const titleButton = Object.assign(document.createElement('button'), { type: 'button', className: 'piezas-lista', textContent: 'Nombre de la ciudad' });
titleButton.setAttribute('aria-haspopup', 'dialog');
titleButton.setAttribute('aria-expanded', 'false');
titleButton.addEventListener('click', () => {
  if (titles.hidden) fillTitles();
  togglePop({ trigger: titleButton, panel: titles, width: 300, tall: 480 });
});
/** Las piezas armadas, como van a quedar: se toca la que lleva el nombre. */
function fillTitles() {
  const list = samePlace(mates(S.d), S.d), one = onlyOne(list);
  titles.querySelector<HTMLInputElement>(`input[value="${one ? 'una' : 'todas'}"]`)!.checked = true;
  board.querySelector('legend')!.textContent = one ? 'Toca la que lleva el nombre' : 'Así quedan armadas';
  const box = board.querySelector('div')!;
  box.style.setProperty('--n', String(projectById(S.d.project?.from ?? '')?.cuadro ?? Math.min(4, Math.max(2, Math.round(Math.sqrt(list.length))))));
  const cells = list.map((d) => {
    const l = document.createElement('label'), input = Object.assign(document.createElement('input'), { type: 'radio', name: 'rotulo-pieza', value: d.id, checked: one && hasName(d), disabled: !canName(d) });
    input.setAttribute('aria-label', `${pieceLabel(d)}${canName(d) ? '' : ', la foto tapa el nombre'}`);
    l.append(input, faceThumb(d, 184));
    return l;
  });
  box.replaceChildren(...cells);
  void Promise.all([ensurePhotos(list), ensureFonts(list)]).then(() => { if (!titles.hidden) list.forEach((d, i) => cells[i].isConnected && cells[i].querySelector('canvas')!.replaceWith(faceThumb(d, 184))); });
}
titles.addEventListener('change', (e) => {
  const el = e.target as HTMLInputElement, list = samePlace(mates(S.d), S.d);
  const only = el.name === 'rotulo-pieza' ? list.find((d) => d.id === el.value) : el.value === 'una' ? (list.find(isTitle) ?? middle(list)) : undefined;
  putName(list, only);
  commit();
  say(only ? `El nombre queda solo en «${pieceLabel(only)}».` : 'El nombre va en todas las piezas.');
  fillTitles();
  // se vuelve a armar: el foco sigue donde estaba
  titles.querySelector<HTMLInputElement>(el.name === 'rotulo-pieza' ? `input[value="${el.value}"]` : `input[name="rotulo"][value="${el.value}"]`)?.focus();
});
titles.querySelector('form')!.addEventListener('submit', (e) => e.preventDefault());

/* ---------- por dónde va la carretera ---------- */

const route = document.querySelector<HTMLElement>('[data-route]')!, routeBoard = route.querySelector<HTMLElement>('[data-route-board] div')!, routeWays = route.querySelector<HTMLElement>('[data-route-ways]')!;
/** ¿Es una colección de tramos que se juntan? Lo dicen sus plantillas. */
const isRoute = (p: SerieProject) => p.serie.molds.some((m) => viasOf(templateById(m.template)).length);
const routeButton = Object.assign(document.createElement('button'), { type: 'button', className: 'piezas-lista', textContent: 'Recorrido' });
routeButton.setAttribute('aria-haspopup', 'dialog');
routeButton.setAttribute('aria-expanded', 'false');
routeButton.addEventListener('click', () => {
  togglePop({ trigger: routeButton, panel: route, width: 340, tall: 640 });
  if (!route.hidden) fillRoute();
});
/** Las seis direcciones. Las que el dibujo no admite (un puente no dobla) quedan apagadas. */
function ways(box: HTMLElement, name: string, can: readonly Via[], on: Via) {
  box.querySelector('div')!.replaceChildren(...(Object.keys(VIAS) as Via[]).map((via) => {
    const l = document.createElement('label'), d = trazo(via);
    l.innerHTML = `<input type="radio" name="${name}" value="${via}"${via === on ? ' checked' : ''}${can.includes(via) ? '' : ' disabled'} /><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/><path d="${d}"/></svg>${esc(VIAS[via].label)}`;
    return l;
  }));
}
/** Avisa si un tramo no sigue del anterior, y por qué faltan direcciones. */
function waysNote(box: HTMLElement, can: readonly Via[], joins: boolean) {
  box.querySelector('[data-ways-note]')!.textContent = [joins ? '' : 'No calza con el tramo anterior: empieza otra fila.', can.length < Object.keys(VIAS).length ? 'Un puente no dobla: solo va derecho.' : ''].filter(Boolean).join(' ');
}
/** La ruta armada como en la refri, y las direcciones de la pieza abierta. */
function fillRoute() {
  const list = mates(S.d), { casillas, columnas } = plano(viasDe(list)), can = viasOf(templateById(S.d.project?.mold ?? '')), at = list.indexOf(S.d);
  routeBoard.style.setProperty('--n', String(columnas));
  const cells = list.map((d, i) => {
    const l = document.createElement('label'), input = Object.assign(document.createElement('input'), { type: 'radio', name: 'recorrido-pieza', value: d.id, checked: d === S.d });
    l.style.gridArea = `${casillas[i].y + 1} / ${casillas[i].x + 1}`;
    input.setAttribute('aria-label', labelOf(d));
    l.append(input, faceThumb(d, 184));
    return l;
  });
  routeBoard.replaceChildren(...cells);
  cells[at]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  void Promise.all([ensurePhotos(list), ensureFonts(list)]).then(() => { if (!route.hidden) list.forEach((d, i) => cells[i].isConnected && cells[i].querySelector('canvas')!.replaceWith(faceThumb(d, 184))); });
  routeWays.querySelector('legend')!.textContent = `Por dónde va ${labelOf(S.d)}`;
  ways(routeWays, 'recorrido-via', can, viaOf(S.d.project?.via));
  waysNote(routeWays, can, !at || casillas[at].sigue);
}
route.addEventListener('change', (e) => {
  const el = e.target as HTMLInputElement, p = serieOf(S.d);
  if (el.name === 'recorrido-pieza') open(el.value);
  else if (p) {
    turnPiece(S.d, p, templateById, el.value as Via);
    select(null);
    commit();
    emit('open');
  }
  fillRoute();
  // se vuelve a armar: el foco sigue donde estaba
  const now = route.querySelector<HTMLInputElement>(`input[name="${el.name}"][value="${el.value}"]`);
  now?.focus();
  now?.closest('label')!.scrollIntoView({ block: 'nearest', inline: 'nearest' });
});
route.querySelector('form')!.addEventListener('submit', (e) => e.preventDefault());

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
const part = (name: string) => next.querySelector<HTMLElement>(`[data-next-${name}]`)!;
const first = part('first'), molds = part('molds'), art = part('art'), fields = part('fields'), pairs = part('pair'), note = part('note'), road = part('ways'), places = part('places');
const dropOne = part('drop'), addPhoto = part('photo');
const inputs = () => [...next.querySelectorAll<HTMLInputElement>('.siguiente-campos input')];
const written = () => Object.fromEntries(inputs().map((i) => [i.name, i.value]));
const moldOf = (template: string) => molds.querySelector<HTMLInputElement>(`input[value="${template}"]`)!;
/** El paisaje o el lugar marcado y, si es un lugar, cuál de sus dibujos. */
const marked = () => molds.querySelector<HTMLInputElement>('input:checked')!.value;
const chosen = () => (art.hidden ? undefined : art.querySelector<HTMLInputElement>('input:checked'))?.value ?? marked();

function nextButton(p: SerieProject) {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'piezas-lista sumar', textContent: p.serie.add });
  b.dataset.add = '';
  b.setAttribute('aria-haspopup', 'dialog');
  b.setAttribute('aria-expanded', 'false');
  b.addEventListener('click', () => {
    if (next.hidden) fill(p);
    togglePop({ trigger: b, panel: next, width: 340, tall: 720 });
    if (next.hidden) return;
    next.scrollTop = 0;
    inputs()[0].focus();
    // se abre por el principio: ahí están los lugares con dibujo propio
    molds.querySelector('div')!.scrollTop = 0;
  });
  return b;
}
/** Abre la ficha de la pieza que sigue (desde la galería). */
export function openNext() {
  draw();
  strip.querySelector<HTMLButtonElement>('[data-add]')?.click();
}

/** Lo que se sugiere: un lugar con dibujo propio (`mold`) o solo su nombre y dónde queda. */
interface Known { name: string; about: string; mold?: string }
let known: Known[] = [];
/** El paisaje que toca si el lugar no tiene dibujo: el que sigue al último, para que no salgan dos iguales seguidos. */
let fallback = '';
/** El dato que se escribió solo, para cambiarlo si se elige otro lugar sin pisar lo que se escribió a mano. */
let auto: Record<string, string> = {};
/** El dibujo se eligió a mano: escribir otro nombre no lo cambia. */
let picked = false;

const field = (a: SerieProject['serie']['ask'][number], required: boolean) => {
  const l = document.createElement('label');
  l.innerHTML = `${esc(a.label)}<input name="${esc(a.layer)}" maxlength="40" autocomplete="off" placeholder="${esc(a.hint)}"${required ? ' required' : ''} />`;
  return l;
};
const moldCard = ({ template, label }: { template: string; label: string }, group = 'molde') => {
  const l = document.createElement('label');
  l.innerHTML = `<input type="radio" name="${group}" value="${template}" /><span class="molde-cara" data-mold="${template}"></span>${esc(label)}`;
  return l;
};

function fill(p: SerieProject) {
  const list = mates(S.d), { ask, molds: kinds } = p.serie;
  next.setAttribute('aria-label', p.serie.add);
  const own = kinds.filter((m) => m.place), plainOnes = kinds.filter((m) => !m.place);
  const last = [...list].reverse().find((d) => plainOnes.some((m) => m.template === d.project!.mold))?.project!.mold;
  fallback = plainOnes[(plainOnes.findIndex((m) => m.template === last) + 1) % plainOnes.length].template;
  picked = false; auto = {};
  known = [...own.map((m) => ({ name: m.label, about: '', mold: m.template })), ...(p.serie.places ?? [])];

  molds.hidden = kinds.length < 2;
  molds.classList.toggle('largo', kinds.length > 9);
  const heading = (text: string) => Object.assign(document.createElement('p'), { textContent: text });
  const group = (title: string, list: typeof own) => (list.length ? [heading(title), ...list.map((m) => moldCard(m))] : []);
  molds.querySelector('div')!.replaceChildren(...(own.length ? [...group('Lugares del Perú', own.filter((m) => !m.special && !m.abroad)), ...group('Puntos especiales', own.filter((m) => m.special)), ...group('Otros países', own.filter((m) => m.abroad)), heading('Para cualquier otro lugar')] : []), ...plainOnes.map((m) => moldCard(m)));
  moldOf(fallback).checked = true;

  places.replaceChildren(...known.map((k) => Object.assign(document.createElement('option'), { value: k.name })));
  first.replaceChildren(field(ask[0], true));
  if (known.length) first.querySelector('input')!.setAttribute('list', places.id);
  fields.replaceChildren(...ask.slice(1).map((a) => field(a, false)));

  pairs.querySelector('div')!.replaceChildren();
  road.querySelector('div')!.replaceChildren();

  const here = S.d, name = labelOf(here);
  addPhoto.textContent = `Foto para ${name}`;
  addPhoto.hidden = !pairsOf(p.serie, here.project?.mold).length || isPair(here, p.serie) || hasPair(list, here, p.serie) || !(placeOf(p.serie, here.project?.mold) || here.layers.some((l) => l.name === ask[0].layer));
  dropOne.textContent = `Quitar ${name}`;
  dropOne.hidden = list.length < 2;
  drawings(p);
  preview(p, true);
}
/** El recorrido marcado para el tramo nuevo. Si el dibujo elegido no lo admite, el que sigue derecho. */
const way = () => (road.hidden ? RECTA : (road.querySelector<HTMLInputElement>('input:checked')?.value as Via | undefined) ?? RECTA);
function roads() {
  const can = viasOf(templateById(marked())), list = viasDe(mates(S.d)), on = road.querySelector<HTMLInputElement>('input:checked')?.value as Via | undefined;
  road.hidden = !can.length;
  if (road.hidden) return;
  const now = on && can.includes(on) ? on : siguiente(list);
  // solo se rehace si cambia lo que se puede elegir: así no se pierde el foco
  if (!on || road.dataset.of !== can.join()) { road.dataset.of = can.join(); ways(road, 'via', can, now); }
  waysNote(road, can, recorrido([...list, now]).at(-1)!.sigue);
}
/** Las fotos que van con lo marcado. Si ya se había pedido una, sigue pedida al cambiar de lugar. */
function photos(p: SerieProject) {
  const box = pairs.querySelector('div')!, options = [{ template: '', label: 'Sin foto' }, ...pairsOf(p.serie, marked())], key = options.map((x) => x.template).join();
  pairs.hidden = options.length < 2;
  if (box.childElementCount && box.dataset.of === key) return;
  const on = Boolean(box.querySelector<HTMLInputElement>('input:checked')?.value);
  box.dataset.of = key;
  box.replaceChildren(...options.map((m, i) => {
    const l = document.createElement('label');
    l.innerHTML = `<input type="radio" name="pareja" value="${m.template}"${i === Number(on) ? ' checked' : ''} />${esc(m.label)}`;
    return l;
  }));
}
/** Los dibujos del lugar marcado. Traen su texto puesto: no preguntan el dato ni la fecha. */
function drawings(p: SerieProject) {
  const place = placeOf(p.serie, marked());
  photos(p);
  roads();
  art.hidden = !place || place.place!.length < 2;
  fields.hidden = Boolean(place);
  const box = art.querySelector('div')!;
  if (!place || art.hidden || box.dataset.of === place.template) return;
  box.dataset.of = place.template;
  art.querySelector('legend')!.textContent = `¿Qué de ${place.label}?`;
  box.replaceChildren(...place.place!.map((x) => moldCard({ template: x.template, label: x.label ?? '' }, 'dibujo')));
  box.querySelector('input')!.checked = true;
  paint(box, place.place!.map((x) => ({ id: x.template, d: nextPiece(mates(S.d), p, templateById, x.template) })));
}
/** Pone la miniatura de cada modelo, y otra vez cuando llegan sus letras y fotos. */
function paint(box: HTMLElement, made: { id: string; d: Design }[], fresh = () => true) {
  const put = () => {
    for (const { id, d } of made) {
      const pic = thumb(d, 88);
      pic.className = surfaceClass(d.shape);
      box.querySelector(`[data-mold="${id}"]`)?.replaceChildren(pic);
    }
  };
  put();
  const designs = made.map((x) => x.d);
  void Promise.all([ensurePhotos(designs), ensureFonts(designs)]).then(() => { if (fresh() && !next.hidden) put(); });
}
let turn = 0;
/** Cada modelo como va a quedar, con lo que se va escribiendo o el ejemplo. Los lugares no cambian: se dibujan una vez. */
function preview(p: SerieProject, all = false) {
  const list = mates(S.d), now = written(), mine = ++turn;
  const shownAs = Object.fromEntries(p.serie.ask.map((a) => [a.layer, now[a.layer] || a.hint]));
  paint(molds, p.serie.molds.filter((m) => all || !m.place).map((m) => ({ id: m.template, d: nextPiece(list, p, templateById, m.template, shownAs, way()) })), () => all || mine === turn);
  const pace = paceOf(now.Distancia ?? '', now.Tiempo ?? '');
  note.textContent = !('Tiempo' in now) ? '' : pace ? `Ritmo: ${pace} por kilómetro.` : now.Tiempo && now.Distancia ? 'Escribe el tiempo como 1:58:40 o 52:10 para calcular el ritmo.' : 'Con distancia y tiempo, el ritmo sale calculado.';
  note.hidden = !note.textContent;
}
/** Deja a la vista el dibujo elegido, sin mover el resto de la ficha. */
function showMold() {
  const box = molds.querySelector<HTMLElement>('div')!, card = molds.querySelector('input:checked')?.closest('label');
  if (!card || box.scrollHeight <= box.clientHeight) return;
  const a = card.getBoundingClientRect(), b = box.getBoundingClientRect();
  if (a.top < b.top || a.bottom > b.bottom) box.scrollTop += a.top - b.top - 28;
}
/** Escribe el dato del lugar si está vacío o lo había puesto la ficha. */
function tell(k: Known | undefined) {
  const input = inputs()[1];
  if (!known.length || (input.value && input.value !== auto[input.name])) return;
  input.value = auto[input.name] = k?.about ?? '';
}
let wait = 0;
form.addEventListener('input', (e) => {
  const p = serieOf(S.d), el = e.target as HTMLInputElement, lead = inputs()[0];
  if (el.name === 'molde') {
    const k = known.find((x) => x.mold === el.value);
    picked = true;
    if (k && (!lead.value || lead.value === auto[lead.name])) lead.value = auto[lead.name] = k.name;
    else if (!k && lead.value && lead.value === auto[lead.name]) lead.value = auto[lead.name] = '';
    tell(k);
  } else if (el === lead && known.length) {
    const k = known.find((x) => plain(x.name) === plain(el.value.trim()));
    if (k?.mold) { moldOf(k.mold).checked = true; picked = false; } else if (!picked && known.some((x) => x.mold === marked())) moldOf(fallback).checked = true;
    tell(k);
    showMold();
  }
  if (p) drawings(p);
  clearTimeout(wait);
  wait = window.setTimeout(() => { if (p && !next.hidden) preview(p); }, 160);
});
const full = (list: Design[], more: number) => {
  if (list.length + more <= SERIE_MAX) return false;
  closePop('done');
  say(`Una colección lleva hasta ${SERIE_MAX} piezas.`);
  return true;
};
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const p = serieOf(S.d), list = mates(S.d), asked = pairs.querySelector<HTMLInputElement>('input:checked')?.value;
  const pair = p && asked ? pairsOf(p.serie, chosen()).find((x) => x.template === asked) : undefined;
  if (!p || full(list, pair ? (pair.plus ? 3 : 2) : 1)) return;
  const d = nextPiece(list, p, templateById, chosen(), written(), way());
  closePop('done');
  addPieces(pair ? [d, ...pairPieces([...list, d], p, templateById, pair, d)] : [d]);
});
addPhoto.addEventListener('click', () => {
  const p = serieOf(S.d), list = mates(S.d);
  const options = p ? pairsOf(p.serie, S.d.project?.mold) : [];
  if (!p || !options.length) return;
  // la que se eligió arriba o, si no, la que toca: se turnan
  const asked = pairs.querySelector<HTMLInputElement>('input:checked')?.value, used = list.filter((d) => isPair(d, p.serie)).length;
  // las de un lugar son formatos, no diseños que se turnan: la primera es la cuadrada
  const foto = options.find((x) => x.template === asked) ?? options[p.serie.pair?.includes(options[0]) ? used % options.length : 0];
  if (full(list, foto.plus ? 2 : 1)) return;
  const made = pairPieces(list, p, templateById, foto, S.d);
  closePop('done');
  addPieces(made);
});
dropOne.addEventListener('click', () => {
  const gone = S.d, list = mates(gone), i = list.indexOf(gone), name = labelOf(gone);
  closePop('done');
  open((list[i + 1] ?? list[i - 1]).id);
  void removeWithUndo([gone.id], `«${name}»`);
});
