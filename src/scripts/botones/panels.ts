// Barra lateral: plantillas, texto, fotos, elementos · fondo y marco, paletas · capas. «Mis botones» se abre desde la barra de arriba.
import { openShare } from './share-ui';
import { luma } from '../../lib/botones/color';
import { SHAPES, shapeClass, type ShapeId } from '../../lib/botones/config';
import { FIGURES, FRAMES, newFrame, type FrameId, PATTERNS, PATTERNS_C, newDesign, newShape, newText, uid, type Background, type Design, type FigureId, type PatternId, type TextLayer } from '../../lib/botones/model';
import { framesFit } from '../../lib/botones/frames';
import { TEMPLATES, fitsIn, fitsLabel, fitsOf, fromTemplate } from '../../lib/botones/templates';
import { S, addDesign, bitmaps, buttons, commit, ensurePhoto, ensurePhotos, esc, forgetPhoto, importPhoto, layer, on, open, photoLibrary, pickedIds, removeWithUndo, say, select, selectMany, shape, templates, toast, undo } from './state';
import { ACTIONS, addAsset, addLayer, isAsset, nameOf, placePhoto, reorder, swapAsset, toggle } from './ops';
import { ASSETS, PACKS, assetUrl, type Asset, type AssetPack } from '../../lib/botones/assets';
import { backThumb, figureThumb, thumb } from './thumbs';
import { PALETTES as BUTTON_PALETTES, PALETTE_GROUPS, type Palette } from '../../lib/botones/palettes';
import { VARIANTS, colorsOf, recolor } from '../../lib/botones/recolor';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;

/* ---------- pestañas ---------- */

const rail = $('[data-rail]');
const fly = $('[data-flyout]');
/** Fondo y marco comparten panel: cuál de los dos se ve. */
type BasePart = 'fondo' | 'marco';
let basePart: BasePart = localStorage.getItem('qillqa:botones:base') === 'marco' ? 'marco' : 'fondo';
let tab = localStorage.getItem('qillqa:botones:panel') ?? 'plantillas';
// «Marcos» y «Fondos» eran pestañas separadas
if (tab === 'marcos') { tab = 'fondo'; basePart = 'marco'; }

function show(next: string | null) {
  if (next === 'marcos') { next = 'fondo'; setBase('marco', false); }
  tab = next ?? '';
  localStorage.setItem('qillqa:botones:panel', tab);
  document.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === tab)));
  fly.querySelectorAll<HTMLElement>('[data-panel]').forEach((p) => (p.hidden = p.dataset.panel !== tab));
  fly.hidden = !tab;
  draw();
}
document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-tab]');
  if (b) show(b.dataset.tab === tab ? null : b.dataset.tab!);
});
$('[data-flyout-close]').addEventListener('click', () => show(null));

function setBase(part: BasePart, redraw = true) {
  basePart = part;
  localStorage.setItem('qillqa:botones:base', part);
  document.querySelectorAll<HTMLInputElement>('[name="base-parte"]').forEach((r) => (r.checked = r.value === part));
  document.querySelectorAll<HTMLElement>('[data-base]').forEach((el) => (el.hidden = el.dataset.base !== part));
  if (redraw) draw();
}
$('[data-base-part]').addEventListener('change', (e) => setBase((e.target as HTMLInputElement).value as BasePart));
setBase(basePart, false);

/** Abre y muestra un grupo del inspector (al elegir un fondo o un marco, se ven sus ajustes). */
const reveal = (group: string) => document.dispatchEvent(new CustomEvent('qillqa:reveal', { detail: group }));

/* en el teléfono, tocar una capa en el lienzo cierra el panel para que suba el inspector */
const narrow = matchMedia('(max-width: 900px)');
on('select', () => {
  if (narrow.matches && S.sel && tab && tab !== 'capas' && document.activeElement?.matches('[data-canvas]')) show(null);
});

/* ---------- miniaturas ---------- */


const icon = (paths: string) => `<svg viewBox="0 0 16 16" aria-hidden="true">${paths}</svg>`;
const ICON = {
  up: icon('<path d="m4 10 4-4 4 4"/>'),
  down: icon('<path d="m4 6 4 4 4-4"/>'),
  eye: icon('<path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z"/><circle cx="8" cy="8" r="2"/>'),
  off: icon('<path d="M2 2l12 12M6.6 6.6a2 2 0 0 0 2.8 2.8M4 4.6C2.4 5.8 1.5 8 1.5 8S4 12.5 8 12.5c1.4 0 2.6-.5 3.6-1.2M7 3.6c.3 0 .7-.1 1-.1 4 0 6.5 4.5 6.5 4.5s-.5 1-1.5 2.1"/>'),
  lock: icon('<rect x="3.5" y="7" width="9" height="6.5" rx="1.2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/>'),
  open: icon('<rect x="3.5" y="7" width="9" height="6.5" rx="1.2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 4.8-1"/>'),
  del: icon('<path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5"/>'),
  x: icon('<path d="m4 4 8 8M12 4l-8 8"/>'),
};
const KIND_ICON = {
  text: icon('<path d="M3.5 4.5V3h9v1.5M8 3v10M6 13h4"/>'),
  image: icon('<rect x="2" y="3" width="12" height="10" rx="1.5"/><circle cx="6" cy="6.5" r="1.2"/><path d="m2.5 12 3.5-3.5 2.5 2.5 2-1.8 3 2.8"/>'),
  shape: icon('<circle cx="6" cy="6" r="3.5"/><path d="m11 7.5 3.5 6h-7Z"/>'),
};

/* ---------- plantillas ---------- */

