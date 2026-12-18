// Panel «Plantillas»: las del producto abierto en estantes (lo que se viene, para quién, de dónde), con buscador, y las guardadas por la persona.
// Son cientos: al entrar se ve el índice, no la lista. El orden y la búsqueda viven en `lib/botones/estantes`.
import { SHAPES, type ShapeId } from '../../lib/botones/config';
import { ABROAD, KINDS, OTHERS, PLACES, dichoDe, nextShelf, placeOf, search, shelvesOf, themesOf, type Dicho, type Kind, type Shelf } from '../../lib/botones/estantes';
import type { Design } from '../../lib/botones/model';
import { TEMPLATES, fitsIn, fitsLabel, fitsOf, fromTemplate, isAreaTemplate, type AnyTemplate } from '../../lib/botones/templates';
import { stickerSize } from '../../lib/botones/templates/engine';
import { isSticker } from '../../lib/botones/pieza';
import { areaIn, areaOf, extent, isButton, shapeOf, type SurfaceId } from '../../lib/productos/superficies';
import { pedidos } from '../../lib/proyectos/ajustes';
import { homeOf, openPiece } from '../../lib/proyectos/proyecto';
import { waitLabel } from '../../lib/proyectos/fechas';
import { ALL, card, chipRow } from './cards';
import { S, addDesign, ensurePhoto, removeWithUndo, say, templates, toast } from './state';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...kids: (Node | string)[]) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
};

/* ---------- qué se está mirando ---------- */

/** Dónde está la persona: el índice (sin nada), un estante, una ciudad dentro de los lugares o un estilo. */
interface Spot { shelf?: string; place?: string; style?: string }
let spot: Spot = {};
let kind: Kind | typeof ALL = ALL;
let query = '';
/** También las que no caben en la medida abierta. */
let showAll = false;

/** Las del producto abierto: el creador de polos solo ve polos. Las de botón salen también donde se puedan hacer (un sticker). */
const sameKind = (t: AnyTemplate) => {
  const product = areaOf(S.d.shape)?.product.id;
  return isAreaTemplate(t) ? t.product === product : !product || fitsIn(t, S.d.shape);
};
const here = () => {
  const list = TEMPLATES.filter((t) => sameKind(t) && !('dentro' in t && t.dentro));
  // primero las pensadas para este producto
  return isButton(S.d.shape) ? list : [...list.filter(isAreaTemplate), ...list.filter((t) => !isAreaTemplate(t))];
};
/** Con pocas se ven todas de un vistazo: un índice estorba. */
const FEW = 24;
/** Cuántas asoman de cada fiesta que se viene, y cuántas fiestas. */
const PEEK = 4, COMING = 2;

/* ---------- lo que dice cada plantilla ---------- */

// Armar cientos toma segundos: se hace de a pocas, en los ratos libres. Mientras tanto se busca por nombre y ocasión.
const dichos = new Map<string, Dicho>();
const pending = new Set<AnyTemplate>();
let reading = 0;
const read = (t: AnyTemplate) => {
  if (!dichos.has(t.id)) dichos.set(t.id, dichoDe(fromTemplate(t, homeOf(t)).layers));
  pending.delete(t);
};
const idle = (f: (left: () => number) => void) =>
  'requestIdleCallback' in window ? requestIdleCallback((d) => f(() => d.timeRemaining()), { timeout: 400 }) : setTimeout(() => { const end = performance.now() + 8; f(() => end - performance.now()); }, 30);
function readAll(list: AnyTemplate[]) {
  for (const t of list) if (!dichos.has(t.id)) pending.add(t);
  if (reading || !pending.size) return;
  const step = (left: () => number) => {
    do { const [t] = pending; if (!t) break; read(t); } while (left() > 4);
    if (pending.size) { reading = idle(step) as number; return; }
    reading = 0;
    if (query || kind !== ALL) drawTemplates();
  };
  reading = idle(step) as number;
}

/** Dónde abrir una plantilla que no cabe aquí: su zona en esta misma talla, o la forma de medida más parecida. */
function bestSurface(t: AnyTemplate): SurfaceId {
  if (isAreaTemplate(t)) return areaIn(t.product, areaOf(S.d.shape)?.size.id, t.zone);
  const now = shapeOf(S.d.shape);
  const cost = (x: ShapeId) => Math.abs(SHAPES[x].face - now.face) + (SHAPES[x].family === now.family ? 0 : 100);
  return fitsOf(t).filter((x): x is ShapeId => isButton(x)).sort((a, b) => cost(a) - cost(b))[0];
}

