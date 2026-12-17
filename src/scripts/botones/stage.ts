// Lienzo: zoom, paneo, seleccionar, mover con imán, escalar y girar con manijas.
import { print } from '../../lib/botones/config';
import { extent } from '../../lib/productos/superficies';
import { paint, paintGuides, type Drawing, alignOf, type Layer, type ShapeLayer } from '../../lib/botones/model';
import { isSticker, paintPiece, tracePiece } from '../../lib/botones/pieza';
import { S, commit, emit, layer, on, picked, pickedIds, say, select, selectMany, shape, sourcesAt } from './state';
import { alCentro, centrarEn, girarA } from '../../lib/botones/alinear';
import { esLetra } from '../../lib/botones/vivos';
import { unionOf } from '../../lib/proyectos/rotulo';
import { boundsOf, groupIds, moveLayer, rotateLayer, scaleLayer } from '../../lib/botones/group';
import { assetOf, isAssetRef } from '../../lib/botones/assets';
import { addAsset, addFile, boxOf, isImage } from './ops';

type Pt = [number, number];

const host = document.querySelector<HTMLElement>('[data-stage]')!;
const canvas = document.querySelector<HTMLCanvasElement>('[data-canvas]')!;
const ctx = canvas.getContext('2d')!;

/** Vista: px de pantalla por mm y dónde cae la esquina de la pieza. */
export const view = { zoom: 6, ox: 0, oy: 0, fitted: true };
/** Zoom con que la pieza entra entera: los límites del zoom salen de ahí (un botón mide 60 mm; una luneta, 600). */
let fitZoom = 6;
let dpr = window.devicePixelRatio || 1;
let snapLines: { x?: number; y?: number } = {};
let hover: string | null = null;

const over = document.querySelector<HTMLElement>('[data-over]')!;
const mini = document.querySelector<HTMLElement>('[data-mini]')!;
/** Alto que ocupan arriba la tira de piezas y el selector de vista (0 si no hay): la pieza no queda debajo. */
const covered = () => (over.offsetHeight ? over.offsetTop + over.offsetHeight : 0);

export function fit() {
  const sh = shape(), { side } = sh, [pw, ph] = extent(sh);
  const w = host.clientWidth, top = covered(), h = host.clientHeight - top;
  host.style.setProperty('--arriba', `${top}px`);
  const zoomIn = (bw: number, bh: number) => Math.max(0.2, Math.min(bw / pw, bh / ph) * 0.82);
  // la miniatura «en el producto» ocupa la esquina de abajo a la derecha: si taparía la pieza, se le deja
  // su franja (al costado o abajo, la que permita ver la pieza más grande)
  let bw = w, bh = h;
  fitZoom = zoomIn(w, h);
  if (mini.offsetWidth) {
    const left = mini.offsetLeft - 10, up = mini.offsetTop - 10 - top;
    if ((w + pw * fitZoom) / 2 > left && (h + ph * fitZoom) / 2 > up) {
      zoomIn(left, h) >= zoomIn(w, up) ? (bw = left) : (bh = up);
      fitZoom = zoomIn(bw, bh);
    }
  }
  view.zoom = fitZoom;
  view.ox = (bw - side * view.zoom) / 2;
  view.oy = top + (bh - side * view.zoom) / 2;
  view.fitted = true;
  emit('view');
  render();
}

