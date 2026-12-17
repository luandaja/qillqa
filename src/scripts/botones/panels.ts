// Barra lateral: plantillas, texto, fotos, elementos · fondo y marco, paletas · capas. «Mis diseños» se abre desde la barra de arriba.
import { openShare } from './share-ui';
import { plain } from '../../lib/texto';
import { faceBox, isButton, shapeOf, surfaceClass } from '../../lib/productos/superficies';
import { FIGURES, FRAMES, type FrameId, PATTERNS, PATTERNS_C, newDesign, newShape, newText, stickerOf, stickerRoom, uid, type Background, type Design, type FigureId, type Layer, type PatternId, type TextLayer } from '../../lib/botones/model';
import { isSticker } from '../../lib/botones/pieza';
import { framesFit } from '../../lib/botones/frames';
import { ALL, card, chipRow } from './cards';
import { refreshTemplates } from './templates-panel';
import { S, addDesign, bitmaps, buttons, commit, emit, ensurePhoto, esc, forgetPhoto, importCut, importPhoto, layer, on, open, photoLibrary, pickedIds, removeWithUndo, say, select, selectMany, shape, toast } from './state';
import { scopeOf } from '../../lib/proyectos/maestro';
import { here, inProject } from './master';
import { ACTIONS, EMPTY_CUT, addAsset, addLayer, isAsset, keepRoom, nameOf, offerCutout, placePhoto, step, swapAsset, toggle } from './ops';
import { ASSETS, PACKS, assetUrl, type Asset, type AssetPack } from '../../lib/botones/assets';
import { RECURSO_CATEGORIES, RECURSOS } from '../../lib/botones/recursos';
import { backThumb, figureThumb, thumb } from './thumbs';
import { build, combos, inkFrom } from '../../lib/botones/armonia';
import { frameIn } from '../../lib/botones/recolor';
import { accent, ink, palette, pinPalette } from './paleta';
import { drawPalettes } from './paletas';
import { agregarQR, agregarRuta } from './vivos';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;

/* ---------- pestañas ---------- */

const fly = $('[data-flyout]');
/** Fondo y marco comparten panel: cuál de los dos se ve. */
type BasePart = 'fondo' | 'marco';
let basePart: BasePart = localStorage.getItem('qillqa:botones:base') === 'marco' ? 'marco' : 'fondo';
let tab = localStorage.getItem('qillqa:botones:panel') ?? 'plantillas';
// «Marcos» y «Fondos» eran pestañas separadas
if (tab === 'marcos') { tab = 'fondo'; basePart = 'marco'; }

/** En el teléfono se ve un panel o el inspector, no los dos: «Ajustes» es el inspector. */
const AJUSTES = 'ajustes';

function show(next: string | null) {
  if (next === AJUSTES) next = null;
  if (next === 'marcos') { next = 'fondo'; setBase('marco', false); }
  tab = next ?? '';
  localStorage.setItem('qillqa:botones:panel', tab);
  document.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === (tab || AJUSTES))));
  // en el teléfono el riel es una fila que se desliza: la elegida queda a la vista
  const rail = $('[data-rail]'), on = rail.querySelector<HTMLElement>('[aria-pressed="true"]');
  if (on && rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: on.offsetLeft - rail.offsetLeft - (rail.clientWidth - on.offsetWidth) / 2 });
  fly.querySelectorAll<HTMLElement>('[data-panel]').forEach((p) => (p.hidden = p.dataset.panel !== tab));
  fly.hidden = !tab;
  draw();
}
document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-tab]');
  if (!b) return;
  show(b.dataset.tab === tab ? null : b.dataset.tab!);
  // en el teléfono la barra de arriba se va y el panel gana ese alto
  const stage = $('.escenario');
  if (narrow.matches && stage.getBoundingClientRect().top > 0) scrollTo({ top: $('.arriba').offsetHeight });
});
$('[data-flyout-close]').addEventListener('click', () => show(null));

function setBase(part: BasePart, redraw = true) {
  basePart = part;
  localStorage.setItem('qillqa:botones:base', part);
  document.querySelectorAll<HTMLInputElement>('[name="base-parte"]').forEach((r) => (r.checked = r.value === part));
  baseFor();
  if (redraw) draw();
}
/** Solo los botones llevan marco: en lo demás el panel es el del fondo, sin nada que elegir arriba. */
const partNow = (): BasePart => (S.d && !isButton(S.d.shape) ? 'fondo' : basePart);
function baseFor() {
  const part = partNow(), both = !S.d || isButton(S.d.shape), name = both ? 'Fondo y marco' : 'Fondo';
  document.querySelectorAll<HTMLElement>('[data-base]').forEach((el) => (el.hidden = el.dataset.base !== part));
  $('[data-base-part]').hidden = !both;
  $('[data-panel="fondo"] h2').textContent = name;
  $('[data-rail] [data-tab="fondo"] span').textContent = name;
}
$('[data-base-part]').addEventListener('change', (e) => setBase((e.target as HTMLInputElement).value as BasePart));
setBase(basePart, false);

