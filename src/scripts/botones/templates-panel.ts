// Panel «Plantillas»: solo las del producto abierto, por ocasión y estilo, más las guardadas por la persona.
import { SHAPES, type ShapeId } from '../../lib/botones/config';
import type { Design } from '../../lib/botones/model';
import { TEMPLATES, fitsIn, fitsLabel, fitsOf, fromTemplate, isAreaTemplate, type AnyTemplate } from '../../lib/botones/templates';
import { areaIn, areaOf, isButton, shapeOf, type SurfaceId } from '../../lib/productos/superficies';
import { byDate } from '../../lib/proyectos/fechas';
import { plain } from '../../lib/texto';
import { ALL, card, chipRow } from './cards';
import { S, addDesign, ensurePhoto, removeWithUndo, say, templates, toast } from './state';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;

// estilos en el orden en que aparecen los sets; «Todas» muestra cada estilo con su título
const STYLES = [...new Set(TEMPLATES.map((t) => t.style))];
/** Los sets celebran juntas dos fiestas del 31 de octubre; aquí cada una tiene su filtro y la plantilla sale en ambos. */
const occasionsOf = (t: AnyTemplate): string[] => (t.occasion === 'Halloween y Canción Criolla' ? ['Halloween', 'Canción Criolla'] : t.occasion ? [t.occasion] : []);
const inOccasion = (t: AnyTemplate) => occasion === ALL || occasionsOf(t).includes(occasion);
/** Primero la fecha que viene antes, como en Proyectos. */
const OCCASIONS = byDate([...new Set(TEMPLATES.flatMap(occasionsOf))], (o) => o, new Date());
let style = ALL;
let occasion = ALL;
let query: string[] = [];
const found = (t: AnyTemplate) => { const text = plain([t.name, t.style, t.occasion ?? ''].join(' ')); return query.every((w) => text.includes(w)); };
let typed = 0;
$<HTMLInputElement>('[data-template-search]').addEventListener('input', (e) => {
  query = plain((e.target as HTMLInputElement).value).split(/\s+/).filter(Boolean);
  clearTimeout(typed);
  typed = window.setTimeout(drawTemplates, 120);
});
/** También las que no caben en la medida (o no son de la zona) abierta. */
let showAll = false;

/** Las del producto abierto: el creador de polos solo ve polos. */
const sameKind = (t: AnyTemplate) => {
  const product = areaOf(S.d.shape)?.product.id;
  return isAreaTemplate(t) ? t.product === product : !product;
};
const shelf = () => TEMPLATES.filter(sameKind);
/** Con pocas se ven todas de un vistazo: filtrarlas estorba. */
const FEW = 24;
/** Los productos tienen menos que los botones: ahí solo se filtra por ocasión, y si hay para filtrar. */
const filters = () => {
  if (isButton(S.d.shape)) return { byOccasion: true, byStyle: true };
  return { byOccasion: shelf().filter((t) => showAll || fitsIn(t, S.d.shape)).length > FEW, byStyle: false };
};

/** Solo los filtros que tienen algo para la forma actual (con «Ver las que no caben», todos); el elegido siempre queda. */
function drawFilters() {
  const { byOccasion, byStyle } = filters();
  if (!byOccasion) occasion = ALL;
  if (!byStyle) style = ALL;
  const here = shelf().filter((t) => showAll || fitsIn(t, S.d.shape));
  const keep = (all: string[], used: Set<string | undefined>, now: string) => all.filter((v) => used.has(v) || v === now);
  const occs = keep(OCCASIONS, new Set(here.filter((t) => style === ALL || t.style === style).flatMap(occasionsOf)), occasion);
  const styles = keep(STYLES, new Set(here.filter((t) => inOccasion(t)).map((t) => t.style)), style);
  const row = $('[data-template-occasions]'), at = row.querySelector('.estilos')?.scrollLeft ?? 0;
  row.replaceChildren(...(byOccasion && occs.length ? [chipRow({ label: 'Ocasión', values: occs, current: occasion, scope: 'plantillas', pick: (v) => { occasion = v; drawTemplates(); } })] : []));
  row.querySelector('.estilos')?.scrollTo({ left: at });
  // el estilo se busca menos: plegado, dice cuál está puesto
  $('[data-template-style-box]').hidden = !byStyle;
  $('[data-template-style-now]').textContent = style === ALL ? 'Estilo: todos' : `Estilo: ${style}`;
  $('[data-template-styles]').replaceChildren(...(byStyle ? [chipRow({ label: 'Estilo', values: styles, current: style, scope: 'plantillas', pick: (v) => { style = v; drawTemplates(); } })] : []));
}

