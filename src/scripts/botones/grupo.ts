// Vista de grupo: varias piezas de «Mis diseños» (y fotos) juntas sobre el tapete, a escala real, para ver cómo quedan
// antes de imprimir. Se arrastran a donde sea y quedan donde se sueltan; el imán las pega a las demás (a la separación
// elegida) y al borde. Se ponen sobre una refri, una laptop, una mochila o un cuadro, y al tocar una se edita. El grupo guarda qué piezas van y dónde (`lib/botones/grupos.ts`),
// en este navegador; viaja en la copia de todo con los demás ajustes. Imprimir sigue sacando todo lo que tiene copias.
import {
  FONDOS, FOTO_LADOS, GRUPO_MAX, IMAN, acomodar, alLado, caja, centrar, claveDe, colorDe, enLectura, escribirGrupos, imantar,
  leerGrupos, medidaDe as medidaFondoDe, medidaFondo, nombreLibre, superficie, zonaUtil, type Caja, type FondoId, type Grupo, type Guia, type Medida, type Pieza,
} from '../../lib/botones/grupos';
import { luma } from '../../lib/botones/color';
import { newDesign, uid, type Design } from '../../lib/botones/model';
import { cutSize, isSticker } from '../../lib/botones/pieza';
import * as store from '../../lib/botones/store';
import { faceBox, isButton, shapeOf, surfaceClass } from '../../lib/productos/superficies';
import { armado } from '../../lib/proyectos/armado';
import { another, isLinked, linkPieces } from '../../lib/proyectos/maestro';
import { closePop, togglePop } from './controls';
import {
  S, addDesign, bitmaps, emit, ensurePhoto, ensurePhotos, esc, history, hooks, importPhoto, loadFonts, mates, on, open, photoLibrary,
  removeDesigns, saved, say, sources, toast,
} from './state';
import { faceThumb, thumb } from './thumbs';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
// «grupos» ya es del inspector (sus secciones abiertas): estos son los grupos de piezas
/** Las capas renderizadas de las superficies (generadores/mockups/escenas/superficie-*.html). */
const MOCKUPS = `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}mockups/`;
const CAPAS: Partial<Record<FondoId, string[]>> = {
  cuadro: ['marco', 'tela-sombra', 'tela-brillo'],
  refri: ['puerta-sombra', 'puerta-brillo', 'junta', 'tirador'],
  mochila: ['tinte', 'sombra', 'brillo', 'fijo', 'tela-sombra'],
};
const KEY = 'qillqa:botones:juntos', NOW = 'qillqa:botones:juntos-abierto', VIEW = 'qillqa:botones:vista';

const stage = $('[data-stage]'), host = $('[data-group]'), board = $('[data-group-board]'), ground = $('[data-group-ground]'), guides = $('[data-group-guides]');
const empty = $('[data-group-empty]'), foot = $('[data-group-foot]'), tones = $('[data-group-tones]');
const sizeBox = $('[data-group-size]'), sizeW = $<HTMLInputElement>('[data-group-w]'), sizeH = $<HTMLInputElement>('[data-group-h]'), sizeReset = $<HTMLButtonElement>('[data-group-size-reset]');
const magnetBtn = $<HTMLButtonElement>('[data-group-magnet]'), gapSel = $<HTMLSelectElement>('[data-group-gap]'), arrangeBtn = $<HTMLButtonElement>('[data-group-arrange]');
const switcher = $('[data-group-switch]'), bar = $('[data-group-bar]'), nameLabel = $('[data-group-name]');
const pickBtn = $<HTMLButtonElement>('[data-group-pick]'), addBtn = $<HTMLButtonElement>('[data-group-add-open]'), hereBtn = $<HTMLButtonElement>('[data-group-here]');
const menu = $('[data-group-menu]'), adder = $('[data-group-add]'), dupMenu = $('[data-group-dup]');

/* ---------- guardado ---------- */

function load(): Grupo[] {
  try { return leerGrupos(JSON.parse(localStorage.getItem(KEY) ?? 'null')); } catch { return []; }
}
let grupos = load();
let activeId = localStorage.getItem(NOW) ?? '';
let showing = false;
/** Ya se sacaron de los grupos los diseños que no existen. */
let pruned = false;

function save() {
  try {
    localStorage.setItem(KEY, escribirGrupos(grupos));
    localStorage.setItem(NOW, activeId);
  } catch { toast('Este navegador no deja guardar el grupo: hay poco espacio.'); }
}
const current = () => grupos.find((g) => g.id === activeId);
/** Después de abrir una copia, que pudo traer grupos. */
export function reloadGroups() {
  grupos = load();
  if (!current()) activeId = '';
  pruned = false;
  draw();
}

/* ---------- deshacer (en la vista de grupo, ⌘Z deshace lo del grupo) ---------- */

type Snap = string;
let past: Snap[] = [], future: Snap[] = [];
const snap = (): Snap => JSON.stringify({ grupos, activeId });
function restore(s: Snap) {
  const o = JSON.parse(s) as { grupos: Grupo[]; activeId: string };
  grupos = leerGrupos(o.grupos);
  activeId = o.activeId;
  save();
  draw();
}
/** Un cambio del grupo, con su paso para deshacer. */
function change(fn: (g: Grupo) => void, g = current()) {
  if (!g) return;
  past.push(snap());
  if (past.length > 100) past.shift();
  future = [];
  fn(g);
  g.updated = Date.now();
  save();
  draw();
}
function travel(from: Snap[], to: Snap[]) {
  const s = from.pop();
  if (s === undefined) return;
  to.push(snap());
  restore(s);
  say(from === past ? 'Deshecho.' : 'Rehecho.');
}
const undoBtn = $<HTMLButtonElement>('[data-undo]'), redoBtn = $<HTMLButtonElement>('[data-redo]');
/** Los botones de arriba dicen lo del grupo mientras se ve el grupo. */
function syncUndo() {
  const h = showing ? { undo: past.length > 0, redo: future.length > 0 } : history();
  undoBtn.disabled = !h.undo;
  redoBtn.disabled = !h.redo;
}
for (const [b, back] of [[undoBtn, true], [redoBtn, false]] as const) {
  b.addEventListener('click', (e) => {
    if (!showing) return;
    e.stopImmediatePropagation();
    travel(back ? past : future, back ? future : past);
  }, true);
}