/** Abre y muestra un grupo del inspector (al elegir un fondo o un marco, se ven sus ajustes). */
const reveal = (group: string) => document.dispatchEvent(new CustomEvent('qillqa:reveal', { detail: group }));

/* en el teléfono, tocar una capa en el lienzo cierra el panel para que suba el inspector */
const narrow = matchMedia('(max-width: 900px)');
on('select', () => {
  // y elegirla en «Capas» o agregar un texto también: lo que sigue es ajustarlos
  if (narrow.matches && S.sel && tab && document.activeElement?.matches('[data-canvas], [data-layers] *, [data-texts] *')) show(null);
});

/* ---------- iconos ---------- */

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
/** Los dibujos propios: los de las plantillas (`recursos`) y las ilustraciones sueltas (`dibujos`) son una sola sección. */
const QILLQA = 'qillqa';
const SECTIONS: { id: Exclude<AssetPack, 'recursos' | 'dibujos'> | 'formas' | 'vivos' | typeof QILLQA; title: string }[] = [
  { id: 'formas', title: 'Formas' }, { id: 'vivos', title: 'Se dibujan con tus datos' }, { id: QILLQA, title: 'Dibujos de qillqa' }, { id: 'emoji', title: 'Emoji' }, { id: 'iconos', title: 'Stickers' },
  { id: 'doodles', title: 'Personas (doodles)' }, { id: 'banderas', title: 'Banderas' },
];
/** Un cajón de «Dibujos de qillqa»: cada categoría de `recursos.ts` y, al final, las ilustraciones sueltas. Una categoría nueva cae sola como un cajón más. */
interface Cajon { name: string; list: Asset[] }
const CAJONES: Cajon[] = [
  ...RECURSO_CATEGORIES.map((name) => ({ name, list: RECURSOS.filter((r) => r.category === name) as Asset[] })),
  { name: 'Ilustraciones', list: ASSETS.filter((a) => a.pack === 'dibujos') },
].filter((c) => c.list.length);
const DIBUJOS_QILLQA = CAJONES.flatMap((c) => c.list);
const cajonOf = new Map(CAJONES.flatMap((c) => c.list.map((a) => [a, c.name] as const)));
/** Cuatro de muestra para la tarjeta del cajón: de los que llenan su casilla (casi cuadrados), repartidos por toda la lista para que no salgan cuatro parecidos. */
const muestraDe = (c: Cajon) => {
  const squarish = c.list.filter((a) => Math.min(a.w, a.h) / Math.max(a.w, a.h) > 0.72);
  const from = squarish.length >= 4 ? squarish : c.list;
  return [...new Set([0, 1, 2, 3].map((i) => from[Math.floor((i * from.length) / 4)]))];
};
/** Ocasiones: chip → etiquetas que la cuentan. Solo salen las que tienen algún asset. */
const ASSET_OCCASIONS = ([
  ['Cumpleaños', ['cumpleaños']], ['Navidad', ['navidad']], ['Año Nuevo', ['año nuevo']], ['San Valentín', ['san valentín']],
  ['Día del Cusco', ['día del cusco', 'inti raymi']], ['Fiestas Patrias', ['fiestas patrias']], ['Halloween', ['halloween']],
  ['Memes/caras', ['meme', 'caras']], ['Día de la Madre', ['día de la madre']], ['Día del Padre', ['día del padre']],
  ['Graduación', ['graduación']], ['Carnaval', ['carnaval']], ['Baby shower', ['baby shower']], ['Mascotas', ['mascotas']],
  ['Deportes', ['deportes']], ['Boda', ['boda']], ['Viajes', ['viajes']], ['Música', ['música']],
] as [string, string[]][]).filter(([, tags]) => ASSETS.some((a) => a.tags.some((t) => tags.includes(t))));

const HAY = new Map(ASSETS.map((a) => [a, plain([a.label, a.id.replace(/-/g, ' '), ...a.tags, PACKS[a.pack].label, cajonOf.get(a) ?? ''].join(' '))]));
const PREVIEW = { formas: 6, assets: 10 };
let assetQuery = '';
let assetOccasion = ALL;
/** Ocasiones a la vista antes de «N más»: unas dos líneas en el panel. */
const FEW_OCCASIONS = 4;
let occasionsOpen = false;
/** El cajón abierto de «Dibujos de qillqa» (ninguno: se ven las tarjetas de todos). */
let cajon: string | null = null;
/** De dónde se entró al cajón: volver deja el panel donde estaba y el foco en su tarjeta. */
let cajonFrom = 0;
const expanded = new Set<string>();
/** Capa cuyo elemento se está cambiando («Cambiar elemento» del inspector). */
let replacing: string | null = null;

