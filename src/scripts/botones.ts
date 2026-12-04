// Diseñador de botones: biblioteca local, lienzo con capas, quitar fondo, hoja A4 y corte Cricut.
import { SHAPES, print, type ShapeId, type Spot } from '../lib/botones/config';
import {
  CURVE_K, FONTS, applyFilter, filterKey, layerBox, newDesign, newImage, newText, paint, paintGuides, plainFilter, uid,
  type Design, type ImageLayer, type Layer,
} from '../lib/botones/model';
import * as store from '../lib/botones/store';
import { cutDownload, drawSheet, perSheet, sheetsPdf, type Press, type Stamp } from '../lib/botones/sheet';

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

const canvas = $<HTMLCanvasElement>('[data-canvas]');
const mesa = canvas.closest<HTMLElement>('.mesa')!;
const live = $('[data-say]');
const say = (t: string) => { live.textContent = ''; requestAnimationFrame(() => (live.textContent = t)); };

/* ---------- estado ---------- */

let designs: Design[] = [];
let d: Design;
let sel: string | null = null;
let showGuides = true;
const layer = () => d.layers.find((l) => l.id === sel);
const shape = () => SHAPES[d.shape];

/* ---------- fotos (IndexedDB → ImageBitmap) ---------- */

const bitmaps = new Map<string, ImageBitmap>();
const pending = new Map<string, Promise<void>>();
const ensurePhoto = (id: string) => {
  if (bitmaps.has(id)) return Promise.resolve();
  if (!pending.has(id)) {
    pending.set(id, store.getPhoto(id).then(async (blob) => { if (blob) bitmaps.set(id, await createImageBitmap(blob)); }));
  }
  return pending.get(id)!;
};
const ensurePhotos = (list: Design[]) =>
  Promise.all(list.flatMap((x) => x.layers.filter((l): l is ImageLayer => l.type === 'image').map((l) => ensurePhoto(l.photo))));

const filtered = new Map<string, { key: string; canvas: HTMLCanvasElement }>();
const sourceOf = (l: ImageLayer) => {
  const bmp = bitmaps.get(l.photo);
  if (!bmp || plainFilter(l.filter)) return bmp;
  const key = `${l.photo}|${filterKey(l.filter)}`;
  let hit = filtered.get(l.id);
  if (hit?.key !== key) filtered.set(l.id, (hit = { key, canvas: applyFilter(bmp, l.filter) }));
  return hit.canvas;
};
const sources = { image: sourceOf };

/* ---------- fuentes ---------- */

const loadedFonts = new Set<string>();
const ensureFonts = async (list: Design[]) => {
  const wanted = list.flatMap((x) => x.layers.flatMap((l) => (l.type === 'text' ? [`${l.weight} 40px "${l.font}"`] : [])));
  const fresh = [...new Set(wanted)].filter((f) => !loadedFonts.has(f));
  if (!fresh.length) return;
  await Promise.all(fresh.map((f) => document.fonts.load(f).catch(() => [])));
  fresh.forEach((f) => loadedFonts.add(f));
  render();
  refreshLibrary();
};

/* ---------- historial ---------- */

let undoStack: string[] = [];
let redoStack: string[] = [];
let last = '';
let lastGroup = '';
let lastTime = 0;

const resetHistory = () => { undoStack = []; redoStack = []; last = JSON.stringify(d); lastGroup = ''; updateHistory(); };

function commit(group = '') {
  const now = JSON.stringify(d);
  if (now === last) return;
  const merge = group !== '' && group === lastGroup && Date.now() - lastTime < 1000;
  if (!merge) {
    undoStack.push(last);
    if (undoStack.length > 100) undoStack.shift();
  }
  redoStack = [];
  last = now;
  lastGroup = group;
  lastTime = Date.now();
  persist();
  updateHistory();
}

function travel(from: string[], to: string[]) {
  const prev = from.pop();
  if (prev === undefined) return;
  to.push(last);
  last = prev;
  lastGroup = '';
  d = JSON.parse(prev);
  designs = designs.map((x) => (x.id === d.id ? d : x));
  if (sel && !layer()) sel = null;
  void ensurePhotos([d]).then(render);
  void ensureFonts([d]);
  persist();
  syncAll();
}
const undo = () => { travel(undoStack, redoStack); say('Deshecho'); };
const redo = () => { travel(redoStack, undoStack); say('Rehecho'); };

function updateHistory() {
  $<HTMLButtonElement>('[data-undo]').disabled = !undoStack.length;
  $<HTMLButtonElement>('[data-redo]').disabled = !redoStack.length;
}

/* ---------- guardar ---------- */

let saveTimer = 0;
function persist() {
  d.updated = Date.now();
  clearTimeout(saveTimer);
  const snapshot = d;
  saveTimer = window.setTimeout(() => { void store.putDesign(snapshot); refreshLibrary(); renderSheet(); }, 250);
  localStorage.setItem('qillqa:botones:abierto', d.id);
}

/* ---------- lienzo ---------- */

