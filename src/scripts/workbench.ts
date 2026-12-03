// Banco de trabajo: elegir, mover, ocultar y reescribir piezas; descargar para Cricut o para Affinity.
import { parse, type Font } from 'opentype.js';
import fontUrl from '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff?url';
import { textPath } from '../lib/outline';

type LayerState = { dx: number; dy: number; hidden: boolean; text?: string };
type Colors = { ground: string; ink: string };
type State = { layers: Record<string, LayerState>; colors?: Colors };

const main = document.querySelector<HTMLElement>('.banco')!;
const slug = main.dataset.design!;
const W = Number(main.dataset.w);
const H = Number(main.dataset.h);
const figure = main.querySelector<HTMLElement>('.vista')!;
const svg = figure.querySelector<SVGSVGElement>('svg')!;
const mesa = main.querySelector<HTMLElement>('.mesa')!;
const announce = document.querySelector<HTMLElement>('[data-announce]')!;
const KEY = `qillqa:${slug}`;

const groups = new Map<string, SVGGElement>();
svg.querySelectorAll<SVGGElement>(':scope > g[id]').forEach((g) => groups.set(g.id, g));
const original = new Map([...groups].map(([id, g]) => [id, g.querySelector('text')?.textContent ?? undefined]));
const items = new Map<string, HTMLElement>();
main.querySelectorAll<HTMLElement>('.capa').forEach((li) => items.set(li.dataset.layer!, li));
const label = (id: string) => items.get(id)?.querySelector('[data-select]')?.textContent ?? id;

// ---------- estado (se guarda en este navegador) ----------
const load = (): State => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '') as State;
  } catch {
    return { layers: {} };
  }
};
let state = load();
const layer = (id: string): LayerState => (state.layers[id] ??= { dx: 0, dy: 0, hidden: false });
const resetBtn = main.querySelector<HTMLButtonElement>('[data-reset]')!;
const colorBox = main.querySelector<HTMLElement>('.colores')!;
const DEFAULT: Colors = { ground: colorBox.dataset.ground!, ink: colorBox.dataset.ink! };
const isDirty = () =>
  (state.colors !== undefined && (state.colors.ground !== DEFAULT.ground || state.colors.ink !== DEFAULT.ink)) ||
  hasPhoto() ||
  Object.entries(state.layers).some(([id, l]) => l.dx || l.dy || l.hidden || (l.text !== undefined && l.text !== original.get(id)));
// ---------- historial: cada cambio guardado se puede deshacer (⌘Z / Ctrl+Z) y rehacer ----------
type Snap = { state: string; photos: { ground: string | null; ink: string | null } };
const undoStack: Snap[] = [];
const redoStack: Snap[] = [];
let last: Snap | undefined;
let lastGroup = '';
let lastTime = 0;
const undoBtn = main.querySelector<HTMLButtonElement>('[data-undo]')!;
const redoBtn = main.querySelector<HTMLButtonElement>('[data-redo]')!;
const snapshot = (): Snap => ({
  state: JSON.stringify(state),
  photos: { ground: localStorage.getItem(photoKey('ground')), ink: localStorage.getItem(photoKey('ink')) },
});
const sameSnap = (a: Snap, b: Snap) => a.state === b.state && a.photos.ground === b.photos.ground && a.photos.ink === b.photos.ink;
function updateHistoryButtons() {
  undoBtn.disabled = undoStack.length === 0;
  redoBtn.disabled = redoStack.length === 0;
  resetBtn.disabled = !isDirty();
}

/** guarda y anota en el historial; cambios seguidos del mismo `group` (teclear, flechas, color) cuentan como uno */
const save = (group = '') => {
  localStorage.setItem(KEY, JSON.stringify(state));
  const snap = snapshot();
  const now = performance.now();
  if (last && !sameSnap(snap, last)) {
    const merge = group !== '' && group === lastGroup && now - lastTime < 1000;
    if (!merge) {
      undoStack.push(last);
      if (undoStack.length > 100) undoStack.shift();
    }
    redoStack.length = 0;
    last = snap;
  }
  lastGroup = group;
  lastTime = now;
  updateHistoryButtons();
};