/* ---------- las piezas ---------- */

const designOf = (p: Pieza) => (p.kind === 'diseno' ? S.designs.find((d) => d.id === p.design && !d.template) : undefined);
const nameOf = (p: Pieza) => (p.kind === 'diseno' ? designOf(p)?.name ?? 'Diseño' : 'Foto');
/** ¿Se puede mostrar? Un diseño borrado (o un borrador que se dejó) no; si vuelve con «Deshacer», reaparece. */
const alive = (p: Pieza) => (p.kind === 'diseno' ? Boolean(designOf(p)) : bitmaps.has(p.photo) || photoLibrary().includes(p.photo));

const sizes = new Map<string, { key: string; m: Medida }>();
/** Lo que mide la pieza armada, en mm: la cara de un botón, el contorno de un sticker, el área de un producto, la foto. */
function medidaDe(p: Pieza): Medida {
  if (p.kind === 'foto') {
    const b = bitmaps.get(p.photo), a = b ? b.width / b.height : 1;
    return a >= 1 ? [p.w, p.w / a] : [p.w * a, p.w];
  }
  const d = designOf(p)!, sh = shapeOf(d.shape);
  if (isButton(d.shape)) return [sh.face, sh.face];
  if (!isSticker(d.shape)) return faceBox(sh);
  // el contorno depende de sus fotos: se vuelve a medir cuando llegan
  const key = `${d.updated}|${d.layers.map((l) => (l.type === 'image' ? Number(bitmaps.has(l.photo)) : '')).join('')}`, hit = sizes.get(d.id);
  if (hit?.key === key) return hit.m;
  const m = cutSize(d, sources, 'quick');
  sizes.set(d.id, { key, m });
  return m;
}

/** Cambia cuando hay que volver a pintar las caras: llegó una foto o una letra. */
let gen = 0;
const faces = new Map<string, { key: string; c: HTMLCanvasElement }>();
function caraDe(p: Pieza, px: number) {
  const d = designOf(p), key = `${gen}|${Math.round(px / 24)}|${d?.updated ?? ''}|${p.kind === 'foto' ? p.photo : ''}`, hit = faces.get(claveDe(p));
  if (hit?.key === key) return hit.c;
  let c: HTMLCanvasElement;
  if (d) c = faceThumb(d, Math.max(48, Math.round(px)));
  else {
    const b = bitmaps.get((p as Extract<Pieza, { kind: 'foto' }>).photo), [w, h] = medidaDe(p), k = Math.max(48, px) / Math.max(w, h);
    c = Object.assign(document.createElement('canvas'), { width: Math.round(w * k), height: Math.round(h * k) });
    if (b) c.getContext('2d')!.drawImage(b, 0, 0, c.width, c.height);
  }
  c.className = d ? surfaceClass(d.shape) : 'foto';
  faces.set(claveDe(p), { key, c });
  return c;
}

/* ---------- dibujo ---------- */

/** px de pantalla por mm, y dónde cae el mm 0 (el centro de la superficie). Solo cambian al abrir el grupo, al cambiar de
 * superficie o de tamaño de ventana, al sumar o quitar piezas, o si una quedó fuera de la vista: mover una no mueve las demás. */
let scale = 2, ox = 0, oy = 0, fitKey = '';
let shown: { items: Pieza[]; cajas: Caja[] } = { items: [], cajas: [] };
const nodes = new Map<string, HTMLElement>();
const TOP = 64;
const bottomOf = () => foot.offsetHeight + 24;

/** Lo que se ve, en mm. */
function visible() {
  const W = host.clientWidth, H = host.clientHeight;
  return { x: -ox / scale, y: (TOP - oy) / scale, w: W / scale, h: (H - TOP - bottomOf()) / scale };
}
function fit(g: Grupo, cajas: Caja[]) {
  const s = superficie(g.fondo), list = [...cajas, ...(s ? [s] : [])];
  const all = list.length ? caja(list) : { x: -50, y: -50, w: 100, h: 100 };
  // todo entra, con 2 cm de aire; arriba y abajo van las barras
  const W = host.clientWidth, H = host.clientHeight, top = TOP, bottom = bottomOf();
  scale = Math.max(0.4, Math.min(8, (W - 48) / (all.w + 40), (H - top - bottom) / (all.h + 40)));
  ox = W / 2 - (all.x + all.w / 2) * scale;
  oy = top + (H - top - bottom) / 2 - (all.y + all.h / 2) * scale;
}
const fuera = (c: Caja) => { const v = visible(); return c.x < v.x || c.y < v.y || c.x + c.w > v.x + v.w || c.y + c.h > v.y + v.h; };

/** Un grupo de la versión con órdenes fijos: la primera vez se acomoda (o, si era «libre», se centra) y se guarda así. */
function migrar(g: Grupo, items: Pieza[], list: Medida[]) {
  if (!g.legado) return;
  const z = zonaUtil(g.fondo);
  const cajas = g.legado === 'acomodar' ? acomodar(list, g.iman.gap, z && z.w - 2 * g.iman.gap) : centrar(items.map((p, i) => ({ x: p.x, y: p.y, w: list[i][0], h: list[i][1] })));
  items.forEach((p, i) => { p.x = cajas[i].x; p.y = cajas[i].y; });
  delete g.legado;
  save();
}