/** Por qué no sale en la forma actual, en corto (marca) y en largo (aviso al abrirla en otra). */
function whyNot(t: AnyTemplate) {
  if (isAreaTemplate(t)) return { tag: fitsLabel(t), long: `es para ${fitsLabel(t).toLowerCase()}` };
  const sh = shapeOf(S.d.shape);
  if (t.fits) { const where = fitsLabel(t); const tag = where.startsWith('Solo') ? where : `Solo ${where}`; return { tag, long: `es para ${tag.replace(/^Solo /, '').toLowerCase()}` }; }
  if (sh.heart) return { tag: 'Sin versión corazón', long: 'no tiene versión corazón' };
  return { tag: `Letra chica en ${sh.mm}`, long: `en ${sh.mm} la letra no se leería` };
}

/** Cómo se llama lo que se está diseñando: «circular 58 mm», «polo, espalda». */
function hereName() {
  const area = areaOf(S.d.shape), sh = shapeOf(S.d.shape);
  return area ? area.product.label.toLowerCase() : `${sh.label.toLowerCase()} ${sh.mm}`;
}

/** Cuántas caben y, si faltan, el interruptor para ver las demás. */
function drawHead(fitting: number, rest: number) {
  const head = $('[data-templates-fit]');
  const text = pending.size && (query || kind !== ALL) ? 'Buscando también en los textos…' : `${fitting} para ${hereName()}.`;
  head.replaceChildren(el('span', { textContent: text }));
  if (!rest) return;
  const b = el('button', { type: 'button', className: 'enlace', textContent: showAll ? 'Ocultar las de otras medidas' : `Ver ${rest} de otras medidas` });
  b.addEventListener('click', () => { showAll = !showAll; drawTemplates(); $<HTMLButtonElement>('[data-templates-fit] button')?.focus(); });
  head.append(' ', b);
}

/** La medida abierta o, si es un sticker donde la letra de esta no se leería, la siguiente en que sí. */
function legible(t: AnyTemplate): SurfaceId {
  const now = S.d.shape;
  if (!isSticker(now) || isAreaTemplate(t)) return now;
  const best = stickerSize(t);
  return best !== areaIn('sticker', 'm') && Math.max(...extent(shapeOf(best))) > Math.max(...extent(shapeOf(now))) ? best : now;
}

function templateCard(t: AnyTemplate) {
  const fits = fitsIn(t, S.d.shape), at = fits ? legible(t) : bestSurface(t);
  const why = fits ? null : whyNot(t), sh = shapeOf(at);
  // si cabe aquí no hay nada que avisar
  const tag = why?.tag ?? '';
  // si se configura y se buscó «lluvia» o «puna», sale así
  const make = () => ('ajustes' in t && t.ajustes && query ? openPiece(t, { on: at, ajustes: pedidos(t.ajustes, query) }) : fromTemplate(t, at));
  return card({ shape: at, make }, t.name, () => {
    void useTemplate(make());
    if (fits && at !== S.d.shape) toast(`«${t.name}» se abrió en ${areaOf(at)!.size.label}, para que la letra se lea.`);
    if (why) toast(`«${t.name}» ${why.long}: se abrió en ${isAreaTemplate(t) ? sh.size.toLowerCase() : `${sh.label.toLowerCase()} ${sh.mm}`}.`);
  }, tag, !fits && isButton(at));
}

const gridOf = (cards: HTMLElement[], className = 'tarjetas') => {
  const grid = el('ul', { className }, ...cards);
  grid.setAttribute('role', 'list');
  return grid;
};

/* ---------- moverse ---------- */

/** Lo que se desliza: el panel en la computadora, la página en el teléfono. */
const scroller = () => { const p = $('.panel'); return p.scrollHeight > p.clientHeight + 1 && getComputedStyle(p).overflowY !== 'visible' ? p : document.scrollingElement!; };
/** Por dónde iba en cada nivel: volver deja donde estaba. */
const trail: { spot: Spot; top: number; from: string }[] = [];
function enter(to: Spot, from: string) {
  const s = scroller();
  trail.push({ spot, top: s.scrollTop, from });
  spot = to;
  drawTemplates();
  const top = $('[data-panel="plantillas"]').getBoundingClientRect().top - (s === document.scrollingElement ? $('.riel').getBoundingClientRect().bottom : s.getBoundingClientRect().top);
  if (top < 0) s.scrollTop += top;
  $<HTMLButtonElement>('[data-template-back]')?.focus({ preventScroll: true });
}
function leave() {
  const last = trail.pop();
  spot = last?.spot ?? {};
  drawTemplates();
  if (!last) return;
  scroller().scrollTop = last.top;
  document.querySelector<HTMLElement>(`[data-ir="${CSS.escape(last.from)}"]`)?.focus({ preventScroll: true });
}

