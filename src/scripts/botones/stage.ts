// Lienzo: zoom, paneo, seleccionar, mover con imán, escalar y girar con manijas.
import { SHAPES, print } from '../../lib/botones/config';
import { paint, paintGuides, type Layer } from '../../lib/botones/model';
import { S, commit, emit, layer, on, select, shape, sources } from './state';
import { assetOf } from '../../lib/botones/assets';
import { addAsset, addFile, boxOf, isAsset, isImage } from './ops';

type Pt = [number, number];

const host = document.querySelector<HTMLElement>('[data-stage]')!;
const canvas = document.querySelector<HTMLCanvasElement>('[data-canvas]')!;
const ctx = canvas.getContext('2d')!;

/** Vista: px de pantalla por mm y dónde cae la esquina de la pieza. */
export const view = { zoom: 6, ox: 0, oy: 0, fitted: true };
let dpr = window.devicePixelRatio || 1;
let snapLines: { x?: number; y?: number } = {};
let hover: string | null = null;

export function fit() {
  const { side } = shape();
  const w = host.clientWidth, h = host.clientHeight;
  view.zoom = Math.max(1, Math.min(w, h) * 0.82 / side);
  view.ox = (w - side * view.zoom) / 2;
  view.oy = (h - side * view.zoom) / 2;
  view.fitted = true;
  emit('view');
  render();
}

export function zoomBy(k: number, at: Pt = [host.clientWidth / 2, host.clientHeight / 2]) {
  const z = Math.max(1.5, Math.min(60, view.zoom * k));
  const r = z / view.zoom;
  view.ox = at[0] - (at[0] - view.ox) * r;
  view.oy = at[1] - (at[1] - view.oy) * r;
  view.zoom = z;
  view.fitted = false;
  emit('view');
  render();
}

function resize() {
  if (!S.d) return;
  dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(host.clientWidth * dpr);
  canvas.height = Math.round(host.clientHeight * dpr);
  if (view.fitted) fit();
  else render();
}

/* ---------- coordenadas ---------- */

// mm con origen en el centro de la pieza  ⇄  px de pantalla dentro del lienzo
const toScreen = ([x, y]: Pt): Pt => {
  const half = shape().side / 2;
  return [view.ox + (x + half) * view.zoom, view.oy + (y + half) * view.zoom];
};
const toMm = ([sx, sy]: Pt): Pt => {
  const half = shape().side / 2;
  return [(sx - view.ox) / view.zoom - half, (sy - view.oy) / view.zoom - half];
};
const local = (e: { clientX: number; clientY: number }): Pt => {
  const r = canvas.getBoundingClientRect();
  return [e.clientX - r.left, e.clientY - r.top];
};

const corners = (l: Layer) => {
  const { w, h, cx = 0, cy = 0 } = boxOf(l);
  const a = (l.rot * Math.PI) / 180;
  const at = (dx: number, dy: number): Pt => {
    const ux = dx + cx, uy = dy + cy;
    return toScreen([l.x + ux * Math.cos(a) - uy * Math.sin(a), l.y + ux * Math.sin(a) + uy * Math.cos(a)]);
  };
  return { w, h, a, at };
};

type Handle = 'nw' | 'ne' | 'se' | 'sw' | 'n' | 's' | 'e' | 'w' | 'rot';
function handles(l: Layer): [Handle, Pt][] {
  const { w, h, at } = corners(l);
  const list: [Handle, Pt][] = [['nw', at(-w / 2, -h / 2)], ['ne', at(w / 2, -h / 2)], ['se', at(w / 2, h / 2)], ['sw', at(-w / 2, h / 2)]];
  if (l.type === 'shape') list.push(['n', at(0, -h / 2)], ['s', at(0, h / 2)], ['e', at(w / 2, 0)], ['w', at(-w / 2, 0)]);
  const top = at(0, -h / 2);
  const c = at(0, 0);
  const len = Math.hypot(top[0] - c[0], top[1] - c[1]) || 1;
  list.push(['rot', [top[0] + ((top[0] - c[0]) / len) * 26, top[1] + ((top[1] - c[1]) / len) * 26]]);
  return list;
}

function hitLayer(p: Pt): Layer | undefined {
  const [px, py] = toMm(p);
  for (const l of [...S.d.layers].reverse()) {
    if (l.hidden || l.locked) continue;
    const a = (-l.rot * Math.PI) / 180;
    const dx = px - l.x, dy = py - l.y;
    const lx = dx * Math.cos(a) - dy * Math.sin(a);
    const ly = dx * Math.sin(a) + dy * Math.cos(a);
    const { w, h, cx = 0, cy = 0 } = boxOf(l);
    if (Math.abs(lx - cx) <= w / 2 && Math.abs(ly - cy) <= h / 2) return l;
  }
}