type FigItem = [label: string, fig: FigureId, extra: Partial<ReturnType<typeof newShape>>];
const FIG_ITEMS: FigItem[] = [
  ...Object.entries(FIGURES).map(([id, label]) => [label, id as FigureId, {}] as FigItem),
  ['Aro', 'circle', { filled: false, stroke: 1.2 }],
  ['Franja', 'rect', { h: 10 }],
];

function figureButton([label, fig, extra]: FigItem) {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'figura' });
  b.setAttribute('aria-label', `Agregar ${label}`);
  b.title = label;
  b.append(figureThumb(fig, 48, extra.filled === false, Boolean(extra.h)), Object.assign(document.createElement('span'), { textContent: label }));
  b.addEventListener('click', () => {
    const [W, H] = faceBox(shape()), F = Math.min(W, H);
    const l = { ...newShape(fig, F * 0.4, accent()), strokeColor: ink(), name: label, ...extra };
    if (label === 'Aro') Object.assign(l, { w: F - 6, h: F - 6 });
    if (label === 'Franja') Object.assign(l, { w: isButton(S.d.shape) ? shape().side : W, h: F * 0.25 });
    addLayer(l);
  });
  return b;
}

/** Lo que se dibuja solo con un dato: se escribe el origen y el destino, o lo que dice el código. */
const DRAWN: [label: string, words: string, art: string, add: () => void][] = [
  ['Ruta', 'ruta carretera mapa camino distancia kilometros km altura viaje', '<circle cx="9" cy="38" r="3.5" fill="currentColor"/><circle cx="39" cy="9" r="3.5" fill="currentColor"/><path d="M9 38c8 0 2-10 10-12s6 6 12 3-3-9 1-13 7-1 7-7"/>', agregarRuta],
  ['Código QR', 'codigo qr enlace escanear mensaje', '<path d="M8 8h11v11H8zM29 8h11v11H29zM8 29h11v11H8z"/><path fill="currentColor" stroke="none" d="M12 12h3v3h-3zM33 12h3v3h-3zM12 33h3v3h-3zM27 27h5v5h-5zM35 27h6v4h-6zM27 36h4v5h-4zM34 34h7v7h-7z"/>', () => agregarQR()],
];
function drawnButton([label, , art, add]: (typeof DRAWN)[number]) {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'figura', title: label });
  b.innerHTML = `<svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art}</svg><span>${label}</span>`;
  b.setAttribute('aria-label', `Agregar ${label}`);
  b.addEventListener('click', add);
  return b;
}

const assetSrc = (a: Asset) => assetUrl(a.file);
/** La miniatura se pide al acercarse: `loading="lazy"` adelanta tanto que «Ver todo» las bajaba casi todas de golpe. */
const soon = new IntersectionObserver((list) => {
  for (const { isIntersecting, target } of list) if (isIntersecting) { soon.unobserve(target); (target as HTMLImageElement).src = (target as HTMLImageElement).dataset.src!; }
}, { rootMargin: '200px', scrollMargin: '200px' } as IntersectionObserverInit);

function assetButton(a: Asset) {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'asset', title: a.pack === 'recursos' ? a.label : `${a.label} · ${PACKS[a.pack].credit}`, draggable: true });
  b.setAttribute('aria-label', `${replacing ? 'Cambiar a' : 'Agregar'} ${a.label}`);
  b.append(lazyImg(a, 40));
  b.addEventListener('click', () => {
    const l = replacing ? S.d.layers.find((x) => x.id === replacing) : undefined;
    if (l && isAsset(l)) { swapAsset(l, a); stopReplace(); if (a.pack !== 'recursos') select(l.id); return; }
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
    search.dataset.placeholder = search.placeholder;
    search.addEventListener('input', () => { assetQuery = search.value; drawAssetSections(); });
    $('[data-asset-replace-cancel]', panel).addEventListener('click', stopReplace);
    // Escape cierra el cajón abierto; con algo escrito, primero lo borra (eso lo hace el buscador solo)
    panel.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !cajon || e.defaultPrevented || (e.target === search && search.value)) return;
      e.preventDefault();
      leaveCajon();
    });
  }
  drawOccasions();
  drawAssetSections();
}

/** Las ocasiones en varias líneas, nada escondido de costado: unas pocas y «N más» para las demás (la elegida siempre se ve). */
function drawOccasions() {
  const all = ASSET_OCCASIONS.map(([o]) => o), folds = all.length > FEW_OCCASIONS + 1;
  const few = !folds || occasionsOpen ? all : all.filter((o, i) => i < FEW_OCCASIONS || o === assetOccasion);
  const row = chipRow({ label: 'Ocasión', values: few, current: assetOccasion, scope: 'elementos', pick: (v) => { assetOccasion = v; drawElements(); } });
  if (folds) {
    const rest = all.length - few.length;
    const more = Object.assign(document.createElement('button'), { type: 'button', className: 'mas-chips', textContent: occasionsOpen ? 'Menos' : `${rest} más` });
    more.dataset.occasionsMore = '';
    more.setAttribute('aria-expanded', String(occasionsOpen));
    more.setAttribute('aria-label', occasionsOpen ? 'Ver menos ocasiones' : `Ver ${rest} ocasiones más`);
    more.addEventListener('click', () => { occasionsOpen = !occasionsOpen; drawOccasions(); $<HTMLElement>('[data-occasions-more]').focus(); });
    $('.estilos', row).append(more);
  }
  $('[data-asset-occasions]').replaceChildren(row);
}