let pxPerMm = 6;
let snapLines: { x: boolean; y: boolean } = { x: false, y: false };

function layoutCanvas() {
  const { side, round } = shape();
  const room = Math.min(mesa.clientWidth - 32, window.innerHeight * 0.68, 620);
  pxPerMm = Math.max(3, room / side);
  const css = side * pxPerMm;
  const dpr = window.devicePixelRatio || 1;
  canvas.style.width = canvas.style.height = `${css}px`;
  canvas.width = canvas.height = Math.round(css * dpr);
  canvas.classList.toggle('redondo', round);
  mesa.style.setProperty('--cm', `${pxPerMm * 10}px`);
  // la cuadrícula del tapete coincide con el borde de la pieza
  mesa.style.setProperty('--grid-x', `${canvas.offsetLeft}px`);
  mesa.style.setProperty('--grid-y', `${canvas.offsetTop}px`);
  render();
}

let frame = 0;
function render() {
  if (frame) return;
  frame = requestAnimationFrame(() => { frame = 0; draw(); });
}

function draw() {
  const ctx = canvas.getContext('2d')!;
  const { side, round } = shape();
  const scale = canvas.width / side;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  if (round) { ctx.beginPath(); ctx.arc(canvas.width / 2, canvas.width / 2, canvas.width / 2, 0, Math.PI * 2); ctx.clip(); }
  paint(ctx, d, scale, sources);
  if (showGuides) paintGuides(ctx, d, scale);
  ctx.restore();

  const l = layer();
  if (l && !l.hidden) {
    const { w, h } = boxOf(l);
    ctx.save();
    ctx.translate((side / 2 + l.x) * scale, (side / 2 + l.y) * scale);
    ctx.rotate((l.rot * Math.PI) / 180);
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.5 * (window.devicePixelRatio || 1);
    ctx.strokeStyle = '#b3124c';
    ctx.strokeRect((-w / 2) * scale, (-h / 2) * scale, w * scale, h * scale);
    ctx.restore();
  }
  if (snapLines.x || snapLines.y) {
    ctx.save();
    ctx.strokeStyle = '#b3124c';
    ctx.lineWidth = 1 * (window.devicePixelRatio || 1);
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    const c = canvas.width / 2;
    if (snapLines.x) { ctx.moveTo(c, 0); ctx.lineTo(c, canvas.height); }
    if (snapLines.y) { ctx.moveTo(0, c); ctx.lineTo(canvas.width, c); }
    ctx.stroke();
    ctx.restore();
  }
}

const aspectOf = (l: Layer) => {
  if (l.type !== 'image') return 1;
  const b = bitmaps.get(l.photo);
  return b ? b.width / b.height : 1;
};
const boxOf = (l: Layer) => layerBox(l, aspectOf(l));

/** Punto del puntero en mm, con el origen en el centro de la pieza. */
const pointOf = (e: PointerEvent | MouseEvent): Spot => {
  const r = canvas.getBoundingClientRect();
  const side = shape().side;
  return [((e.clientX - r.left) / r.width) * side - side / 2, ((e.clientY - r.top) / r.height) * side - side / 2];
};

function hit([px, py]: Spot): Layer | undefined {
  for (const l of [...d.layers].reverse()) {
    if (l.hidden) continue;
    const a = (-l.rot * Math.PI) / 180;
    const dx = px - l.x, dy = py - l.y;
    const lx = dx * Math.cos(a) - dy * Math.sin(a);
    const ly = dx * Math.sin(a) + dy * Math.cos(a);
    const { w, h } = boxOf(l);
    if (Math.abs(lx) <= w / 2 && Math.abs(ly) <= h / 2) return l;
  }
}

let drag: { id: string; start: Spot; from: Spot } | null = null;

canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  const p = pointOf(e);
  const l = hit(p);
  select(l?.id ?? null);
  if (!l) return;
  e.preventDefault();
  canvas.focus({ preventScroll: true });
  canvas.setPointerCapture(e.pointerId);
  drag = { id: l.id, start: p, from: [l.x, l.y] };
});
canvas.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const l = layer();
  if (!l) return;
  const [px, py] = pointOf(e);
  let x = drag.from[0] + px - drag.start[0];
  let y = drag.from[1] + py - drag.start[1];
  const tol = 7 / pxPerMm;
  snapLines = { x: false, y: false };
  if (!e.altKey) {
    if (Math.abs(x) < tol) { x = 0; snapLines.x = true; }
    if (Math.abs(y) < tol) { y = 0; snapLines.y = true; }
  }
  l.x = Math.round(x * 10) / 10;
  l.y = Math.round(y * 10) / 10;
  render();
});
const endDrag = () => {
  if (!drag) return;
  drag = null;
  snapLines = { x: false, y: false };
  commit();
  render();
};
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);

canvas.addEventListener('wheel', (e) => {
  const l = layer();
  if (!l) return;
  e.preventDefault();
  const k = Math.exp(-e.deltaY * 0.0015);
  if (l.type === 'image') l.w = Math.max(3, Math.round(l.w * k * 10) / 10);
  else l.size = Math.max(2, Math.round(l.size * k * 10) / 10);
  commit(`wheel:${l.id}`);
  render();
  syncForm();
}, { passive: false });

