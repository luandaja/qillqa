// Pasar un diseño a otra superficie: lo que llenaba la pieza la sigue llenando, sea otro tamaño de botón u otro producto.
import { framesFit } from './frames';
import { alCentro } from './alinear';
import { boundsOf, scaleLayer } from './group';
import { contrast, isHex, norm } from './color';
import { inkFrom } from './armonia';
import { edgeOf, groundOf, inkOn, layerBox, onFrame, scaleEdge, type ButtonSelf, type Cut, type Design, type Layer, type TextLayer } from './model';
import { refOf, type ShapeId } from './config';
import { cutScale } from './troquel';
import { WHITE, edgeInk } from './borde';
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
  if (d.cut) {
    // un sticker de forma fija es el botón de esa forma, a otra escala: a otra medida crece entero; a lo demás va como ese botón
    if (areaOf(to)?.product.contour) {
      const k = cutScale({ shape: to }, d.cut) / cutScale(d, d.cut);
      scaleAll(d, k);
      Object.assign(d, { edge: scaleEdge(edgeOf(d), k), shape: to });
      return { moved: 0, frameHidden: false };
    }
    uncut(d);
    return to === d.shape ? { moved: 0, frameHidden: false } : reshape(d, to, aspect);
  }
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
    delete l.align;
    Object.assign(l, { x: at.x, y: at.y, curve: at.curve, rot: 0 });
  } else if (isButton(to)) {
    // sin marco, los textos de la banda caerían en la muesca o la punta: rectos, adentro de la parte ancha
    const { face, tall = 1 } = shapeOf(to), H = (face * tall) / 2;
    for (const l of onTheBand) if (l.type === 'text') delete l.align, Object.assign(l, { x: 0, y: l.y < 0 ? -0.55 * H : 0.55 * H, curve: 0, rot: 0, size: Math.min(l.size, 5) });
  }
  settleGround(d, from);
  if (d.button) d.button.made = Object.fromEntries(same.map((l) => [l.id, look(l)]));
  return { moved: onTheBand.length, frameHidden: hadFrame && !framesFit(to) };
}

/** El botón de su misma forma, con el fondo, las capas y el marco que tiene el sticker. */
function uncut(d: Design) {
  const cut = d.cut!;
  scaleAll(d, 1 / cutScale(d, cut));
  d.shape = cut;
  delete d.cut; delete d.base; delete d.edge; delete d.tech;
}

/**
 * Cambia la forma de un sticker, en el lugar: `undefined` = el corte sigue al dibujo, sin fondo. Lo que tenía de botón (su fondo, lo que
 * sangraba) vuelve con la forma, y de una forma a otra se acomoda como entre botones.
 */
export function recut(d: Design, cut: Cut | undefined, aspect: (l: Layer) => number = () => 1) {
  if (d.cut === cut || !areaOf(d.shape)?.product.contour) return;
  const on = d.shape, was = d.cut, edge = edgeOf(d), base = d.base ?? WHITE;
  if (d.cut) uncut(d);
  else if (d.button) backToButton(d, d.button);
  else {
    // nació como sticker: su color de atrás pasa a ser el fondo, y el dibujo se achica hasta entrar en la forma
    const seen = d.layers.filter((l) => !l.hidden), b = boundsOf(seen, (l) => layerBox(l, aspect(l))), room = ROOM[cut!] * Math.min(...faceBox(shapeOf(on)));
    if (seen.length) scaleAll(d, Math.min(1, room / (2 * Math.max(-b.x0, b.x1, -b.y0, b.y1, 1))));
    if (d.bg.kind === 'none') d.bg = { ...d.bg, kind: 'solid', a: base };
    toCut(d, on, cut!);
    Object.assign(d, { edge, base: inkFor(d, base) });
    return;
  }
  if (!cut) reshape(d, on, aspect);
  else {
    if (refOf(d.shape as ShapeId) !== cut) reshape(d, cut, aspect);
    const k = cutScale({ shape: on }, cut) * (shapeOf(cut).face / shapeOf(d.shape).face);
    scaleAll(d, k);
    toCut(d, on, cut);
  }
  Object.assign(d, { edge, base: was ? base : inkFor(d, base) });
}
/** Al recibir una forma, un borde blanco que no se distinguiría toma un color del diseño. El que ya se eligió se queda. */
const inkFor = (d: Design, base: string) => (d.cut && norm(base) === WHITE ? edgeInk(d as Design & { cut: Cut }) : base);
/** Parte del ancho que ocupa, como mucho, un dibujo cualquiera sin que la forma lo corte. */
const ROOM: Record<Cut, number> = { round: 0.76, square: 0.92, heart: 0.6 };
function toCut(d: Design, on: SurfaceId, cut: Cut) {
  d.shape = on;
  d.cut = cut;
  delete d.tech;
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
    if (l.type !== 'text' || !only(l) || contrast(norm(l.color), ground) >= 1.6 || (l.gradient && isHex(l.fill2) && contrast(norm(l.fill2), ground) >= 1.6)) return;
    const [dx, dy] = alCentro(l), x0 = l.x + dx, y0 = l.y + dy;
    const bare = !d.layers.slice(0, i).some((x) => !x.hidden && x.type !== 'text' && Math.abs(x.x - x0) < x.w / 2 && Math.abs(x.y - y0) < (x.type === 'shape' ? x.h : x.w) / 2);
    if (bare) { l.color = d.palette ? inkFrom(d.palette, ground) : inkOn(ground); delete l.gradient; delete l.fill2; }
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