/** Una puerta a un estante: cómo se ve lo de adentro, su nombre y cuántas hay. */
function door(name: string, list: AnyTemplate[], to: Spot, hint = '') {
  const t = list.find((x) => fitsIn(x, S.d.shape)) ?? list[0], at = fitsIn(t, S.d.shape) ? S.d.shape : bestSurface(t);
  const li = card({ shape: at, make: () => fromTemplate(t, at) }, name, () => enter(to, name));
  li.classList.add('puerta');
  const b = li.querySelector('button')!;
  b.dataset.ir = name;
  b.setAttribute('aria-label', `${name}, ${list.length} ${list.length === 1 ? 'plantilla' : 'plantillas'}${hint ? `, ${hint}` : ''}`);
  b.append(el('small', { className: 'tarjeta-marca', textContent: hint ? `${list.length} · ${hint}` : String(list.length) }));
  return li;
}

/** Una fiesta que se viene: unas cuantas a la vista y la puerta a las demás. */
function coming(s: Shelf<AnyTemplate>) {
  const all = el('button', { type: 'button', className: 'ver-todo', textContent: `Ver las ${s.list.length}` });
  all.dataset.ir = s.name;
  all.setAttribute('aria-label', `Ver las ${s.list.length} de ${s.name}`);
  all.addEventListener('click', () => enter({ shelf: s.name }, s.name));
  const head = el('div', { className: 'seccion-cabeza' }, el('h3', {}, s.name, ' ', el('span', { className: 'cuando', textContent: waitLabel(s.days!) })));
  if (s.list.length > PEEK) head.append(all);
  return el('section', { className: 'estante' }, head, gridOf(s.list.slice(0, PEEK).map(templateCard)));
}

function drawIndex(list: AnyTemplate[]) {
  const out: HTMLElement[] = [], today = new Date();
  for (const theme of themesOf(list, today)) {
    const dated = theme.name === 'Fechas', open = dated ? theme.shelves.slice(0, COMING) : [];
    out.push(...open.map(coming));
    const rest = theme.shelves.slice(open.length);
    if (rest.length) out.push(el('section', { className: 'estante' }, el('h3', { textContent: dated ? 'Más adelante' : theme.name }),
      gridOf(rest.map((s) => door(s.name, s.list, { shelf: s.name }, dated ? waitLabel(s.days!) : '')), 'tarjetas puertas')));
  }
  const styles = [...new Set(list.map((t) => t.style))].filter((s) => s !== 'Lugares').sort((a, b) => a.localeCompare(b, 'es'));
  if (styles.length > 1) out.push(el('section', { className: 'estante' }, el('h3', { textContent: 'Por estilo' }), el('div', { className: 'estilos' }, ...styles.map((s) => {
    const b = el('button', { type: 'button', textContent: s });
    b.dataset.ir = s;
    b.addEventListener('click', () => enter({ style: s }, s));
    return b;
  }))));
  return out;
}

/** Cada ciudad tiene una decena de piezas: primero se elige la ciudad. */
function drawPlaces(list: AnyTemplate[], shelf: string) {
  const cities = Map.groupBy(list, (t) => placeOf(t) ?? OTHERS);
  const loose = cities.get(OTHERS) ?? [];
  cities.delete(OTHERS);
  const doors = [...cities].sort(([a], [b]) => a.localeCompare(b, 'es')).map(([name, own]) => door(name, own, { shelf, place: name }));
  return [gridOf(doors, 'tarjetas puertas'), ...(loose.length ? [gridOf(loose.map(templateCard))] : [])];
}

/* ---------- dibujar ---------- */

const inSpot = (t: AnyTemplate) => (!spot.shelf || shelvesOf(t).includes(spot.shelf)) && (!spot.place || placeOf(t) === spot.place) && (!spot.style || t.style === spot.style);
const ofKind = (t: AnyTemplate) => kind === ALL || dichos.get(t.id)?.kind === kind;

/** Lo que decide qué tarjetas hay: si no cambió (se guardó algo, se volvió al panel), no se rehacen. */
const shelfNow = () => [S.d.shape, spot.shelf, spot.place, spot.style, kind, showAll, query].join('|');
let shown = '';
/** Al día sin rehacer lo que ya está. */
export function refreshTemplates() {
  if (shelfNow() !== shown) drawTemplates();
  else drawOwn();
}