/** Lo que se desliza: el panel en la computadora, la página en el teléfono. */
const panelScroller = () => { const p = $('.panel'); return p.scrollHeight > p.clientHeight + 1 && getComputedStyle(p).overflowY !== 'visible' ? p : document.scrollingElement!; };

/** Abre un cajón en el mismo panel, desde arriba, con el foco en «Todos los dibujos». */
function enterCajon(name: string) {
  const s = panelScroller();
  cajonFrom = s.scrollTop;
  cajon = name;
  drawAssetSections();
  const top = $('[data-panel="elementos"]').getBoundingClientRect().top - (s === document.scrollingElement ? $('.riel').getBoundingClientRect().bottom : s.getBoundingClientRect().top);
  if (top < 0) s.scrollTop += top;
  $<HTMLElement>('[data-asset-back]').focus({ preventScroll: true });
}
/** Vuelve a las tarjetas: el panel queda donde estaba y el foco en la tarjeta del cajón. Lo buscado adentro se borra. */
function leaveCajon() {
  const from = cajon;
  cajon = null;
  const search = $<HTMLInputElement>('[data-asset-search]');
  if (search.value) { search.value = ''; assetQuery = ''; }
  drawAssetSections();
  panelScroller().scrollTop = cajonFrom;
  if (from) document.querySelector<HTMLElement>(`[data-asset-sections] [data-cajon="${CSS.escape(from)}"]`)?.focus({ preventScroll: true });
}

function lazyImg(a: Asset, size: number) {
  const img = Object.assign(document.createElement('img'), { alt: '', decoding: 'async', width: size, height: size, draggable: false });
  img.dataset.src = assetSrc(a);
  soon.observe(img);
  return img;
}

/** La tarjeta de un cajón: cuatro de muestra, su nombre y cuántos trae. */
function cajonButton(c: Cajon) {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'cajon' });
  b.dataset.cajon = c.name;
  b.setAttribute('aria-label', `${c.name}, ${c.list.length} ${c.list.length === 1 ? 'dibujo' : 'dibujos'}`);
  const muestra = Object.assign(document.createElement('span'), { className: 'cajon-muestra' });
  muestra.setAttribute('aria-hidden', 'true');
  muestra.append(...muestraDe(c).map((a) => lazyImg(a, 48)));
  b.append(muestra, Object.assign(document.createElement('span'), { className: 'cajon-nombre', textContent: c.name }), Object.assign(document.createElement('span'), { className: 'cajon-cuantos', textContent: String(c.list.length) }));
  b.addEventListener('click', () => enterCajon(c.name));
  return b;
}

/** El cajón abierto: «Todos los dibujos», su nombre y el buscador mirando solo adentro. */
function drawWhere(c?: Cajon) {
  const box = $('[data-asset-where]'), search = $<HTMLInputElement>('[data-asset-search]');
  box.hidden = !c;
  $('[data-asset-occasions]').hidden = Boolean(c);
  search.placeholder = c ? `Buscar en ${c.name}…` : search.dataset.placeholder ?? search.placeholder;
  if (!c) { box.replaceChildren(); return; }
  const back = Object.assign(document.createElement('button'), { type: 'button', className: 'volver-a' });
  back.dataset.assetBack = '';
  back.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 4-6 6 6 6"/></svg>';
  back.append('Todos los dibujos');
  back.addEventListener('click', leaveCajon);
  const h = Object.assign(document.createElement('h3'), { textContent: `${c.name} ` });
  h.append(Object.assign(document.createElement('span'), { className: 'cuando', textContent: `${c.list.length} ${c.list.length === 1 ? 'dibujo' : 'dibujos'}` }));
  box.replaceChildren(back, h);
}