function apply(id: string) {
  const g = groups.get(id);
  if (!g) return;
  const s = layer(id);
  if (s.dx || s.dy) g.setAttribute('transform', `translate(${s.dx.toFixed(2)} ${s.dy.toFixed(2)})`);
  else g.removeAttribute('transform');
  g.classList.toggle('oculta', s.hidden);
  const li = items.get(id);
  li?.querySelector('[data-toggle]')?.setAttribute('aria-pressed', String(!s.hidden));
  li?.querySelector('[data-toggle]')?.setAttribute('aria-label', `${s.hidden ? 'Mostrar' : 'Ocultar'} ${label(id)}`);
  const text = g.querySelector('text');
  if (text && s.text !== undefined) text.textContent = s.text;
  if (text) fitText(text);
  const input = li?.querySelector<HTMLInputElement>('[data-text]');
  if (input && s.text !== undefined && input.value !== s.text) input.value = s.text;
}

// un texto que se alarga se achica hasta caber en el ancho del original (no cruza la unión del sector)
function fitText(text: SVGTextElement) {
  const fit = Number(text.dataset.fitWidth);
  if (!fit) return;
  text.dataset.baseSize ??= text.getAttribute('font-size') ?? '16';
  const base = Number(text.dataset.baseSize);
  text.setAttribute('font-size', String(base));
  const len = text.getComputedTextLength();
  if (len > fit) text.setAttribute('font-size', (base * fit / len).toFixed(2));
}

// ---------- colores: presets, colores Cricut, color propio y foto de fondo ----------
const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
function applyColors() {
  const c = state.colors ?? DEFAULT;
  figure.style.setProperty('--ground', c.ground);
  figure.style.setProperty('--ink-piece', c.ink);
  colorBox.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((b) =>
    b.setAttribute('aria-pressed', String(same(b.dataset.ground!, c.ground) && same(b.dataset.ink!, c.ink))));
  colorBox.querySelectorAll<HTMLButtonElement>('.swatch[data-color]').forEach((b) =>
    b.setAttribute('aria-pressed', String(same(b.dataset.color!, c[b.dataset.role as keyof Colors]))));
  colorBox.querySelectorAll<HTMLInputElement>('input[type="color"]').forEach((i) => (i.value = c[i.dataset.role as keyof Colors]));
}
function setColor(role: keyof Colors, value: string) {
  state.colors = { ...(state.colors ?? DEFAULT), [role]: value };
  applyColors();
  applyPhotos();
  save(`color:${role}`);
}

// fotos: la del fondo de la lámina va detrás; la de las piezas las rellena con un patrón SVG
const photoKey = (role: keyof Colors) => `${KEY}:foto-${role}`;
const legacy = localStorage.getItem(`${KEY}:foto`);
if (legacy) { localStorage.setItem(photoKey('ground'), legacy); localStorage.removeItem(`${KEY}:foto`); }
const hasPhoto = () => localStorage.getItem(photoKey('ground')) !== null || localStorage.getItem(photoKey('ink')) !== null;

function applyPhotos() {
  const ground = localStorage.getItem(photoKey('ground'));
  figure.style.backgroundImage = ground ? `url(${ground})` : '';
  figure.style.backgroundSize = ground ? 'cover' : '';
  figure.style.backgroundPosition = ground ? 'center' : '';

  const ink = localStorage.getItem(photoKey('ink'));
  svg.querySelector('#foto-piezas')?.closest('defs')?.remove();
  if (ink) {
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.innerHTML = `<pattern id="foto-piezas" patternUnits="userSpaceOnUse" width="${W}" height="${H}">`
      + `<image href="${ink}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/></pattern>`;
    svg.prepend(defs);
    figure.style.setProperty('--ink-piece', 'url(#foto-piezas)');
  }
  colorBox.querySelectorAll<HTMLButtonElement>('[data-photo-clear]').forEach((b) =>
    (b.hidden = !localStorage.getItem(photoKey(b.dataset.photoClear as keyof Colors))));
}

// la foto se achica a 1600 px y se guarda solo en este navegador
async function loadPhoto(file: File, role: keyof Colors) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const canvas = Object.assign(document.createElement('canvas'), { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) });
  canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  const url = canvas.toDataURL('image/jpeg', 0.85);
  try {
    localStorage.setItem(photoKey(role), url);
  } catch {
    say('La foto es muy pesada para guardarla en el navegador');
    return;
  }
  applyPhotos();
  save();
}

