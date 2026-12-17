// Las piezas de un proyecto (un set, una pareja, un grupo o una colección). Sobre el lienzo, una cápsula para pasar a la
// anterior o a la siguiente (todas juntas se ven en «Grupo»). Arriba del inspector, lo del proyecto entero: agregar la que
// sigue, el recorrido, el nombre de la ciudad, sumar personas y lo que necesitas.
import { areaOf, shapeOf, surfaceClass } from '../../lib/productos/superficies';
import { hasScene } from '../../lib/mockups/producto';
import type { Design } from '../../lib/botones/model';
import { plain } from '../../lib/texto';
import { SERIE_MAX, turnPiece, viasDe, viasOf, hasPair, isPair, isSerie, nextPiece, paceOf, pairPieces, pairsOf, placeOf, projectById, serieLabel, templateById, type SerieProject } from '../../lib/proyectos';
import { another, pieceLabel } from '../../lib/proyectos/maestro';
import { canName, hasName, isTitle, middle, onlyOne, putName, samePlace } from '../../lib/proyectos/rotulo';
import { RECTA, VIAS, plano, recorrido, siguiente, trazo, viaOf, type Via } from '../../lib/proyectos/vias';
import { S, addPieces, commit, emit, select, ensureFonts, ensurePhotos, esc, loadFonts, mates, on, open, removeWithUndo, say } from './state';
import { faceThumb, productThumb, thumb } from './thumbs';

const strip = document.querySelector<HTMLElement>('[data-pieces]')!;
const chevron = (d: string) => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d}"/></svg>`;

/* el paso: ‹ la pieza abierta, «3 de 9» › */
const step = Object.assign(document.createElement('div'), { className: 'piezas-paso' });
const prev = Object.assign(document.createElement('button'), { type: 'button', className: 'piezas-flecha', innerHTML: chevron('m12 5-5 5 5 5') });
const nextOne = Object.assign(document.createElement('button'), { type: 'button', className: 'piezas-flecha', innerHTML: chevron('m8 5 5 5-5 5') });
const here = Object.assign(document.createElement('p'), { className: 'piezas-actual' });
const pic = Object.assign(document.createElement('span'), { className: 'piezas-cara' });
const nameEl = document.createElement('b'), countEl = document.createElement('small');
here.setAttribute('aria-live', 'polite');
here.append(pic, Object.assign(document.createElement('span'), { className: 'piezas-texto' }));
here.lastElementChild!.append(nameEl, countEl);
step.append(prev, here, nextOne);
strip.replaceChildren(step);
for (const [b, by] of [[prev, -1], [nextOne, 1]] as const) {
  b.addEventListener('click', () => {
    const list = mates(S.d), to = list[list.indexOf(S.d) + by];
    if (to) open(to.id);
  });
}

/* lo del proyecto, arriba del inspector: cada parte se arma al abrirla */
const box = document.querySelector<HTMLElement>('[data-project-box]')!, boxName = box.querySelector<HTMLElement>('[data-project-name]')!;
const next = box.querySelector<HTMLDetailsElement>('[data-next]')!, route = box.querySelector<HTMLDetailsElement>('[data-route]')!;
const titles = box.querySelector<HTMLDetailsElement>('[data-title]')!, panel = box.querySelector<HTMLDetailsElement>('[data-people]')!;
/** Con qué pieza y cuántas se armó cada parte: si cambia, se vuelve a armar (lo escrito en una a medias no se pisa por otra cosa). */
const made = new WeakMap<HTMLElement, string>();
const keyOf = (list: Design[]) => `${S.d.id}|${list.map((d) => `${d.id}:${d.updated}`).join()}`;
function refill(part: HTMLDetailsElement, key: string, fill: () => void) {
  if (!part.open || part.hidden || made.get(part) === key) return;
  made.set(part, key);
  // se vuelve a armar: el foco sigue en la misma opción
  const was = document.activeElement instanceof HTMLInputElement && part.contains(document.activeElement) ? document.activeElement : undefined;
  fill();
  if (was && !was.isConnected) part.querySelector<HTMLInputElement>(`input[name="${CSS.escape(was.name)}"][value="${CSS.escape(was.value)}"]`)?.focus({ preventScroll: true });
}
for (const part of [next, route, titles, panel]) {
  part.addEventListener('toggle', () => {
    if (!part.open) return;
    made.delete(part);
    draw();
    // agregar: el cursor en el nombre, y los dibujos desde el principio (ahí están los lugares con dibujo propio)
    if (part === next) { molds.querySelector('div')!.scrollTop = 0; inputs()[0]?.focus({ preventScroll: true }); }
  });
}

