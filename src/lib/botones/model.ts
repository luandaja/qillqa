// Un botón: fondo + capas (imágenes, textos y formas). Todo en mm, con el origen en el centro de la pieza.
import { SHAPES, print, type ShapeId } from './config';

export const FONTS = [
  { family: 'Bricolage Grotesque Variable', label: 'Bricolage', weights: [400, 700, 800] },
  { family: 'Anton', label: 'Anton', weights: [400] },
  { family: 'Archivo Black', label: 'Archivo Black', weights: [400] },
  { family: 'Rubik Mono One', label: 'Rubik Mono', weights: [400] },
  { family: 'Fraunces Variable', label: 'Fraunces', weights: [400, 700, 900] },
  { family: 'DM Serif Display', label: 'DM Serif', weights: [400] },
  { family: 'Pacifico', label: 'Pacifico', weights: [400] },
  { family: 'Caveat Variable', label: 'Caveat', weights: [400, 700] },
  { family: 'JetBrains Mono', label: 'JetBrains Mono', weights: [400, 700] },
] as const;

export const PATTERNS = { rombos: 'Rombos', grada: 'Grada', zigzag: 'Zigzag', chakana: 'Chakana', rayas: 'Rayas' } as const;
export type PatternId = keyof typeof PATTERNS;

export const MASKS = { none: 'Sin forma', circle: 'Círculo', rounded: 'Redondeado', arch: 'Arco', star: 'Estrella', heart: 'Corazón' } as const;
export type MaskId = keyof typeof MASKS;

export const MODES = { color: 'Color', bn: 'Blanco y negro', sepia: 'Sepia', duo: 'Duotono', poster: 'Posterizar' } as const;
export type ModeId = keyof typeof MODES;

export interface Filter { bright: number; contrast: number; sat: number; mode: ModeId; dark: string; light: string; levels: number }
export interface Mask { shape: MaskId; size: number; stroke: number; color: string }

interface Base { id: string; x: number; y: number; rot: number; hidden: boolean; name: string; opacity: number; locked?: boolean }
export interface ImageLayer extends Base { type: 'image'; photo: string; w: number; flip: boolean; filter: Filter; mask: Mask }
export interface TextLayer extends Base {
  type: 'text'; text: string; font: string; weight: number; size: number; color: string;
  spacing: number; curve: number; outline: number; outlineColor: string; shadow: number; shadowColor: string;
}
export const FIGURES = {
  circle: 'Círculo', rect: 'Rectángulo', rounded: 'Redondeado', rombo: 'Rombo', star: 'Estrella',
  heart: 'Corazón', chakana: 'Chakana', arch: 'Arco', sol: 'Inti', ola: 'Ola',
} as const;
export type FigureId = keyof typeof FIGURES;
export interface ShapeLayer extends Base {
  type: 'shape'; figure: FigureId; w: number; h: number; filled: boolean; fill: string; stroke: number; strokeColor: string;
}
export type Layer = ImageLayer | TextLayer | ShapeLayer;
export type LayerType = Layer['type'];

export interface Background { kind: 'solid' | 'gradient' | 'pattern'; a: string; b: string; angle: number; pattern: PatternId; tile: number }

export interface Design { id: string; name: string; shape: ShapeId; qty: number; bg: Background; layers: Layer[]; updated: number; template?: boolean }

export const uid = () => Math.random().toString(36).slice(2, 10);

export const newFilter = (): Filter => ({ bright: 0, contrast: 0, sat: 0, mode: 'color', dark: '#18211d', light: '#f4cc2e', levels: 4 });

export const newDesign = (shape: ShapeId = 'square'): Design => ({
  id: uid(),
  name: 'Botón nuevo',
  shape,
  qty: 1,
  bg: { kind: 'solid', a: '#b3124c', b: '#f6dbe3', angle: 90, pattern: 'rombos', tile: 8 },
  layers: [newText('qillqa')],
  updated: Date.now(),
});

export function newText(text = 'Texto'): TextLayer {
  return {
    type: 'text', id: uid(), name: 'Texto', x: 0, y: 0, rot: 0, hidden: false, opacity: 1,
    text, font: 'Archivo Black', weight: 400, size: 9, color: '#ffffff',
    spacing: 0, curve: 0, outline: 0, outlineColor: '#18211d', shadow: 0, shadowColor: '#000000',
  };
}

