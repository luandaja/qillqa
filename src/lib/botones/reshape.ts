// Pasar un diseño a otra superficie: lo que llenaba la pieza la sigue llenando, sea otro tamaño de botón u otro producto.
import { framesFit } from './frames';
import { boundsOf, scaleLayer } from './group';
import { contrast, isHex, norm } from './color';
import { groundOf, inkOn, layerBox, onFrame, type Design, type Layer } from './model';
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
  const from = d.shape, hadFrame = Boolean(d.frame) && framesFit(from);
  const over = d.frame ? onFrame(d) : () => false;
  const onTheBand = d.layers.filter(over);
  d.shape = to;
  if (isButton(from) && isButton(to)) scaleButton(d, shapeOf(to).face / shapeOf(from).face);
  else scaleAll(d, keepFill(d.layers, from, to, aspect));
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
  return { moved: onTheBand.length, frameHidden: hadFrame && !framesFit(to) };
}

/** El botón tiene fondo propio; en un producto se ve su color. Al volver a botón recupera el que tenía. */
function settleGround(d: Design, from: SurfaceId) {
  const now = areaOf(d.shape)?.product, before = areaOf(from)?.product;
  if (now && !before) d.bg = { ...d.bg, kind: 'none', kept: d.bg.kind };
  if (!now && before) {
    const { kept, ...bg } = d.bg;
    d.bg = bg.kind !== 'none' ? bg : kept && kept !== 'none' ? { ...bg, kind: kept } : { ...bg, kind: 'solid', a: groundOf({ ...d, shape: from }) };
  }
  if (now !== before) {
    delete d.tech;
    if (now) d.base = now.colors[0][0]; else delete d.base;
  }
  keepReadable(d);
}
/** Un texto que cae directo sobre el fondo nuevo y casi no se distingue pasa a la tinta que sí se lee. */
function keepReadable(d: Design) {
  const ground = norm(groundOf(d));
  if (d.bg.kind === 'pattern' || d.bg.kind === 'gradient' || !isHex(ground)) return;
  d.layers.forEach((l, i) => {
    if (l.type !== 'text' || contrast(norm(l.color), ground) >= 1.6) return;
    const bare = !d.layers.slice(0, i).some((x) => !x.hidden && x.type !== 'text' && Math.abs(x.x - l.x) < x.w / 2 && Math.abs(x.y - l.y) < (x.type === 'shape' ? x.h : x.w) / 2);
    if (bare) l.color = inkOn(ground);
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
    else { l.size *= k; if (l.maxW) l.maxW *= k; if (l.curve) l.curve /= k; }
  });
  if (d.bg.tile) d.bg.tile = Math.round(d.bg.tile * k * 100) / 100;
}

