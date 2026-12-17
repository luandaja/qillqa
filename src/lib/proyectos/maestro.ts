// Máster de un proyecto: las capas que sus piezas tienen en común. Cambiar una la cambia en todas; las propias
// (el nombre, el número, la foto de cada uno) son solo de su pieza.
// Cada pieza guarda su copia de las capas comunes, con la misma marca `link`. Al confirmar un cambio se pasa a las
// demás solo lo que cambió, a su escala y sin pisar lo que en ellas ya era distinto (el otro color del «Team niño»).
import { alinear } from '../botones/alinear';
import { scaleLayer } from '../botones/group';
import { coverWidth, uid, type Design, type Layer } from '../botones/model';
import { areaOf, faceBox, shapeOf } from '../productos/superficies';
import type { Project } from './proyecto';
import { isRotulo } from './rotulo';

export type Scope = 'master' | 'own';
/** `own`: el cambio se queda en esta pieza. */
export const scopeOf = (l: Layer): Scope => (l.link && !l.own ? 'master' : 'own');
export const isLinked = (list: Design[]) => list.length > 1 && list.some((d) => d.layers.some((l) => l.link));

type Bag = Record<string, unknown>;
const bag = (l: object) => l as unknown as Bag;
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
/** El tamaño que manda en la capa. */
const sizeOf = (l: Layer) => (l.type === 'text' ? l.size : l.w);
const twinOf = (d: Design, l: Layer) => (l.link ? d.layers.find((x) => x.link === l.link && x.type === l.type) : undefined);

/* ---------- unir ---------- */

/** Une las capas que se llaman igual en dos o más piezas. Lo que ya difiere (textos) o es de cada uno (fotos) queda propio.
 *  `loose`: cada pieza es otro dibujo; «Hojas» de una no es «Hojas» de la otra, solo se une lo que es idéntico. */
export function linkPieces(pieces: Design[], kind: Project['kind'], loose = false) {
  const seen = new Map<string, Layer[]>();
  for (const d of pieces) {
    const names = d.layers.map((l) => `${l.type}:${l.name}`);
    d.layers.forEach((l, i) => {
      if (names.indexOf(names[i]) !== names.lastIndexOf(names[i])) return;
      seen.set(names[i], [...(seen.get(names[i]) ?? []), l]);
    });
  }
  for (const copies of seen.values()) {
    if (copies.length < 2) continue;
    if (loose && copies.some((l) => l.type === 'shape' && !same(l.drawing, (copies[0] as typeof l).drawing))) continue;
    const link = uid(), own = differs(copies, kind);
    for (const l of copies) { l.link = link; if (own) l.own = true; }
  }
  return pieces;
}
function differs([first, ...rest]: Layer[], kind: Project['kind']) {
  if (first.type === 'text') return rest.some((l) => l.type === 'text' && l.text !== first.text);
  if (first.vivo?.tipo === 'letra') { const { text } = first.vivo; return rest.some((l) => l.vivo?.tipo === 'letra' && l.vivo.text !== text); }
  // en un set es la misma foto en cada producto; en una pareja o un grupo, cada uno pone la suya
  // una foto partida es la misma en sus dos mitades
  if (first.type === 'image' && first.part) return false;
  if (first.type === 'image') return (!first.photo && kind !== 'set') || rest.some((l) => l.type === 'image' && l.photo !== first.photo);
  return false;
}

/* ---------- escala entre piezas ---------- */