canvas.addEventListener('keydown', (e) => {
  const l = layer();
  if (!l) return;
  const step = e.shiftKey ? 2 : 0.5;
  const moves: Record<string, Spot> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
  if (moves[e.key]) {
    e.preventDefault();
    l.x = Math.round((l.x + moves[e.key][0]) * 10) / 10;
    l.y = Math.round((l.y + moves[e.key][1]) * 10) / 10;
    commit(`nudge:${l.id}`);
    render();
  } else if (e.key === 'Delete' || e.key === 'Backspace') {
    e.preventDefault();
    removeLayer(l.id);
  } else if (e.key === 'Escape') select(null);
});

// soltar imágenes sobre el botón
canvas.addEventListener('dragover', (e) => { e.preventDefault(); canvas.classList.add('soltar'); });
canvas.addEventListener('dragleave', () => canvas.classList.remove('soltar'));
canvas.addEventListener('drop', (e) => {
  e.preventDefault();
  canvas.classList.remove('soltar');
  const file = e.dataTransfer?.files[0];
  if (file) void addImage(file);
});

document.addEventListener('keydown', (e) => {
  const t = e.target as HTMLElement;
  if (t.matches('input[type="text"], input[type="number"], textarea') || $('[data-cutout-dialog]').hasAttribute('open')) return;
  const mod = e.metaKey || e.ctrlKey;
  if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); }
  else if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
});

/* ---------- capas ---------- */

function select(id: string | null) {
  sel = id;
  syncForm();
  renderLayers();
  render();
}

function removeLayer(id: string) {
  const i = d.layers.findIndex((l) => l.id === id);
  if (i < 0) return;
  const [gone] = d.layers.splice(i, 1);
  if (sel === id) sel = null;
  commit();
  syncAll();
  say(`${nameOf(gone)} borrado. ⌘Z para recuperarlo.`);
}

const nameOf = (l: Layer) => (l.type === 'text' ? l.text.split('\n')[0].trim() || 'Texto' : 'Imagen');

const ICONS = {
  up: '<path d="m4 10 4-4 4 4"/>',
  down: '<path d="m4 6 4 4 4-4"/>',
  eye: '<path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z"/><circle cx="8" cy="8" r="2"/>',
  off: '<path d="M2 2l12 12M6.6 6.6a2 2 0 0 0 2.8 2.8M4 4.6C2.4 5.8 1.5 8 1.5 8S4 12.5 8 12.5c1.4 0 2.6-.5 3.6-1.2M7 3.6c.3 0 .7-.1 1-.1 4 0 6.5 4.5 6.5 4.5s-.5 1-1.5 2.1"/>',
  del: '<path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5"/>',
};
const icon = (k: keyof typeof ICONS) => `<svg viewBox="0 0 16 16" aria-hidden="true">${ICONS[k]}</svg>`;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function renderLayers() {
  const list = $('[data-layers]');
  const n = d.layers.length;
  list.innerHTML = [...d.layers].reverse().map((l, ri) => {
    const i = n - 1 - ri;
    const name = esc(nameOf(l));
    return `<li class="capa${l.hidden ? ' oculta' : ''}" aria-current="${l.id === sel}" data-id="${l.id}">
      <button type="button" class="capa-nombre" data-act="select">${l.type === 'image' ? '🖼 ' : ''}${name}</button>
      <span class="capa-botones">
        <button type="button" data-act="up" aria-label="Subir ${name}" ${i === n - 1 ? 'disabled' : ''}>${icon('up')}</button>
        <button type="button" data-act="down" aria-label="Bajar ${name}" ${i === 0 ? 'disabled' : ''}>${icon('down')}</button>
        <button type="button" data-act="hide" aria-pressed="${l.hidden}" aria-label="${l.hidden ? 'Mostrar' : 'Ocultar'} ${name}">${icon(l.hidden ? 'off' : 'eye')}</button>
        <button type="button" data-act="del" aria-label="Borrar ${name}">${icon('del')}</button>
      </span>
    </li>`;
  }).join('') || '<li class="nota">Sin capas: solo el fondo.</li>';
}

$('[data-layers]').addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-act]');
  const id = btn?.closest<HTMLElement>('[data-id]')?.dataset.id;
  if (!btn || !id) return;
  const i = d.layers.findIndex((l) => l.id === id);
  const l = d.layers[i];
  const act = btn.dataset.act;
  if (act === 'select') return select(id);
  if (act === 'del') return removeLayer(id);
  if (act === 'hide') l.hidden = !l.hidden;
  if (act === 'up' && i < d.layers.length - 1) [d.layers[i], d.layers[i + 1]] = [d.layers[i + 1], d.layers[i]];
  if (act === 'down' && i > 0) [d.layers[i], d.layers[i - 1]] = [d.layers[i - 1], d.layers[i]];
  commit();
  renderLayers();
  render();
  $<HTMLButtonElement>(`[data-id="${id}"] [data-act="${act}"]`)?.focus();
});