/* ---------- dibujo ---------- */

let frame = 0;
export function render() {
  if (frame) return;
  frame = requestAnimationFrame(() => { frame = 0; draw(); });
}

function draw() {
  if (!S.d) return;
  const { side, round } = SHAPES[S.d.shape];
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.scale(dpr, dpr);

  const z = view.zoom;
  const piece = () => {
    ctx.beginPath();
    if (round) ctx.arc(view.ox + (side * z) / 2, view.oy + (side * z) / 2, (side * z) / 2, 0, Math.PI * 2);
    else ctx.rect(view.ox, view.oy, side * z, side * z);
  };
  // sombra de la pieza sobre el tapete
  ctx.save();
  Object.assign(ctx, { shadowColor: 'rgb(0 0 0 / 0.45)', shadowBlur: 24, shadowOffsetY: 10, fillStyle: '#fff' });
  piece();
  ctx.fill();
  ctx.restore();

  ctx.save();
  piece();
  ctx.clip();
  ctx.translate(view.ox, view.oy);
  paint(ctx, S.d, z, sources);
  if (S.guides) paintGuides(ctx, S.d, z);
  ctx.restore();

  // contorno de la capa bajo el puntero
  const hl = hover && hover !== S.sel ? S.d.layers.find((l) => l.id === hover) : undefined;
  if (hl) outline(hl, 'rgb(246 219 227 / 0.9)', [4, 3]);

  const l = layer();
  if (l && !l.hidden) {
    outline(l, '#f6dbe3', []);
    outline(l, '#b3124c', [5, 4]);
    for (const [k, [x, y]] of handles(l)) {
      ctx.beginPath();
      if (k === 'rot') ctx.arc(x, y, 6, 0, Math.PI * 2);
      else if (k.length === 1) ctx.roundRect(x - 6, y - 3, 12, 6, 3);
      else ctx.rect(x - 5, y - 5, 10, 10);
      Object.assign(ctx, { fillStyle: '#ffffff', strokeStyle: '#b3124c', lineWidth: 1.5 });
      ctx.fill();
      ctx.stroke();
    }
    if (isImage(l) && l.mask.shape !== 'none') {
      // el marco del recorte, para ver qué parte de la foto se ve
      ctx.save();
      ctx.setLineDash([2, 3]);
      ctx.strokeStyle = 'rgb(255 255 255 / 0.7)';
      const [cx, cy] = toScreen([l.mask.x ?? 0, l.mask.y ?? 0]);
      const r = (l.mask.size / 2) * z, q = ((l.mask.h ?? l.mask.size) / 2) * z;
      ctx.strokeRect(cx - r, cy - q, r * 2, q * 2);
      ctx.restore();
    }
  }

  // líneas del imán
  ctx.save();
  ctx.strokeStyle = '#ff5c93';
  ctx.lineWidth = 1;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  if (snapLines.x !== undefined) { const [x] = toScreen([snapLines.x, 0]); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); }
  if (snapLines.y !== undefined) { const [, y] = toScreen([0, snapLines.y]); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); }
  ctx.stroke();
  ctx.restore();
}

