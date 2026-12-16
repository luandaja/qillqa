// Varias capas a la vez: caja común, mover, escalar y girar todo junto sin perder la composición.
import type { Layer } from './model';

export type Pt = [number, number];
/** Caja de una capa sin girar, en mm (centro desplazado `cx`,`cy` respecto de x,y). */
export type BoxOf = (l: Layer) => { w: number; h: number; cx?: number; cy?: number };

const rad = (deg: number) => (deg * Math.PI) / 180;
const r1 = (v: number) => Math.round(v * 10) / 10 || 0;
const r2 = (v: number) => Math.round(v * 100) / 100 || 0;

/** Esquinas de la capa ya giradas, en mm. */
export function cornersOf(l: Layer, boxOf: BoxOf): Pt[] {
  const rect = (x: number, y: number, rot: number, w: number, h: number, cx = 0, cy = 0): Pt[] => {
    const a = rad(rot), cos = Math.cos(a), sin = Math.sin(a);
    return ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([sx, sy]) => {
      const ux = cx + (sx * w) / 2, uy = cy + (sy * h) / 2;
      return [x + ux * cos - uy * sin, y + ux * sin + uy * cos];
    });
  };
  // una foto recortada ocupa lo que muestra su recorte
  if (l.type === 'image' && l.mask.shape !== 'none') {
    const m = l.mask;
    return rect(m.x ?? 0, m.y ?? 0, m.rot ?? 0, m.size, m.h ?? m.size);
  }
  const { w, h, cx = 0, cy = 0 } = boxOf(l);
  return rect(l.x, l.y, l.rot, w, h, cx, cy);
}

/** Caja recta que contiene a todas las capas (con su giro). */
export function boundsOf(layers: Layer[], boxOf: BoxOf) {
  const pts = layers.flatMap((l) => cornersOf(l, boxOf));
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
}

/** Mueve la capa (y el recorte de la foto, que va con ella). */
export function moveLayer(l: Layer, dx: number, dy: number) {
  l.x = r1(l.x + dx);
  l.y = r1(l.y + dy);
  if (l.type === 'image' && l.mask.shape !== 'none') {
    l.mask.x = r1((l.mask.x ?? 0) + dx);
    l.mask.y = r1((l.mask.y ?? 0) + dy);
  }
}

const around = ([x, y]: Pt, [cx, cy]: Pt, k: number): Pt => [cx + (x - cx) * k, cy + (y - cy) * k];

/**
 * Escala `l` desde `from` (la capa como estaba al empezar) por `k` alrededor de `c`:
 * posición, tamaño, bordes, sombras y recorte, para que el conjunto se vea igual pero más grande o chico.
 */
export function scaleLayer(l: Layer, from: Layer, k: number, c: Pt) {
  [l.x, l.y] = around([from.x, from.y], c, k).map(r1) as Pt;
  if (l.type === 'text' && from.type === 'text') {
    l.size = Math.max(0.5, r2(from.size * k));
    l.outline = r2(from.outline * k);
    l.spacing = r2(from.spacing * k);
    l.shadow = r2(from.shadow * k);
    if (from.corner !== undefined) l.corner = r2(from.corner * k);
    if (from.maxW !== undefined) l.maxW = r2(from.maxW * k);
    if (from.shadowX !== undefined) l.shadowX = r2(from.shadowX * k);
    if (from.shadowY !== undefined) l.shadowY = r2(from.shadowY * k);
    if (from.shadowBlur !== undefined) l.shadowBlur = r2(from.shadowBlur * k);
    // el radio del arco crece con el texto (curva = 2000 / radio)
    l.curve = from.curve ? Math.round(from.curve / k) : 0;
  } else if (l.type === 'image' && from.type === 'image') {
    l.w = Math.max(0.5, r2(from.w * k));
    if (from.part) l.part = [r2(from.part[0] * k), r2(from.part[1] * k)];
    const m = from.mask;
    if (m.shape !== 'none') {
      [l.mask.x, l.mask.y] = around([m.x ?? 0, m.y ?? 0], c, k).map(r1) as Pt;
      l.mask.size = Math.max(0.5, r2(m.size * k));
      if (m.h !== undefined) l.mask.h = Math.max(0.5, r2(m.h * k));
      l.mask.stroke = r2(m.stroke * k);
    }
  } else if (l.type === 'shape' && from.type === 'shape') {
    l.w = Math.max(0.5, r2(from.w * k));
    l.h = Math.max(0.5, r2(from.h * k));
    l.stroke = r2(from.stroke * k);
    if (from.dash !== undefined) l.dash = r2(from.dash * k);
  }
  // el tejido de un relleno crece con la capa
  if (l.type !== 'text' && from.type !== 'text' && l.surface?.kind === 'pattern' && from.surface) l.surface.tile = r2((from.surface.tile ?? 6) * k);
}

const turn = ([x, y]: Pt, [cx, cy]: Pt, deg: number): Pt => {
  const a = rad(deg), dx = x - cx, dy = y - cy;
  return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
};
const norm = (deg: number) => { const d = ((deg + 540) % 360) - 180; return d === -180 ? 180 : d; };

/** Gira `l` desde `from` por `deg` grados alrededor de `c` (el recorte de la foto gira con ella). */
export function rotateLayer(l: Layer, from: Layer, deg: number, c: Pt) {
  [l.x, l.y] = turn([from.x, from.y], c, deg).map(r1) as Pt;
  l.rot = Math.round(norm(from.rot + deg));
  if (l.type === 'image' && from.type === 'image' && from.mask.shape !== 'none') {
    [l.mask.x, l.mask.y] = turn([from.mask.x ?? 0, from.mask.y ?? 0], c, deg).map(r1) as Pt;
    const r = Math.round(norm((from.mask.rot ?? 0) + deg));
    if (r) l.mask.rot = r;
    else delete l.mask.rot;
  }
}

/** Los ids del grupo de la capa (ella sola si no tiene grupo). */
export const groupIds = (layers: Layer[], l: Layer) => (l.group ? layers.filter((x) => x.group === l.group).map((x) => x.id) : [l.id]);