function draw() {
  if (!showing) return;
  const g = current();
  if (!g) return;
  nameLabel.textContent = g.name;
  pickBtn.setAttribute('aria-label', `Grupo: ${g.name}. Cambiar de grupo o de nombre`);
  const items = g.items.filter(alive), list = items.map(medidaDe);
  migrar(g, items, list);
  const cajas = items.map((p, i) => ({ x: p.x, y: p.y, w: list[i][0], h: list[i][1] }));
  shown = { items, cajas };
  const W = host.clientWidth, H = host.clientHeight, key = `${W}x${H}|${g.id}|${g.fondo.kind}|${medidaFondoDe(g.fondo)}|${items.length}`;
  if (!drag && key !== fitKey) { fitKey = key; fit(g, cajas); }
  const cm = scale * 10, mod = (v: number) => ((v % (cm * 5)) + cm * 5) % (cm * 5);
  host.style.setProperty('--cm', `${cm}px`);
  host.style.setProperty('--grid-x', `${mod(ox)}px`);
  host.style.setProperty('--grid-y', `${mod(oy)}px`);
  host.style.setProperty('--mm', `${scale}px`);

  const surface = superficie(g.fondo);
  ground.hidden = !surface;
  host.dataset.sobre = g.fondo.kind;
  if (surface) {
    const c = colorDe(g)!;
    ground.dataset.kind = g.fondo.kind;
    if (ground.dataset.capas !== g.fondo.kind) {
      ground.dataset.capas = g.fondo.kind;
      for (const capa of CAPAS[g.fondo.kind] ?? []) ground.style.setProperty(`--img-${capa}`, `url("${MOCKUPS}superficie-${g.fondo.kind}/${capa}.webp")`);
    }
    Object.assign(ground.style, { left: `${ox + surface.x * scale}px`, top: `${oy + surface.y * scale}px`, width: `${surface.w * scale}px`, height: `${surface.h * scale}px` });
    ground.style.setProperty('--c', c);
    ground.style.setProperty('--hilo', luma(c) > 140 ? 'rgb(0 0 0 / 0.22)' : 'rgb(255 255 255 / 0.26)');
    ground.classList.toggle('claro', luma(c) > 140);
  }

  const keys = new Set(items.map(claveDe));
  for (const [k, el] of nodes) if (!keys.has(k)) { el.remove(); nodes.delete(k); }
  const dpr = window.devicePixelRatio || 1;
  items.forEach((p, i) => {
    const k = claveDe(p), c = cajas[i];
    let el = nodes.get(k);
    if (!el) { el = piece(p); nodes.set(k, el); }
    el.style.zIndex = String(i + 1);
    el.style.width = `${c.w * scale}px`;
    el.style.height = `${c.h * scale}px`;
    if (drag?.key !== k) { el.style.left = `${ox + c.x * scale}px`; el.style.top = `${oy + c.y * scale}px`; }
    const face = caraDe(p, Math.max(c.w, c.h) * scale * dpr), cara = el.querySelector('.grupo-cara')!;
    if (cara.firstElementChild !== face) cara.replaceChildren(face);
    const label = `${nameOf(p)}, ${i + 1} de ${items.length}`;
    cara.setAttribute('aria-label', p.kind === 'diseno' ? `Editar ${label}` : label);
    const size = el.querySelector<HTMLSelectElement>('select');
    if (size && p.kind === 'foto') size.value = String(p.w);
    if (el.parentElement !== board) board.append(el);
  });
  // el orden del teclado es el de lectura
  for (const i of enLectura(cajas)) board.append(nodes.get(claveDe(items[i]))!);
  empty.hidden = items.length > 0;
  setRadio('grupo-fondo', g.fondo.kind);
  magnetBtn.setAttribute('aria-pressed', String(g.iman.on));
  gapSel.value = String(g.iman.gap);
  arrangeBtn.disabled = items.length < 2;
  drawTones(g);
  drawSize(g);
  hereBtn.hidden = !canAddHere(g);
  if (!hereBtn.hidden) hereBtn.textContent = `Sumar «${S.d.name}»`;
  // letras y fotos que faltan: al llegar se repinta
  const designs = items.map(designOf).filter((d): d is Design => Boolean(d));
  void Promise.all([loadFonts(designs), ensurePhotos(designs), ...items.map((p) => (p.kind === 'foto' ? ensurePhoto(p.photo) : null))]).then(([more]) => { if (more) { gen++; redraw(); } });
}
/** Ancho y alto de la superficie, en cm; «↺» vuelve a la de siempre. Mientras se escribe no se pisa lo escrito. */
function drawSize(g: Grupo) {
  const m = medidaFondoDe(g.fondo), base = FONDOS[g.fondo.kind];
  sizeBox.hidden = !m;
  if (!m || !base) return;
  const cm = (v: number) => String(Math.round(v * 10) / 100).replace('.', ',');
  if (document.activeElement !== sizeW) sizeW.value = cm(m[0]);
  if (document.activeElement !== sizeH) sizeH.value = cm(m[1]);
  sizeReset.hidden = g.fondo.w === undefined;
  sizeReset.title = `Volver a ${cm(base.w)} × ${cm(base.h)} cm`;
}
/** Las guías del imán mientras se arrastra. */
function drawGuides(list: Guia[]) {
  guides.replaceChildren(...list.map((l) => {
    const el = document.createElement('i');
    el.className = l.eje === 'x' ? 'v' : 'h';
    el.style.setProperty('--at', `${(l.eje === 'x' ? ox : oy) + l.at * scale}px`);
    return el;
  }));
}
let timer = 0;
const redraw = () => { clearTimeout(timer); timer = window.setTimeout(draw, 60); };