export function zoomBy(k: number, at: Pt = [host.clientWidth / 2, host.clientHeight / 2]) {
  const z = Math.max(Math.min(1.5, fitZoom / 2), Math.min(60, view.zoom * k));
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

/** Varias capas elegidas: su caja común en pantalla, con 4 esquinas y el giro arriba. */
const multi = () => { const list = picked(); return list.length > 1 ? list : undefined; };
function groupBox(list: Layer[]) {
  const b = boundsOf(list, boxOf);
  const [x0, y0] = toScreen([b.x0, b.y0]);
  const [x1, y1] = toScreen([b.x1, b.y1]);
  return { b, x0, y0, x1, y1, c: toScreen([b.cx, b.cy]) };
}
function groupHandles(list: Layer[]): [Handle, Pt][] {
  const { x0, y0, x1, y1 } = groupBox(list);
  return [['nw', [x0, y0]], ['ne', [x1, y0]], ['se', [x1, y1]], ['sw', [x0, y1]], ['rot', [(x0 + x1) / 2, y0 - 26]]];
}
/** Capas a elegir al tocar `l`: su grupo entero (lo visible y sin candado) o ella sola. */
const pickFor = (l: Layer) => {
  const ids = groupIds(S.d.layers, l);
  return S.d.layers.filter((x) => ids.includes(x.id) && !x.hidden && !x.locked).map((x) => x.id);
};

function hitLayer(p: Pt): Layer | undefined {
  const [px, py] = toMm(p), joint = unionOf(S.d.layers);
  let near: Layer | undefined;
  for (const l of [...S.d.layers].reverse()) {
    if (l.hidden || l.locked) continue;
    const a = (-l.rot * Math.PI) / 180;
    const dx = px - l.x, dy = py - l.y;
    const lx = dx * Math.cos(a) - dy * Math.sin(a);
    const ly = dx * Math.sin(a) + dy * Math.cos(a);
    const { w, h, cx = 0, cy = 0 } = boxOf(l);
    if (Math.abs(lx - cx) > w / 2 || Math.abs(ly - cy) > h / 2) continue;
    // en un imán de rompecabezas, la unión se elige solo tocándola, y la trama tenue que cubre todo no se toca: debajo está el dibujo
    const fixed = joint.includes(l);
    if (fixed && l.opacity < 0.5) continue;
    // un dibujo suele tener una caja enorme casi vacía: lo que se ve a través de él (un texto, una foto) se toca igual
    if (l.type !== 'shape' || !l.drawing || drawnAt(l, l.drawing, px, py, SLACK)) return l;
    if (!fixed) near ??= l;
  }
  return near;
}

/** La capa de un grupo que de verdad pinta en ese punto: las de un dibujo comparten caja, así que se mira su trazo. */
function partAt(p: Pt, group: string): Layer | undefined {
  const [px, py] = toMm(p);
  const here = [...S.d.layers].reverse().filter((l) => {
    if (l.group !== group || l.hidden || l.locked) return false;
    if (l.type !== 'shape' || !l.drawing) return hitLayer(p) === l;
    return drawnAt(l, l.drawing, px, py);
  });
  // una sombra o una trama tenue encima de todo no es lo que se quiso tocar, si debajo hay algo
  return here.find((l) => l.opacity >= 0.5) ?? here[0];
}
/** Una línea fina también se puede tocar: cuánto se le perdona al dedo o al mouse, en px. */
const SLACK = 8;
const paths = new WeakMap<Drawing, { d: string; path: Path2D }>();
/** ¿El trazo de la capa pinta en ese punto (mm)? `slack`: px de más alrededor de lo pintado. */
function drawnAt(l: ShapeLayer, dr: Drawing, px: number, py: number, slack = 0) {
  const a = (-l.rot * Math.PI) / 180, dx = px - l.x, dy = py - l.y, [w, h] = dr.box;
  const x = ((dx * Math.cos(a) - dy * Math.sin(a)) * w) / l.w, y = ((dx * Math.sin(a) + dy * Math.cos(a)) * h) / l.h;
  let had = paths.get(dr);
  if (had?.d !== dr.d) paths.set(dr, (had = { d: dr.d, path: new Path2D(dr.d) }));
  const { path } = had, line = l.stroke + (2 * slack) / view.zoom;
  ctx.save();
  // el punto se compara con el trazo ya transformado: sin esto, en una pantalla de 2x la mitad de los toques caen afuera
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.lineWidth = (line * w) / l.w;
  const on = Boolean(dr.fondo) || (l.filled && ctx.isPointInPath(path, x, y, dr.holes ? 'evenodd' : 'nonzero')) || (line > 0 && ctx.isPointInStroke(path, x, y));
  ctx.restore();
  return on;
}

/* ---------- dibujo ---------- */

let frame = 0;
export function render() {
  if (frame) return;
  frame = requestAnimationFrame(() => { frame = 0; draw(); if (dragged) { dragged = false; emit('drag'); } });
}
/** Algo se movió con el puntero: se dibuja y se avisa en el próximo cuadro, aunque lleguen varios movimientos juntos. */
let dragged = false;
const moved = () => { dragged = true; render(); };

/** El tapete se mueve y crece con la vista: 1 cm real por cuadro, con una línea por la esquina de la pieza. */
let gridKey = '';
function syncMat() {
  const cm = view.zoom * 10;
  const key = `${cm.toFixed(2)}|${view.ox.toFixed(1)}|${view.oy.toFixed(1)}`;
  if (key === gridKey) return;
  gridKey = key;
  // las líneas gruesas (cada 5 cm) también pasan por la esquina
  const mod = (v: number) => ((v % (cm * 5)) + cm * 5) % (cm * 5);
  host.style.setProperty('--cm', `${cm}px`);
  host.style.setProperty('--grid-x', `${mod(view.ox)}px`);
  host.style.setProperty('--grid-y', `${mod(view.oy)}px`);
}

function draw() {
  if (!S.d) return;
  syncMat();
  const sh = shape();
  const { side } = sh;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.scale(dpr, dpr);

  const z = view.zoom, detail = drag && drag.mode !== 'pan' && drag.mode !== 'marquee' ? 'quick' : 'live';
  // la foto con filtro, al tamaño en que se ve: filtrar los 2000 px enteros a cada cambio de paleta o de ajuste trababa
  const sources = sourcesAt(z * dpr);
  const piece = () => {
    ctx.beginPath();
    tracePiece(ctx, S.d, sources, view.ox + (side * z) / 2, view.oy + (side * z) / 2, z, detail);
  };
  // sombra de la pieza sobre el tapete
  ctx.save();
  Object.assign(ctx, { shadowColor: 'rgb(0 0 0 / 0.45)', shadowBlur: 24, shadowOffsetY: 10, fillStyle: '#fff' });
  piece();
  ctx.fill();
  ctx.restore();

  // lo elegido se ve tenue donde se sale de la pieza: ahí se corta, y sin esto no se sabría qué se está moviendo
  const loose = isSticker(S.d.shape), out = loose && !S.d.cut ? [] : picked().filter((l) => !l.hidden);
  if (out.length) {
    ctx.save();
    ctx.translate(view.ox, view.oy);
    paint(ctx, { ...S.d, frame: undefined, bg: { ...S.d.bg, kind: 'none', grain: 0 }, layers: out.map((l) => ({ ...l, opacity: Math.max(0.45, (l.opacity ?? 1) * 0.6) })) }, z, sources);
    ctx.restore();
  }

  // la pieza, recortada por su borde
  ctx.save();
  piece();
  ctx.clip();
  ctx.translate(view.ox, view.oy);
  paintPiece(ctx, S.d, z, sources, detail);
  if (!loose && (S.guides.fold || S.guides.safe)) paintGuides(ctx, S.d, z, S.guides);
  ctx.restore();
  // por dónde pasa la cuchilla: justo el borde, así que va encima y sin recortar
  if (loose && S.guides.fold) {
    ctx.save();
    piece();
    for (const [color, at] of [['rgb(255 255 255 / 0.95)', 0], ['rgb(24 33 29)', 4]] as const) {
      Object.assign(ctx, { strokeStyle: color, lineWidth: 1.5, lineDashOffset: at });
      ctx.setLineDash([4, 4]);
      ctx.stroke();
    }
    ctx.restore();
  }

  // contorno de la capa bajo el puntero
  const hl = hover && hover !== S.sel && !S.many.includes(hover) ? S.d.layers.find((l) => l.id === hover) : undefined;
  if (hl) for (const id of pickFor(hl)) {
    const l = S.d.layers.find((x) => x.id === id)!;
    // oscuro debajo del claro: se ve sobre cualquier mesa
    outline(l, 'rgb(24 33 29 / 0.5)', []);
    outline(l, 'rgb(246 219 227 / 0.95)', [4, 3]);
  }

  const many = multi();
  if (many) {
    for (const m of many) if (!m.hidden) outline(m, 'rgb(246 219 227 / 0.75)', [3, 3]);
    const { x0, y0, x1, y1 } = groupBox(many);
    ctx.save();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#f6dbe3';
    ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = '#b3124c';
    ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
    ctx.restore();
    for (const [k, [x, y]] of groupHandles(many)) {
      ctx.beginPath();
      if (k === 'rot') ctx.arc(x, y, 6, 0, Math.PI * 2);
      else ctx.rect(x - 5, y - 5, 10, 10);
      Object.assign(ctx, { fillStyle: '#ffffff', strokeStyle: '#b3124c', lineWidth: 1.5 });
      ctx.fill();
      ctx.stroke();
    }
  }
  if (marquee) {
    const [ax, ay] = marquee.a, [bx, by] = marquee.b;
    ctx.save();
    Object.assign(ctx, { fillStyle: 'rgb(246 219 227 / 0.15)', strokeStyle: '#f6dbe3', lineWidth: 1 });
    ctx.setLineDash([4, 3]);
    ctx.fillRect(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay));
    ctx.strokeRect(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay));
    ctx.restore();
  }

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
      ctx.translate(cx, cy);
      if (l.mask.rot) ctx.rotate((l.mask.rot * Math.PI) / 180);
      ctx.strokeRect(-r, -q, r * 2, q * 2);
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
function snapMove(l: Layer, x0: number, y0: number) {
  // se mide desde el centro de lo que se ve; en un texto alineado a un lado también cuenta su margen
  const [ax, ay] = alCentro(l);
  let x = x0 + ax, y = y0 + ay;
  const tol = SNAP_PX / view.zoom;
  const F = shape().face / 2, FY = F * (shape().tall ?? 1);
  const inner = F - print.safe, innerY = FY - print.safe;
  const { w, h } = boxOf(l);
  const straight = l.rot % 90 === 0;
  const hw = straight ? (l.rot % 180 === 0 ? w : h) / 2 : 0;
  const hh = straight ? (l.rot % 180 === 0 ? h : w) / 2 : 0;
  const others = S.d.layers.filter((o) => o !== l && !o.hidden);
  const lines = [0, -F, F, -inner, inner, ...others.flatMap((o) => { const [dx] = alCentro(o); return dx ? [o.x, o.x + dx] : [o.x]; })];
  const linesY = [0, -FY, FY, -innerY, innerY, ...others.map((o) => o.y + alCentro(o)[1])];
  snapLines = {};
  const best = (v: number, half: number, targets: number[], margin = 0) => {
    let pick: { v: number; line: number } | undefined;
    for (const t of targets) {
      for (const off of straight && half ? (margin ? [-margin, 0, -half, half] : [0, -half, half]) : [0]) {
        const d = Math.abs(v + off - t);
        if (d < tol && (!pick || d < Math.abs(pick.v - v))) pick = { v: t - off, line: t };
      }
    }
    return pick;
  };
  const bx = best(x, hw, lines, ax);
  const by = best(y, hh, linesY, ay);
  if (bx) { x = bx.v; snapLines.x = bx.line; }
  if (by) { y = by.v; snapLines.y = by.line; }
  return [x - ax, y - ay];
}