/** Cuánto más grande es `to` que `from`: lo dicen sus capas comunes y, si no hay, la superficie. */
function ratio(from: Design, to: Design) {
  const ks = from.layers.flatMap((l) => { const t = twinOf(to, l); return t && !l.own && sizeOf(l) > 0 ? [sizeOf(t) / sizeOf(l)] : []; }).sort((a, b) => a - b);
  return ks.length ? ks[Math.floor((ks.length - 1) / 2)] : Math.min(...faceBox(shapeOf(to.shape))) / Math.min(...faceBox(shapeOf(from.shape)));
}
function scaled<L extends Layer>(l: L, k: number): L {
  const c = structuredClone(l);
  if (Math.abs(k - 1) > 1e-6) scaleLayer(c, l, k, [0, 0]);
  return c;
}
/** La capa, a la escala de la otra pieza y vista desde ella: de una foto partida, cada pieza tiene su parte. */
function seenFrom(l: Layer, twin: Layer, k: number): Layer {
  const c = scaled(l, k);
  if (c.type !== 'image' || twin.type !== 'image' || !c.part || !twin.part) return c;
  const dx = c.part[0] - twin.part[0], dy = c.part[1] - twin.part[1];
  c.x += dx; c.y += dy;
  if (c.mask.x !== undefined) c.mask.x += dx;
  if (c.mask.y !== undefined) c.mask.y += dy;
  c.part = twin.part;
  return c;
}
const near = (a: number, b: number, slack: number) => Math.abs(a - b) <= slack;
/** ¿Está puesta en el mismo sitio y con el mismo tamaño? `face`: lado de la pieza, para la tolerancia. */
function fits(a: Layer, b: Layer, face: number) {
  const slack = face * 0.02 + 0.2;
  return near(a.x, b.x, slack) && near(a.y, b.y, slack) && near(a.rot, b.rot, 1) && near(sizeOf(a), sizeOf(b), slack) && (a.type !== 'shape' || b.type !== 'shape' || near(a.h, b.h, slack));
}

/* ---------- pasar los cambios ---------- */

const PLACE = new Set(['x', 'y', 'rot', 'w', 'h', 'size']);
const LOCAL = new Set(['id', 'link', 'own', 'locked', 'part']);
const plain = (v: unknown): v is Bag => typeof v === 'object' && v !== null && !Array.isArray(v);

interface Change { was: Bag; now: Bag; /** Los mismos, a la escala de la otra pieza. */ wasK: Bag; nowK: Bag; moves: boolean }
/** Copia en `to` lo que cambió, si ahí valía lo mismo. Devuelve si tocó algo. */
function carry(to: Bag, { was, now, wasK, nowK, moves }: Change, place: Set<string>): boolean {
  let touched = false;
  for (const key of new Set([...Object.keys(was), ...Object.keys(now)])) {
    if (LOCAL.has(key) || same(was[key], now[key]) || (place.has(key) && !moves)) continue;
    const a = was[key], b = now[key], t = to[key];
    if (plain(a) && plain(b) && plain(t)) {
      touched = carry(t, { was: a, now: b, wasK: wasK[key] as Bag, nowK: nowK[key] as Bag, moves }, key === 'mask' ? PLACE : new Set()) || touched;
      continue;
    }
    const equal = place.has(key) || same(t, a) || (typeof t === 'number' && near(t, Number(wasK[key]), 0.05 + Math.abs(t) * 0.02));
    if (!equal) continue;
    // un borde que no creció con la pieza (son mm de impresión) toma el valor tal cual
    const v = structuredClone(typeof t === 'number' && !place.has(key) && !near(t, Number(wasK[key]), 0.05 + Math.abs(t) * 0.02) ? b : nowK[key]);
    if (v === undefined) delete to[key]; else to[key] = v;
    touched = true;
  }
  return touched;
}

export type AspectOf = (l: Layer) => number;

/**
 * Lleva a las demás piezas lo que cambió entre `was` y `now` en las capas del máster.
 * Cambiar de medida, de forma o de plantilla es cosa de una sola pieza: no se pasa.
 */