function outline(l: Layer, color: string, dash: number[]) {
  const { w, h, at } = corners(l);
  const pts = [at(-w / 2, -h / 2), at(w / 2, -h / 2), at(w / 2, h / 2), at(-w / 2, h / 2)];
  ctx.save();
  ctx.setLineDash(dash);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

/* ---------- imán ---------- */

const SNAP_PX = 7;
function snapMove(l: Layer, x: number, y: number) {
  const tol = SNAP_PX / view.zoom;
  const F = shape().face / 2;
  const inner = F - print.safe;
  const { w, h } = boxOf(l);
  const straight = l.rot % 90 === 0;
  const hw = straight ? (l.rot % 180 === 0 ? w : h) / 2 : 0;
  const hh = straight ? (l.rot % 180 === 0 ? h : w) / 2 : 0;
  const others = S.d.layers.filter((o) => o !== l && !o.hidden);
  const lines = [0, -F, F, -inner, inner, ...others.map((o) => o.x)];
  const linesY = [0, -F, F, -inner, inner, ...others.map((o) => o.y)];
  snapLines = {};
  const best = (v: number, half: number, targets: number[]) => {
    let pick: { v: number; line: number } | undefined;
    for (const t of targets) {
      for (const off of straight && half ? [0, -half, half] : [0]) {
        const d = Math.abs(v + off - t);
        if (d < tol && (!pick || d < Math.abs(pick.v - v))) pick = { v: t - off, line: t };
      }
    }
    return pick;
  };
  const bx = best(x, hw, lines);
  const by = best(y, hh, linesY);
  if (bx) { x = bx.v; snapLines.x = bx.line; }
  if (by) { y = by.v; snapLines.y = by.line; }
  return [x, y];
}

/* ---------- puntero ---------- */

type Drag =
  | { mode: 'move'; id: string; start: Pt; from: Pt }
  | { mode: 'scale'; id: string; handle: Handle; start: Pt; base: Record<string, number> }
  | { mode: 'rotate'; id: string; start: number; from: number }
  | { mode: 'pan'; start: Pt; from: Pt };
let drag: Drag | null = null;
let spaceDown = false;

const HANDLE_CURSOR: Record<Handle, string> = { nw: 'nwse-resize', se: 'nwse-resize', ne: 'nesw-resize', sw: 'nesw-resize', n: 'ns-resize', s: 'ns-resize', e: 'ew-resize', w: 'ew-resize', rot: 'grab' };

function handleAt(p: Pt): Handle | undefined {
  const l = layer();
  if (!l || l.hidden) return;
  return handles(l).find(([, [x, y]]) => Math.hypot(p[0] - x, p[1] - y) < 10)?.[0];
}

canvas.addEventListener('pointerdown', (e) => {
  const p = local(e);
  canvas.focus({ preventScroll: true });
  if (e.button === 1 || spaceDown) {
    drag = { mode: 'pan', start: p, from: [view.ox, view.oy] };
  } else if (e.button === 0) {
    const l = layer();
    const h = handleAt(p);
    if (l && h === 'rot') {
      const [cx, cy] = toScreen([l.x, l.y]);
      drag = { mode: 'rotate', id: l.id, start: Math.atan2(p[1] - cy, p[0] - cx), from: l.rot };
    } else if (l && h) {
      drag = { mode: 'scale', id: l.id, handle: h, start: p, base: sizeOf(l) };
    } else {
      const hit = hitLayer(p);
      select(hit?.id ?? null);
      drag = hit ? { mode: 'move', id: hit.id, start: toMm(p), from: [hit.x, hit.y] } : { mode: 'pan', start: p, from: [view.ox, view.oy] };
    }
  } else return;
  e.preventDefault();
  canvas.setPointerCapture(e.pointerId);
});

const sizeOf = (l: Layer): Record<string, number> =>
  l.type === 'text' ? { size: l.size, outline: l.outline } : l.type === 'image' ? { w: l.w } : { w: l.w, h: l.h, stroke: l.stroke };

canvas.addEventListener('pointermove', (e) => {
  const p = local(e);
  if (!drag) {
    const h = handleAt(p);
    const over = hitLayer(p);
    canvas.style.cursor = spaceDown ? 'grab' : h ? HANDLE_CURSOR[h] : over ? 'move' : 'default';
    if ((over?.id ?? null) !== hover) { hover = over?.id ?? null; render(); }
    return;
  }
  if (drag.mode === 'pan') {
    view.ox = drag.from[0] + p[0] - drag.start[0];
    view.oy = drag.from[1] + p[1] - drag.start[1];
    view.fitted = false;
    canvas.style.cursor = 'grabbing';
    return render();
  }
  const l = S.d.layers.find((x) => x.id === drag!.id);
  if (!l) return;
  if (drag.mode === 'move') {
    const [mx, my] = toMm(p);
    let x = drag.from[0] + mx - drag.start[0];
    let y = drag.from[1] + my - drag.start[1];
    if (!e.altKey) [x, y] = snapMove(l, x, y);
    else snapLines = {};
    l.x = Math.round(x * 10) / 10;
    l.y = Math.round(y * 10) / 10;
  } else if (drag.mode === 'rotate') {
    const [cx, cy] = toScreen([l.x, l.y]);
    let deg = drag.from + ((Math.atan2(p[1] - cy, p[0] - cx) - drag.start) * 180) / Math.PI;
    deg = ((deg + 540) % 360) - 180;
    if (e.shiftKey) deg = Math.round(deg / 15) * 15;
    else for (const t of [-180, -90, 0, 90, 180]) if (Math.abs(deg - t) < 3) deg = t;
    l.rot = Math.round(deg);
  } else if (drag.mode === 'scale') {
    const c = toScreen([l.x, l.y]);
    const d0 = Math.hypot(drag.start[0] - c[0], drag.start[1] - c[1]) || 1;
    const d1 = Math.hypot(p[0] - c[0], p[1] - c[1]);
    const k = Math.max(0.05, d1 / d0);
    const b = drag.base;
    const r = (v: number) => Math.round(v * 10) / 10;
    if (l.type === 'text') { l.size = Math.max(1.5, r(b.size * k)); l.outline = r(b.outline * k); }
    else if (l.type === 'image') l.w = Math.max(3, r(b.w * k));
    else if (drag.handle.length === 1) {
      // lados: estira en un solo eje (en coordenadas de la figura)
      const a = (-l.rot * Math.PI) / 180;
      const [mx, my] = toMm(p);
      const dx = mx - l.x, dy = my - l.y;
      const lx = Math.abs(dx * Math.cos(a) - dy * Math.sin(a));
      const ly = Math.abs(dx * Math.sin(a) + dy * Math.cos(a));
      if ('ew'.includes(drag.handle)) l.w = Math.max(1, r(lx * 2 - l.stroke));
      else l.h = Math.max(1, r(ly * 2 - l.stroke));
    } else { l.w = Math.max(1, r(b.w * k)); l.h = Math.max(1, r(b.h * k)); }
  }
  render();
  emit('change');
});

const end = () => {
  if (!drag) return;
  const was = drag;
  drag = null;
  snapLines = {};
  if (was.mode !== 'pan') commit();
  canvas.style.cursor = 'default';
  render();
};
canvas.addEventListener('pointerup', end);
canvas.addEventListener('pointercancel', end);
canvas.addEventListener('pointerleave', () => { if (hover) { hover = null; render(); } });

// rueda: desplaza; con ⌘/Ctrl (o pellizco del trackpad) acerca
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  if (e.ctrlKey || e.metaKey) zoomBy(Math.exp(-e.deltaY * 0.01), local(e));
  else { view.ox -= e.deltaX; view.oy -= e.deltaY; view.fitted = false; render(); }
}, { passive: false });