$('[data-add-text]').addEventListener('click', () => {
  const t = newText('Texto');
  t.color = d.bg.kind === 'pattern' ? '#ffffff' : contrastOf(d.bg.a);
  d.layers.push(t);
  commit();
  select(t.id);
  void ensureFonts([d]);
  $<HTMLTextAreaElement>('[data-l="text"]').select();
});

const contrastOf = (hex: string) => {
  const v = parseInt(hex.slice(1), 16);
  const y = 0.299 * ((v >> 16) & 255) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255);
  return y > 150 ? '#18211d' : '#ffffff';
};

const fileInput = $<HTMLInputElement>('[data-add-image]');
fileInput.addEventListener('change', () => {
  const file = fileInput.files?.[0];
  if (file) void addImage(file);
  fileInput.value = '';
});

const toBlob = (c: HTMLCanvasElement, type: string, q?: number) =>
  new Promise<Blob>((done, fail) => c.toBlob((b) => (b ? done(b) : fail(new Error('toBlob'))), type, q));

async function savePhoto(c: HTMLCanvasElement, alpha: boolean) {
  const id = uid();
  await store.putPhoto(id, await toBlob(c, alpha ? 'image/png' : 'image/jpeg', 0.92));
  bitmaps.set(id, await createImageBitmap(c));
  return id;
}

async function addImage(file: File) {
  if (!file.type.startsWith('image/')) return say('Eso no es una imagen.');
  let bmp: ImageBitmap;
  try { bmp = await createImageBitmap(file); } catch { return say('No pude abrir esa imagen.'); }
  // 2000 px alcanzan para acercar 2–3 veces a 300 dpi
  const k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
  const c = Object.assign(document.createElement('canvas'), { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) });
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  const id = await savePhoto(c, !/jpe?g/.test(file.type));
  const l = newImage(id, shape().face, c.width / c.height);
  // la imagen va debajo de los textos
  const firstText = d.layers.findIndex((x) => x.type === 'text');
  d.layers.splice(firstText < 0 ? d.layers.length : firstText, 0, l);
  commit();
  select(l.id);
  say('Imagen agregada.');
}

// texto siguiendo el borde de la cara: el centro del arco es el centro del botón
$$('[data-arc]').forEach((b) => b.addEventListener('click', () => {
  const l = layer();
  if (l?.type !== 'text') return;
  if (b.dataset.arc === 'flat') l.curve = 0;
  else {
    const R = shape().face / 2 - print.safe - l.size * 0.6 * l.text.split('\n').length;
    const up = b.dataset.arc === 'top';
    Object.assign(l, { curve: (up ? 1 : -1) * (CURVE_K / R), x: 0, y: up ? -R : R, rot: 0 });
  }
  commit();
  syncForm();
  render();
}));

$('[data-fit]').addEventListener('click', () => {
  const l = layer();
  if (l?.type !== 'image') return;
  const a = aspectOf(l);
  const face = l.mask.shape === 'none' ? shape().face : l.mask.size;
  Object.assign(l, { x: 0, y: 0, rot: 0, w: a >= 1 ? face * a : face });
  commit();
  syncForm();
  render();
});

/* ---------- formulario ---------- */

const getPath = (o: any, path: string) => path.split('.').reduce((v, k) => v?.[k], o);
const setPath = (o: any, path: string, v: unknown) => {
  const keys = path.split('.');
  const end = keys.pop()!;
  keys.reduce((x, k) => x[k], o)[end] = v;
};
const valueOf = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
  if (el instanceof HTMLInputElement && el.type === 'checkbox') return el.checked;
  if (el instanceof HTMLInputElement && (el.type === 'range' || el.type === 'number')) return Number(el.value);
  if (el.dataset.l === 'weight') return Number(el.value);
  return el.value;
};

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function onField(e: Event) {
  const el = e.target as Field;
  const { d: dk, bg, l: lk } = el.dataset;
  if (dk === undefined && bg === undefined && lk === undefined) return;
  if (el instanceof HTMLInputElement && el.type === 'radio' && !el.checked) return;
  let v = valueOf(el);
  if (dk) {
    if (dk === 'qty') v = Math.max(0, Math.min(240, Math.round(Number(v) || 0)));
    setPath(d, dk, v);
    if (dk === 'shape') { fitMasks(); layoutCanvas(); }
  } else if (bg) setPath(d.bg, bg, v);
  else if (lk) {
    const l = layer();
    if (!l) return;
    setPath(l, lk, v);
    if (lk === 'font' && l.type === 'text') {
      const f = FONTS.find((x) => x.family === l.font)!;
      if (!(f.weights as readonly number[]).includes(l.weight)) l.weight = f.weights[f.weights.length - 1];
      fillWeights();
      el.style.fontFamily = `'${l.font}'`;
    }
    if (lk === 'text') renderLayers();
  }
  commit(`${dk ?? bg ?? lk}:${sel ?? ''}`);
  void ensureFonts([d]);
  showWhen();
  outputs();
  render();
  if (dk === 'shape' || dk === 'qty') renderSheet();
}
document.addEventListener('input', onField);

