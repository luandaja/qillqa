// Galería de proyectos: una ocasión a la vez (o todo, o lo que se busca), con su proyecto principal en el tapete.
import { fromTemplate, isAreaTemplate, stickerSize } from '../../lib/botones/templates/engine';
import type { Design } from '../../lib/botones/model';
import { hasScene, type Crop } from '../../lib/mockups/producto';
import { surfaceClass } from '../../lib/productos/superficies';
import { byDate, dayLabel, leftLabel, longLabel, nextOf, soonLabel } from '../../lib/proyectos/fechas';
import { SOON } from '../../lib/proyectos/secciones';
import { homeOf, openPiece, openProject, projectById, templateById, viaDe, viasDe } from '../../lib/proyectos';
import { armado } from '../../lib/proyectos/armado';
import { RECTA, plano } from '../../lib/proyectos/vias';
import { palabras } from '../../lib/proyectos/ajustes';
import { plain } from '../../lib/texto';
import { ensureFonts, ensurePhotos, rasterAssets } from '../botones/state';
import { faceThumb, productThumb } from '../botones/thumbs';
import { resume } from './sigue';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const main = $('[data-gallery]'), stage = $('[data-stage]'), search = $<HTMLInputElement>('[data-search]');

/* ---------- calendario ---------- */

const today = new Date();
// lo publicado puede tener semanas: se reordena por fecha y las primeras pasan a «Se viene»
let shelves = $$('[data-shelf]');
const sorted = byDate(shelves, (x) => x.dataset.shelf!, today);
if (sorted.some((x, i) => x !== shelves[i])) { shelves = sorted; for (const x of sorted) $('[data-empty]').before(x); }
const soon = $('[data-soon]'), year = $('[data-year]'), unfold = $('[data-year-toggle]');
const dated = sorted.filter((x) => nextOf(x.dataset.shelf!, today)).map((x) => $(`[data-go="${x.dataset.id}"]`).closest('li')!);
soon.append(...dated.slice(0, SOON));
year.append(...dated.slice(SOON));
for (const el of $$('[data-when]')) {
  const next = nextOf(el.dataset.when!, today)!;
  el.textContent = soon.contains(el) ? soonLabel(next) : dayLabel(next.date);
}
/** «Todo el año» queda plegado; se abre al tocarlo o si lo elegido está adentro. */
function fold(open: boolean) {
  year.hidden = !open;
  unfold.setAttribute('aria-expanded', String(open));
}
unfold.addEventListener('click', () => fold(Boolean(year.hidden)));

/* ---------- miniaturas ---------- */

rasterAssets(420);

async function picture(d: Design, px: number, crop?: Crop): Promise<HTMLCanvasElement> {
  await Promise.all([ensurePhotos([d]), ensureFonts([d])]);
  const worn = hasScene(d) && (await productThumb(d, px, undefined, crop).catch(() => undefined));
  const c = worn || faceThumb(d, Math.round(px * Math.min(2, devicePixelRatio)));
  c.className = worn ? `puesto ${d.shape.split(':')[0]}` : surfaceClass(d.shape);
  return c;
}
/** Las primeras cuatro; las de un cuadro, todas, que así se ve armado, y de una ruta, ocho: la ida y la vuelta. */
const piecesOf = (id: string) => { const p = projectById(id)!, all = openProject(p, templateById); return p.cuadro ? all : all.slice(0, isBent(all) ? 8 : 4); };
const isBent = (list: Design[]) => list.some((d) => viaDe(d) !== RECTA);
/** Una ruta que dobla se arma en su sitio, no en fila. */
function lay(box: HTMLElement, list: Design[], cells: HTMLElement[]) {
  const bent = isBent(list);
  box.toggleAttribute('data-ruta', bent);
  if (!bent) return;
  const { casillas, columnas } = armado(list) ?? plano(viasDe(list));
  box.style.setProperty('--n', String(columnas));
  cells.forEach((c, i) => { c.style.gridArea = `${casillas[i].y + 1} / ${casillas[i].x + 1}`; });
}
/** Con el filtro de stickers, una plantilla de botón se ve y se abre como sticker. */
const single = (id: string) => { const t = templateById(id)!; return openPiece(t, { on: only === 'sticker' && !isAreaTemplate(t) ? stickerSize(t) : homeOf(t) }); };

async function paint(el: HTMLElement) {
  const { project, template, kind } = el.dataset;
  // en un grupo todos llevan lo mismo: se muestra de cerca lo que cambia. En un set, qué productos trae
  if (project) {
    const list = piecesOf(project), cells = await Promise.all(list.map((d) => picture(d, 220, kind === 'familia' ? 'tight' : undefined)));
    lay(el, list, cells);
    el.replaceChildren(...cells);
  }
  else if (template) {
    const was = only === 'sticker', c = await picture(single(template), 260);
    // mientras se pintaba cambió el filtro: la que vale viene en camino
    if (was === (only === 'sticker')) el.replaceChildren(c);
  }
}
const seen = new IntersectionObserver((hits) => {
  for (const { isIntersecting, target } of hits) {
    if (!isIntersecting) continue;
    seen.unobserve(target);
    void paint(target as HTMLElement);
  }
}, { rootMargin: '400px 0px' });
$$('[data-project], [data-template]').forEach((el) => seen.observe(el));