/** Imán para una caja (varias capas): su centro o sus bordes contra el centro, la cara y la zona segura. */
function snapBox(cx: number, cy: number, hw: number, hh: number): Pt {
  const tol = SNAP_PX / view.zoom;
  const F = shape().face / 2, FY = F * (shape().tall ?? 1);
  const inner = F - print.safe, innerY = FY - print.safe;
  const lines = [0, -F, F, -inner, inner], linesY = [0, -FY, FY, -innerY, innerY];
  snapLines = {};
  const best = (v: number, half: number, targets = lines) => {
    let pick: { d: number; v: number; line: number } | undefined;
    for (const t of targets) for (const off of [0, -half, half]) {
      const d = Math.abs(v + off - t);
      if (d < tol && (!pick || d < pick.d)) pick = { d, v: t - off, line: t };
    }
    return pick;
  };
  const bx = best(cx, hw), by = best(cy, hh, linesY);
  if (bx) { cx = bx.v; snapLines.x = bx.line; }
  if (by) { cy = by.v; snapLines.y = by.line; }
  return [cx, cy];
}

/* ---------- puntero ---------- */

type Drag =
  | { mode: 'move'; id: string; start: Pt; from: Pt }
  | { mode: 'scale'; id: string; handle: Handle; start: Pt; base: Record<string, number>; pivot: Pt; /** Crece desde su centro, aunque el ancla esté a un lado. */ keep?: boolean }
  | { mode: 'rotate'; id: string; start: number; from: number; at: Pt; /** Centro del giro, en pantalla. */ c: Pt }
  | { mode: 'pan'; start: Pt; from: Pt }
  // varias capas: se calcula siempre desde cómo estaban al empezar (`base`), sin acumular redondeos
  | { mode: 'gmove'; start: Pt; base: Layer[]; box: { cx: number; cy: number; hw: number; hh: number } }
  | { mode: 'gscale'; start: Pt; c: Pt; base: Layer[] }
  | { mode: 'grotate'; start: number; c: Pt; base: Layer[] }
  | { mode: 'marquee'; keep: string[] };