export function spread(was: Design, now: Design, mates: Design[], aspect: AspectOf = () => 1) {
  const before = new Map(was.layers.map((l) => [l.id, l]));
  nameCopies(now, before);
  if (was.shape !== now.shape || was.cut !== now.cut || (now.layers.length > 0 && was.layers.length > 0 && !now.layers.some((l) => before.has(l.id)))) return;
  for (const to of mates) {
    const k = ratio(was, to), face = Math.max(...faceBox(shapeOf(to.shape)));
    const alike = isAlike(was, to, k, face);
    now.layers.forEach((layer, at) => {
      if (!layer.link) return;
      const old = before.get(layer.id), twin = twinOf(to, layer);
      // en qué piezas se ve el nombre de la ciudad lo decide cada una
      const l = old && isRotulo(layer) ? { ...layer, hidden: old.hidden } : layer;
      if (l.own) { if (twin && old && !old.own) twin.own = true; return; }
      // recién puesta en el máster: entra (o reemplaza a la de cada una)
      if (!old || scopeOf(old) === 'own') {
        if (twin) {
          const c = { ...seenFrom(l, twin, k), id: twin.id };
          // cada pieza agrupa sus propias capas
          if (twin.group) c.group = twin.group; else delete c.group;
          to.layers[to.layers.indexOf(twin)] = c;
        }
        else if (alike) insert(to, copyFor(l, k), now.layers.slice(0, at));
        return;
      }
      if (!twin || same(old, l)) return;
      const oldK = seenFrom(old, twin, k);
      const moves = fits(oldK, twin, face);
      // puesto en otro sitio: se alinea ahí mismo, sin el salto del ancla
      if (!moves && twin.type === 'text' && l.type === 'text' && old.type === 'text' && old.align !== l.align && twin.align === old.align) alinear(twin, l.align);
      carry(bag(twin), { was: bag(old), now: bag(l), wasK: bag(oldK), nowK: bag(seenFrom(l, twin, k)), moves }, PLACE);
      // otra foto en un hueco de otra medida: que lo cubra
      if (twin.type === 'image' && l.type === 'image' && old.type === 'image' && old.photo !== l.photo && twin.photo === l.photo && !moves) twin.w = coverWidth(twin.mask, aspect(l), twin.w);
    });
    if (alike) {
      const stay = new Set(now.layers.map((l) => l.link));
      const gone = new Set(was.layers.filter((l) => scopeOf(l) === 'master' && !stay.has(l.link)).map((l) => l.link));
      if (gone.size) to.layers = to.layers.filter((l) => l.own || !gone.has(l.link));
      reorder(was, now, to);
    }
    // el borde de un sticker es tinta del diseño; el color de una prenda es de cada pieza
    const parts = areaOf(was.shape)?.product.contour && areaOf(to.shape)?.product.contour ? (['bg', 'frame', 'palette', 'base'] as const) : (['bg', 'frame', 'palette'] as const);
    for (const part of parts) {
      if (same(was[part], now[part]) || !same(was[part], to[part])) continue;
      if (now[part]) Object.assign(to, { [part]: structuredClone(now[part]) }); else delete (to as Partial<Design>)[part];
    }
  }
}

/** ¿Es la misma composición? Una taza y un polo con el mismo nombre comparten el texto, no las capas nuevas ni el orden. */
function isAlike(a: Design, b: Design, k: number, face: number) {
  const common = a.layers.filter((l) => scopeOf(l) === 'master');
  if (!common.length) return a.shape.split(':')[0] === b.shape.split(':')[0];
  return common.filter((l) => { const t = twinOf(b, l); return t && fits(seenFrom(l, t, k), t, face); }).length >= common.length * 0.5;
}

/** Una capa duplicada trae la marca de la original: si era del máster pide una nueva; si era propia, queda suelta. */
function nameCopies(now: Design, before: Map<string, Layer>) {
  const used = new Set([...now.layers].filter((l) => before.has(l.id)).map((l) => l.link));
  for (const l of now.layers) {
    if (before.has(l.id) || !l.link) continue;
    if (used.has(l.link)) { if (l.own) { delete l.link; delete l.own; } else l.link = uid(); }
    if (l.link) used.add(l.link);
  }
}