function setRadio(name: string, value: string) {
  host.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`).forEach((r) => (r.checked = r.value === value));
}
function drawTones(g: Grupo) {
  const f = FONDOS[g.fondo.kind];
  tones.hidden = !f;
  if (!f) return;
  const now = colorDe(g);
  if (tones.dataset.of !== g.fondo.kind) {
    tones.dataset.of = g.fondo.kind;
    tones.replaceChildren(...f.colors.map(([c, name]) => {
      const b = Object.assign(document.createElement('button'), { type: 'button', className: 'muestra', title: name });
      b.dataset.tone = c;
      b.style.setProperty('--c', c);
      b.setAttribute('aria-label', `${f.label} ${name.toLowerCase()}`);
      return b;
    }));
  }
  tones.querySelectorAll<HTMLElement>('[data-tone]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tone === now)));
}

const ICON = {
  dup: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5"/></svg>',
  out: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"/></svg>',
};
function piece(p: Pieza) {
  const el = document.createElement('div'), k = claveDe(p);
  el.className = 'grupo-pieza';
  el.dataset.key = k;
  el.setAttribute('role', 'listitem');
  const cara = Object.assign(document.createElement('button'), { type: 'button', className: 'grupo-cara' });
  const acts = document.createElement('span');
  acts.className = 'grupo-acciones';
  if (p.kind === 'diseno') acts.innerHTML = `<button type="button" data-dup aria-haspopup="menu" aria-expanded="false" title="Duplicar">${ICON.dup}</button>`;
  else acts.innerHTML = `<label class="grupo-lado" title="Lado largo de la foto impresa"><span class="visually-hidden">Lado largo</span><select>${FOTO_LADOS.map((w) => `<option value="${w}">${w / 10} cm</option>`).join('')}</select></label>`;
  acts.insertAdjacentHTML('beforeend', `<button type="button" data-out title="Quitar del grupo">${ICON.out}</button>`);
  acts.querySelector('[data-out]')!.setAttribute('aria-label', `Quitar ${nameOf(p)} del grupo`);
  el.append(cara, acts);
  return el;
}

/* ---------- conmutador ---------- */

/**
 * Abre el grupo que lleva la pieza abierta (o, si es de un set, alguna de sus piezas). Si ninguno la lleva: un set es su
 * propio grupo y se crea con todas sus piezas; una pieza suelta se queda en el último grupo (o crea uno con ella).
 */
function pickGroup() {
  const set = mates(S.d), ids = new Set(set.map((d) => d.id));
  const lleva = (g: Grupo, id: (x: string) => boolean) => g.items.some((p) => p.kind === 'diseno' && id(p.design));
  const now = current(), recientes = [...grupos].sort((a, b) => b.updated - a.updated);
  const found = (now && lleva(now, (x) => x === S.d.id) ? now : undefined)
    ?? recientes.find((g) => lleva(g, (x) => x === S.d.id))
    ?? (now && lleva(now, (x) => ids.has(x)) ? now : undefined)
    ?? recientes.find((g) => lleva(g, (x) => ids.has(x)));
  if (found) { if (found !== now) { activeId = found.id; save(); } return; }
  if (now && set.length < 2) return;
  newGroup(true);
}
/** Si las piezas son una ruta entera, en el orden de su proyecto, su lugar siguiendo la carretera. */
function enRuta(items: Pieza[], gap: number): Caja[] | undefined {
  const list = items.map(designOf), id = list[0]?.project?.id, medidas = items.map(medidaDe), [w, h] = medidas[0] ?? [0, 0];
  if (!id || list.some((d) => d?.project?.id !== id) || medidas.some((m) => m[0] !== w || m[1] !== h)) return;
  const orden = items.map((_, i) => i).sort((a, b) => list[a]!.project!.at - list[b]!.project!.at), a = armado(orden.map((i) => list[i]!));
  if (!a) return;
  const cajas: Caja[] = [];
  orden.forEach((i, k) => { cajas[i] = { x: a.casillas[k].x * (w + gap), y: a.casillas[k].y * (h + gap), w, h }; });
  return centrar(cajas);
}
function newGroup(withHere: boolean) {
  // un diseño en blanco sin tocar no entra solo: se guardaría vacío; un set recién abierto sí (se ve junto, y se guarda)
  const set = mates(S.d), list = withHere && (!S.d.draft || set.length > 1) ? set : [], name = nombreLibre(S.d.project && list.length > 1 ? S.d.project.name : 'Mi grupo', grupos.map((g) => g.name));
  const g: Grupo = { id: uid(), name, items: [], iman: { ...IMAN }, fondo: { kind: 'tapete' }, updated: Date.now() };
  for (const d of list) keepDraft(d);
  g.items = list.map((d) => ({ kind: 'diseno', design: d.id, x: 0, y: 0 }));
  // juntas, como en su proyecto
  // una ruta va pegada: si no, la carretera se corta
  if (enRuta(g.items, 0)) g.iman.gap = 0;
  if (g.items.length) (enRuta(g.items, g.iman.gap) ?? acomodar(g.items.map(medidaDe), g.iman.gap)).forEach((c, i) => Object.assign(g.items[i], { x: c.x, y: c.y }));
  past.push(snap());
  grupos.push(g);
  activeId = g.id;
  save();
  return g;
}

/** `pick`: buscar el grupo de la pieza abierta; no, si se acaba de elegir uno. */
function setView(grupo: boolean, pick = true) {
  showing = grupo;
  switcher.querySelectorAll<HTMLInputElement>('input').forEach((r) => (r.checked = (r.value === 'grupo') === grupo));
  if (grupo && pick) pickGroup();
  host.hidden = bar.hidden = !grupo;
  stage.classList.toggle('en-grupo', grupo);
  try { localStorage.setItem(VIEW, grupo ? 'grupo' : 'pieza'); } catch { /* sin espacio */ }
  if (!grupo) closePop('outside');
  syncUndo();
  draw();
}
switcher.addEventListener('change', (e) => setView((e.target as HTMLInputElement).value === 'grupo'));

/** Abre una pieza para editarla. */
let quiet = false;
function edit(id: string) {
  setView(false);
  if (S.d.id !== id) open(id);
  $<HTMLCanvasElement>('[data-canvas]').focus({ preventScroll: true });
}
// otro diseño se abre para editarlo (una plantilla, «Nuevo», «Mis diseños»): se vuelve a la pieza
let booted = false;
const wanted = localStorage.getItem(VIEW) === 'grupo' && !location.search;
on('open', () => {
  if (!booted) { booted = true; if (wanted) setView(true); return; }
  if (showing && !quiet) setView(false);
});
on(['change', 'library', 'photos'], () => {
  if (!showing) return;
  queueMicrotask(syncUndo);
  redraw();
});
on('photos', () => { gen++; });
new ResizeObserver(() => { if (showing) draw(); }).observe(host);

/* ---------- agregar ---------- */

/** Un borrador (una plantilla sin tocar) que entra a un grupo se guarda: si no, desaparecería al abrir otra. */
function keepDraft(d: Design) {
  for (const x of mates(d)) {
    if (!x.draft) continue;
    delete x.draft;
    x.updated = Date.now();
    void store.putDesign(x).then(() => hooks.saved(x));
  }
  emit('library');
}
const has = (g: Grupo, p: Pieza) => g.items.some((x) => claveDe(x) === claveDe(p));
const canAddHere = (g: Grupo) => g.items.length < GRUPO_MAX && !has(g, { kind: 'diseno', design: S.d.id, x: 0, y: 0 }) && !S.d.template;

/** Las suma encima, a la derecha de lo que ya hay (la primera, al centro). */
function addItems(list: Pieza[], g = current()) {
  if (!g) return 0;
  const fresh = list.filter((p) => !has(g, p)).slice(0, Math.max(0, GRUPO_MAX - g.items.length));
  if (!fresh.length) { if (list.length) say(g.items.length >= GRUPO_MAX ? `Un grupo lleva hasta ${GRUPO_MAX} piezas.` : 'Ya estaba en el grupo.'); return 0; }
  change((x) => {
    const live = x.items.filter(alive), cajas = live.map((p) => { const [w, h] = medidaDe(p); return { x: p.x, y: p.y, w, h }; });
    for (const p of fresh) {
      if (!alive(p)) continue;
      const m = medidaDe(p), at = alLado(cajas, m, x.iman.gap);
      Object.assign(p, at);
      cajas.push({ ...at, w: m[0], h: m[1] });
    }
    x.items.push(...fresh);
  }, g);
  say(fresh.length === 1 ? `«${nameOf(fresh[0])}» entró al grupo.` : `${fresh.length} piezas entraron al grupo.`);
  return fresh.length;
}
hereBtn.addEventListener('click', () => { keepDraft(S.d); addItems([{ kind: 'diseno', design: S.d.id, x: 0, y: 0 }]); });

/** Copia suelta: otro diseño, con sus capas propias. */
async function looseCopy(d: Design) {
  const c: Design = { ...structuredClone(d), id: uid(), name: `${d.name} (copia)`, updated: Date.now() };
  delete c.draft; delete c.project;
  c.layers.forEach((l) => { l.id = uid(); delete l.link; delete l.own; });
  await addDesign(c, false);
  return c;
}
/** Copia con máster: la pieza y su copia quedan unidas como las de un proyecto. Si ya era de uno, la copia se suma a él. */
async function masterCopy(d: Design) {
  keepDraft(d);
  if (!d.project) d.project = { id: uid(), name: d.name, at: 0 };
  const list = mates(d), c = another(d, Math.max(...list.map((x) => x.project!.at)) + 1);
  if (!isLinked(list)) linkPieces([...list, c], 'set');
  d.updated = Date.now();
  await store.putDesign(d);
  hooks.saved(d);
  await addDesign(c, false);
  // la pieza abierta ahora tiene compañera: el historial y la tira de piezas se rearman
  if (mates(S.d).includes(c)) { quiet = true; open(S.d.id); quiet = false; }
  return c;
}

let dupOf = '';
dupMenu.addEventListener('click', async (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-dup-as]'), g = current();
  const p = g?.items.find((x) => claveDe(x) === dupOf), d = p && designOf(p);
  if (!b || !g || !p || !d) return;
  closePop('done');
  if (g.items.length >= GRUPO_MAX) return say(`Un grupo lleva hasta ${GRUPO_MAX} piezas.`);
  const master = b.dataset.dupAs === 'master', c = await (master ? masterCopy(d) : looseCopy(d));
  change((x) => {
    const at = x.items.findIndex((q) => claveDe(q) === dupOf), q: Pieza = { kind: 'diseno', design: c.id, x: p.x + 8, y: p.y + 8 };
    x.items.splice(at + 1, 0, q);
  }, g);
  toast(master ? 'Copia con máster: lo que cambies cambia en las dos.' : 'Copia suelta agregada.', () => void removeDesigns([c.id]));
});

/* ---------- el menú de grupos ---------- */

const rename = $<HTMLInputElement>('[data-group-rename]');
function fillMenu() {
  const g = current()!;
  rename.value = g.name;
  const box = $('[data-group-list] div', menu);
  box.replaceChildren(...[...grupos].sort((a, b) => b.updated - a.updated).map((x) => {
    const l = document.createElement('label'), n = x.items.length;
    l.innerHTML = `<input type="radio" name="grupo-cual" value="${x.id}"${x.id === g.id ? ' checked' : ''} /><span>${esc(x.name)}</span><small>${n === 1 ? '1 pieza' : `${n} piezas`}</small>`;
    return l;
  }));
}
pickBtn.addEventListener('click', () => {
  if (menu.hidden) fillMenu();
  togglePop({ trigger: pickBtn, panel: menu, width: 300, tall: 520 });
});
let naming = false;
rename.addEventListener('focus', () => { naming = false; });
rename.addEventListener('input', () => {
  const g = current(), name = rename.value.trim();
  if (!g || !name) return;
  // un paso por nombre, no por letra
  if (!naming) { past.push(snap()); future = []; naming = true; }
  g.name = name.slice(0, 60);
  g.updated = Date.now();
  save();
  nameLabel.textContent = g.name;
  syncUndo();
});
menu.querySelector('form')!.addEventListener('submit', (e) => { e.preventDefault(); closePop('done'); });
menu.addEventListener('change', (e) => {
  const el = e.target as HTMLInputElement;
  if (el.name !== 'grupo-cual') return;
  activeId = el.value;
  save();
  closePop('done');
  draw();
  say(`Grupo «${current()?.name}».`);
});
$('[data-group-new]', menu).addEventListener('click', () => {
  closePop('done');
  newGroup(false);
  draw();
  say('Grupo nuevo. Agrega sus piezas.');
  addBtn.click();
});
$('[data-group-drop]', menu).addEventListener('click', () => {
  const g = current();
  if (!g) return;
  closePop('done');
  const was = snap();
  grupos = grupos.filter((x) => x !== g);
  activeId = [...grupos].sort((a, b) => b.updated - a.updated)[0]?.id ?? '';
  past.push(was); future = [];
  save();
  if (!current()) setView(false); else draw();
  toast(`Grupo «${g.name}» borrado. Sus diseños siguen en «Mis diseños».`, () => { restore(was); if (!showing) setView(true, false); });
});

/* ---------- el panel de agregar ---------- */

const addForm = adder.querySelector('form')!, goBtn = $<HTMLButtonElement>('[data-group-add-go]', adder), blankBtn = $<HTMLButtonElement>('[data-group-blank]', adder);
function fillAdd() {
  const g = current()!, mine = saved().filter((d) => !has(g, { kind: 'diseno', design: d.id, x: 0, y: 0 })).sort((a, b) => b.updated - a.updated);
  const box = $('[data-group-mine] div', adder);
  box.replaceChildren(...mine.map((d) => {
    const l = document.createElement('label'), pic = thumb(d, 64);
    pic.className = surfaceClass(d.shape);
    l.innerHTML = `<input type="checkbox" name="diseno" value="${d.id}" /><span class="grupo-miniatura"></span><span class="grupo-texto">${esc(d.name)}</span>`;
    l.querySelector('.grupo-miniatura')!.append(pic);
    return l;
  }));
  $('[data-group-mine-empty]', adder).hidden = mine.length > 0;
  const photos = photoLibrary().filter((id) => !has(g, { kind: 'foto', photo: id, w: 100, x: 0, y: 0 }));
  const fotos = $('[data-group-photos]', adder);
  fotos.hidden = !photos.length;
  $('div', fotos).replaceChildren(...photos.slice(0, 24).map((id) => {
    const l = document.createElement('label');
    l.innerHTML = `<input type="checkbox" name="foto" value="${id}" /><span class="grupo-miniatura"></span>`;
    l.querySelector('input')!.setAttribute('aria-label', 'Foto');
    const b = bitmaps.get(id);
    if (b) l.querySelector('.grupo-miniatura')!.append(photoThumb(b));
    else void ensurePhoto(id).then(() => { const x = bitmaps.get(id); if (x && l.isConnected) l.querySelector('.grupo-miniatura')!.append(photoThumb(x)); });
    return l;
  }));
  const sh = shapeOf(S.d.shape);
  blankBtn.textContent = `Una nueva en blanco (${sh.label.toLowerCase()} ${sh.mm})`;
  countAdd();
  // las miniaturas se repintan cuando llegan sus letras y fotos
  void Promise.all([loadFonts(mine), ensurePhotos(mine)]).then(([more]) => {
    if (!more || adder.hidden) return;
    mine.forEach((d) => { const pic = box.querySelector(`input[value="${d.id}"]`)?.nextElementSibling; if (pic) { const c = thumb(d, 64); c.className = surfaceClass(d.shape); pic.replaceChildren(c); } });
  });
}
function photoThumb(b: { width: number; height: number } & CanvasImageSource) {
  const k = 128 / Math.max(b.width, b.height), c = Object.assign(document.createElement('canvas'), { width: Math.round(b.width * k), height: Math.round(b.height * k) });
  c.getContext('2d')!.drawImage(b, 0, 0, c.width, c.height);
  return c;
}
function countAdd() {
  const n = adder.querySelectorAll('input[type="checkbox"]:checked').length;
  goBtn.disabled = !n;
  goBtn.textContent = n > 1 ? `Agregar ${n}` : 'Agregar';
  $('[data-group-as]', adder).hidden = !adder.querySelector('input[name="diseno"]');
}
addBtn.addEventListener('click', () => {
  if (!current()) newGroup(false);
  if (adder.hidden) fillAdd();
  togglePop({ trigger: addBtn, panel: adder, width: 360, tall: 640 });
});
adder.addEventListener('change', countAdd);
addForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const ids = [...adder.querySelectorAll<HTMLInputElement>('input[name="diseno"]:checked')].map((i) => i.value);
  const photos = [...adder.querySelectorAll<HTMLInputElement>('input[name="foto"]:checked')].map((i) => i.value);
  const copies = adder.querySelector<HTMLInputElement>('input[name="como"]:checked')?.value === 'copia';
  closePop('done');
  const made: Design[] = [];
  if (copies) for (const id of ids) { const d = S.designs.find((x) => x.id === id); if (d) made.push(await looseCopy(d)); }
  const n = addItems([
    ...(copies ? made.map((d) => d.id) : ids).map((design): Pieza => ({ kind: 'diseno', design, x: 0, y: 0 })),
    ...photos.map((photo): Pieza => ({ kind: 'foto', photo, w: 100, x: 0, y: 0 })),
  ]);
  if (copies && made.length && n) toast(made.length === 1 ? 'Copia agregada.' : `${made.length} copias agregadas.`, () => void removeDesigns(made.map((d) => d.id)));
});
blankBtn.addEventListener('click', async () => {
  closePop('done');
  const d = newDesign(S.d.shape);
  // en blanco: entra al grupo y se abre para dibujarla; si se deja sin tocar, no se guarda y sale del grupo
  await addDesign(d, false, true);
  addItems([{ kind: 'diseno', design: d.id, x: 0, y: 0 }]);
  edit(d.id);
});

/* ---------- abajo: orden y superficie ---------- */

foot.addEventListener('change', (e) => {
  const el = e.target as HTMLInputElement, g = current();
  if (!g) return;
  if (el.name === 'grupo-fondo') {
    change((x) => { x.fondo = { kind: el.value as FondoId }; });
    say(el.value === 'tapete' ? 'Sobre el tapete.' : `Sobre ${FONDOS[el.value as FondoId]!.label.toLowerCase()}.`);
  }
});
magnetBtn.addEventListener('click', () => {
  change((x) => { x.iman = { ...x.iman, on: !x.iman.on }; });
  say(current()?.iman.on ? 'Imán prendido: se pegan al soltarlas cerca.' : 'Imán apagado: quedan donde se sueltan.');
});
gapSel.addEventListener('change', () => {
  const gap = Number(gapSel.value);
  change((x) => { x.iman = { on: true, gap }; });
  say(gap ? `Separación de ${gap} mm.` : 'Juntas, sin separación.');
});
/** En filas parejas, en el orden en que se leen ahora, a la separación del imán y del ancho de la superficie. */
arrangeBtn.addEventListener('click', () => {
  change((x) => {
    const live = x.items.filter(alive), ruta = enRuta(live, x.iman.gap);
    if (ruta) { live.forEach((p, i) => { p.x = ruta[i].x; p.y = ruta[i].y; }); return; }
    const list = live.map(medidaDe), z = zonaUtil(x.fondo);
    const order = enLectura(live.map((p, i) => ({ x: p.x, y: p.y, w: list[i][0], h: list[i][1] })));
    const cajas = acomodar(order.map((i) => list[i]), x.iman.gap, z && z.w - 2 * Math.max(4, x.iman.gap));
    order.forEach((i, k) => { live[i].x = cajas[k].x; live[i].y = cajas[k].y; });
  });
  fitKey = '';
  draw();
  say('Acomodadas.');
});
sizeBox.addEventListener('change', () => {
  const w = Number(sizeW.value.replace(',', '.')) * 10, h = Number(sizeH.value.replace(',', '.')) * 10;
  if (!(w > 0) || !(h > 0)) { const g = current(); if (g) drawSize(g); return; }
  change((x) => { x.fondo = { ...x.fondo, w: medidaFondo(w), h: medidaFondo(h) }; });
  const m = medidaFondoDe(current()!.fondo)!;
  say(`Superficie de ${String(m[0] / 10).replace('.', ',')} × ${String(m[1] / 10).replace('.', ',')} cm.`);
});
sizeReset.addEventListener('click', () => {
  change((x) => { const { w: _w, h: _h, ...rest } = x.fondo; x.fondo = rest; });
  say('Medida de siempre.');
});
tones.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-tone]');
  if (b) change((x) => { x.fondo = { ...x.fondo, color: b.dataset.tone }; });
});

/* ---------- tocar, arrastrar, quitar ---------- */

/** El arrastre de una pieza: `x0`, `y0` es su lugar al empezar, en mm. `moved`: pasó el umbral (si no, fue un toque y se edita). */
let drag: { key: string; el: HTMLElement; sx: number; sy: number; x0: number; y0: number; at: { x: number; y: number }; moved: boolean; was: Snap } | null = null;

board.addEventListener('pointerdown', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('.grupo-pieza');
  if (!el || e.button !== 0 || (e.target as HTMLElement).closest('.grupo-acciones')) return;
  const key = el.dataset.key!, i = shown.items.findIndex((p) => claveDe(p) === key), c = shown.cajas[i];
  if (!c) return;
  drag = { key, el, sx: e.clientX, sy: e.clientY, x0: c.x, y0: c.y, at: { x: c.x, y: c.y }, moved: false, was: snap() };
  // el puntero sigue con la pieza aunque salga de ella (o del navegador)
  el.setPointerCapture(e.pointerId);
});
board.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy, g = current();
  if (!drag.moved) {
    if (Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    drag.el.classList.add('arrastrando');
  }
  if (!g) return;
  const i = shown.items.findIndex((p) => claveDe(p) === drag!.key), c = shown.cajas[i], v = visible();
  // no se sale de lo que se ve
  let x = Math.max(v.x - c.w / 2, Math.min(v.x + v.w - c.w / 2, drag.x0 + dx / scale));
  let y = Math.max(v.y - c.h / 2, Math.min(v.y + v.h - c.h / 2, drag.y0 + dy / scale));
  let lines: Guia[] = [];
  // el imán; con Alt (u Opción) se suelta donde está
  if (g.iman.on && !e.altKey) {
    const otras = shown.cajas.filter((_, k) => k !== i), z = zonaUtil(g.fondo);
    ({ x, y, guias: lines } = imantar({ x, y, w: c.w, h: c.h }, otras, g.iman.gap, 7 / scale, z));
  }
  drag.at = { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
  drag.el.style.left = `${ox + x * scale}px`;
  drag.el.style.top = `${oy + y * scale}px`;
  drawGuides(lines);
});
function endDrag(e: PointerEvent) {
  if (!drag) return;
  const d = drag, g = current();
  drag = null;
  d.el.classList.remove('arrastrando');
  drawGuides([]);
  if (e.type === 'pointercancel') { draw(); return; }
  if (!d.moved) {
    // un toque: se edita (una foto no tiene nada que editar). Con el dedo, el primero la elige y muestra sus botones
    const p = g?.items.find((x) => claveDe(x) === d.key);
    if (e.pointerType !== 'mouse' && !d.el.classList.contains('elegida')) return choose(d.key);
    if (p?.kind === 'diseno' && !(e.target as HTMLElement).closest('.grupo-acciones')) edit(p.design);
    return;
  }
  const p = g?.items.find((x) => claveDe(x) === d.key);
  if (g && p) {
    p.x = d.at.x;
    p.y = d.at.y;
    // la que se suelta queda encima
    g.items = [...g.items.filter((x) => x !== p), p];
    past.push(d.was); future = []; g.updated = Date.now(); save();
    const [w, h] = medidaDe(p);
    if (fuera({ x: p.x, y: p.y, w, h })) fitKey = '';
  }
  draw();
  syncUndo();
}
board.addEventListener('pointerup', endDrag);
board.addEventListener('pointercancel', endDrag);
// un clic en la cara lo maneja el arrastre (toque = editar); con teclado, Intro también edita
board.addEventListener('click', (e) => {
  const cara = (e.target as HTMLElement).closest<HTMLElement>('.grupo-cara');
  if (!cara || e.detail !== 0) return;
  const p = current()?.items.find((x) => claveDe(x) === cara.parentElement!.dataset.key);
  if (p?.kind === 'diseno') edit(p.design);
});
board.addEventListener('click', (e) => {
  const t = e.target as HTMLElement, el = t.closest<HTMLElement>('.grupo-pieza'), key = el?.dataset.key;
  if (!key) return;
  if (t.closest('[data-out]')) remove(key);
  const dup = t.closest<HTMLButtonElement>('[data-dup]');
  if (dup) { dupOf = key; togglePop({ trigger: dup, panel: dupMenu, width: 280 }); }
});
board.addEventListener('change', (e) => {
  const sel = e.target as HTMLSelectElement, key = sel.closest<HTMLElement>('.grupo-pieza')?.dataset.key;
  if (!key || sel.tagName !== 'SELECT') return;
  change((g) => { const p = g.items.find((x) => claveDe(x) === key); if (p?.kind === 'foto') p.w = Number(sel.value); });
});
/** Con el dedo: la pieza elegida muestra sus botones; tocar el tapete la suelta. */
function choose(key = '') {
  for (const [k, el] of nodes) el.classList.toggle('elegida', k === key);
}
host.addEventListener('pointerdown', (e) => { if (!(e.target as HTMLElement).closest('.grupo-pieza')) choose(); });

function remove(key: string) {
  const g = current(), p = g?.items.find((x) => claveDe(x) === key);
  if (!g || !p) return;
  const i = shown.items.findIndex((x) => x === p), at = g.items.indexOf(p);
  change((x) => { x.items = x.items.filter((q) => q !== p); });
  // vuelve a su lugar, sin deshacer lo que se haya hecho después
  toast(`«${nameOf(p)}» salió del grupo.`, () => { if (current() === g && !has(g, p)) change((x) => { x.items.splice(Math.min(at, x.items.length), 0, p); }); });
  const next = shown.items[Math.min(i, shown.items.length - 1)];
  (next ? nodes.get(claveDe(next))?.querySelector<HTMLElement>('.grupo-cara') : addBtn)?.focus();
}

/* ---------- teclado: en el grupo, los atajos son del grupo ---------- */

const typing = (t: EventTarget | null) => t instanceof HTMLElement && t.matches('input:not([type="radio"]):not([type="checkbox"]), textarea, select, [contenteditable]');
document.addEventListener('keydown', (e) => {
  if (!showing || document.querySelector('dialog[open]') || typing(e.target)) return;
  const mod = e.metaKey || e.ctrlKey, key = e.key.toLowerCase();
  // imprimir y la ayuda siguen igual
  if ((mod && key === 'p') || e.key === '?') return;
  if (mod && (key === 'z' || key === 'y')) {
    e.preventDefault(); e.stopImmediatePropagation();
    const back = key === 'z' && !e.shiftKey;
    travel(back ? past : future, back ? future : past);
    return;
  }
  const el = (e.target as HTMLElement).closest?.<HTMLElement>('.grupo-pieza'), k = el?.dataset.key, g = current();
  if (el && k && g && (key === 'delete' || key === 'backspace')) { e.preventDefault(); e.stopImmediatePropagation(); remove(k); return; }
  // Alt + flechas: la mueve 1 cm (con Mayúsculas, 1 mm)
  if (el && k && g && e.altKey && e.key.startsWith('Arrow')) {
    e.preventDefault(); e.stopImmediatePropagation();
    const i = g.items.findIndex((p) => claveDe(p) === k), n = e.shiftKey ? 1 : 10;
    const step: Record<string, [number, number]> = { ArrowLeft: [-n, 0], ArrowRight: [n, 0], ArrowUp: [0, -n], ArrowDown: [0, n] }, [dx, dy] = step[e.key];
    change((x) => { const p = x.items[i]; p.x += dx; p.y += dy; });
    nodes.get(k)?.querySelector<HTMLElement>('.grupo-cara')?.focus();
    return;
  }
  // lo demás (borrar capas, agrupar, mover con flechas) es del lienzo de la pieza: aquí no hace nada
  if (mod || ['delete', 'backspace', '[', ']', 't', '+', '=', '-', '0'].includes(key)) e.stopImmediatePropagation();
}, true);

/* ---------- soltar fotos: entran al grupo ---------- */

host.addEventListener('dragover', (e) => { e.preventDefault(); e.stopPropagation(); });
host.addEventListener('drop', async (e) => {
  e.preventDefault();
  e.stopPropagation();
  stage.classList.remove('soltar');
  const files = [...(e.dataTransfer?.files ?? [])].filter((f) => f.type.startsWith('image/'));
  if (!files.length) return;
  say(files.length > 1 ? `Subiendo ${files.length} fotos…` : 'Subiendo la foto…');
  const ids: string[] = [];
  for (const f of files) { const id = await importPhoto(f); if (id) ids.push(id); }
  addItems(ids.map((photo): Pieza => ({ kind: 'foto', photo, w: 100, x: 0, y: 0 })));
});

/* ---------- «Mis diseños» › elegir varios › «Ver juntos» ---------- */

document.querySelector('[data-bulk-act="grupo"]')?.addEventListener('click', () => {
  const ids = [...document.querySelectorAll<HTMLInputElement>('[data-library] [data-pick]:checked')].map((i) => i.value);
  if (!ids.length) return;
  const g = newGroup(false)!;
  addItems(ids.map((design): Pieza => ({ kind: 'diseno', design, x: 0, y: 0 })), g);
  document.querySelector<HTMLButtonElement>('[data-bulk-act="none"]')?.click();
  setView(true, false);
});

// los diseños que ya no existen salen de los grupos al arrancar (un borrador que nunca se guardó, uno borrado hace tiempo)
on('library', () => {
  // sin diseños leídos (la base no abrió) no se toca nada
  if (booted && !pruned && saved().length) {
    pruned = true;
    let gone = 0;
    for (const g of grupos) { const n = g.items.length; g.items = g.items.filter((p) => p.kind === 'foto' || designOf(p)); gone += n - g.items.length; }
    if (gone) save();
  }
});
