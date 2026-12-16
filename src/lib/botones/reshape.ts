// Pasar un diseño a otra superficie: lo que llenaba la pieza la sigue llenando, sea otro tamaño de botón u otro producto.
import { framesFit } from './frames';
import { boundsOf, scaleLayer } from './group';
import { contrast, isHex, norm } from './color';
import { inkFrom } from './armonia';
import { edgeOf, groundOf, inkOn, layerBox, onFrame, scaleEdge, type ButtonSelf, type Design, type Layer, type TextLayer } from './model';
import { onBand } from './templates/kit';
import { areaOf, faceBox, fitScale, isButton, shapeOf, type SurfaceId } from '../productos/superficies';

export interface Reshaped {
  /** Textos que iban sobre la banda del marco y cambiaron de sitio. */
  moved: number;
  /** El marco queda guardado, pero la superficie nueva no lo muestra. */
  frameHidden: boolean;
}

/** Cambia `d` en el lugar. `aspect` = ancho/alto de cada imagen. */
export function reshape(d: Design, to: SurfaceId, aspect: (l: Layer) => number = () => 1): Reshaped {
  const self = d.button;
  if (self && isButton(to)) {
    backToButton(d, self);
    return to === d.shape ? { moved: 0, frameHidden: false } : reshape(d, to, aspect);
  }
  const from = d.shape, hadFrame = Boolean(d.frame) && framesFit(from);
  const over = d.frame ? onFrame(d) : () => false;
  const onTheBand = d.layers.filter(over);
  const same = self ? d.layers.filter((l) => self.made[l.id] === look(l)) : d.layers;
  if (isButton(from) && !isButton(to)) d.button = { shape: from, bg: structuredClone(d.bg), layers: structuredClone(d.layers), k: 1, made: {} };
  d.shape = to;
  if (isButton(from) && isButton(to)) scaleButton(d, shapeOf(to).face / shapeOf(from).face);
  else {
    const k = keepFill(d.layers, from, to, aspect);
    scaleAll(d, k);
    if (d.button) d.button.k *= k;
    if (areaOf(to)?.product.contour && areaOf(from)?.product.contour) d.edge = scaleEdge(edgeOf(d), shapeOf(to).side / shapeOf(from).side);
  }
  if (framesFit(to)) for (const l of onTheBand) {
    if (l.type !== 'text' || !d.frame) continue;
    const at = onBand(to, d.frame, l.text, l.y < 0 ? 'top' : 'bottom', { size: l.size });
    Object.assign(l, { x: at.x, y: at.y, curve: at.curve, rot: 0 });
  } else if (isButton(to)) {
    // sin marco, los textos de la banda caerían en la muesca o la punta: rectos, adentro de la parte ancha
    const { face, tall = 1 } = shapeOf(to), H = (face * tall) / 2;
    for (const l of onTheBand) if (l.type === 'text') Object.assign(l, { x: 0, y: l.y < 0 ? -0.55 * H : 0.55 * H, curve: 0, rot: 0, size: Math.min(l.size, 5) });
  }
  settleGround(d, from);
  if (d.button) d.button.made = Object.fromEntries(same.map((l) => [l.id, look(l)]));
  return { moved: onTheBand.length, frameHidden: hadFrame && !framesFit(to) };
}

const look = (l: Layer) => JSON.stringify(l);

/** Deshace la conversión: lo que no se tocó vuelve exacto (sangrado, bordes, colores); lo editado, a su escala de antes. */
function backToButton(d: Design, self: ButtonSelf) {
  const was = new Map(self.layers.map((l) => [l.id, l]));
  d.layers = d.layers.map((l) => {
    if (self.made[l.id] === look(l) && was.has(l.id)) return structuredClone(was.get(l.id)!);
    scaleLayer(l, structuredClone(l) as Layer, 1 / self.k, [0, 0]);
    return l;
  });
  d.bg = d.bg.kind === 'none' ? structuredClone(self.bg) : d.bg;
  d.shape = self.shape;
  delete d.button; delete d.tech; delete d.base; delete d.edge;
  keepReadable(d, (l) => !was.has(l.id) || l.color !== (was.get(l.id) as TextLayer).color);
}