let drag: Drag | null = null;
let marquee: { a: Pt; b: Pt } | null = null;
let spaceDown = false;

const HANDLE_CURSOR: Record<Handle, string> = { nw: 'nwse-resize', se: 'nwse-resize', ne: 'nesw-resize', sw: 'nesw-resize', n: 'ns-resize', s: 'ns-resize', e: 'ew-resize', w: 'ew-resize', rot: 'grab' };

function handleAt(p: Pt): Handle | undefined {
  const many = multi();
  const l = layer();
  const list = many ? groupHandles(many) : l && !l.hidden ? handles(l) : [];
  return list.find(([, [x, y]]) => Math.hypot(p[0] - x, p[1] - y) < 10)?.[0];
}

/** Lo que vale cada capa elegida ahora, para transformarla desde ahí. */
const snapshot = (list: Layer[]) => list.map((l) => structuredClone(l));
/** Devuelve la capa a como estaba en `from` sin cambiar el objeto (otros módulos lo tienen). */
const restore = (l: Layer, from: Layer) => Object.assign(l, structuredClone(from));
const live = (base: Layer[]) => base.map((b) => [S.d.layers.find((l) => l.id === b.id), b] as const).filter((x): x is readonly [Layer, Layer] => Boolean(x[0]));

function startGroup(p: Pt, h: Handle | undefined, list: Layer[]) {
  const { b, c } = groupBox(list);
  const base = snapshot(list);
  if (h === 'rot') drag = { mode: 'grotate', start: Math.atan2(p[1] - c[1], p[0] - c[0]), c: [b.cx, b.cy], base };
  else if (h) drag = { mode: 'gscale', start: p, c: [b.cx, b.cy], base };
  else drag = { mode: 'gmove', start: toMm(p), base, box: { cx: b.cx, cy: b.cy, hw: b.w / 2, hh: b.h / 2 } };
}