function drawAssetSections() {
  const box = $('[data-asset-sections]');
  const words = plain(assetQuery).split(/\s+/).filter(Boolean);
  const inside = cajon ? CAJONES.find((c) => c.name === cajon) : undefined;
  if (!inside) cajon = null;
  drawWhere(inside);
  const occ = inside || assetOccasion === ALL ? undefined : ASSET_OCCASIONS.find(([o]) => o === assetOccasion)?.[1];
  const filtering = words.length > 0 || Boolean(occ);
  const replaceNote = $('[data-asset-replace]');
  replaceNote.hidden = !replacing;
  box.replaceChildren();
  if (inside) {
    const found = inside.list.filter((a) => matches(a, words));
    if (found.length) {
      const grid = Object.assign(document.createElement('div'), { className: 'assets recursos' });
      grid.setAttribute('role', 'group');
      grid.setAttribute('aria-label', inside.name);
      grid.append(...found.map(assetButton));
      box.append(grid);
      return;
    }
    const everywhere = Object.assign(document.createElement('button'), { type: 'button', className: 'enlace', textContent: 'Buscar en todos los elementos' });
    everywhere.addEventListener('click', () => { cajon = null; drawAssetSections(); $<HTMLInputElement>('[data-asset-search]').focus(); });
    const note = Object.assign(document.createElement('p'), { className: 'nota', textContent: `Nada con «${assetQuery.trim()}» en ${inside.name}. ` });
    note.append(everywhere);
    box.append(note);
    return;
  }
  let total = 0;
  for (const sec of SECTIONS) {
    // con una ocasión elegida las formas no aplican; al buscar, se buscan por nombre
    const figs = sec.id === 'formas' ? (occ || replacing ? [] : FIG_ITEMS.filter(([label]) => words.every((w) => plain(label).includes(w)))) : [];
    const drawn = sec.id === 'vivos' && !occ && !replacing ? DRAWN.filter(([label, hay]) => words.every((w) => plain(`${label} ${hay}`).includes(w))) : [];
    const own = sec.id === QILLQA;
    const pool: Asset[] = own ? DIBUJOS_QILLQA : ASSETS.filter((a) => a.pack === sec.id);
    const assets = sec.id === 'formas' || sec.id === 'vivos' ? [] : pool.filter((a) => matches(a, words, occ));
    const n = figs.length + drawn.length + assets.length;
    if (!n) continue;
    total += n;
    const wrap = Object.assign(document.createElement('section'), { className: 'elementos-seccion' });
    wrap.dataset.sec = sec.id;
    const head = Object.assign(document.createElement('div'), { className: 'seccion-cabeza' });
    const h = Object.assign(document.createElement('h3'), { textContent: sec.title });
    head.append(h);
    wrap.append(head);
    // sin buscar, los dibujos propios se ven por cajones: todas las categorías a la vista, cada una con su muestra
    if (own && !filtering) {
      head.append(Object.assign(document.createElement('span'), { className: 'seccion-cuenta', textContent: String(n) }));
      const doors = Object.assign(document.createElement('div'), { className: 'cajones' });
      doors.setAttribute('role', 'group');
      doors.setAttribute('aria-label', sec.title);
      doors.append(...CAJONES.map(cajonButton));
      wrap.append(doors);
      box.append(wrap);
      continue;
    }
    const limit = sec.id === 'formas' ? PREVIEW.formas : PREVIEW.assets;
    const open = filtering || expanded.has(sec.id) || n <= limit;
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
    const grid = Object.assign(document.createElement('div'), { className: sec.id === 'formas' || sec.id === 'vivos' ? 'figuras' : own ? 'assets recursos' : 'assets' });
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', sec.title);
    if (figs.length) grid.append(...(open ? figs : figs.slice(0, limit)).map(figureButton));
    if (drawn.length) grid.append(...drawn.map(drawnButton));
    if (assets.length) grid.append(...(open ? assets : assets.slice(0, limit)).map(assetButton));
    wrap.append(grid);
    box.append(wrap);
  }
  if (!total) box.append(Object.assign(document.createElement('p'), { className: 'nota', textContent: 'Nada con ese nombre. Prueba con otra palabra (corazón, llama, fiesta…).' }));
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

/* ---------- texto ---------- */

/** Lado corto de lo que se ve: un título entra igual en un polo que en la banda de la luneta. */
const short = () => Math.min(...faceBox(shape()));
const TEXTS: { label: string; make: () => Partial<TextLayer>; arc?: 'arc-top' | 'arc-bottom' }[] = [
  { label: 'Título', make: () => ({ text: 'Título', font: 'Anton', size: short() * 0.22 }) },
  { label: 'Subtítulo', make: () => ({ text: 'Subtítulo', font: 'Archivo Black', size: short() * 0.11 }) },
  { label: 'Texto chico', make: () => ({ text: 'texto chico', font: 'Bricolage Grotesque Variable', weight: 700, size: short() * 0.07 }) },
  { label: 'A mano', make: () => ({ text: 'a mano', font: 'Pacifico', size: short() * 0.15 }) },
  { label: 'Arco arriba', make: () => ({ text: 'ARCO ARRIBA', font: 'Archivo Black', size: isButton(S.d.shape) ? 5 : short() * 0.1, spacing: 0.3 }), arc: 'arc-top' },
  { label: 'Arco abajo', make: () => ({ text: 'arco abajo', font: 'Rubik Mono One', size: isButton(S.d.shape) ? 4 : short() * 0.08 }), arc: 'arc-bottom' },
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
      const l = { ...newText(), ...t.make(), color: ink(), outlineColor: inkFrom(palette(), ink()) } as TextLayer;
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

/* un sticker hecho de una imagen: queda listo, con el borde a la mano para cambiarle color y ancho */
const stickerFile = $<HTMLInputElement>('[data-sticker-file]');
stickerFile.addEventListener('change', async () => {
  const file = stickerFile.files?.[0];
  stickerFile.value = '';
  if (!file) return;
  say('Creando el sticker…');
  const cut = await importCut(file).catch(() => undefined);
  if (!cut) return toast('No pude abrir esa imagen. Prueba con un PNG, JPG o WebP.');
  if (cut === 'empty') return toast(EMPTY_CUT);
  const name = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim().slice(0, 60);
  const made = stickerOf(cut.photo, cut.aspect, name, isSticker(S.d.shape) ? S.d.shape : undefined), [l] = made.layers;
  // los colores que se ofrecen para el borde salen de la imagen
  if (cut.colors.length) made.palette = build(cut.colors, true).colors;
  // al quitarle el fondo, el dibujo vuelve a llenar la medida
  if (l.type === 'image') keepRoom(l, stickerRoom(made.shape));
  await addDesign(made);
  if (narrow.matches) show(null);
  reveal('Corte');
  if (cut.solid) offerCutout(l); else say('Sticker creado. Elige el color y el ancho del borde en «Corte».');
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

const TILE: Partial<Record<PatternId, number>> = { tocapu: 10, kene: 10, flores: 10, escoces: 9, rayos: 8, estrellas: 9 };

/** Fondos para elegir, siempre con los colores de la paleta: lisos, degradados y cada tejido en dos repartos. */
function backsFor(colors: string[]): Partial<Background>[] {
  const [dark, m1, m2, m3, light] = colors, mix = combos(colors);
  return [
    ...[m1, m2, m3, dark, light].map((a) => ({ kind: 'solid', a }) as const),
    { kind: 'gradient', a: m3, b: m2, angle: 160 }, { kind: 'gradient', a: m1, b: dark, angle: 180 }, { kind: 'gradient', a: light, b: m1, angle: 135 },
    ...(Object.keys(PATTERNS) as PatternId[]).flatMap((p, i) => [mix[i % mix.length], mix[(i + 3) % mix.length]].map(({ a, b, c }) => (
      // giro, opacidad y tercer color se escriben siempre para no heredar los del fondo actual
      { kind: 'pattern', pattern: p, tile: TILE[p] ?? 8, rot: 0, alpha: 1, a, b, c: PATTERNS_C.includes(p) ? c : undefined } as const))),
  ];
}
let backsKey = '';
const backsNow = () => `${S.d.shape}|${palette().join()}`;

function drawBacks() {
  const grid = $('[data-backs]');
  backsKey = backsNow();
  grid.innerHTML = '';
  for (const b of backsFor(palette())) {
    const btn = Object.assign(document.createElement('button'), { type: 'button', className: 'fondo-boton' });
    btn.setAttribute('aria-label', b.kind === 'pattern' ? `Tejido ${PATTERNS[b.pattern!]}` : b.kind === 'gradient' ? 'Degradado' : `Liso ${b.a}`);
    btn.append(backThumb({ ...S.d.bg, ...b } as Background, S.d.shape, 56));
    btn.addEventListener('click', () => { pinPalette(); S.d.bg = { ...S.d.bg, ...b } as Background; commit(); select(null); reveal('Fondo'); });
    grid.append(btn);
  }
  markBack();
}
/** Marca el fondo puesto (aunque le hayan cambiado el tamaño o el giro). */
function markBack() {
  const now = S.d.bg, list = backsFor(palette());
  document.querySelectorAll<HTMLElement>('[data-backs] > button').forEach((b, i) => {
    const x = list[i];
    b.setAttribute('aria-pressed', String(x.kind === now.kind && x.a === now.a && (x.kind === 'solid' || x.b === now.b) && (x.kind !== 'pattern' || x.pattern === now.pattern)));
  });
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
  bar.replaceChildren(chipRow({ label: 'Ocasión', values: FRAME_TAGS.map(cap), current: frameTag === ALL ? ALL : cap(frameTag), scope: 'marcos', pick: (v) => { frameTag = v === ALL ? ALL : v.toLowerCase(); drawFrames(); } }));
  const grid = $('[data-frames]');
  grid.innerHTML = '';
  const fits = framesFit(S.d.shape);
  bar.hidden = !fits;
  $('[data-frame-none]').hidden = fits;
  $('[data-frame-about]').hidden = !fits;
  if (!fits) return;
  const now = S.d.frame?.id;
  const ids = FRAME_IDS.filter((id) => frameTag === ALL || FRAMES[id].tags.includes(frameTag) || FRAMES[id].tags.includes('todo'));
  const pick = (id: FrameId | null) => {
    if ((S.d.frame?.id ?? null) === id) return;
    if (id) { pinPalette(); S.d.frame = frameIn(id, palette()); }
    else delete S.d.frame;
    commit();
    select(null);
    if (id) reveal('Marco');
    say(id ? `Marco «${FRAMES[id].label}».` : 'Sin marco.');
  };
  const item = (id: FrameId | null) => {
    const name = id ? FRAMES[id].label : 'Sin marco';
    const d: Design = { ...S.d, frame: id ? frameIn(id, palette()) : undefined };
    const li = card(d, name, () => { pick(id); drawFrames(); grid.querySelector<HTMLElement>(`[data-frame="${id ?? ''}"]`)?.focus(); });
    const b = li.querySelector('button')!;
    b.dataset.frame = id ?? '';
    b.setAttribute('aria-pressed', String((now ?? null) === id));
    b.setAttribute('aria-label', name);
    return li;
  };
  grid.append(item(null), ...ids.map(item));
}

/* ---------- capas ---------- */

/** Un tono estable por grupo, para distinguir dos grupos en la lista. */
const groupHue = (id: string) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

function layerRow(l: Layer) {
  const i = S.d.layers.indexOf(l), n = S.d.layers.length;
  const name = esc(nameOf(l));
  const kind = KIND_ICON[l.type];
  // las capas de un mismo grupo llevan una marca del mismo color
  const g = l.group ? `<span class="capa-grupo" style="--g:${groupHue(l.group)}" title="En un grupo" aria-label="(en grupo)"></span>` : '';
  return `<li class="capa${l.hidden ? ' oculta' : ''}" aria-current="${l.id === S.sel || S.many.includes(l.id)}" data-id="${l.id}">
      <button type="button" class="capa-nombre" data-act="select"><span class="capa-tipo" aria-hidden="true">${kind}</span><span class="capa-etiqueta">${name}</span>${g}</button>
      <span class="capa-botones">
        <button type="button" data-act="up" aria-label="Subir ${name}" ${i === n - 1 ? 'disabled' : ''}>${ICON.up}</button>
        <button type="button" data-act="down" aria-label="Bajar ${name}" ${i === 0 ? 'disabled' : ''}>${ICON.down}</button>
        <button type="button" data-act="lock" aria-pressed="${Boolean(l.locked)}" aria-label="${l.locked ? 'Desbloquear' : 'Bloquear'} ${name}">${l.locked ? ICON.lock : ICON.open}</button>
        <button type="button" data-act="hide" aria-pressed="${l.hidden}" aria-label="${l.hidden ? 'Mostrar' : 'Ocultar'} ${name}">${l.hidden ? ICON.off : ICON.eye}</button>
      </span>
    </li>`;
}
/** Un dibujo de muchas partes ocupa un renglón; se abre para elegir una sola. Lo que no se ve seguido en la pila va aparte. */
const FOLD = 3;
const unfolded = new Set<string>();
function layerRows(list: Layer[]) {
  const out: string[] = [];
  for (let i = 0; i < list.length;) {
    const { group } = list[i];
    let j = i + 1;
    while (group && list[j]?.group === group) j++;
    const run = list.slice(i, j);
    i = j;
    if (run.length < FOLD) { out.push(...run.map(layerRow)); continue; }
    const key = `${group}:${run.at(-1)!.id}`, open = unfolded.has(key) || run.some((l) => l.id === S.sel), off = run.every((l) => l.hidden);
    const name = run.every((l) => l.type === 'shape') ? 'Dibujo' : 'Grupo', all = S.many.length > 0 && run.every((l) => l.hidden || l.locked || S.many.includes(l.id));
    out.push(`<li class="capa capa-junta${off ? ' oculta' : ''}" aria-current="${all}" data-run="${key}">
      <button type="button" class="capa-nombre" data-act="run"><span class="capa-tipo" aria-hidden="true">${KIND_ICON.shape}</span><span class="capa-etiqueta">${name}, ${run.length} partes</span><span class="capa-grupo" style="--g:${groupHue(group!)}"></span></button>
      <span class="capa-botones">
        <button type="button" data-act="run-hide" aria-pressed="${off}" aria-label="${off ? 'Mostrar' : 'Ocultar'} las ${run.length} partes">${off ? ICON.off : ICON.eye}</button>
        <button type="button" class="capa-abrir" data-act="run-fold" aria-expanded="${open}" aria-label="${open ? 'Cerrar' : 'Ver'} las partes">${ICON.down}</button>
      </span>
    </li>`, ...(open ? run.map(layerRow) : []));
  }
  return out.join('');
}
/** Las capas de un renglón juntado: las del grupo que están seguidas hasta la de más abajo. */
function runOf(key: string) {
  const [group, last] = key.split(':'), list = S.d.layers, at = list.findIndex((l) => l.id === last);
  let end = at;
  // en un proyecto, entre una y otra puede haber una capa de la otra lista
  while (list[end + 1] && (list[end + 1].group === group || scopeOf(list[end + 1]) !== scopeOf(list[at]))) end++;
  return list.slice(Math.max(at, 0), end + 1).filter((l) => l.group === group && scopeOf(l) === scopeOf(list[at]));
}
const BACKGROUND = icon('<rect x="2.5" y="2.5" width="11" height="11" rx="1.5"/><path d="m2.5 9 6.5-6.5M6 13.5l7.5-7.5"/>');
function drawLayers() {
  const top = [...S.d.layers].reverse(), rows = layerRows;
  const head = (title: string, about: string) => `<li class="capas-titulo"><b>${esc(title)}</b><span>${about}</span></li>`;
  const ground = `<li class="capa capa-fondo" aria-current="${S.sel === null && !S.many.length}"><button type="button" class="capa-nombre" data-act="background"><span class="capa-tipo" aria-hidden="true">${BACKGROUND}</span>Fondo</button></li>`;
  const own = top.filter((l) => scopeOf(l) === 'own'), common = top.filter((l) => scopeOf(l) === 'master');
  // en un proyecto, primero lo de esta pieza y después lo que comparte con las otras
  $('[data-layers]').innerHTML = inProject()
    ? head(here(), 'Solo en esta pieza') + (rows(own) || '<li class="nota">Nada propio: todo es igual en las demás.</li>') + head('Máster', 'Cambia en todas las piezas') + (rows(common) || '<li class="nota">Elige una capa y márcala «En todas» para compartirla.</li>') + ground
    : rows(top) + ground;
}

$('[data-layers]').addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-act]');
  if (!btn) return;
  const act = btn.dataset.act!;
  if (act === 'background') return select(null);
  const key = btn.closest<HTMLElement>('[data-run]')?.dataset.run;
  if (key) {
    const run = runOf(key);
    if (act === 'run') return selectMany(run.filter((l) => !l.hidden && !l.locked).map((l) => l.id));
    if (act === 'run-hide') { const off = !run.every((l) => l.hidden); run.forEach((l) => (l.hidden = off)); commit(); emit('select'); }
    if (act === 'run-fold') {
      const open = btn.getAttribute('aria-expanded') === 'true';
      if (open) { unfolded.delete(key); if (run.some((l) => l.id === S.sel)) select(null); } else unfolded.add(key);
      drawLayers();
    }
    document.querySelector<HTMLButtonElement>(`[data-layers] [data-run="${key}"] [data-act="${act}"]`)?.focus();
    return;
  }
  const id = btn.closest<HTMLElement>('[data-id]')!.dataset.id!;
  // Mayús/⌘ + clic: suma o quita la capa de la selección
  if (act === 'select' && (e.shiftKey || e.metaKey || e.ctrlKey)) {
    const now = pickedIds();
    return selectMany(now.includes(id) ? now.filter((x) => x !== id) : [...now, id]);
  }
  if (act === 'select') return select(id);
  if (act === 'up') step(id, 1);
  if (act === 'down') step(id, -1);
  if (act === 'hide') toggle(id, 'hidden');
  if (act === 'lock') toggle(id, 'locked');
  document.querySelector<HTMLButtonElement>(`[data-layers] [data-id="${id}"] [data-act="${act}"]`)?.focus();
});

/* ---------- mis diseños ---------- */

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
  say(list.length === 1 ? 'Duplicado.' : `${list.length} diseños duplicados.`);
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

/** Medida del diseño y, si es un botón, sus copias. */
function metaOf(x: Design) {
  const sh = shapeOf(x.shape);
  return sh.family === 'area' ? `${sh.label} · ${sh.mm}` : `×${x.qty} · ${sh.label} ${sh.mm}`;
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
    pic.className = surfaceClass(x.shape);
    openBtn.append(pic);
    openBtn.addEventListener('click', () => open(x.id));
    const info = document.createElement('span');
    info.className = 'boton-texto';
    info.innerHTML = `<span class="boton-nombre">${esc(x.name)}</span><span class="boton-meta mono">${x.draft ? 'sin cambios · no se guarda' : metaOf(x)}</span>`;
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
  say(`${S.d.name}. El anterior quedó en «Mis diseños».`);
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
    void removeWithUndo(ids, ids.length === 1 ? `«${real.find((x) => x.id === ids[0])?.name}»` : `${ids.length} diseños`);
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
    if (tab === 'plantillas') refreshTemplates();
    if (tab === 'elementos' && !$('[data-panel="elementos"]').dataset.built) drawElements();
    if (tab === 'texto') drawTexts();
    if (tab === 'fotos') drawPhotos();
    baseFor();
    if (tab === 'fondo') partNow() === 'marco' ? drawFrames() : drawBacks();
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
  else if (tab === 'paletas') drawPalettes();
  else if (tab === 'fondo' && partNow() === 'fondo') { backsKey !== backsNow() ? drawBacks() : markBack(); }
  // marcos: solo la marca del elegido; las miniaturas se rehacen al guardar
  else if (tab === 'fondo' && partNow() === 'marco') document.querySelectorAll<HTMLElement>('[data-frames] [data-frame]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.frame === (S.d.frame?.id ?? ''))));
});
on(['library', 'photos', 'open'], draw);
on(['change', 'open'], baseFor);

export const startPanels = () => show(tab || null);
export const openPanel = show;
export const openBase = (part: BasePart) => { setBase(part, false); show('fondo'); };