/* ---------- qué se muestra ---------- */

const ALL = 'todo';
let at = '', only = '', words: string[] = [];
const items = $$('[data-item]');

/** Todo lo que dice un proyecto o plantilla, también lo escrito en el diseño. Se arma con la primera búsqueda. */
let index: Map<HTMLElement, string> | undefined;
const indexed = () => (index ??= new Map(items.map((li) => {
  const art = $('[data-project], [data-template]', li), shelf = li.closest<HTMLElement>('[data-shelf]')!.dataset.shelf;
  const pieces = art.dataset.project ? projectById(art.dataset.project)!.pieces : [], ids = art.dataset.template ? [art.dataset.template] : pieces.map((p) => p.template);
  const written = [...new Set(ids)].flatMap((id) => { const t = templateById(id)!; return fromTemplate(t, homeOf(t)).layers.map((l) => (l.type === 'text' ? l.text : l.vivo?.tipo === 'letra' && l.vivo.primera ? l.vivo.text : '')); });
  // los lugares y nombres que el proyecto le pone a cada pieza, y lo que se puede elegir en una plantilla que se configura
  const own = pieces.flatMap((p) => [p.label ?? '', ...Object.values(p.texts ?? {})]);
  const choices = [...new Set(ids)].flatMap((id) => { const t = templateById(id)!; return !isAreaTemplate(t) && t.ajustes ? [palabras(t.ajustes)] : []; });
  return [li, plain([li.textContent, shelf, li.dataset.makes, ...written, ...own, ...choices].join(' '))];
})));

const fits = (li: HTMLElement, what: string) => !what || li.dataset.set === what || li.dataset.makes!.split(' ').includes(what);
const said = (li: HTMLElement) => words.every((w) => indexed().get(li)!.includes(w));

/** Las que salen como botón y también como sticker: con ese filtro van después de las propias, que se recortan por su dibujo. */
const both = new Set(items.filter((li) => li.dataset.item === 'plantilla' && li.dataset.makes!.includes(' ')));
const ownFirst = (a: HTMLElement, b: HTMLElement) => Number(both.has(a)) - Number(both.has(b));
let asStickers = false;
function dress() {
  const on = only === 'sticker';
  if (on === asStickers) return;
  asStickers = on;
  for (const ul of $$('.sueltas')) {
    const list = items.filter((li) => li.parentElement === ul);
    ul.append(...(on ? list.sort(ownFirst) : list));
  }
  for (const li of both) {
    const a = $<HTMLAnchorElement>('a', li), art = $('[data-template]', li), [plainHref] = a.href.split('&medida=');
    a.href = on ? `${plainHref}&medida=sticker` : plainHref;
    seen.unobserve(art);
    seen.observe(art);
  }
}
const labelOf = (what: string) => $(`[data-filter] input[value="${what}"]`).parentElement!.textContent!.trim().toLowerCase();

let painting = 0;
/** El tapete: el primer proyecto de la ocasión; si no hay, tres plantillas. Devuelve lo que ya no hace falta repetir abajo. */
function setStage(shelf: HTMLElement, shown: HTMLElement[]): HTMLElement[] {
  const next = nextOf(shelf.dataset.shelf!, today), star = shown.find((li) => li.dataset.item === 'proyecto');
  const cast = star ? [star] : shown.slice(0, 3);
  $('[data-stage-title]').textContent = shelf.dataset.shelf!;
  $('[data-stage-date]').replaceChildren(...(next ? [longLabel(next.date), leftLabel(next.days)] : ['En cualquier fecha']).map((textContent) => Object.assign(document.createElement('span'), { textContent })));
  $('[data-stage-text]').hidden = !star;
  if (star) {
    $('[data-stage-name]').textContent = $('b', star).textContent;
    $('[data-stage-about]').textContent = $('.conjunto-sobre', star).textContent;
    const open = $<HTMLAnchorElement>('[data-stage-open]');
    // una colección empezada sigue desde donde quedó
    open.href = star.dataset.more ?? $('a', star).getAttribute('href')!;
    open.textContent = star.dataset.more ? `Agregar ${star.dataset.add!.toLowerCase()}` : star.dataset.add && star.dataset.whole === undefined ? 'Empezar la colección' : `Abrir las ${star.dataset.size} piezas`;
  }
  const others = star ? $$('.conjunto-otras a', star) : [], links = $('[data-stage-other]');
  links.hidden = !others.length;
  links.replaceChildren(...others.map((a) => a.cloneNode(true)));
  const turn = ++painting, pieces = $('[data-stage-pieces]');
  pieces.replaceChildren();
  void Promise.all(cast.flatMap((li) => {
    const art = $('[data-project], [data-template]', li), href = $('a', li).getAttribute('href')!, name = $('b', li).textContent!;
    const designs = art.dataset.project ? piecesOf(art.dataset.project) : [single(art.dataset.template!)];
    return designs.map(async (d) => ({ d, c: await picture(d, 420), href, name }));
  })).then((all) => {
    if (turn !== painting) return; // ya se eligió otra ocasión
    pieces.dataset.n = String(all.length);
    pieces.toggleAttribute('data-flush', Boolean(star && $('[data-flush]', star)));
    const cuadro = star?.querySelector<HTMLElement>('[data-cuadro]')?.dataset.cuadro;
    pieces.toggleAttribute('data-cuadro', Boolean(cuadro));
    if (cuadro) pieces.style.setProperty('--n', cuadro);
    pieces.replaceChildren(...all.map(({ c, href, name }, i) => {
      const a = Object.assign(document.createElement('a'), { href });
      a.style.setProperty('--i', String(i));
      // el enlace del proyecto ya está al lado, con su nombre
      if (star) { a.tabIndex = -1; a.ariaHidden = 'true'; } else a.ariaLabel = name;
      a.append(c);
      return a;
    }));
    lay(pieces, star ? all.map((x) => x.d) : [], [...pieces.children] as HTMLElement[]);
  });
  return star ? [star] : [];
}

