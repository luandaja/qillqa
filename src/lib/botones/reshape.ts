// Pasar un diseño a otra superficie: lo que llenaba la pieza la sigue llenando, sea otro tamaño de botón u otro producto.
import { framesFit } from './frames';
import { scaleLayer } from './group';
import { baseOf, onFrame, type Design, type Layer } from './model';
import { onBand } from './templates/kit';
import { areaOf, fitScale, isButton, shapeOf, type SurfaceId } from '../productos/superficies';

export interface Reshaped {
  /** Textos que iban sobre la banda del marco y cambiaron de sitio. */
  moved: number;
  /** El marco queda guardado, pero la superficie nueva no lo muestra. */
  frameHidden: boolean;
}

/** Cambia `d` en el lugar. */
export function reshape(d: Design, to: SurfaceId): Reshaped {
  const from = d.shape, hadFrame = Boolean(d.frame) && framesFit(from);
  const over = d.frame ? onFrame(d) : () => false;
  const onTheBand = d.layers.filter(over);
  d.shape = to;
  if (isButton(from) && isButton(to)) scaleButton(d, shapeOf(to).face / shapeOf(from).face);
  else scaleAll(d, fitScale(from, to));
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

/** El botón tiene fondo propio; en un producto se ve su color. Al cambiar de uno a otro, el fondo se adapta. */
function settleGround(d: Design, from: SurfaceId) {
  const now = areaOf(d.shape)?.product, before = areaOf(from)?.product;
  if (now) {
    if (!before) d.bg.kind = 'none';
    if (now !== before) { d.base = now.colors[0][0]; delete d.tech; }
    return;
  }
  if (before && d.bg.kind === 'none') Object.assign(d.bg, { kind: 'solid', a: baseOf({ shape: from, base: d.base }) });
  delete d.base;
  delete d.tech;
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