/** Al cambiar de forma, los recortes que llenaban la cara la siguen llenando. */
function fitMasks() {
  const face = shape().face;
  d.layers.forEach((l) => { if (l.type === 'image' && l.mask.size > face) l.mask.size = face; });
}

function fillWeights() {
  const l = layer();
  const select = $<HTMLSelectElement>('[data-weights]');
  if (l?.type !== 'text') return;
  const f = FONTS.find((x) => x.family === l.font) ?? FONTS[0];
  const names: Record<number, string> = { 400: 'Normal', 700: 'Negrita', 800: 'Extra', 900: 'Extra' };
  select.innerHTML = f.weights.map((w) => `<option value="${w}">${names[w]}</option>`).join('');
  select.value = String(l.weight);
  select.disabled = f.weights.length < 2;
}

function syncForm() {
  const l = layer();
  const assign = (el: Field, v: unknown) => {
    if (el instanceof HTMLInputElement && el.type === 'checkbox') el.checked = Boolean(v);
    else if (el instanceof HTMLInputElement && el.type === 'radio') el.checked = el.value === v;
    else if (v !== undefined) el.value = String(v);
  };
  $$<Field>('[data-d]').forEach((el) => assign(el, getPath(d, el.dataset.d!)));
  $$<Field>('[data-bg]').forEach((el) => assign(el, getPath(d.bg, el.dataset.bg!)));
  if (l) {
    fillWeights();
    $$<Field>('[data-l]').forEach((el) => { const v = getPath(l, el.dataset.l!); if (v !== undefined) assign(el, v); });
    if (l.type === 'text') $('[data-l="font"]').style.fontFamily = `'${l.font}'`;
  }
  $<HTMLElement>('[data-size]').textContent = shape().size;
  $$<HTMLInputElement>('[data-l="mask.size"]').forEach((el) => (el.max = String(shape().side)));
  showWhen();
  outputs();
}

function showWhen() {
  const l = layer();
  $$('[data-for]').forEach((el) => (el.hidden = l?.type !== el.dataset.for));
  $$('[data-bgkind]').forEach((el) => (el.hidden = !el.dataset.bgkind!.split(' ').includes(d.bg.kind)));
  const labels = { solid: ['Color', ''], gradient: ['Desde', 'Hasta'], pattern: ['Motivo', 'Base'] }[d.bg.kind];
  $('[data-bglabel-a]').textContent = labels[0];
  $('[data-bglabel-b]').textContent = labels[1];
  if (l?.type === 'image') {
    $$('[data-mode]').forEach((el) => (el.hidden = el.dataset.mode !== l.filter.mode));
    $$('[data-masked]').forEach((el) => (el.hidden = l.mask.shape === 'none'));
  }
}

function outputs() {
  const l = layer();
  $$('[data-out]').forEach((el) => {
    const v = l ? getPath(l, el.dataset.out!) : undefined;
    if (v === undefined) return;
    if (el.dataset.out === 'curve') return void (el.textContent = v ? `${Number(v) > 0 ? 'arriba' : 'abajo'} ${Math.abs(Math.round(Number(v)))}` : 'recto');
    el.textContent = el.dataset.out === 'rot' ? `${v}°` : el.dataset.out!.includes('levels') ? String(v) : `${v} mm`;
  });
}

function syncAll() {
  layoutCanvas();
  syncForm();
  renderLayers();
  updateHistory();
  refreshLibrary();
  renderSheet();
}

// cuentagotas junto a cada color, si el navegador lo tiene
if ('EyeDropper' in window) {
  $$<HTMLInputElement>('input[type="color"]').forEach((input) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'eyedrop';
    b.setAttribute('aria-label', 'Tomar un color de la pantalla');
    b.title = 'Tomar un color de la pantalla';
    b.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 2.5a1.8 1.8 0 0 1 2.5 2.5L11.5 6.5l-2-2ZM9.5 4.5l2 2L5 13H3v-2Z"/></svg>';
    b.addEventListener('click', async (e) => {
      e.preventDefault();
      try {
        const { sRGBHex } = await new (window as any).EyeDropper().open();
        input.value = sRGBHex;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      } catch { /* cancelado */ }
    });
    const pair = document.createElement('span');
    pair.className = 'color-par';
    input.replaceWith(pair);
    pair.append(input, b);
  });
}

$<HTMLInputElement>('[data-guides]').addEventListener('change', (e) => { showGuides = (e.target as HTMLInputElement).checked; render(); });
$('[data-undo]').addEventListener('click', undo);
$('[data-redo]').addEventListener('click', redo);

/* ---------- biblioteca ---------- */