canvas.addEventListener('pointerdown', (e) => {
  const p = local(e);
  canvas.focus({ preventScroll: true });
  if (e.button === 1 || spaceDown) {
    drag = { mode: 'pan', start: p, from: [view.ox, view.oy] };
  } else if (e.button === 0) {
    const l = layer();
    const h = handleAt(p);
    const many = multi();
    const additive = e.shiftKey || e.metaKey || e.ctrlKey;
    if (many && h) startGroup(p, h, many);
    else if (additive) {
      // Mayús/⌘ + clic suma o quita la capa (con su grupo); en el vacío, arrastrar elige con un recuadro
      const hit = hitLayer(p);
      const now = pickedIds();
      if (hit) {
        const ids = pickFor(hit);
        const isIn = ids.every((id) => now.includes(id));
        selectMany(isIn ? now.filter((id) => !ids.includes(id)) : [...now, ...ids]);
        e.preventDefault();
        return;
      }
      drag = { mode: 'marquee', keep: now };
      marquee = { a: p, b: p };
    } else if (l && h === 'rot') {
      const [cx, cy] = toScreen(middle(l));
      drag = { mode: 'rotate', id: l.id, start: Math.atan2(p[1] - cy, p[0] - cx), from: l.rot, at: [l.x, l.y], c: [cx, cy] };
    } else if (l && h) {
      drag = { mode: 'scale', id: l.id, handle: h, start: p, base: sizeOf(l), ...growFrom(l, h) };
    } else {
      // la parte de un grupo que ya está elegida sola se arrastra aunque otra la tape un poco
      const inside = l?.group && l.type === 'shape' && l.drawing && drawnAt(l, l.drawing, ...toMm(p), SLACK), hit = inside ? l : hitLayer(p);
      if (hit && many?.includes(hit)) startGroup(p, undefined, many);
      // una capa de un grupo: se elige y se mueve el grupo entero (salvo que ya esté elegida sola, desde Capas)
      else if (hit && hit.id !== S.sel && pickFor(hit).length > 1) {
        selectMany(pickFor(hit));
        startGroup(p, undefined, picked());
      } else {
        select(hit?.id ?? null);
        drag = hit ? { mode: 'move', id: hit.id, start: toMm(p), from: [hit.x, hit.y] } : { mode: 'pan', start: p, from: [view.ox, view.oy] };
      }
    }
  } else return;
  e.preventDefault();
  canvas.setPointerCapture(e.pointerId);
});