// estilos en el orden en que aparecen los sets; «Todas» muestra cada estilo con su título.
// Ocasión: las plantillas pueden traer `occasion` (cumpleaños, graduación…); sin ninguna, la fila no aparece.
const ALL = 'Todas';
const STYLES = [...new Set(TEMPLATES.map((t) => t.style))];
const occasionOf = (t: (typeof TEMPLATES)[number]): string | undefined => (t as unknown as { occasion?: string }).occasion;
const OCCASIONS = [...new Set(TEMPLATES.map(occasionOf).filter((o): o is string => Boolean(o)))];
let style = ALL;
let occasion = ALL;

function chipRow(label: string, values: string[], current: string, pick: (v: string) => void, redraw = () => { drawStyles(); drawTemplates(); }, scope = 'plantillas') {
  const row = Object.assign(document.createElement('div'), { className: 'filtro-fila' });
  const id = `filtro-${label.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '')}-${scope}`;
  row.innerHTML = `<span class="filtro-eti" id="${id}">${label}</span>`;
  const bar = Object.assign(document.createElement('div'), { className: 'estilos' });
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-labelledby', id);
  for (const v of [ALL, ...values]) {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: v });
    b.setAttribute('aria-pressed', String(v === current));
    b.addEventListener('click', () => {
      pick(v);
      redraw();
      document.querySelector<HTMLElement>(`[aria-labelledby="${id}"] [aria-pressed="true"]`)?.focus();
    });
    bar.append(b);
  }
  row.append(bar);
  return row;
}

/** Solo los filtros que tienen algo para la forma actual (con «Ver las que no caben», todos); el elegido siempre queda. */
function drawStyles() {
  const box = $('[data-template-styles]');
  const here = TEMPLATES.filter((t) => showAll || fitsIn(t, S.d.shape));
  const keep = (all: string[], used: Set<string | undefined>, now: string) => all.filter((v) => used.has(v) || v === now);
  const occs = keep(OCCASIONS, new Set(here.filter((t) => style === ALL || t.style === style).map(occasionOf)), occasion);
  const styles = keep(STYLES, new Set(here.filter((t) => occasion === ALL || occasionOf(t) === occasion).map((t) => t.style)), style);
  box.replaceChildren(
    ...(occs.length ? [chipRow('Ocasión', occs, occasion, (v) => (occasion = v))] : []),
    chipRow('Estilo', styles, style, (v) => (style = v)),
  );
}

let showAll = false;

/** Dónde abrir una plantilla que no cabe en la forma actual: la de medida más parecida (primero la misma familia). */
function bestShape(t: (typeof TEMPLATES)[number]): ShapeId {
  const now = SHAPES[S.d.shape];
  const cost = (x: ShapeId) => Math.abs(SHAPES[x].face - now.face) + (SHAPES[x].family === now.family ? 0 : 100);
  return [...fitsOf(t)].sort((a, b) => cost(a) - cost(b))[0];
}

/** Por qué no sale en la forma actual, en corto (marca) y en largo (aviso al abrirla en otra). */
function whyNot(t: (typeof TEMPLATES)[number]) {
  const sh = SHAPES[S.d.shape];
  if (t.fits) { const where = fitsLabel(t); const tag = where.startsWith('Solo') ? where : `Solo ${where}`; return { tag, long: `es para ${tag.replace(/^Solo /, '').toLowerCase()}` }; }
  if (sh.heart) return { tag: 'Sin versión corazón', long: 'no tiene versión corazón' };
  return { tag: `Letra chica en ${sh.mm}`, long: `en ${sh.mm} la letra no se leería` };
}

function drawTemplates() {
  const groups = $('[data-templates]');
  groups.innerHTML = '';
  const byOccasion = (t: (typeof TEMPLATES)[number]) => occasion === ALL || occasionOf(t) === occasion;
  const here = S.d.shape, sh = SHAPES[here];
  const pool = TEMPLATES.filter(byOccasion);
  const fitting = pool.filter((t) => fitsIn(t, here));
  const rest = pool.length - fitting.length;
  // resumen de la forma: cuántas caben y, si faltan, el interruptor para ver las demás
  const head = $('[data-templates-fit]');
  head.innerHTML = '';
  head.append(Object.assign(document.createElement('span'), { textContent: `${fitting.length} para ${sh.label.toLowerCase()} ${sh.mm}.` }));
  if (rest) {
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'enlace', textContent: showAll ? 'Ocultar las de otras medidas' : `Ver ${rest} de otras medidas` });
    b.addEventListener('click', () => { showAll = !showAll; drawStyles(); drawTemplates(); $<HTMLButtonElement>('[data-templates-fit] button').focus(); });
    head.append(' ', b);
  }
  let shownAny = false;
  for (const st of style === ALL ? STYLES : [style]) {
    const list = pool.filter((t) => t.style === st && (showAll || fitsIn(t, here)));
    if (!list.length) continue;
    shownAny = true;
    if (style === ALL) groups.append(Object.assign(document.createElement('h3'), { textContent: st }));
    const grid = Object.assign(document.createElement('ul'), { className: 'tarjetas' });
    grid.setAttribute('role', 'list');
    for (const t of list) {
      const fits = fitsIn(t, here);
      const at = fits ? here : bestShape(t);
      const d = fromTemplate(t, at);
      void ensurePhotos([d]);
      const why = fits ? null : whyNot(t);
      const tag = why ? why.tag : fitsLabel(t);
      const c = card(d, t.name, () => {
        void useTemplate(fromTemplate(t, at));
        if (why) toast(`«${t.name}» ${why.long}: se abrió en ${SHAPES[at].label.toLowerCase()} ${SHAPES[at].mm}.`);
      }, tag, !fits);
      grid.append(c);
    }
    groups.append(grid);
  }
  if (!shownAny) groups.append(Object.assign(document.createElement('p'), { className: 'nota', textContent: rest ? `Con esos filtros no hay plantillas para ${sh.mm}.` : 'No hay plantillas con esos filtros.' }));
  const mine = templates();
  const own = $('[data-own-templates]');
  own.innerHTML = '';
  $('[data-own-empty]').hidden = mine.length > 0;
  for (const t of mine) {
    const c = card(t, t.name, () => useTemplate(fromTemplate(t, t.shape)));
    const del = Object.assign(document.createElement('button'), { type: 'button', className: 'tarjeta-quitar', innerHTML: ICON.x, title: 'Borrar plantilla' });
    del.setAttribute('aria-label', `Borrar la plantilla ${t.name}`);
    del.addEventListener('click', (e) => {
      e.stopPropagation();
      void removeWithUndo([t.id], `Plantilla «${t.name}»`);
    });
    c.append(del);
    own.append(c);
  }
}