const thumb = (x: Design, px: number) => {
  const c = document.createElement('canvas');
  const dpr = window.devicePixelRatio || 1;
  c.width = c.height = Math.round(px * dpr);
  const ctx = c.getContext('2d')!;
  const { side, round } = SHAPES[x.shape];
  if (round) { ctx.beginPath(); ctx.arc(c.width / 2, c.width / 2, c.width / 2, 0, Math.PI * 2); ctx.clip(); }
  paint(ctx, x, c.width / side, sources);
  return c;
};

let libTimer = 0;
function refreshLibrary() {
  clearTimeout(libTimer);
  libTimer = window.setTimeout(drawLibrary, 120);
}
function drawLibrary() {
  const list = $('[data-library]');
  const sorted = [...designs].sort((a, b) => b.updated - a.updated);
  list.innerHTML = '';
  for (const x of sorted) {
    const li = document.createElement('li');
    li.className = `bib-item${SHAPES[x.shape].round ? ' redondo' : ''}`;
    li.setAttribute('aria-current', String(x.id === d.id));
    li.dataset.id = x.id;
    li.innerHTML = `<button type="button" class="bib-abrir" data-open aria-label="Abrir ${esc(x.name)}"></button>
      <span class="bib-texto"><span class="bib-nombre">${esc(x.name)}</span>
      <span class="bib-meta"><span class="mono">×${x.qty}</span><button type="button" data-dup>Duplicar</button><button type="button" data-del>Borrar</button></span></span>`;
    li.querySelector('[data-open]')!.append(thumb(x, 56));
    list.append(li);
  }
}

$('[data-library]').addEventListener('click', async (e) => {
  const t = e.target as HTMLElement;
  const id = t.closest<HTMLElement>('[data-id]')?.dataset.id;
  const x = designs.find((y) => y.id === id);
  if (!x) return;
  if (t.closest('[data-open]')) return open(x.id);
  if (t.closest('[data-dup]')) {
    const copy: Design = structuredClone(x);
    Object.assign(copy, { id: uid(), name: `${x.name} (copia)`, updated: Date.now() });
    copy.layers.forEach((l) => (l.id = uid()));
    designs.push(copy);
    await store.putDesign(copy);
    return open(copy.id);
  }
  if (t.closest('[data-del]')) {
    if (!confirm(`¿Borrar «${x.name}»? No se puede deshacer.`)) return;
    await store.dropDesign(x.id);
    designs = designs.filter((y) => y.id !== x.id);
    if (!designs.length) { const fresh = newDesign(); designs.push(fresh); await store.putDesign(fresh); }
    if (x.id === d.id) open([...designs].sort((a, b) => b.updated - a.updated)[0].id);
    else { refreshLibrary(); renderSheet(); }
  }
});

$('[data-new]').addEventListener('click', async () => {
  const fresh = newDesign(d?.shape ?? 'square');
  designs.push(fresh);
  await store.putDesign(fresh);
  open(fresh.id);
  $<HTMLInputElement>('[data-d="name"]').select();
});

function open(id: string) {
  d = designs.find((x) => x.id === id)!;
  d.layers.forEach((l) => { if (l.type === 'text') l.curve ??= 0; });
  sel = null;
  localStorage.setItem('qillqa:botones:abierto', d.id);
  resetHistory();
  syncAll();
  void ensurePhotos(designs).then(() => { render(); refreshLibrary(); renderSheet(); });
  void ensureFonts(designs);
}

/* ---------- hoja e impresión ---------- */

const PRESS_KEY = 'qillqa:botones:hoja';
const press: Press = { cut: true, tone: true, shift: [0, 0], ...JSON.parse(localStorage.getItem(PRESS_KEY) ?? '{}') };
$$<HTMLInputElement>('[data-press]').forEach((el) => {
  const k = el.dataset.press!;
  if (k === 'x' || k === 'y') el.value = String(press.shift[k === 'x' ? 0 : 1]);
  else el.checked = press[k as 'cut' | 'tone'];
  el.addEventListener('input', () => {
    if (k === 'x' || k === 'y') {
      const v = Math.max(-print.reach, Math.min(print.reach, Number(el.value) || 0));
      press.shift = k === 'x' ? [v, press.shift[1]] : [press.shift[0], v];
    } else press[k as 'cut' | 'tone'] = el.checked;
    localStorage.setItem(PRESS_KEY, JSON.stringify(press));
    renderSheet();
  });
});

const sameShape = () => designs.filter((x) => x.shape === d.shape && x.qty > 0);
const stampsOf = (list: Design[]): Stamp[] =>
  list.flatMap((x) => Array.from({ length: x.qty }, () => ({ shape: SHAPES[x.shape], paint: (ctx: CanvasRenderingContext2D, s: number) => paint(ctx, x, s, sources) })));