export const newImage = (photo: string, face: number, aspect: number): ImageLayer => ({
  type: 'image', id: uid(), name: 'Imagen', x: 0, y: 0, rot: 0, hidden: false, opacity: 1,
  photo, w: aspect >= 1 ? face * aspect : face, flip: false, filter: newFilter(),
  mask: { shape: 'none', size: face, stroke: 0, color: '#ffffff' },
});

export const newShape = (figure: FigureId, size = 20, fill = '#f4cc2e'): ShapeLayer => ({
  type: 'shape', id: uid(), name: FIGURES[figure], x: 0, y: 0, rot: 0, hidden: false, opacity: 1,
  figure, w: size, h: figure === 'ola' ? size * 0.3 : size, filled: true, fill, stroke: 0, strokeColor: '#18211d',
});

/** Capas guardadas antes de que existieran algunos campos. */
export function upgrade(d: Design) {
  d.layers.forEach((l) => {
    l.opacity ??= 1;
    if (l.type === 'text') l.curve ??= 0;
  });
  return d;
}

/* ---------- filtros ---------- */

const hex = (c: string): [number, number, number] => {
  const v = parseInt(c.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
};

export const filterKey = (f: Filter) => `${f.bright}|${f.contrast}|${f.sat}|${f.mode}|${f.dark}|${f.light}|${f.levels}`;
export const plainFilter = (f: Filter) => f.mode === 'color' && !f.bright && !f.contrast && !f.sat;

/** Aplica el filtro píxel a píxel (igual en la vista y en la impresión). */
export function applyFilter(src: CanvasImageSource & { width: number; height: number }, f: Filter): HTMLCanvasElement {
  const c = Object.assign(document.createElement('canvas'), { width: src.width, height: src.height });
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(src, 0, 0);
  if (plainFilter(f)) return c;
  const img = ctx.getImageData(0, 0, c.width, c.height);
  const d = img.data;
  const b = f.bright * 1.28;
  const k = f.contrast >= 0 ? 1 + f.contrast / 50 : 1 + f.contrast / 100;
  const s = 1 + f.sat / 100;
  const [dr, dg, db] = hex(f.dark);
  const [lr, lg, lb] = hex(f.light);
  const steps = Math.max(2, f.levels) - 1;
  for (let i = 0; i < d.length; i += 4) {
    let r = (d[i] - 128) * k + 128 + b;
    let g = (d[i + 1] - 128) * k + 128 + b;
    let bl = (d[i + 2] - 128) * k + 128 + b;
    const y = 0.299 * r + 0.587 * g + 0.114 * bl;
    r = y + (r - y) * s; g = y + (g - y) * s; bl = y + (bl - y) * s;
    if (f.mode === 'bn') { r = g = bl = y; }
    else if (f.mode === 'sepia') { r = y * 1.07 + 20; g = y * 0.95 + 8; bl = y * 0.78 - 4; }
    else if (f.mode === 'duo') {
      const t = Math.min(1, Math.max(0, y / 255));
      r = dr + (lr - dr) * t; g = dg + (lg - dg) * t; bl = db + (lb - db) * t;
    } else if (f.mode === 'poster') {
      r = Math.round((r / 255) * steps) * (255 / steps);
      g = Math.round((g / 255) * steps) * (255 / steps);
      bl = Math.round((bl / 255) * steps) * (255 / steps);
    }
    d[i] = r; d[i + 1] = g; d[i + 2] = bl;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

/* ---------- fondos andinos ---------- */

function drawPattern(ctx: CanvasRenderingContext2D, id: PatternId, size: number, t: number) {
  const n = Math.ceil(size / t) + 2;
  ctx.beginPath();
  for (let row = -1; row < n; row++) {
    for (let col = -1; col < n; col++) {
      const x = col * t, y = row * t;
      if (id === 'rombos') {
        const h = t / 2;
        ctx.moveTo(x + h, y + t * 0.12); ctx.lineTo(x + t * 0.88, y + h); ctx.lineTo(x + h, y + t * 0.88); ctx.lineTo(x + t * 0.12, y + h); ctx.closePath();
      } else if (id === 'chakana') {
        const u = t / 7, cx = x + t / 2, cy = y + t / 2;
        // cruz escalonada: tres peldaños por lado
        const p = [[-0.5, -2.5], [0.5, -2.5], [0.5, -1.5], [1.5, -1.5], [1.5, -0.5], [2.5, -0.5], [2.5, 0.5], [1.5, 0.5], [1.5, 1.5], [0.5, 1.5], [0.5, 2.5], [-0.5, 2.5], [-0.5, 1.5], [-1.5, 1.5], [-1.5, 0.5], [-2.5, 0.5], [-2.5, -0.5], [-1.5, -0.5], [-1.5, -1.5], [-0.5, -1.5]];
        p.forEach(([a, b], i) => (i ? ctx.lineTo(cx + a * u, cy + b * u) : ctx.moveTo(cx + a * u, cy + b * u)));
        ctx.closePath();
      } else if (id === 'rayas') {
        if (col === -1) { ctx.rect(-t, y, size + 3 * t, t * 0.22); ctx.rect(-t, y + t * 0.42, size + 3 * t, t * 0.08); }
      } else if (id === 'zigzag') {
        if (col === -1) {
          const h = t * 0.28;
          ctx.moveTo(-t, y);
          for (let k = -1; k <= n; k++) { ctx.lineTo(k * t + t / 2, y + h * 1.6); ctx.lineTo((k + 1) * t, y); }
          ctx.lineTo((n + 1) * t, y + h);
          for (let k = n; k >= -1; k--) { ctx.lineTo(k * t + t / 2, y + h * 2.6); ctx.lineTo(k * t, y + h); }
          ctx.closePath();
        }
      } else if (id === 'grada') {
        if (col === -1) {
          // banda de gradas: sube y baja en escalones
          const s = t / 4;
          ctx.moveTo(-t, y + t * 0.75);
          for (let k = -1; k <= n; k++) {
            const x0 = k * t;
            ctx.lineTo(x0, y + 3 * s); ctx.lineTo(x0, y + 2 * s); ctx.lineTo(x0 + s, y + 2 * s); ctx.lineTo(x0 + s, y + s);
            ctx.lineTo(x0 + 2 * s, y + s); ctx.lineTo(x0 + 2 * s, y + 2 * s); ctx.lineTo(x0 + 3 * s, y + 2 * s); ctx.lineTo(x0 + 3 * s, y + 3 * s);
          }
          ctx.lineTo((n + 1) * t, y + t); ctx.lineTo(-t, y + t); ctx.closePath();
        }
      }
    }
  }
  ctx.fill();
}

function paintBackground(ctx: CanvasRenderingContext2D, bg: Background, side: number) {
  if (bg.kind === 'gradient') {
    const a = ((bg.angle - 90) * Math.PI) / 180;
    const r = side / 2;
    const g = ctx.createLinearGradient(r - Math.cos(a) * r, r - Math.sin(a) * r, r + Math.cos(a) * r, r + Math.sin(a) * r);
    g.addColorStop(0, bg.a); g.addColorStop(1, bg.b);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, side, side);
    return;
  }
  ctx.fillStyle = bg.kind === 'pattern' ? bg.b : bg.a;
  ctx.fillRect(0, 0, side, side);
  if (bg.kind === 'pattern') {
    ctx.save();
    // el motivo queda centrado en la cara
    const off = (side / 2) % bg.tile - bg.tile / 2;
    ctx.translate(off, off);
    ctx.fillStyle = bg.a;
    drawPattern(ctx, bg.pattern, side, bg.tile);
    ctx.restore();
  }
}

/* ---------- formas de recorte ---------- */

export function maskPath(ctx: CanvasRenderingContext2D, shape: MaskId, s: number) {
  const r = s / 2;
  ctx.beginPath();
  if (shape === 'circle') ctx.arc(0, 0, r, 0, Math.PI * 2);
  else if (shape === 'rounded') ctx.roundRect(-r, -r, s, s, s * 0.18);
  else if (shape === 'arch') { ctx.moveTo(-r, r); ctx.lineTo(-r, 0); ctx.arc(0, 0, r, Math.PI, 0); ctx.lineTo(r, r); ctx.closePath(); }
  else if (shape === 'star') {
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.48 : r;
      ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q);
    }
    ctx.closePath();
  } else if (shape === 'heart') {
    ctx.moveTo(0, r * 0.95);
    ctx.bezierCurveTo(-r * 1.25, r * 0.1, -r * 0.75, -r * 1.05, 0, -r * 0.45);
    ctx.bezierCurveTo(r * 0.75, -r * 1.05, r * 1.25, r * 0.1, 0, r * 0.95);
    ctx.closePath();
  } else ctx.rect(-r, -r, s, s);
}