function card(d: Design, name: string, onPick: () => void, tag = '', off = false) {
  const li = document.createElement('li');
  li.className = off ? 'tarjeta no-cabe' : 'tarjeta';
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'tarjeta-boton' });
  b.setAttribute('aria-label', `Usar ${name}${tag ? ` (${tag})` : ''}`);
  const pic = thumb(d, 96);
  pic.className = shapeClass(d.shape);
  b.append(pic, Object.assign(document.createElement('span'), { textContent: name }));
  if (tag) b.append(Object.assign(document.createElement('small'), { className: 'tarjeta-marca', textContent: tag }));
  b.addEventListener('click', onPick);
  li.append(b);
  return li;
}

/** Una plantilla se abre como borrador: llega a «Mis botones» recién con el primer cambio. */
async function useTemplate(d: Design) {
  await addDesign(d, true, true);
  await Promise.all(d.layers.map((l) => (l.type === 'image' ? ensurePhoto(l.photo) : null)));
  say(`«${d.name}» abierto. Se guarda en Mis botones cuando le cambies algo.`);
}

export async function saveAsTemplate() {
  // con el nombre del botón (sin prompt(): algunos navegadores lo bloquean)
  const name = S.d.name.trim() || 'Mi plantilla';
  const t: Design = { ...structuredClone(S.d), id: uid(), name, template: true, qty: 0, updated: Date.now() };
  await addDesign(t, false);
  show('plantillas');
  say(`Plantilla «${name}» guardada.`);
}

/* ---------- elementos (biblioteca de assets) ---------- */

// Formas (figuras del motor) + los assets libres de /botones/assets, por secciones. Buscar mira nombre y etiquetas.
const SECTIONS: { id: AssetPack | 'formas'; title: string }[] = [
  { id: 'formas', title: 'Formas' }, { id: 'emoji', title: 'Emoji' }, { id: 'iconos', title: 'Stickers' },
  { id: 'dibujos', title: 'Ilustraciones' }, { id: 'doodles', title: 'Personas (doodles)' }, { id: 'banderas', title: 'Banderas' },
];
/** Ocasiones: chip → etiquetas que la cuentan. Solo salen las que tienen algún asset. */
const ASSET_OCCASIONS = ([
  ['Cumpleaños', ['cumpleaños']], ['Navidad', ['navidad']], ['Año Nuevo', ['año nuevo']], ['San Valentín', ['san valentín']],
  ['Día del Cusco', ['día del cusco', 'inti raymi']], ['Fiestas Patrias', ['fiestas patrias']], ['Halloween', ['halloween']],
  ['Memes/caras', ['meme', 'caras']], ['Día de la Madre', ['día de la madre']], ['Día del Padre', ['día del padre']],
  ['Graduación', ['graduación']], ['Carnaval', ['carnaval']], ['Baby shower', ['baby shower']], ['Mascotas', ['mascotas']],
  ['Deportes', ['deportes']], ['Viajes', ['viajes']], ['Música', ['música']],
] as [string, string[]][]).filter(([, tags]) => ASSETS.some((a) => a.tags.some((t) => tags.includes(t))));

const fold = (t: string) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const HAY = new Map(ASSETS.map((a) => [a, fold([a.label, a.id.replace(/-/g, ' '), ...a.tags, PACKS[a.pack].label].join(' '))]));
const PREVIEW = { formas: 6, assets: 10 };
let assetQuery = '';
let assetOccasion = ALL;
const expanded = new Set<string>();
/** Capa cuyo elemento se está cambiando («Cambiar elemento» del inspector). */
let replacing: string | null = null;

type FigItem = [label: string, fig: FigureId, extra: Partial<ReturnType<typeof newShape>>];
const FIG_ITEMS: FigItem[] = [
  ...Object.entries(FIGURES).map(([id, label]) => [label, id as FigureId, {}] as FigItem),
  ['Aro', 'circle', { filled: false, stroke: 1.2, strokeColor: '#ffffff' }],
  ['Franja', 'rect', { h: 10 }],
];

function figureButton([label, fig, extra]: FigItem) {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'figura' });
  b.setAttribute('aria-label', `Agregar ${label}`);
  b.title = label;
  b.append(figureThumb(fig, 48, extra.filled === false, Boolean(extra.h)), Object.assign(document.createElement('span'), { textContent: label }));
  b.addEventListener('click', () => {
    const F = shape().face;
    const l = { ...newShape(fig, F * 0.4, contrastColor()), name: label, ...extra };
    if (label === 'Aro') Object.assign(l, { w: F - 6, h: F - 6 });
    if (label === 'Franja') Object.assign(l, { w: shape().side, h: F * 0.25 });
    addLayer(l);
  });
  return b;
}