let sheetTimer = 0;
function renderSheet() {
  clearTimeout(sheetTimer);
  sheetTimer = window.setTimeout(async () => {
    const list = sameShape();
    const stamps = stampsOf(list);
    const per = perSheet(shape());
    const total = stamps.length;
    const sheets = Math.ceil(total / per);
    const kind = d.shape === 'round' ? (total === 1 ? 'circular' : 'circulares') : total === 1 ? 'cuadrado' : 'cuadrados';
    $('[data-tally]').textContent = total
      ? `${total} ${total === 1 ? 'botón' : 'botones'} ${kind} de ${list.length} ${list.length === 1 ? 'diseño' : 'diseños'} · ${sheets} ${sheets === 1 ? 'hoja' : 'hojas'} de ${per}.`
      : `Nada que imprimir: pon copias en algún botón ${shape().label.toLowerCase()}.`;
    $$<HTMLButtonElement>('[data-pdf], [data-svg]').forEach((b) => (b.disabled = !total));
    const c = $<HTMLCanvasElement>('[data-sheet]');
    const dpr = window.devicePixelRatio || 1;
    const w = c.clientWidth || 300;
    c.width = Math.round(w * dpr);
    c.height = Math.round((w * print.paper.height / print.paper.width) * dpr);
    await drawSheet(c.getContext('2d')!, stamps.slice(0, per), c.width / print.paper.width, { ...press, tone: false });
  }, 150);
}

$('[data-fill]').addEventListener('click', () => {
  const per = perSheet(shape());
  const total = sameShape().reduce((s, x) => s + x.qty, 0);
  // completa la hoja actual; si ya está llena, agrega otra
  d.qty += (per - (total % per)) % per || per;
  commit();
  syncForm();
  renderSheet();
  say(`${d.qty} copias.`);
});

const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'boton';

const downloadBlob = (blob: Blob, name: string) => {
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
};

const busy = async (btn: HTMLButtonElement, label: string, job: () => Promise<void>) => {
  const before = btn.textContent;
  btn.disabled = true;
  btn.textContent = label;
  try { await job(); } catch (err) { console.error(err); say('El navegador no pudo crear el archivo.'); alert('El navegador no pudo crear el archivo. Prueba desde la computadora.'); }
  btn.textContent = before;
  btn.disabled = false;
};

const ready = async (list: Design[]) => { await ensurePhotos(list); await ensureFonts(list); await document.fonts.ready; };

$<HTMLButtonElement>('[data-pdf]').addEventListener('click', (e) => busy(e.currentTarget as HTMLButtonElement, 'Armando hojas…', async () => {
  const list = sameShape();
  await ready(list);
  downloadBlob(await sheetsPdf(stampsOf(list), press), `qillqa-botones-${d.shape === 'round' ? 'circulares' : 'cuadrados'}.pdf`);
}));

$<HTMLButtonElement>('[data-svg]').addEventListener('click', () => {
  const { name, blob } = cutDownload(stampsOf(sameShape()), press.shift, `qillqa-botones-${d.shape === 'round' ? 'circulares' : 'cuadrados'}`);
  downloadBlob(blob, name);
});

$<HTMLButtonElement>('[data-png]').addEventListener('click', (e) => busy(e.currentTarget as HTMLButtonElement, 'Creando…', async () => {
  await ready([d]);
  const { side, round } = shape();
  const scale = print.dpi / print.inch;
  const c = Object.assign(document.createElement('canvas'), { width: Math.round(side * scale), height: Math.round(side * scale) });
  const ctx = c.getContext('2d')!;
  if (round) { ctx.beginPath(); ctx.arc(c.width / 2, c.width / 2, c.width / 2, 0, Math.PI * 2); ctx.clip(); }
  paint(ctx, d, scale, sources);
  downloadBlob(await toBlob(c, 'image/png'), `${slug(d.name)}.png`);
}));

/* ---------- quitar fondo ---------- */

const dlg = $<HTMLDialogElement>('[data-cutout-dialog]');
const work = $<HTMLCanvasElement>('[data-cut-canvas]');
const wctx = work.getContext('2d', { willReadFrequently: true })!;
let original: ImageBitmap | undefined;
let cutHistory: ImageData[] = [];
let editing: ImageLayer | undefined;
const tool = () => $<HTMLInputElement>('input[name="herr"]:checked').value;
const cutVal = (k: string) => $<HTMLInputElement>(`[data-cut="${k}"]`);

$('[data-cutout]').addEventListener('click', async () => {
  const l = layer();
  if (l?.type !== 'image') return;
  await ensurePhoto(l.photo);
  original = bitmaps.get(l.photo);
  if (!original) return;
  editing = l;
  work.width = original.width;
  work.height = original.height;
  wctx.clearRect(0, 0, work.width, work.height);
  wctx.drawImage(original, 0, 0);
  cutHistory = [];
  dlg.showModal();
});

const toolsShown = () => $$('[data-tool]', dlg).forEach((el) => (el.hidden = !el.dataset.tool!.split(' ').includes(tool())));
dlg.addEventListener('change', (e) => { if ((e.target as HTMLInputElement).name === 'herr') toolsShown(); });
dlg.addEventListener('input', () => { $('[data-cut-out="tol"]').textContent = cutVal('tol').value; });
$('[data-cut-out="tol"]').textContent = cutVal('tol').value;