function show() {
  const searching = words.length > 0, whole = searching || at === ALL, here = shelves.find((x) => x.dataset.id === at);
  // lo que está de visita en otra ocasión (`also`) sale solo ahí: buscando o con «Ver todo», una vez
  const pool = whole ? items.filter((li) => li.dataset.guest === undefined && (!searching || said(li))) : items.filter((li) => here!.contains(li));
  dress();
  const shown = pool.filter((li) => fits(li, only));
  if (asStickers) shown.sort(ownFirst);
  main.dataset.mode = searching ? 'busca' : whole ? 'todo' : 'ocasion';
  stage.hidden = whole;
  const onStage = whole ? [] : setStage(here!, shown.length ? shown : pool);
  const visible = new Set(shown.filter((li) => !onStage.includes(li)));
  for (const li of items) li.hidden = !visible.has(li);
  for (const x of shelves) x.hidden = !$$('[data-item]', x).some((li) => visible.has(li));
  for (const ul of $$('.conjuntos, .sueltas')) ul.hidden = ![...ul.children].some((li) => visible.has(li as HTMLElement));
  for (const a of $$('[data-go]')) if (!searching && a.dataset.go === at) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  for (const input of $$<HTMLInputElement>('[data-filter] input')) input.disabled = !input.checked && !pool.some((li) => fits(li, input.value));

  $('[data-count]').textContent = !whole ? '' : searching ? (shown.length === 1 ? '1 resultado' : `${shown.length} resultados`) : `${shown.length} proyectos y plantillas`;
  $('[data-empty]').hidden = shown.length > 0;
  if (!shown.length) {
    const what = only && labelOf(only), query = search.value.trim();
    $('[data-empty-text]').textContent = searching
      ? `No hay ${what || 'nada'} con «${query}». Prueba con la ocasión, el producto o una palabra del diseño.`
      : `Todavía no hay ${what} para ${here!.dataset.shelf}.`;
    $('[data-clear]').textContent = only ? `Quitar «${what}»` : 'Borrar la búsqueda';
  }
}

/** La ocasión viene en la dirección: así «atrás» vuelve a ella y el enlace se puede guardar. */
function fromAddress() {
  const id = decodeURIComponent(location.hash.slice(1));
  return id === ALL || shelves.some((x) => x.dataset.id === id) ? id : shelves[0].dataset.id!;
}
/** Deja a la vista la ocasión elegida. En el teléfono la agenda es una fila que tapa arriba: devuelve su alto. */
function reveal() {
  const link = $(`[data-go="${at}"]`);
  if (year.contains(link)) fold(true);
  const list = $('[data-agenda]'), row = link.getBoundingClientRect(), box = list.getBoundingClientRect();
  if (list.scrollWidth > list.clientWidth) { list.scrollBy({ left: row.left - box.left - 16 }); return list.offsetHeight; }
  if (row.top < box.top || row.bottom > box.bottom) list.scrollBy({ top: row.top - box.top - box.height / 2 });
  return 0;
}
function go() {
  at = fromAddress();
  words = []; search.value = '';
  show();
  const bar = reveal();
  const top = $('[data-table]').getBoundingClientRect().top + scrollY - (bar ? bar + 8 : 16);
  if (scrollY > top) scrollTo({ top });
}

addEventListener('hashchange', go);
$('[data-filter]').addEventListener('change', (e) => { only = (e.target as HTMLInputElement).value; show(); });
search.addEventListener('input', () => { words = plain(search.value).split(/\s+/).filter(Boolean); show(); });
$('[data-clear]').addEventListener('click', () => {
  if (only) { only = ''; $<HTMLInputElement>('[data-filter] input[value=""]').checked = true; } else { search.value = ''; words = []; search.focus(); }
  show();
});

// al volver atrás el navegador recuerda el filtro y lo escrito
only = $<HTMLInputElement>('[data-filter] input:checked')?.value ?? '';
words = plain(search.value).split(/\s+/).filter(Boolean);
at = fromAddress();
show();
reveal();
void resume($('[data-resume]'), $('[data-series]'), items).then((series) => { if (series) show(); reveal(); });