/* ---------- formas ---------- */

/** Traza una figura de w × h mm centrada en el origen. */
export function figurePath(ctx: CanvasRenderingContext2D, f: FigureId, w: number, h: number) {
  const poly = (pts: number[][]) => pts.forEach(([x, y], i) => (i ? ctx.lineTo(x * w, y * h) : ctx.moveTo(x * w, y * h)));
  ctx.beginPath();
  if (f === 'circle') ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2);
  else if (f === 'rect') ctx.rect(-w / 2, -h / 2, w, h);
  else if (f === 'rounded') ctx.roundRect(-w / 2, -h / 2, w, h, Math.min(w, h) * 0.2);
  else if (f === 'rombo') poly([[0, -0.5], [0.5, 0], [0, 0.5], [-0.5, 0]]);
  else if (f === 'star') poly(Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? 0.24 : 0.5;
    return [Math.cos(a) * q, Math.sin(a) * q];
  }));
  else if (f === 'chakana') {
    const u = 1 / 7;
    poly([[-0.5, -2.5], [0.5, -2.5], [0.5, -1.5], [1.5, -1.5], [1.5, -0.5], [2.5, -0.5], [2.5, 0.5], [1.5, 0.5], [1.5, 1.5], [0.5, 1.5], [0.5, 2.5], [-0.5, 2.5], [-0.5, 1.5], [-1.5, 1.5], [-1.5, 0.5], [-2.5, 0.5], [-2.5, -0.5], [-1.5, -0.5], [-1.5, -1.5], [-0.5, -1.5]].map(([x, y]) => [x * u * 1.4, y * u * 1.4]));
  } else if (f === 'heart') {
    const r = 0.5;
    ctx.moveTo(0, r * 0.95 * h);
    ctx.bezierCurveTo(-r * 1.25 * w, r * 0.1 * h, -r * 0.75 * w, -r * 1.05 * h, 0, -r * 0.45 * h);
    ctx.bezierCurveTo(r * 0.75 * w, -r * 1.05 * h, r * 1.25 * w, r * 0.1 * h, 0, r * 0.95 * h);
  } else if (f === 'arch') {
    ctx.moveTo(-w / 2, h / 2);
    ctx.lineTo(-w / 2, -h / 2 + w / 2);
    ctx.ellipse(0, -h / 2 + w / 2, w / 2, w / 2, 0, Math.PI, 0);
    ctx.lineTo(w / 2, h / 2);
  } else if (f === 'sol') {
    // inti: disco con 16 rayos
    poly(Array.from({ length: 32 }, (_, i) => {
      const a = -Math.PI / 2 + (i * Math.PI) / 16, q = i % 2 ? 0.36 : 0.5;
      return [Math.cos(a) * q, Math.sin(a) * q];
    }));
  } else if (f === 'ola') {
    const n = 4;
    ctx.moveTo(-w / 2, h / 2);
    for (let i = 0; i <= n * 8; i++) {
      const t = i / (n * 8);
      ctx.lineTo(-w / 2 + t * w, -h / 2 + (h / 2) * (1 - Math.cos(t * n * Math.PI * 2)) / 2);
    }
    ctx.lineTo(w / 2, h / 2);
  }
  ctx.closePath();
}