const snapshot = () => {
  cutHistory.push(wctx.getImageData(0, 0, work.width, work.height));
  if (cutHistory.length > 20) cutHistory.shift();
};
$('[data-cut-undo]').addEventListener('click', () => { const prev = cutHistory.pop(); if (prev) wctx.putImageData(prev, 0, 0); });
$('[data-cut-cancel]').addEventListener('click', () => dlg.close());
dlg.addEventListener('close', () => { cutHistory = []; editing = undefined; });

$('[data-cut-done]').addEventListener('click', async () => {
  const l = editing;
  if (!l) return dlg.close();
  if (cutHistory.length) {
    l.photo = await savePhoto(work, true);
    filtered.delete(l.id);
    commit();
    render();
    say('Fondo quitado.');
  }
  dlg.close();
});

const imagePoint = (e: PointerEvent): Spot => {
  const r = work.getBoundingClientRect();
  return [((e.clientX - r.left) / r.width) * work.width, ((e.clientY - r.top) / r.height) * work.height];
};

function wand([x, y]: Spot, tol: number, contiguous: boolean) {
  const W = work.width, H = work.height;
  const sx = Math.floor(x), sy = Math.floor(y);
  if (sx < 0 || sy < 0 || sx >= W || sy >= H) return;
  const img = wctx.getImageData(0, 0, W, H);
  const p = img.data;
  const s = (sy * W + sx) * 4;
  if (p[s + 3] === 0) return;
  const [r0, g0, b0] = [p[s], p[s + 1], p[s + 2]];
  const limit = tol * tol * 3;
  const near = (i: number) => {
    const dr = p[i] - r0, dg = p[i + 1] - g0, db = p[i + 2] - b0;
    return p[i + 3] > 0 && dr * dr + dg * dg + db * db <= limit;
  };
  snapshot();
  if (!contiguous) {
    for (let i = 0; i < p.length; i += 4) if (near(i)) p[i + 3] = 0;
  } else {
    const seen = new Uint8Array(W * H);
    const stack = new Int32Array(W * H);
    let top = 0;
    stack[top++] = sy * W + sx;
    seen[sy * W + sx] = 1;
    while (top) {
      const q = stack[--top];
      const i = q * 4;
      if (!near(i)) continue;
      p[i + 3] = 0;
      const qx = q % W;
      const push = (n: number) => { if (!seen[n]) { seen[n] = 1; stack[top++] = n; } };
      if (qx > 0) push(q - 1);
      if (qx < W - 1) push(q + 1);
      if (q >= W) push(q - W);
      if (q < W * (H - 1)) push(q + W);
    }
  }
  wctx.putImageData(img, 0, 0);
}

function brush(from: Spot, to: Spot, restore: boolean) {
  const r = (Number(cutVal('brush').value) / 2) * (work.width / work.getBoundingClientRect().width);
  const dist = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const steps = Math.max(1, Math.ceil(dist / (r / 3)));
  wctx.save();
  wctx.beginPath();
  for (let k = 0; k <= steps; k++) {
    const x = from[0] + ((to[0] - from[0]) * k) / steps;
    const y = from[1] + ((to[1] - from[1]) * k) / steps;
    wctx.moveTo(x + r, y);
    wctx.arc(x, y, r, 0, Math.PI * 2);
  }
  if (restore && original) {
    wctx.clip();
    wctx.clearRect(0, 0, work.width, work.height);
    wctx.drawImage(original, 0, 0);
  } else {
    wctx.globalCompositeOperation = 'destination-out';
    wctx.fill();
  }
  wctx.restore();
}

let stroke: Spot | null = null;
work.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  const p = imagePoint(e);
  if (tool() === 'wand') return wand(p, Number(cutVal('tol').value), cutVal('contig').checked);
  snapshot();
  work.setPointerCapture(e.pointerId);
  stroke = p;
  brush(p, p, tool() === 'restore');
});
work.addEventListener('pointermove', (e) => {
  if (!stroke) return;
  const p = imagePoint(e);
  brush(stroke, p, tool() === 'restore');
  stroke = p;
});
work.addEventListener('pointerup', () => (stroke = null));
work.addEventListener('pointercancel', () => (stroke = null));

/* ---------- arranque ---------- */

new ResizeObserver(() => { if (d) { layoutCanvas(); renderSheet(); } }).observe(mesa);

(async () => {
  designs = await store.allDesigns().catch(() => []);
  if (!designs.length) {
    const first = newDesign();
    designs.push(first);
    await store.putDesign(first);
  }
  const last = localStorage.getItem('qillqa:botones:abierto');
  const start = designs.find((x) => x.id === last) ?? [...designs].sort((a, b) => b.updated - a.updated)[0];
  open(start.id);
  // borra fotos que ya ningún botón usa
  const used = new Set(designs.flatMap((x) => x.layers.flatMap((l) => (l.type === 'image' ? [l.photo] : []))));
  const all = await store.photoIds().catch(() => []);
  all.filter((k) => !used.has(String(k))).forEach((k) => void store.dropPhoto(String(k)));
})();