let painted = '';

function draw() {
  const list = mates(S.d), serie = serieOf(S.d);
  strip.hidden = box.hidden = list.length < 2 && !serie;
  if (strip.hidden) return;
  const name = list[0].project?.name ?? 'Proyecto';
  strip.setAttribute('aria-label', `${name}: piezas`);
  boxName.textContent = name;
  next.hidden = !serie;
  route.hidden = !serie || !isRoute(serie);
  titles.hidden = samePlace(list, S.d).length < 2;
  panel.hidden = Boolean(serie) || projectById(list[0].project!.from ?? '')?.kind !== 'familia';
  if (serie) {
    next.querySelector('[data-next-title]')!.textContent = serie.serie.add;
    // agregar cambia solo con otra pieza abierta o una más en la colección: lo escrito no se borra mientras se escribe
    refill(next, `${S.d.id}|${list.length}`, () => fill(serie));
    refill(route, keyOf(list), fillRoute);
  }
  refill(titles, keyOf(list), fillTitles);
  refill(panel, `${S.d.id}|${list.length}`, fillPeople);

  const at = list.indexOf(S.d), label = labelOf(S.d);
  step.hidden = list.length < 2;
  nameEl.textContent = label;
  countEl.textContent = `${at + 1} de ${list.length}`;
  here.title = `${S.d.name} · ${areaOf(S.d.shape)?.product.label ?? shapeOf(S.d.shape).label}`;
  prev.disabled = at <= 0;
  nextOne.disabled = at >= list.length - 1;
  prev.setAttribute('aria-label', at > 0 ? `Pieza anterior: ${labelOf(list[at - 1])}` : 'Es la primera pieza');
  nextOne.setAttribute('aria-label', at < list.length - 1 ? `Pieza siguiente: ${labelOf(list[at + 1])}` : 'Es la última pieza');
  paintHere(S.d);
}
/** La miniatura de la pieza abierta; se vuelve a pintar cuando cambia o le llegan sus dibujos y letras. */
function paintHere(d: Design) {
  const key = `${d.id}:${d.updated}`;
  if (key === painted) return;
  painted = key;
  const put = (c: HTMLCanvasElement) => { if (painted === key) { c.className = surfaceClass(d.shape); pic.replaceChildren(c); } };
  put(thumb(d, 28));
  if (hasScene(d)) void productThumb(d, 32, () => painted === key, 'close').then(put).catch(() => {});
  else void Promise.all([ensurePhotos([d]), ensureFonts([d])]).then(() => put(thumb(d, 28)));
}
/** La colección a la que pertenece una pieza, si es de una. */
function serieOf(d: Design): SerieProject | undefined {
  const p = projectById(d.project?.from ?? '');
  return isSerie(p) ? p : undefined;
}
const labelOf = (d: Design) => { const p = serieOf(d); return p ? serieLabel(d, p.serie) : pieceLabel(d); };

/* ---------- el nombre de la ciudad ---------- */

const board = titles.querySelector<HTMLElement>('[data-title-board]')!;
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
  void Promise.all([ensurePhotos(list), ensureFonts(list)]).then(() => { if (titles.open) list.forEach((d, i) => cells[i].isConnected && cells[i].querySelector('canvas')!.replaceWith(faceThumb(d, 184))); });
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

const routeBoard = route.querySelector<HTMLElement>('[data-route-board] div')!, routeWays = route.querySelector<HTMLElement>('[data-route-ways]')!;
/** ¿Es una colección de tramos que se juntan? Lo dicen sus plantillas. */
const isRoute = (p: SerieProject) => p.serie.molds.some((m) => viasOf(templateById(m.template)).length);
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
  void Promise.all([ensurePhotos(list), ensureFonts(list)]).then(() => { if (route.open) list.forEach((d, i) => cells[i].isConnected && cells[i].querySelector('canvas')!.replaceWith(faceThumb(d, 184))); });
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
const names = panel.querySelector('textarea')!;
const drop = panel.querySelector<HTMLButtonElement>('[data-people-drop]')!;