function paintShape(ctx: CanvasRenderingContext2D, l: ShapeLayer) {
  figurePath(ctx, l.figure, l.w, l.h);
  if (l.filled) { ctx.fillStyle = l.fill; ctx.fill(); }
  if (l.stroke) { Object.assign(ctx, { strokeStyle: l.strokeColor, lineWidth: l.stroke, lineJoin: 'round' }); ctx.stroke(); }
}

/** Hueco para una foto en las plantillas: gris con un aviso. */
function paintPlaceholder(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#c9cec6';
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = 'rgb(24 33 29 / 0.12)';
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  for (let x = -w - h; x < w + h; x += 3) { ctx.moveTo(x, -h / 2); ctx.lineTo(x + h, h / 2); }
  ctx.stroke();
  ctx.fillStyle = 'rgb(24 33 29 / 0.55)';
  ctx.font = `700 ${Math.max(3, Math.min(w, h) * 0.09)}px "Bricolage Grotesque Variable"`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Tu foto aquí', 0, 0);
}

/* ---------- texto ---------- */

export const fontOf = (l: TextLayer, px: number) => `${l.weight} ${px}px "${l.font}"`;
const LINE = 1.08;

function textLines(ctx: CanvasRenderingContext2D, l: TextLayer) {
  ctx.font = fontOf(l, l.size);
  ctx.letterSpacing = `${l.spacing}px`;
  const lines = l.text.split('\n');
  const widths = lines.map((t) => ctx.measureText(t).width);
  return { lines, w: Math.max(1, ...widths), h: lines.length * l.size * LINE };
}