const assetSrc = (a: Asset) => assetUrl(a.file);

function assetButton(a: Asset) {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'asset', title: `${a.label} · ${PACKS[a.pack].credit}`, draggable: true });
  b.setAttribute('aria-label', `${replacing ? 'Cambiar a' : 'Agregar'} ${a.label}`);
  const img = Object.assign(document.createElement('img'), { src: assetSrc(a), alt: '', loading: 'lazy', decoding: 'async', width: 40, height: 40, draggable: false });
  b.append(img);
  b.addEventListener('click', () => {
    const l = replacing ? S.d.layers.find((x) => x.id === replacing) : undefined;
    if (l && isAsset(l)) { swapAsset(l, a); stopReplace(); select(l.id); return; }
    stopReplace();
    addAsset(a);
  });
  b.addEventListener('dragstart', (e) => {
    e.dataTransfer?.setData('application/x-qillqa-asset', a.file);
    if (e.dataTransfer) e.dataTransfer.effectAllowed = 'copy';
  });
  return b;
}

function matches(a: Asset, words: string[], occ?: string[]) {
  if (occ && !a.tags.some((t) => occ.includes(t))) return false;
  const hay = HAY.get(a)!;
  return words.every((w) => hay.includes(w));
}

function drawElements() {
  const panel = $('[data-panel="elementos"]');
  if (!panel.dataset.built) {
    panel.dataset.built = '1';
    const search = $<HTMLInputElement>('[data-asset-search]', panel);
    search.addEventListener('input', () => { assetQuery = search.value; drawAssetSections(); });
    $('[data-asset-replace-cancel]', panel).addEventListener('click', stopReplace);
  }
  $('[data-asset-occasions]').replaceChildren(chipRow('Ocasión', ASSET_OCCASIONS.map(([o]) => o), assetOccasion, (v) => (assetOccasion = v), drawElements, 'elementos'));
  drawAssetSections();
}

function drawAssetSections() {
  const box = $('[data-asset-sections]');
  const words = fold(assetQuery).split(/\s+/).filter(Boolean);
  const occ = assetOccasion === ALL ? undefined : ASSET_OCCASIONS.find(([o]) => o === assetOccasion)?.[1];
  const filtering = words.length > 0 || Boolean(occ);
  const replaceNote = $('[data-asset-replace]');
  replaceNote.hidden = !replacing;
  box.replaceChildren();
  let total = 0;
  for (const sec of SECTIONS) {
    // con una ocasión elegida las formas no aplican; al buscar, se buscan por nombre
    const figs = sec.id === 'formas' ? (occ || replacing ? [] : FIG_ITEMS.filter(([label]) => words.every((w) => fold(label).includes(w)))) : [];
    const assets = sec.id === 'formas' ? [] : ASSETS.filter((a) => a.pack === sec.id && matches(a, words, occ));
    const n = figs.length + assets.length;
    if (!n) continue;
    total += n;
    const limit = sec.id === 'formas' ? PREVIEW.formas : PREVIEW.assets;
    const open = filtering || expanded.has(sec.id) || n <= limit;
    const wrap = Object.assign(document.createElement('section'), { className: 'elementos-seccion' });
    const head = Object.assign(document.createElement('div'), { className: 'seccion-cabeza' });
    const h = Object.assign(document.createElement('h3'), { textContent: sec.title });
    head.append(h);
    if (sec.id !== 'formas') {
      const p = PACKS[sec.id];
      const badge = Object.assign(document.createElement('a'), { className: 'licencia', href: p.url, target: '_blank', rel: 'noopener', textContent: p.license.split(' ')[0] === 'Dominio' ? 'Dominio público' : p.license, title: p.credit });
      badge.setAttribute('aria-label', `Licencia: ${p.credit}`);
      head.append(badge);
    }
    if (!filtering && n > limit) {
      const more = Object.assign(document.createElement('button'), { type: 'button', className: 'ver-todo', textContent: open ? 'Ver menos ‹' : `Ver todo (${n}) ›` });
      more.setAttribute('aria-expanded', String(open));
      more.addEventListener('click', () => {
        if (expanded.has(sec.id)) expanded.delete(sec.id); else expanded.add(sec.id);
        drawAssetSections();
        $<HTMLElement>(`[data-asset-sections] [data-sec="${sec.id}"] .ver-todo`).focus();
      });
      head.append(more);
    }
    wrap.dataset.sec = sec.id;
    const grid = Object.assign(document.createElement('div'), { className: sec.id === 'formas' ? 'figuras' : 'assets' });
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', sec.title);
    if (figs.length) grid.append(...(open ? figs : figs.slice(0, limit)).map(figureButton));
    if (assets.length) grid.append(...(open ? assets : assets.slice(0, limit)).map(assetButton));
    wrap.append(head, grid);
    box.append(wrap);
  }
  if (!total) box.append(Object.assign(document.createElement('p'), { className: 'nota', textContent: 'Nada con ese nombre. Prueba con otra palabra (corazón, fiesta, perro…).' }));
}

/** «Cambiar elemento»: abre la biblioteca y el próximo toque reemplaza al elegido. */
export function startReplace(id: string) {
  replacing = id;
  show('elementos');
  drawAssetSections();
  $<HTMLInputElement>('[data-asset-search]').focus();
}
function stopReplace() {
  if (!replacing) return;
  replacing = null;
  drawAssetSections();
}
on('select', () => { if (replacing && S.sel !== replacing) stopReplace(); });