canvas.addEventListener('dblclick', (e) => {
  const l = hitLayer(local(e));
  if (l?.type === 'text') document.querySelector<HTMLTextAreaElement>('[data-inspector] textarea')?.select();
  if (l?.type === 'image' && !l.photo) document.querySelector<HTMLButtonElement>('[data-act="replace-photo"]')?.click();
});

// soltar fotos: sobre un hueco lo llena, si no agrega una capa
host.addEventListener('dragover', (e) => { e.preventDefault(); host.classList.add('soltar'); });
host.addEventListener('dragleave', () => host.classList.remove('soltar'));
host.addEventListener('drop', (e) => {
  e.preventDefault();
  host.classList.remove('soltar');
  // un elemento arrastrado desde «Elementos»: queda donde se soltó
  const asset = assetOf(e.dataTransfer?.getData('application/x-qillqa-asset'));
  if (asset) return addAsset(asset, toMm(local(e)).map((v) => Math.round(v * 2) / 2) as Pt);
  const file = e.dataTransfer?.files[0];
  if (!file) return;
  const target = hitLayer(local(e));
  void addFile(file, isImage(target) && !isAsset(target) ? target : undefined);
});

window.addEventListener('keydown', (e) => { if (e.code === 'Space' && e.target === canvas) { spaceDown = true; e.preventDefault(); canvas.style.cursor = 'grab'; } });
window.addEventListener('keyup', (e) => { if (e.code === 'Space') { spaceDown = false; canvas.style.cursor = 'default'; } });

/** Flechas: 0,5 mm (Mayús: 2 mm). */
canvas.addEventListener('keydown', (e) => {
  const l = layer();
  if (!l) return;
  const step = e.shiftKey ? 2 : 0.5;
  const moves: Record<string, Pt> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
  const m = moves[e.key];
  if (!m) return;
  e.preventDefault();
  l.x = Math.round((l.x + m[0]) * 10) / 10;
  l.y = Math.round((l.y + m[1]) * 10) / 10;
  commit(`nudge:${l.id}`);
});

on(['change', 'select', 'photos'], render);
on('open', () => { view.fitted = true; resize(); });
new ResizeObserver(resize).observe(host);