/** Radio del arco en mm (con signo: positivo = arco arriba, centro debajo). 0 = recto. */
export const CURVE_K = 2000;
export const radiusOf = (curve: number) => (curve ? CURVE_K / curve : 0);

let scratchCtx: CanvasRenderingContext2D | undefined;
const scratch = () => (scratchCtx ??= document.createElement('canvas').getContext('2d')!);

/** Ancho de cada letra en mm (medido a 100×: el canvas redondea las fuentes chicas). */
function advances(l: TextLayer, line: string) {
  const ctx = scratch();
  ctx.font = fontOf(l, l.size * 100);
  ctx.letterSpacing = '0px';
  return Array.from(line).map((ch) => ({ ch, w: ctx.measureText(ch).width / 100 + l.spacing }));
}

/** Dónde va cada letra de una línea curvada: centro de la letra y giro. */
function arcPlaces(l: TextLayer, line: string, yo: number) {
  const R = radiusOf(l.curve);
  const r = R - yo;
  const chars = advances(l, line);
  const total = chars.reduce((sum, c) => sum + c.w, 0) - l.spacing;
  let s = -total / 2;
  return chars.map(({ ch, w }) => {
    const mid = s + (w - l.spacing) / 2;
    s += w;
    const t = mid / r;
    return { ch, x: r * Math.sin(t), y: R - r * Math.cos(t), rot: t };
  });
}

function paintText(ctx: CanvasRenderingContext2D, l: TextLayer) {
  const { lines, h } = textLines(ctx, l);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  // cada línea es una lista de letras con su lugar; recta = una sola pieza
  const pieces = lines.flatMap((t, i) => {
    const y = -h / 2 + (i + 0.5) * l.size * LINE;
    return l.curve ? arcPlaces(l, t, y) : [{ ch: t, x: 0, y, rot: 0 }];
  });
  if (l.curve) ctx.letterSpacing = '0px';
  const each = (fn: (p: (typeof pieces)[number]) => void) =>
    pieces.forEach((p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      fn(p);
      ctx.restore();
    });
  if (l.shadow) {
    ctx.save();
    Object.assign(ctx, { shadowColor: l.shadowColor, shadowBlur: l.shadow * 2, shadowOffsetY: l.shadow, fillStyle: l.shadowColor });
    each((p) => ctx.fillText(p.ch, 0, 0));
    ctx.restore();
  }
  if (l.outline) {
    Object.assign(ctx, { strokeStyle: l.outlineColor, lineWidth: l.outline * 2 });
    each((p) => ctx.strokeText(p.ch, 0, 0));
  }
  ctx.fillStyle = l.color;
  each((p) => ctx.fillText(p.ch, 0, 0));
}

/* ---------- caja de cada capa (para tocarla y moverla) ---------- */