colorBox.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((b) =>
  b.addEventListener('click', () => {
    state.colors = { ground: b.dataset.ground!, ink: b.dataset.ink! };
    applyColors();
    applyPhotos();
    save();
  }),
);
colorBox.querySelectorAll<HTMLButtonElement>('.swatch[data-color]').forEach((b) =>
  b.addEventListener('click', () => setColor(b.dataset.role as keyof Colors, b.dataset.color!)),
);
colorBox.querySelectorAll<HTMLInputElement>('input[type="color"]').forEach((i) =>
  i.addEventListener('input', () => setColor(i.dataset.role as keyof Colors, i.value)),
);
colorBox.querySelectorAll<HTMLInputElement>('[data-photo]').forEach((input) =>
  input.addEventListener('change', () => {
    const file = input.files?.[0];
    if (file) loadPhoto(file, input.dataset.photo as keyof Colors).catch(() => say('No se pudo abrir esa imagen'));
    input.value = '';
  }),
);
colorBox.querySelectorAll<HTMLButtonElement>('[data-photo-clear]').forEach((b) =>
  b.addEventListener('click', () => {
    localStorage.removeItem(photoKey(b.dataset.photoClear as keyof Colors));
    applyColors();
    applyPhotos();
    save();
  }),
);
// cuentagotas del navegador (Chrome y Edge): toma el color exacto de tu foto o de cualquier parte de la pantalla
if ('EyeDropper' in window) {
  colorBox.querySelectorAll<HTMLButtonElement>('[data-eyedrop]').forEach((b) => {
    b.hidden = false;
    b.addEventListener('click', async () => {
      try {
        const { sRGBHex } = await new (window as any).EyeDropper().open();
        setColor(b.dataset.eyedrop as keyof Colors, sRGBHex);
      } catch { /* cancelado */ }
    });
  });
}

groups.forEach((_g, id) => apply(id));
applyColors();
applyPhotos();
last = snapshot();
updateHistoryButtons();
document.fonts.ready.then(() => svg.querySelectorAll('text').forEach(fitText));

// ---------- escala del tapete: la cuadrícula mide 1 cm de verdad respecto al diseño ----------
const fitGrid = () => {
  const r = figure.getBoundingClientRect();
  const m = mesa.getBoundingClientRect();
  const cm = (r.width / W) * 10;
  mesa.style.setProperty('--cm', `${cm}px`);
  mesa.style.setProperty('--grid-x', `${(r.left - m.left) % cm}px`);
  mesa.style.setProperty('--grid-y', `${(r.top - m.top) % cm}px`);
};
new ResizeObserver(fitGrid).observe(figure);

// ---------- elegir ----------
let selected: string | null = null;
function select(id: string | null) {
  selected = id;
  groups.forEach((g, gid) => g.classList.toggle('elegida', gid === id));
  items.forEach((li, lid) => li.querySelector('[data-select]')?.setAttribute('aria-pressed', String(lid === id)));
}

let clearAnnounce: number | undefined;
function say(msg: string) {
  announce.textContent = msg;
  clearTimeout(clearAnnounce);
  clearAnnounce = window.setTimeout(() => (announce.textContent = ''), 1200);
}

// ---------- mover: arrastre en la vista (puntero) ----------
const toMM = (e: PointerEvent) => {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse());
  return { x: p.x, y: p.y };
};
type Box = { x: number; y: number; width: number; height: number };
let drag: { id: string; x: number; y: number; dx: number; dy: number; moved: boolean; box: Box; tx: number[]; ty: number[] } | null = null;

// ---------- guías magnéticas: bordes y centros de la lámina y de las otras piezas ----------
const NS = 'http://www.w3.org/2000/svg';
const guides = document.createElementNS(NS, 'g');
guides.setAttribute('class', 'guias');
guides.setAttribute('aria-hidden', 'true');
svg.append(guides);
const SNAP_PX = 7;

function targets(except: string) {
  const tx = [0, W / 2, W];
  const ty = [0, H / 2, H];
  groups.forEach((g, id) => {
    const s = layer(id);
    if (id === except || s.hidden) return;
    const b = g.getBBox();
    tx.push(b.x + s.dx, b.x + b.width / 2 + s.dx, b.x + b.width + s.dx);
    ty.push(b.y + s.dy, b.y + b.height / 2 + s.dy, b.y + b.height + s.dy);
  });
  return { tx, ty };
}

/** la línea de la pieza (borde o centro) más cercana a una guía, si está dentro del imán */
function snap(start: number, size: number, offset: number, lines: number[], tol: number) {
  let best: { delta: number; at: number } | null = null;
  for (const own of [start, start + size / 2, start + size]) {
    for (const t of lines) {
      const delta = t - (own + offset);
      if (Math.abs(delta) <= tol && (!best || Math.abs(delta) < Math.abs(best.delta))) best = { delta, at: t };
    }
  }
  return best;
}