/* ---------- créditos ---------- */

const credits = document.querySelector<HTMLDialogElement>('[data-credits-dialog]');
export const openCredits = () => credits?.showModal();
document.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('[data-open-credits]')) openCredits(); });

const contrastColor = () => (luma(S.d.bg.a) > 150 ? '#18211d' : '#ffffff');

/* ---------- texto ---------- */

const TEXTS: { label: string; make: () => Partial<TextLayer>; arc?: 'arc-top' | 'arc-bottom' }[] = [
  { label: 'Título', make: () => ({ text: 'Título', font: 'Anton', size: shape().face * 0.22 }) },
  { label: 'Subtítulo', make: () => ({ text: 'Subtítulo', font: 'Archivo Black', size: shape().face * 0.11 }) },
  { label: 'Texto chico', make: () => ({ text: 'texto chico', font: 'Bricolage Grotesque Variable', weight: 700, size: shape().face * 0.07 }) },
  { label: 'A mano', make: () => ({ text: 'a mano', font: 'Pacifico', size: shape().face * 0.15 }) },
  { label: 'Arco arriba', make: () => ({ text: 'ARCO ARRIBA', font: 'Archivo Black', size: 5, spacing: 0.3 }), arc: 'arc-top' },
  { label: 'Arco abajo', make: () => ({ text: 'arco abajo', font: 'Rubik Mono One', size: 4 }), arc: 'arc-bottom' },
];

function drawTexts() {
  const list = $('[data-texts]');
  if (list.childElementCount) return;
  for (const t of TEXTS) {
    const sample = t.make();
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'texto-muestra', textContent: t.label });
    b.style.fontFamily = `'${sample.font}'`;
    b.style.fontWeight = String(sample.weight ?? 400);
    b.addEventListener('click', () => {
      const l = { ...newText(), ...t.make(), color: contrastColor() } as TextLayer;
      l.name = l.text;
      addLayer(l);
      if (t.arc) ACTIONS[t.arc](l);
    });
    list.append(b);
  }
}

/* ---------- fotos ---------- */

const upload = $<HTMLInputElement>('[data-upload]');
upload.addEventListener('change', async () => {
  for (const f of upload.files ?? []) await importPhoto(f);
  upload.value = '';
});

// sin fotos: zona para soltarlas
const drop = $('[data-photos-empty]');
drop.addEventListener('dragover', (e) => { e.preventDefault(); e.stopPropagation(); drop.classList.add('encima'); });
drop.addEventListener('dragleave', () => drop.classList.remove('encima'));
drop.addEventListener('drop', async (e) => {
  e.preventDefault();
  e.stopPropagation();
  drop.classList.remove('encima');
  for (const f of e.dataTransfer?.files ?? []) await importPhoto(f);
});

function drawPhotos() {
  const grid = $('[data-photos]');
  const ids = photoLibrary();
  $('[data-photos-empty]').hidden = ids.length > 0;
  $('[data-photos-upload]').hidden = ids.length === 0;
  grid.innerHTML = '';
  for (const id of ids) {
    void ensurePhoto(id);
    const bmp = bitmaps.get(id);
    const li = document.createElement('li');
    li.className = 'foto';
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'foto-boton' });
    const target = layer();
    b.setAttribute('aria-label', target?.type === 'image' ? 'Poner esta foto en la imagen elegida' : 'Agregar esta foto');
    if (bmp) {
      const c = document.createElement('canvas');
      const k = 160 / Math.max(bmp.width, bmp.height);
      c.width = Math.round(bmp.width * k);
      c.height = Math.round(bmp.height * k);
      c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
      b.append(c);
    }
    b.addEventListener('click', () => void placePhoto(id));
    const del = Object.assign(document.createElement('button'), { type: 'button', className: 'tarjeta-quitar', innerHTML: ICON.x, title: 'Quitar de Fotos' });
    del.setAttribute('aria-label', 'Quitar de Fotos');
    del.addEventListener('click', () => forgetPhoto(id));
    li.append(b, del);
    grid.append(li);
  }
}

/* ---------- fondos ---------- */

const PALETTES = [
  ['#f4cc2e', '#18211d', '#e5762c'], ['#e5762c', '#f4cc2e', '#b3124c'], ['#c0e2c7', '#17785a', '#f4cc2e'],
  ['#d9ad55', '#25594b', '#f6dbe3'], ['#f6dbe3', '#2e3b7c', '#f4cc2e'], ['#18211d', '#efe4c8', '#b3124c'],
  ['#2e3b7c', '#f6dbe3', '#e5762c'], ['#ffffff', '#b3124c', '#f4cc2e'],
];
const TILE: Partial<Record<PatternId, number>> = { tocapu: 10, kene: 10, flores: 10, escoces: 9, rayos: 8, estrellas: 9 };