/** El botón tiene fondo propio; en un producto se ve su color. */
function settleGround(d: Design, from: SurfaceId) {
  const now = areaOf(d.shape)?.product, before = areaOf(from)?.product;
  if (now && !before) d.bg = { ...d.bg, kind: 'none' };
  if (!now && before && d.bg.kind === 'none') d.bg = { ...d.bg, kind: 'solid', a: groundOf({ ...d, shape: from }) };
  if (now !== before) {
    delete d.tech; delete d.edge;
    if (now) d.base = now.colors[0][0]; else delete d.base;
  }
  keepReadable(d);
}
/** Un texto que cae directo sobre el fondo nuevo y casi no se distingue pasa a la tinta que sí se lee. */
export function keepReadable(d: Design, only: (l: TextLayer) => boolean = () => true) {
  const ground = norm(groundOf(d));
  if (d.bg.kind === 'pattern' || d.bg.kind === 'gradient' || !isHex(ground)) return;
  d.layers.forEach((l, i) => {
    if (l.type !== 'text' || !only(l) || contrast(norm(l.color), ground) >= 1.6) return;
    const bare = !d.layers.slice(0, i).some((x) => !x.hidden && x.type !== 'text' && Math.abs(x.x - l.x) < x.w / 2 && Math.abs(x.y - l.y) < (x.type === 'shape' ? x.h : x.w) / 2);
    if (bare) l.color = d.palette ? inkFrom(d.palette, ground) : inkOn(ground);
  });
}

/**
 * Cuánto escalar para que el diseño ocupe del área nueva la misma parte que ocupaba de la anterior. Se mide lo que hay
 * en las capas y no el área: así, pasar de un producto a otro y volver lo deja como estaba.
 */
function keepFill(layers: Layer[], from: SurfaceId, to: SurfaceId, aspect: (l: Layer) => number) {
  const seen = layers.filter((l) => !l.hidden);
  if (!seen.length) return fitScale(from, to);
  const b = boundsOf(seen, (l) => layerBox(l, aspect(l))), [W, H] = faceBox(shapeOf(from)), [w, h] = faceBox(shapeOf(to));
  const reach = [2 * Math.max(-b.x0, b.x1), 2 * Math.max(-b.y0, b.y1)].map((v) => Math.max(v, 1));
  const fill = Math.max(reach[0] / W, reach[1] / H);
  // lo que en el botón sangra hasta el corte, en un producto llega justo al borde
  return (isButton(to) ? fill : Math.min(1, fill)) / Math.max(reach[0] / w, reach[1] / h);
}

function scaleAll(d: Design, k: number) {
  d.layers.forEach((l) => scaleLayer(l, structuredClone(l) as Layer, k, [0, 0]));
  if (d.bg.tile) d.bg.tile = Math.round(d.bg.tile * k * 100) / 100;
}
/** Entre botones solo crecen posiciones y tamaños: bordes y sombras se quedan como están (son mm de impresión). */
function scaleButton(d: Design, k: number) {
  d.layers.forEach((l) => {
    l.x *= k; l.y *= k;
    if (l.type === 'image') { l.w *= k; l.mask.size *= k; for (const m of ['x', 'y', 'h'] as const) if (l.mask[m] !== undefined) l.mask[m]! *= k; }
    else if (l.type === 'shape') { l.w *= k; l.h *= k; }
    else { l.size *= k; if (l.maxW) l.maxW *= k; if (l.curve) l.curve /= k; if (l.corner) l.corner *= k; }
  });
  if (d.bg.tile) d.bg.tile = Math.round(d.bg.tile * k * 100) / 100;
}