function drawGuides(x: number | null, y: number | null) {
  guides.replaceChildren();
  const line = (x1: number, y1: number, x2: number, y2: number) => {
    const l = document.createElementNS(NS, 'line');
    Object.entries({ x1, y1, x2, y2 }).forEach(([k, v]) => l.setAttribute(k, String(v)));
    guides.append(l);
  };
  if (x !== null) line(x, -6, x, H + 6);
  if (y !== null) line(-6, y, W + 6, y);
}

svg.addEventListener('pointerdown', (e) => {
  const g = (e.target as Element).closest<SVGGElement>('svg > g[id]');
  if (e.button !== 0 || !g) return;
  e.preventDefault(); // sin selección de texto ni arrastre nativo
  const s = layer(g.id);
  const p = toMM(e);
  drag = { id: g.id, x: p.x, y: p.y, dx: s.dx, dy: s.dy, moved: false, box: g.getBBox(), ...targets(g.id) };
  select(g.id);
  document.addEventListener('pointermove', onDrag);
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);
});

function onDrag(e: PointerEvent) {
  if (!drag) return;
  const p = toMM(e);
  const s = layer(drag.id);
  let nx = drag.dx + p.x - drag.x;
  let ny = drag.dy + p.y - drag.y;
  if (!drag.moved && Math.hypot(nx - drag.dx, ny - drag.dy) < 0.6) return;
  drag.moved = true;
  groups.get(drag.id)!.classList.add('arrastrando');
  let gx: number | null = null;
  let gy: number | null = null;
  if (!e.altKey) {
    const tol = SNAP_PX / svg.getScreenCTM()!.a;           // 7 px de pantalla, en mm
    const sx = snap(drag.box.x, drag.box.width, nx, drag.tx, tol);
    const sy = snap(drag.box.y, drag.box.height, ny, drag.ty, tol);
    if (sx) { nx += sx.delta; gx = sx.at; }
    if (sy) { ny += sy.delta; gy = sy.at; }
  }
  drawGuides(gx, gy);
  s.dx = clamp(nx, -W, W);
  s.dy = clamp(ny, -H, H);
  apply(drag.id);
}