const BACKS: Partial<Background>[] = [
  { kind: 'solid', a: '#b3124c' }, { kind: 'solid', a: '#25594b' }, { kind: 'solid', a: '#18211d' }, { kind: 'solid', a: '#efe4c8' },
  { kind: 'solid', a: '#f4cc2e' }, { kind: 'solid', a: '#2e3b7c' },
  { kind: 'gradient', a: '#f4cc2e', b: '#e5762c', angle: 160 }, { kind: 'gradient', a: '#2e3b7c', b: '#5a2c85', angle: 180 },
  { kind: 'gradient', a: '#f6dbe3', b: '#b3124c', angle: 135 }, { kind: 'gradient', a: '#c0e2c7', b: '#17785a', angle: 90 },
  ...(Object.keys(PATTERNS) as PatternId[]).flatMap((p, i) => {
    const [a, b, c] = PALETTES[i % PALETTES.length];
    // los motivos nuevos traen giro, opacidad y tercer color en 0/1/sin definir: se escriben para no heredar los del fondo actual
    const base = { kind: 'pattern', pattern: p, tile: TILE[p] ?? 8, rot: 0, alpha: 1 } as const;
    return [
      { ...base, a: '#b3124c', b: '#f6dbe3', c: PATTERNS_C.includes(p) ? '#f4cc2e' : undefined },
      { ...base, a, b, c: PATTERNS_C.includes(p) ? c : undefined },
    ] as Partial<Background>[];
  }),
];

function drawBacks() {
  const grid = $('[data-backs]');
  grid.innerHTML = '';
  for (const b of BACKS) {
    const btn = Object.assign(document.createElement('button'), { type: 'button', className: 'fondo-boton' });
    btn.setAttribute('aria-label', b.kind === 'pattern' ? `Tejido ${PATTERNS[b.pattern!]}` : b.kind === 'gradient' ? 'Degradado' : `Liso ${b.a}`);
    btn.append(backThumb({ ...S.d.bg, ...b } as Background, S.d.shape, 56));
    btn.addEventListener('click', () => { S.d.bg = { ...S.d.bg, ...b } as Background; commit(); select(null); reveal('Fondo'); });
    grid.append(btn);
  }
}

/* ---------- marcos ---------- */

// etiquetas (ocasiones) ordenadas por cuántos marcos las usan; «todo» no es una ocasión
const FRAME_IDS = Object.keys(FRAMES) as FrameId[];
const FRAME_TAGS = (() => {
  const n = new Map<string, number>();
  FRAME_IDS.forEach((id) => FRAMES[id].tags.forEach((t) => t !== 'todo' && n.set(t, (n.get(t) ?? 0) + 1)));
  return [...n.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'es')).map(([t]) => t);
})();
const cap = (t: string) => t[0].toUpperCase() + t.slice(1);
let frameTag = ALL;

function drawFrames() {
  const bar = $('[data-frame-tags]');
  bar.replaceChildren(chipRow('Ocasión', FRAME_TAGS.map(cap), frameTag === ALL ? ALL : cap(frameTag), (v) => (frameTag = v === ALL ? ALL : v.toLowerCase()), drawFrames, 'marcos'));
  const grid = $('[data-frames]');
  grid.innerHTML = '';
  const fits = framesFit(S.d.shape);
  bar.hidden = !fits;
  $('[data-frame-none]').hidden = fits;
  if (!fits) return;
  const now = S.d.frame?.id;
  const ids = FRAME_IDS.filter((id) => frameTag === ALL || FRAMES[id].tags.includes(frameTag) || FRAMES[id].tags.includes('todo'));
  const pick = (id: FrameId | null) => {
    if ((S.d.frame?.id ?? null) === id) return;
    if (id) S.d.frame = newFrame(id);
    else delete S.d.frame;
    commit();
    select(null);
    if (id) reveal('Marco');
    say(id ? `Marco «${FRAMES[id].label}».` : 'Sin marco.');
  };
  const item = (id: FrameId | null) => {
    const name = id ? FRAMES[id].label : 'Sin marco';
    const d: Design = { ...S.d, frame: id ? newFrame(id) : undefined };
    const li = card(d, name, () => { pick(id); drawFrames(); grid.querySelector<HTMLElement>(`[data-frame="${id ?? ''}"]`)?.focus(); });
    const b = li.querySelector('button')!;
    b.dataset.frame = id ?? '';
    b.setAttribute('aria-pressed', String((now ?? null) === id));
    b.setAttribute('aria-label', name);
    return li;
  };
  grid.append(item(null), ...ids.map(item));
}

/* ---------- paletas ---------- */

// Cada toque recolorea desde el diseño de antes de empezar a probar paletas (no encadena recoloreos):
// así tocar la misma otra vez da otra combinación y cambiar de paleta no va «gastando» los colores.
let palGroup = ALL;
let trial: { id: string; base: Design; after: string; palette: string; variant: number } | null = null;
const strip = (cs: string[]) => {
  const s = Object.assign(document.createElement('span'), { className: 'paleta-mini' });
  s.innerHTML = cs.map((c) => `<i style="background:${c}"></i>`).join('');
  return s;
};
const trialBase = () => (trial && trial.id === S.d.id && trial.after === JSON.stringify(S.d) ? trial.base : S.d);

function applyPalette(p: Palette) {
  const base = trialBase() === S.d ? structuredClone(S.d) : trial!.base;
  const variant = trial && trial.base === base && trial.palette === p.id ? (trial.variant + 1) % VARIANTS : 0;
  const next = recolor(structuredClone(base), p.colors, variant);
  S.d.bg = next.bg;
  S.d.layers = next.layers;
  if (next.frame) S.d.frame = next.frame;
  commit();
  trial = { id: S.d.id, base, after: JSON.stringify(S.d), palette: p.id, variant };
  toast(`Paleta «${p.name}»${variant ? ` · combinación ${variant + 1} de ${VARIANTS}` : ''}.`, undo);
  drawPalettes();
  $<HTMLElement>(`[data-palettes] [data-pal="${p.id}"]`)?.focus();
}