const middle = (l: Layer): Pt => { const [dx, dy] = alCentro(l); return [l.x + dx, l.y + dy]; };
/** De dónde crece: de su centro; un texto alineado, del margen si se jala del lado que está libre. */
function growFrom(l: Layer, h: Handle): { pivot: Pt; keep?: boolean } {
  const side = l.type === 'text' && alignOf(l);
  return side && !h.includes(side === 'left' ? 'w' : 'e') ? { pivot: [l.x, l.y] } : { pivot: middle(l), keep: Boolean(side) };
}
const sizeOf = (l: Layer): Record<string, number> =>
  l.type === 'text' ? { size: l.size, outline: l.outline, ...(l.maxW ? { maxW: l.maxW } : {}) } : l.type === 'image' ? { w: l.w } : { w: l.w, h: l.h, stroke: l.stroke };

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
    if (view.fitted) { view.fitted = false; emit('view'); }
    canvas.style.cursor = 'grabbing';
    return render();
  }
  if (drag.mode === 'marquee') {
    marquee!.b = p;
    const [ax, ay] = toMm(marquee!.a), [bx, by] = toMm(p);
    const x0 = Math.min(ax, bx), x1 = Math.max(ax, bx), y0 = Math.min(ay, by), y1 = Math.max(ay, by);
    // toca el recuadro = entra (con su grupo)
    const inside = S.d.layers.filter((l) => {
      if (l.hidden || l.locked) return false;
      const b = boundsOf([l], boxOf);
      return b.x0 <= x1 && b.x1 >= x0 && b.y0 <= y1 && b.y1 >= y0;
    });
    selectMany([...drag.keep, ...inside.flatMap(pickFor)]);
    return render();
  }
  if (drag.mode === 'gmove') {
    const [mx, my] = toMm(p);
    let dx = mx - drag.start[0], dy = my - drag.start[1];
    const { cx, cy, hw, hh } = drag.box;
    if (!e.altKey) { const [sx, sy] = snapBox(cx + dx, cy + dy, hw, hh); dx = sx - cx; dy = sy - cy; }
    else snapLines = {};
    for (const [l, from] of live(drag.base)) { restore(l, from); moveLayer(l, dx, dy); }
    return moved();
  }
  if (drag.mode === 'gscale') {
    const c = toScreen(drag.c);
    const k = Math.max(0.05, Math.hypot(p[0] - c[0], p[1] - c[1]) / (Math.hypot(drag.start[0] - c[0], drag.start[1] - c[1]) || 1));
    for (const [l, from] of live(drag.base)) scaleLayer(l, from, k, drag.c);
    return moved();
  }
  if (drag.mode === 'grotate') {
    const c = toScreen(drag.c);
    let deg = ((Math.atan2(p[1] - c[1], p[0] - c[0]) - drag.start) * 180) / Math.PI;
    deg = ((deg + 540) % 360) - 180;
    if (e.shiftKey) deg = Math.round(deg / 15) * 15;
    else for (const t of [-90, 0, 90]) if (Math.abs(deg - t) < 3) deg = t;
    for (const [l, from] of live(drag.base)) rotateLayer(l, from, deg, drag.c);
    return moved();
  }
  const dragId = drag.id;
  const l = S.d.layers.find((x) => x.id === dragId);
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
    const [cx, cy] = drag.c;
    let deg = drag.from + ((Math.atan2(p[1] - cy, p[0] - cx) - drag.start) * 180) / Math.PI;
    deg = ((deg + 540) % 360) - 180;
    if (e.shiftKey) deg = Math.round(deg / 15) * 15;
    else for (const t of [-180, -90, 0, 90, 180]) if (Math.abs(deg - t) < 3) deg = t;
    // siempre desde como estaba al empezar, sin acumular redondeos
    Object.assign(l, { x: drag.at[0], y: drag.at[1], rot: drag.from });
    girarA(l, Math.round(deg));
  } else if (drag.mode === 'scale') {
    const c = toScreen(drag.pivot);
    const d0 = Math.hypot(drag.start[0] - c[0], drag.start[1] - c[1]) || 1;
    const d1 = Math.hypot(p[0] - c[0], p[1] - c[1]);
    const k = Math.max(0.05, d1 / d0);
    const b = drag.base;
    const r = (v: number) => Math.round(v * 10) / 10;
    if (l.type === 'text') { l.size = Math.max(1.5, r(b.size * k)); l.outline = r(b.outline * k); if (b.maxW) l.maxW = r(b.maxW * k); if (drag.keep) centrarEn(l, { x: drag.pivot[0], y: drag.pivot[1] }); }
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
  moved();
});