function endDrag() {
  document.removeEventListener('pointermove', onDrag);
  document.removeEventListener('pointerup', endDrag);
  document.removeEventListener('pointercancel', endDrag);
  drawGuides(null, null);
  if (!drag) return;
  groups.get(drag.id)?.classList.remove('arrastrando');
  if (drag.moved) {
    save();
    say(`${label(drag.id)} movida`);
  }
  drag = null;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

// ---------- panel: elegir, mover con flechas, ocultar, reescribir ----------
const ARROWS: Record<string, [number, number, string]> = {
  ArrowLeft: [-1, 0, 'a la izquierda'],
  ArrowRight: [1, 0, 'a la derecha'],
  ArrowUp: [0, -1, 'arriba'],
  ArrowDown: [0, 1, 'abajo'],
};

items.forEach((li, id) => {
  li.querySelector('[data-select]')!.addEventListener('click', () => select(selected === id ? null : id));
  const move = li.querySelector<HTMLButtonElement>('[data-move]')!;
  move.addEventListener('focus', () => select(id));
  move.addEventListener('keydown', (e) => {
    const a = ARROWS[e.key];
    if (!a) return;
    e.preventDefault();
    const step = e.shiftKey ? 5 : 1;
    const s = layer(id);
    s.dx = clamp(s.dx + a[0] * step, -W, W);
    s.dy = clamp(s.dy + a[1] * step, -H, H);
    apply(id);
    save(`move:${id}`);
    say(`${label(id)} movida ${step} mm ${a[2]}`);
  });
  li.querySelector('[data-toggle]')!.addEventListener('click', () => {
    const s = layer(id);
    s.hidden = !s.hidden;
    apply(id);
    save();
    say(`${label(id)} ${s.hidden ? 'oculta: no se descarga' : 'visible'}`);
  });
  li.querySelector<HTMLInputElement>('[data-text]')?.addEventListener('input', (e) => {
    layer(id).text = (e.target as HTMLInputElement).value;
    apply(id);
    save(`text:${id}`);
  });
});

function renderAll() {
  groups.forEach((g, id) => {
    const t = g.querySelector('text');
    if (t) {
      const value = state.layers[id]?.text ?? original.get(id) ?? '';
      t.textContent = value;
      const input = items.get(id)?.querySelector<HTMLInputElement>('[data-text]');
      if (input) input.value = value;
    }
    apply(id);
  });
  applyColors();
  applyPhotos();
}

function restore(snap: Snap) {
  state = JSON.parse(snap.state) as State;
  (['ground', 'ink'] as const).forEach((role) => {
    const photo = snap.photos[role];
    if (photo) localStorage.setItem(photoKey(role), photo);
    else localStorage.removeItem(photoKey(role));
  });
  localStorage.setItem(KEY, snap.state);
  renderAll();
  last = snapshot();
  lastGroup = '';
  updateHistoryButtons();
}

function undo() {
  const prev = undoStack.pop();
  if (!prev || !last) return;
  redoStack.push(last);
  restore(prev);
  say('Deshecho');
}

function redo() {
  const nextSnap = redoStack.pop();
  if (!nextSnap || !last) return;
  undoStack.push(last);
  restore(nextSnap);
  say('Rehecho');
}

undoBtn.addEventListener('click', undo);
redoBtn.addEventListener('click', redo);
document.addEventListener('keydown', (e) => {
  if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
  // dentro de un campo de texto, ⌘Z deshace lo escrito (lo hace el navegador)
  if ((e.target as HTMLElement).matches?.('input[type="text"], textarea')) return;
  const k = e.key.toLowerCase();
  if (k === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
  else if ((k === 'z' && e.shiftKey) || k === 'y') { e.preventDefault(); redo(); }
});

// restaurar también se puede deshacer
resetBtn.addEventListener('click', () => {
  state = { layers: {} };
  localStorage.removeItem(photoKey('ground'));
  localStorage.removeItem(photoKey('ink'));
  renderAll();
  select(null);
  save();
  say('Diseño restaurado. ⌘Z para volver');
});

// ---------- descargas ----------
let font: Promise<Font> | undefined;
const getFont = () => (font ??= fetch(fontUrl).then((r) => r.arrayBuffer()).then((b) => parse(b)));

async function exportSvg(kind: 'cricut' | 'editable') {
  const NS = 'http://www.w3.org/2000/svg';
  const INK = 'http://www.inkscape.org/namespaces/inkscape';
  const out = document.createElementNS(NS, 'svg');
  out.setAttribute('xmlns', NS);
  out.setAttribute('xmlns:inkscape', INK);
  out.setAttribute('width', `${W}mm`);
  out.setAttribute('height', `${H}mm`);
  out.setAttribute('viewBox', svg.getAttribute('viewBox')!);
  const f = kind === 'cricut' ? await getFont() : undefined;

  for (const [id, g] of groups) {
    const s = layer(id);
    if (s.hidden) continue;
    const copy = g.cloneNode(true) as SVGGElement;
    copy.removeAttribute('class');
    copy.removeAttribute('data-label');
    copy.setAttribute('id', id);
    copy.setAttributeNS(INK, 'inkscape:groupmode', 'layer');
    copy.setAttributeNS(INK, 'inkscape:label', label(id));
    copy.querySelectorAll('text').forEach((n) => { n.removeAttribute('data-fit-width'); n.removeAttribute('data-base-size'); });
    copy.querySelectorAll('text').forEach((t) => {
      if (!f) return;
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('fill', '#000');
      p.setAttribute(
        'd',
        textPath(f, t.textContent ?? '', Number(t.getAttribute('x')), Number(t.getAttribute('y')),
          Number(t.getAttribute('font-size')), t.getAttribute('text-anchor') ?? 'start'),
      );
      t.replaceWith(p);
    });
    out.append(copy);
  }

  const text = `<?xml version="1.0" encoding="UTF-8"?>\n${new XMLSerializer().serializeToString(out)}\n`;
  const url = URL.createObjectURL(new Blob([text], { type: 'image/svg+xml' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `${slug}-${kind}.svg` });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  say(`Descargado ${a.download}`);
}

main.querySelectorAll<HTMLButtonElement>('[data-export]').forEach((b) =>
  b.addEventListener('click', async () => {
    b.disabled = true;
    try {
      await exportSvg(b.dataset.export as 'cricut' | 'editable');
    } finally {
      b.disabled = false;
    }
  }),
);