function drawPalettes() {
  const groups = PALETTE_GROUPS.filter((g) => BUTTON_PALETTES.some((p) => p.group === g));
  $('[data-palette-groups]').replaceChildren(chipRow('Estilo', groups, palGroup, (v) => (palGroup = v), drawPalettes, 'paletas'));
  const now = $('[data-palette-now]');
  now.replaceChildren(Object.assign(document.createElement('span'), { textContent: 'Ahora:' }), strip(colorsOf(S.d)));
  const base = trialBase();
  const grid = $('[data-palettes]');
  grid.replaceChildren(...BUTTON_PALETTES.filter((p) => palGroup === ALL || p.group === palGroup).map((p) => {
    const li = card(recolor(structuredClone(base), p.colors, 0), p.name, () => applyPalette(p));
    const b = li.querySelector('button')!;
    b.dataset.pal = p.id;
    b.setAttribute('aria-label', `Paleta ${p.name}`);
    b.setAttribute('aria-pressed', String(trial?.palette === p.id && base === trial.base));
    b.querySelector('span')!.before(strip(p.colors));
    return li;
  }));
}

/* ---------- capas ---------- */

/** Un tono estable por grupo, para distinguir dos grupos en la lista. */
const groupHue = (id: string) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

function drawLayers() {
  const list = $('[data-layers]');
  const n = S.d.layers.length;
  list.innerHTML = [...S.d.layers].reverse().map((l, ri) => {
    const i = n - 1 - ri;
    const name = esc(nameOf(l));
    const kind = KIND_ICON[l.type];
    // las capas de un mismo grupo llevan una marca del mismo color
    const g = l.group ? `<span class="capa-grupo" style="--g:${groupHue(l.group)}" title="En un grupo" aria-label="(en grupo)"></span>` : '';
    return `<li class="capa${l.hidden ? ' oculta' : ''}" aria-current="${l.id === S.sel || S.many.includes(l.id)}" data-id="${l.id}">
      <button type="button" class="capa-nombre" data-act="select"><span class="capa-tipo" aria-hidden="true">${kind}</span>${name}${g}</button>
      <span class="capa-botones">
        <button type="button" data-act="up" aria-label="Subir ${name}" ${i === n - 1 ? 'disabled' : ''}>${ICON.up}</button>
        <button type="button" data-act="down" aria-label="Bajar ${name}" ${i === 0 ? 'disabled' : ''}>${ICON.down}</button>
        <button type="button" data-act="lock" aria-pressed="${Boolean(l.locked)}" aria-label="${l.locked ? 'Desbloquear' : 'Bloquear'} ${name}">${l.locked ? ICON.lock : ICON.open}</button>
        <button type="button" data-act="hide" aria-pressed="${l.hidden}" aria-label="${l.hidden ? 'Mostrar' : 'Ocultar'} ${name}">${l.hidden ? ICON.off : ICON.eye}</button>
      </span>
    </li>`;
  }).join('') + `<li class="capa capa-fondo" aria-current="${S.sel === null && !S.many.length}"><button type="button" class="capa-nombre" data-act="background"><span class="capa-tipo" aria-hidden="true">${icon('<rect x="2.5" y="2.5" width="11" height="11" rx="1.5"/><path d="m2.5 9 6.5-6.5M6 13.5l7.5-7.5"/>')}</span>Fondo</button></li>`;
}

$('[data-layers]').addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-act]');
  if (!btn) return;
  const act = btn.dataset.act!;
  if (act === 'background') return select(null);
  const id = btn.closest<HTMLElement>('[data-id]')!.dataset.id!;
  // Mayús/⌘ + clic: suma o quita la capa de la selección
  if (act === 'select' && (e.shiftKey || e.metaKey || e.ctrlKey)) {
    const now = pickedIds();
    return selectMany(now.includes(id) ? now.filter((x) => x !== id) : [...now, id]);
  }
  if (act === 'select') return select(id);
  if (act === 'up') reorder(id, 1);
  if (act === 'down') reorder(id, -1);
  if (act === 'hide') toggle(id, 'hidden');
  if (act === 'lock') toggle(id, 'locked');
  document.querySelector<HTMLButtonElement>(`[data-layers] [data-id="${id}"] [data-act="${act}"]`)?.focus();
});

/* ---------- mis botones ---------- */

// Selección múltiple: casillas en cada botón; con alguno elegido aparece la barra de acciones.
const chosen = new Set<string>();
let lastPick = -1;

const sortedButtons = () => [...buttons()].sort((a, b) => Number(Boolean(b.draft)) - Number(Boolean(a.draft)) || b.updated - a.updated);

async function duplicate(list: Design[]) {
  let first: Design | undefined;
  for (const x of list) {
    const copy: Design = { ...structuredClone(x), id: uid(), name: `${x.name} (copia)`, updated: Date.now() };
    delete copy.draft;
    copy.layers.forEach((l) => (l.id = uid()));
    await addDesign(copy, false);
    first ??= copy;
  }
  if (list.length === 1 && first) open(first.id);
  say(list.length === 1 ? 'Duplicado.' : `${list.length} botones duplicados.`);
}

function drawBulk() {
  const real = buttons().filter((x) => !x.draft);
  for (const id of [...chosen]) if (!real.some((x) => x.id === id)) chosen.delete(id);
  const bar = $('[data-bulk]');
  bar.hidden = chosen.size === 0;
  $('[data-bulk-count]').textContent = `${chosen.size} ${chosen.size === 1 ? 'elegido' : 'elegidos'}`;
  $('[data-bulk-hint]').hidden = chosen.size > 0 || real.length < 2;
  $<HTMLButtonElement>('[data-bulk-act="zero"]').hidden = !real.some((x) => x.qty === 0);
  document.querySelectorAll<HTMLInputElement>('[data-library] [data-pick]').forEach((c) => (c.checked = chosen.has(c.value)));
}