function drawWhere() {
  const name = spot.place ?? spot.shelf ?? spot.style, box = $('[data-template-where]');
  box.hidden = !name || !!query;
  if (!name) return;
  const days = spot.shelf && !spot.place ? nextShelf(spot.shelf, new Date())?.days : undefined;
  const back = el('button', { type: 'button', className: 'volver-a' });
  back.dataset.templateBack = '';
  back.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 4-6 6 6 6"/></svg>';
  back.append(spot.place ? 'Todas las ciudades' : 'Todas las ocasiones');
  back.addEventListener('click', leave);
  box.replaceChildren(back, el('h3', {}, name, ...(days === undefined ? [] : [' ', el('span', { className: 'cuando', textContent: waitLabel(days) })])));
}

function drawTemplates() {
  const list = here();
  readAll(list);
  const base = query ? search(list, query, dichos) : list.filter(inSpot);
  const pool = base.filter(ofKind), fits = pool.filter((t) => fitsIn(t, S.d.shape));
  // de un producto se ven todas, con la zona abierta primero: la espalda de un polo también es un polo
  const fitting = isButton(S.d.shape) ? fits : [...fits, ...pool.filter((t) => !fits.includes(t))], see = showAll ? pool : fitting;
  drawWhere();
  drawHead(fitting.length, pool.length - fitting.length);
  $('[data-template-kinds]').replaceChildren(chipRow({
    label: 'Qué trae', scope: 'plantillas', values: Object.values(KINDS), current: kind === ALL ? ALL : KINDS[kind],
    pick: (v) => { kind = (Object.keys(KINDS) as Kind[]).find((k) => KINDS[k] === v) ?? ALL; drawTemplates(); },
  }));
  const groups = $('[data-templates]'), index = !query && !spot.shelf && !spot.style && see.length > FEW;
  if (!see.length) groups.replaceChildren(el('p', { className: 'nota', textContent: pool.length ? `Nada así para ${hereName()}.` : pending.size ? 'Buscando…' : query ? 'Nada con esa búsqueda. Prueba con otra palabra: para quién es, qué se celebra o lo que dice.' : 'Nada aquí con ese filtro. Elige «Todas».' }));
  else if (index) groups.replaceChildren(...drawIndex(see));
  else if (!query && (spot.shelf === PLACES || spot.shelf === ABROAD) && !spot.place) groups.replaceChildren(...drawPlaces(see, spot.shelf));
  else groups.replaceChildren(gridOf(see.map(templateCard)));
  $('[data-own-box]').hidden = !!query || !!spot.shelf || !!spot.style;
  shown = shelfNow();
  drawOwn();
}

let typed = 0;
$<HTMLInputElement>('[data-template-search]').addEventListener('input', (e) => {
  query = (e.target as HTMLInputElement).value.trim();
  clearTimeout(typed);
  typed = window.setTimeout(drawTemplates, 120);
});

/** «Ver en grande»: el panel se ensancha sobre el lienzo para comparar muchas a la vez. */
const wide = $<HTMLButtonElement>('[data-template-wide]');
function setWide(on: boolean) {
  $('.panel').classList.toggle('ancho', on);
  wide.setAttribute('aria-pressed', String(on));
  wide.querySelector('span')!.textContent = on ? 'Ver angosto' : 'Ver en grande';
}
wide.addEventListener('click', () => setWide(wide.getAttribute('aria-pressed') !== 'true'));

/** Las guardadas con «Guardar como plantilla», también solo las del producto abierto. */
function drawOwn() {
  const mine = templates().filter((t) => areaOf(t.shape)?.product === areaOf(S.d.shape)?.product);
  // las propias van primero; sin ninguna, al final se cuenta cómo guardarlas
  $('[data-own-box]').classList.toggle('primero', mine.length > 0);
  $('[data-own-empty]').hidden = mine.length > 0;
  $('[data-own-templates]').replaceChildren(...mine.map((t) => {
    const c = card(t, t.name, () => useTemplate(fromTemplate(t, t.shape)));
    const del = Object.assign(document.createElement('button'), {
      type: 'button', className: 'tarjeta-quitar', title: 'Borrar plantilla',
      innerHTML: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"/></svg>',
    });
    del.setAttribute('aria-label', `Borrar la plantilla ${t.name}`);
    del.addEventListener('click', (e) => {
      e.stopPropagation();
      void removeWithUndo([t.id], `Plantilla «${t.name}»`);
    });
    c.append(del);
    return c;
  }));
}

/** Una plantilla se abre como borrador: llega a «Mis diseños» recién con el primer cambio. */
async function useTemplate(d: Design) {
  setWide(false);
  await addDesign(d, true, true);
  await Promise.all(d.layers.map((l) => (l.type === 'image' ? ensurePhoto(l.photo) : null)));
  say(`«${d.name}» abierto. Se guarda en Mis diseños cuando le cambies algo.`);
}