const end = () => {
  if (!drag) return;
  const was = drag;
  drag = null;
  snapLines = {};
  marquee = null;
  if (was.mode !== 'pan' && was.mode !== 'marquee') commit();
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
  else { view.ox -= e.deltaX; view.oy -= e.deltaY; if (view.fitted) { view.fitted = false; emit('view'); } render(); }
}, { passive: false });

let entered = 0;
/** Doble toque: entra a lo que hay ahí (una parte de un dibujo, un texto para escribirlo, un hueco para su foto). */
function enter(p: Pt, shift = false) {
  entered = Date.now();
  const l = hitLayer(p);
  // una palabra que se dibuja sola se escribe, no se desarma
  if (esLetra(l) && !shift) { if (!pickedIds().includes(l.id)) selectMany(pickFor(l)); document.querySelector<HTMLTextAreaElement>('[data-inspector] textarea')?.select(); return; }
  // dentro de un grupo, elige justo la parte que se ve ahí
  if (l?.group && !shift) { const part = partAt(p, l.group); if (part) { select(part.id); if (part.type !== 'text') return; } }
  if (l?.type === 'text') document.querySelector<HTMLTextAreaElement>('[data-inspector] textarea')?.select();
  if (l?.type === 'image' && !l.photo) document.querySelector<HTMLButtonElement>('[data-act="replace-photo"]')?.click();
}
canvas.addEventListener('dblclick', (e) => { if (Date.now() - entered > 600) enter(local(e), e.shiftKey); });
// con el dedo no todos los navegadores avisan del doble toque: se cuenta aquí
let tap = { at: 0, p: [0, 0] as Pt };
canvas.addEventListener('pointerup', (e) => {
  if (e.pointerType !== 'touch') return;
  const p = local(e), twice = e.timeStamp - tap.at < 350 && Math.hypot(p[0] - tap.p[0], p[1] - tap.p[1]) < 24;
  tap = { at: twice ? 0 : e.timeStamp, p };
  if (twice) enter(p);
});