/** Dónde abrir una plantilla que no cabe aquí: su zona en esta misma talla, o la forma de medida más parecida. */
function bestSurface(t: AnyTemplate): SurfaceId {
  if (isAreaTemplate(t)) return areaIn(t.product, areaOf(S.d.shape)?.size.id, t.zone);
  const now = shapeOf(S.d.shape);
  const cost = (x: ShapeId) => Math.abs(SHAPES[x].face - now.face) + (SHAPES[x].family === now.family ? 0 : 100);
  return [...fitsOf(t)].sort((a, b) => cost(a) - cost(b))[0];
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
  return area ? `${area.product.label.toLowerCase()}, ${area.product.zones[area.zoneId].toLowerCase()}` : `${sh.label.toLowerCase()} ${sh.mm}`;
}

/** Resumen: cuántas caben y, si faltan, el interruptor para ver las demás. */
function drawHead(fitting: number, rest: number) {
  const head = $('[data-templates-fit]');
  head.replaceChildren(Object.assign(document.createElement('span'), { textContent: `${fitting} para ${hereName()}.` }));
  if (!rest) return;
  const others = isButton(S.d.shape) ? 'otras medidas' : 'otras zonas';
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'enlace', textContent: showAll ? `Ocultar las de ${others}` : `Ver ${rest} de ${others}` });
  b.addEventListener('click', () => { showAll = !showAll; drawTemplates(); $<HTMLButtonElement>('[data-templates-fit] button').focus(); });
  head.append(' ', b);
}

function templateCard(t: AnyTemplate) {
  const fits = fitsIn(t, S.d.shape), at = fits ? S.d.shape : bestSurface(t);
  const why = fits ? null : whyNot(t), sh = shapeOf(at);
  // en un producto todas las que caben son de la misma zona: no hace falta decirlo en cada una
  const tag = why ? why.tag : isAreaTemplate(t) ? '' : fitsLabel(t);
  return card({ shape: at, make: () => fromTemplate(t, at) }, t.name, () => {
    void useTemplate(fromTemplate(t, at));
    if (why) toast(`«${t.name}» ${why.long}: se abrió en ${isAreaTemplate(t) ? sh.size.toLowerCase() : `${sh.label.toLowerCase()} ${sh.mm}`}.`);
  }, tag, !fits && isButton(at));
}

const gridOf = (cards: HTMLElement[]) => {
  const grid = Object.assign(document.createElement('ul'), { className: 'tarjetas' });
  grid.setAttribute('role', 'list');
  grid.append(...cards);
  return grid;
};

/** Lo que decide qué tarjetas hay: si no cambió (se guardó algo, se volvió al panel), no se rehacen. */
const shelfNow = () => [S.d.shape, style, occasion, showAll, ...query].join('|');
let shown = '';
/** Al día sin rehacer lo que ya está. */
export function refreshTemplates() {
  if (shelfNow() !== shown) drawTemplates();
  else drawOwn();
}

function drawTemplates() {
  drawFilters();
  const pool = shelf().filter((t) => inOccasion(t) && found(t));
  const fitting = pool.filter((t) => fitsIn(t, S.d.shape)).length, rest = pool.length - fitting;
  drawHead(fitting, rest);
  const groups = $('[data-templates]');
  groups.replaceChildren();
  if (!filters().byStyle) {
    const list = pool.filter((t) => showAll || fitsIn(t, S.d.shape));
    if (list.length) groups.append(gridOf(list.map(templateCard)));
  } else for (const st of style === ALL ? STYLES : [style]) {
    const list = pool.filter((t) => t.style === st && (showAll || fitsIn(t, S.d.shape)));
    if (!list.length) continue;
    if (style === ALL) groups.append(Object.assign(document.createElement('h3'), { textContent: st }));
    groups.append(gridOf(list.map(templateCard)));
  }
  if (!groups.childElementCount) groups.append(Object.assign(document.createElement('p'), { className: 'nota', textContent: rest ? `Nada así para ${hereName()}.` : 'Nada con esa búsqueda. Prueba con otra palabra o elige «Todas».' }));
  shown = shelfNow();
  drawOwn();
}

/** Las guardadas con «Guardar como plantilla», también solo las del producto abierto. */
function drawOwn() {
  const mine = templates().filter((t) => areaOf(t.shape)?.product === areaOf(S.d.shape)?.product);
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
  await addDesign(d, true, true);
  await Promise.all(d.layers.map((l) => (l.type === 'image' ? ensurePhoto(l.photo) : null)));
  say(`«${d.name}» abierto. Se guarda en Mis diseños cuando le cambies algo.`);
}