export function layerBox(l: Layer, aspect = 1): { w: number; h: number; cx?: number; cy?: number } {
  if (l.type === 'image') return { w: l.w, h: l.w / aspect };
  if (l.type === 'shape') return { w: l.w + l.stroke, h: l.h + l.stroke };
  const ctx = scratch();
  // medir a 10× y volver a mm: el canvas redondea tamaños de fuente pequeños
  const big = { ...l, size: l.size * 10, spacing: l.spacing * 10 };
  const m = textLines(ctx, big);
  const pad = l.outline * 2;
  if (!l.curve) return { w: m.w / 10 + pad, h: m.h / 10 + pad };
  // curvado: la caja justa de las letras, con su centro corrido (cx, cy)
  const half = l.size * 0.6;
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const lines = l.text.split('\n');
  const H = lines.length * l.size * LINE;
  lines.forEach((t, i) => {
    for (const p of arcPlaces(l, t, -H / 2 + (i + 0.5) * l.size * LINE)) {
      x0 = Math.min(x0, p.x - half); x1 = Math.max(x1, p.x + half);
      y0 = Math.min(y0, p.y - half); y1 = Math.max(y1, p.y + half);
    }
  });
  if (x0 === Infinity) return { w: 1, h: 1 };
  return { w: x1 - x0 + pad, h: y1 - y0 + pad, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
}

/* ---------- pintar el botón ---------- */

export interface Sources { image: (l: ImageLayer) => (CanvasImageSource & { width: number; height: number }) | undefined }

/** Pinta el botón completo en mm × scale, con el origen arriba a la izquierda de la pieza. */
export function paint(ctx: CanvasRenderingContext2D, d: Design, scale: number, src: Sources) {
  const { side } = SHAPES[d.shape];
  ctx.save();
  ctx.scale(scale, scale);
  paintBackground(ctx, d.bg, side);
  for (const l of d.layers) {
    if (l.hidden) continue;
    ctx.save();
    ctx.globalAlpha = l.opacity ?? 1;
    if (l.type === 'image') {
      const img = l.photo ? src.image(l) : undefined;
      if (l.photo && !img) { ctx.restore(); continue; }
      ctx.translate(side / 2, side / 2);
      if (l.mask.shape !== 'none') { maskPath(ctx, l.mask.shape, l.mask.size); ctx.save(); ctx.clip(); }
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate((l.rot * Math.PI) / 180);
      if (l.flip) ctx.scale(-1, 1);
      if (img) {
        const h = (l.w * img.height) / img.width;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, -l.w / 2, -h / 2, l.w, h);
      } else paintPlaceholder(ctx, l.w, l.w);
      ctx.restore();
      if (l.mask.shape !== 'none') {
        ctx.restore();
        if (l.mask.stroke) {
          maskPath(ctx, l.mask.shape, l.mask.size);
          Object.assign(ctx, { strokeStyle: l.mask.color, lineWidth: l.mask.stroke, lineJoin: 'round' });
          ctx.stroke();
        }
      }
    } else {
      ctx.translate(side / 2 + l.x, side / 2 + l.y);
      ctx.rotate((l.rot * Math.PI) / 180);
      if (l.type === 'text') paintText(ctx, l);
      else paintShape(ctx, l);
    }
    ctx.restore();
  }
  ctx.restore();
}

/** Líneas de ayuda: doblez (lo que se ve) y zona segura. Solo en pantalla. */
export function paintGuides(ctx: CanvasRenderingContext2D, d: Design, scale: number) {
  const { side, face, round } = SHAPES[d.shape];
  const c = (side / 2) * scale;
  const ring = (size: number) => {
    ctx.beginPath();
    if (round) ctx.arc(c, c, (size / 2) * scale, 0, Math.PI * 2);
    else ctx.rect(c - (size / 2) * scale, c - (size / 2) * scale, size * scale, size * scale);
  };
  ctx.save();
  // fuera de la cara: se dobla hacia atrás
  ctx.beginPath();
  ctx.rect(0, 0, side * scale, side * scale);
  if (round) ctx.arc(c, c, (face / 2) * scale, 0, Math.PI * 2, true);
  else ctx.rect(c + (face / 2) * scale, c - (face / 2) * scale, -face * scale, face * scale);
  ctx.fillStyle = 'rgb(236 238 232 / 0.55)';
  ctx.fill('evenodd');
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = 'rgb(24 33 29 / 0.8)';
  ring(face);
  ctx.stroke();
  ctx.strokeStyle = 'rgb(179 18 76 / 0.75)';
  ctx.setLineDash([2, 5]);
  ring(face - print.safe * 2);
  ctx.stroke();
  ctx.restore();
}