function drawLibrary() {
  const list = $('[data-library]');
  list.innerHTML = '';
  const all = sortedButtons();
  const real = all.filter((x) => !x.draft);
  all.forEach((x) => {
    const li = document.createElement('li');
    li.className = `boton-item${x.draft ? ' borrador' : ''}`;
    li.setAttribute('aria-current', String(x.id === S.d.id));
    const openBtn = Object.assign(document.createElement('button'), { type: 'button', className: 'boton-abrir' });
    openBtn.setAttribute('aria-label', `Abrir ${x.name}`);
    const pic = thumb(x, 52);
    pic.className = shapeClass(x.shape);
    openBtn.append(pic);
    openBtn.addEventListener('click', () => open(x.id));
    const info = document.createElement('span');
    info.className = 'boton-texto';
    info.innerHTML = `<span class="boton-nombre">${esc(x.name)}</span><span class="boton-meta mono">${x.draft ? 'sin cambios · no se guarda' : `×${x.qty} · ${SHAPES[x.shape].label} ${SHAPES[x.shape].mm}`}</span>`;
    const pick = document.createElement('label');
    pick.className = 'boton-elegir';
    if (!x.draft) {
      const i = real.indexOf(x);
      pick.innerHTML = `<input type="checkbox" data-pick value="${x.id}" aria-label="Elegir ${esc(x.name)}" />`;
      const box = pick.querySelector('input')!;
      box.checked = chosen.has(x.id);
      box.addEventListener('click', (e) => {
        // mayúsculas + clic: elige el tramo desde el último
        const range = e.shiftKey && lastPick >= 0 ? real.slice(Math.min(lastPick, i), Math.max(lastPick, i) + 1) : [x];
        for (const r of range) if (box.checked) chosen.add(r.id); else chosen.delete(r.id);
        lastPick = i;
        drawBulk();
      });
    }
    const acts = document.createElement('span');
    acts.className = 'boton-acciones';
    if (!x.draft) {
      acts.innerHTML = `<button type="button" data-dup aria-label="Duplicar ${esc(x.name)}" title="Duplicar">${icon('<rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5"/>')}</button>
        <button type="button" data-del aria-label="Borrar ${esc(x.name)}" title="Borrar">${ICON.del}</button>`;
      acts.querySelector('[data-dup]')!.addEventListener('click', () => void duplicate([x]));
      acts.querySelector('[data-del]')!.addEventListener('click', () => { chosen.delete(x.id); void removeWithUndo([x.id], `«${x.name}»`); });
    }
    li.append(pick, openBtn, info, acts);
    list.append(li);
  });
  drawBulk();
}

document.querySelectorAll('[data-new]').forEach((b) => b.addEventListener('click', () => {
  void addDesign(newDesign(S.d.shape), true, true);
  say('Botón nuevo. El anterior quedó en «Mis botones».');
}));
$('[data-panel="botones"]').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-bulk-act]');
  if (!b) return;
  const real = buttons().filter((x) => !x.draft);
  const act = b.dataset.bulkAct!;
  if (act === 'all') real.forEach((x) => chosen.add(x.id));
  if (act === 'zero') real.filter((x) => x.qty === 0).forEach((x) => chosen.add(x.id));
  if (act === 'none') chosen.clear();
  if (act === 'share') void openShare(real.filter((x) => chosen.has(x.id)));
  if (act === 'dup') { void duplicate(real.filter((x) => chosen.has(x.id))); chosen.clear(); }
  if (act === 'del') {
    const ids = [...chosen];
    chosen.clear();
    void removeWithUndo(ids, ids.length === 1 ? `«${real.find((x) => x.id === ids[0])?.name}»` : `${ids.length} botones`);
  }
  drawBulk();
  if (act === 'all' || act === 'zero') $<HTMLButtonElement>('[data-bulk-act="del"]').focus();
});

/* ---------- redibujar lo que se ve ---------- */

let timer = 0;
function draw() {
  clearTimeout(timer);
  timer = window.setTimeout(() => {
    if (!S.d) return;
    if (tab === 'plantillas') { drawStyles(); drawTemplates(); }
    if (tab === 'elementos' && !$('[data-panel="elementos"]').dataset.built) drawElements();
    if (tab === 'texto') drawTexts();
    if (tab === 'fotos') drawPhotos();
    if (tab === 'fondo') basePart === 'marco' ? drawFrames() : drawBacks();
    if (tab === 'paletas') drawPalettes();
    if (tab === 'capas') drawLayers();
    if (tab === 'botones') drawLibrary();
  }, 60);
}

// al cambiar de forma o medida: plantillas y marcos se rehacen para la nueva
let shapeShown = S.d?.shape;
on(['change', 'select'], () => {
  if (S.d.shape !== shapeShown) { shapeShown = S.d.shape; if (tab === 'plantillas' || tab === 'fondo') { draw(); return; } }
  if (tab === 'capas') drawLayers();
  else if (tab === 'fotos') drawPhotos();
  // marcos: solo la marca del elegido; las miniaturas se rehacen al guardar
  else if (tab === 'fondo' && basePart === 'marco') document.querySelectorAll<HTMLElement>('[data-frames] [data-frame]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.frame === (S.d.frame?.id ?? ''))));
});
on(['library', 'photos', 'open'], draw);

export const startPanels = () => show(tab || null);
export const openPanel = show;
export const openBase = (part: BasePart) => { setBase(part, false); show('fondo'); };