function fillPeople() {
  names.value = '';
  drop.textContent = `Quitar a ${pieceLabel(S.d)}`;
  drop.hidden = mates(S.d).length < 3;
}
panel.querySelector('form')!.addEventListener('submit', (e) => {
  e.preventDefault();
  const list = names.value.split('\n').map((x) => x.trim().slice(0, 40)).filter(Boolean);
  if (!list.length) return names.focus();
  const now = mates(S.d), at = now.at(-1)!.project!.at + 1;
  const fresh = list.slice(0, Math.max(0, MAX - now.length)).map((name, i) => another(S.d, at + i, name));
  names.value = '';
  if (!fresh.length) return say(`Un proyecto lleva hasta ${MAX} piezas.`);
  addPieces(fresh);
});
drop.addEventListener('click', () => {
  const gone = S.d, list = mates(gone), i = list.indexOf(gone);
  open((list[i + 1] ?? list[i - 1]).id);
  void removeWithUndo([gone.id], `«${pieceLabel(gone)}»`);
});

/* ---------- la que sigue en una colección ---------- */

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

/** Abre la ficha de la pieza que sigue (desde la galería): a la vista y con el cursor en el nombre. */
export function openNext() {
  draw();
  if (next.hidden) return;
  next.open = true;
  draw();
  next.scrollIntoView({ block: 'start' });
  inputs()[0]?.focus({ preventScroll: true });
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
  const list = mates(S.d);
  paint(box, place.place!.map((x) => ({ id: x.template, make: () => nextPiece(list, p, templateById, x.template) })));
}

/*
 * Las miniaturas de los modelos: armar cada pieza y dibujarla cuesta, y una colección trae decenas (39 en el Perú). Se
 * piden todas, pero se pintan de a pocas por cuadro, en el orden en que se ven, para que la ficha abra al instante. Por
 * casilla manda el último pedido (escribir otro nombre deja atrás el anterior); al llegar sus letras y fotos, se repinta.
 */
const pending = new Map<Element, () => Design>();
const shownIn = new WeakMap<Element, Design>();
let pumping = false;
function put(el: Element, d: Design) {
  const pic = thumb(d, 88);
  pic.className = surfaceClass(d.shape);
  el.replaceChildren(pic);
  shownIn.set(el, d);
}
function pump() {
  pumping = false;
  const end = performance.now() + 8, done: [Element, Design][] = [];
  for (const [el, make] of pending) {
    pending.delete(el);
    if (!el.isConnected || !next.open) continue;
    const d = make();
    put(el, d);
    done.push([el, d]);
    if (performance.now() > end) break;
  }
  if (done.length) {
    const list = done.map(([, d]) => d);
    void Promise.all([ensurePhotos(list), loadFonts(list)]).then(([, more]) => {
      for (const [el, d] of done) if (el.isConnected && shownIn.get(el) === d && !pending.has(el) && (more || d.layers.some((l) => l.type === 'image'))) put(el, d);
    });
  }
  if (pending.size) { pumping = true; requestAnimationFrame(pump); }
}
function paint(box: HTMLElement, list: { id: string; make: () => Design }[]) {
  for (const { id, make } of list) {
    const el = box.querySelector(`[data-mold="${CSS.escape(id)}"]`);
    if (el) pending.set(el, make);
  }
  if (!pumping) pump();
}
/** Cada modelo como va a quedar, con lo que se va escribiendo o el ejemplo. Los lugares no cambian: se dibujan una vez. */
function preview(p: SerieProject, all = false) {
  const list = mates(S.d), now = written(), how = way();
  const shownAs = Object.fromEntries(p.serie.ask.map((a) => [a.layer, now[a.layer] || a.hint]));
  paint(molds, p.serie.molds.filter((m) => all || !m.place).map((m) => ({ id: m.template, make: () => nextPiece(list, p, templateById, m.template, shownAs, how) })));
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
  wait = window.setTimeout(() => { if (p && next.open) preview(p); }, 160);
});
const full = (list: Design[], more: number) => {
  if (list.length + more <= SERIE_MAX) return false;
  say(`Una colección lleva hasta ${SERIE_MAX} piezas.`);
  return true;
};
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const p = serieOf(S.d), list = mates(S.d), asked = pairs.querySelector<HTMLInputElement>('input:checked')?.value;
  const pair = p && asked ? pairsOf(p.serie, chosen()).find((x) => x.template === asked) : undefined;
  if (!p || full(list, pair ? (pair.plus ? 3 : 2) : 1)) return;
  const d = nextPiece(list, p, templateById, chosen(), written(), way());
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
  addPieces(pairPieces(list, p, templateById, foto, S.d));
});
dropOne.addEventListener('click', () => {
  const gone = S.d, list = mates(gone), i = list.indexOf(gone), name = labelOf(gone);
  open((list[i + 1] ?? list[i - 1]).id);
  void removeWithUndo([gone.id], `«${name}»`);
});