// soltar fotos: sobre un hueco (o una foto recortada) la pone ahí; si no, capa nueva donde se soltó, elegida para editarla
const hasFiles = (e: DragEvent) => [...(e.dataTransfer?.types ?? [])].includes('Files');
host.addEventListener('dragover', (e) => { e.preventDefault(); host.classList.add('soltar'); });
host.addEventListener('dragleave', (e) => { if (!host.contains(e.relatedTarget as Node)) host.classList.remove('soltar'); });
host.addEventListener('drop', (e) => {
  e.preventDefault();
  e.stopPropagation();
  host.classList.remove('soltar');
  // un elemento arrastrado desde «Elementos»: queda donde se soltó
  const asset = assetOf(e.dataTransfer?.getData('application/x-qillqa-asset'));
  const at = toMm(local(e));
  if (asset) return addAsset(asset, at.map((v) => Math.round(v * 2) / 2) as Pt);
  void dropFiles([...(e.dataTransfer?.files ?? [])], at, hitLayer(local(e)));
});
// fuera del lienzo (paneles, inspector): también se acepta, en vez de que el navegador abra la imagen
document.addEventListener('dragover', (e) => { if (hasFiles(e)) { e.preventDefault(); host.classList.add('soltar'); } });
document.addEventListener('dragleave', (e) => { if (!e.relatedTarget) host.classList.remove('soltar'); });
document.addEventListener('drop', (e) => {
  if (!hasFiles(e)) return;
  e.preventDefault();
  host.classList.remove('soltar');
  void dropFiles([...(e.dataTransfer?.files ?? [])], [0, 0]);
});

async function dropFiles(files: File[], at: Pt, over?: Layer) {
  const images = files.filter((f) => f.type.startsWith('image/'));
  if (!images.length) { if (files.length) say('Solo se pueden soltar imágenes (JPG, PNG, WebP…).'); return; }
  say(images.length > 1 ? `Subiendo ${images.length} fotos…` : 'Subiendo la foto…');
  // la primera llena el hueco o la foto recortada de debajo; las demás van en capas nuevas, corridas un poco
  const img = isImage(over) ? over : undefined;
  const slot = img && !isAssetRef(img.photo) && (!img.photo || img.mask.shape !== 'none') ? img : undefined;
  for (const [i, file] of images.entries()) {
    await addFile(file, i === 0 ? slot : undefined, { drop: true, at: [at[0] + i * 4, at[1] + i * 4] });
  }
}

window.addEventListener('keydown', (e) => { if (e.code === 'Space' && e.target === canvas) { spaceDown = true; e.preventDefault(); canvas.style.cursor = 'grab'; } });
window.addEventListener('keyup', (e) => { if (e.code === 'Space') { spaceDown = false; canvas.style.cursor = 'default'; } });

/** Flechas: 0,5 mm (Mayús: 2 mm). Con varias capas se mueven todas (y sus recortes). */
canvas.addEventListener('keydown', (e) => {
  const list = picked();
  if (!list.length) return;
  const step = e.shiftKey ? 2 : 0.5;
  const moves: Record<string, Pt> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
  const m = moves[e.key];
  if (!m) return;
  e.preventDefault();
  if (list.length === 1) {
    const l = list[0];
    l.x = Math.round((l.x + m[0]) * 10) / 10;
    l.y = Math.round((l.y + m[1]) * 10) / 10;
  } else for (const l of list) moveLayer(l, m[0], m[1]);
  commit(`nudge:${list.map((l) => l.id).join()}`);
});

on(['change', 'select', 'photos'], render);
on('open', () => { view.fitted = true; resize(); });
const sized = new ResizeObserver(resize);
sized.observe(host);
sized.observe(over);