function copyFor(l: Layer, k: number, id = uid()): Layer {
  const c = scaled(l, k);
  c.id = id;
  return c;
}
/** La pone sobre la capa común que tiene justo debajo en la pieza donde se agregó. */
function insert(to: Design, l: Layer, below: Layer[]) {
  const under = [...below].reverse().map((x) => twinOf(to, x)).find(Boolean);
  to.layers.splice(under ? to.layers.indexOf(under) + 1 : below.length ? to.layers.length : 0, 0, l);
}
/** Las comunes quedan en el mismo orden; las sueltas no se mueven. */
function reorder(was: Design, now: Design, to: Design) {
  const order = (d: Design) => d.layers.flatMap((l) => (l.link ? [l.link] : []));
  const next = order(now), old = order(was).filter((x) => next.includes(x));
  if (same(old, next.filter((x) => old.includes(x)))) return;
  const slots = to.layers.flatMap((l, i) => (l.link && next.includes(l.link) ? [i] : []));
  const sorted = slots.map((i) => to.layers[i]).sort((a, b) => next.indexOf(a.link!) - next.indexOf(b.link!));
  slots.forEach((i, n) => (to.layers[i] = sorted[n]));
}

/* ---------- acciones ---------- */

/** Pone la capa en el máster o la deja propia. Las demás piezas se enteran al confirmar (`spread`). */
export function setScope(l: Layer, scope: Scope) {
  if (scope === 'own') { l.own = true; return; }
  l.link ??= uid();
  delete l.own;
}

/** La misma letra, color y lugar para las capas propias de todas: cada una conserva su texto o su foto. */
export function matchLook(from: Design, l: Layer, mates: Design[]) {
  for (const to of mates) {
    const twin = twinOf(to, l);
    if (!twin) continue;
    const c = copyFor(l, ratio(from, to), twin.id);
    if (c.type === 'text' && twin.type === 'text') c.text = twin.text;
    if (c.type === 'image' && twin.type === 'image') Object.assign(c, { photo: twin.photo, ...(twin.photo ? { x: twin.x, y: twin.y, w: twin.w } : {}) });
    c.name = twin.name;
    to.layers[to.layers.indexOf(twin)] = c;
  }
}

/* ---------- personas ---------- */

const NAMEY = /nombre|qui[eé]n|apodo|persona/i;
/** El texto que dice de quién es la pieza: el propio que se llama «Nombre», «Quién»… o el primero propio. */
export function nameLayer(d: Design) {
  const own = d.layers.filter((l) => l.type === 'text' && l.own && l.link && !l.hidden);
  return own.find((l) => NAMEY.test(l.name)) ?? own[0];
}

/** Cómo se llama la pieza en la tira: su nombre propio o, si no lo lleva escrito, el de su etiqueta. */
export function pieceLabel(d: Design) {
  const l = nameLayer(d), text = l?.type === 'text' ? l.text.replace(/\s+/g, ' ').trim() : '';
  return text && text.length <= 18 ? text : d.name.split(' · ').at(-1)!;
}

/** Otra pieza igual, con su nombre (en mayúsculas si así está escrito el de la original) y sin la foto de la otra persona. */
export function another(d: Design, at: number, name?: string): Design {
  const c = structuredClone(d);
  delete c.draft; delete c.button;
  c.id = uid();
  c.project = { ...d.project!, at };
  c.qty = 1;
  for (const l of c.layers) {
    l.id = uid();
    if (l.type === 'image' && l.own && l.mask.shape !== 'none' && !l.photo.startsWith('asset:')) l.photo = '';
  }
  const who = nameLayer(c);
  if (name && who?.type === 'text') {
    const loud = who.text === who.text.toLocaleUpperCase('es') && who.text !== who.text.toLocaleLowerCase('es');
    who.text = loud ? name.toLocaleUpperCase('es') : name;
  }
  c.name = `${d.name.split(' · ')[0]} · ${name ?? `Pieza ${at + 1}`}`;
  return c;
}
