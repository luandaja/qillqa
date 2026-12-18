// Motor de plantillas (sin Vite, para que lo usen también los tests y las herramientas): escala, compatibilidad y etiquetas.
import { SHAPES, refOf, type ShapeId } from '../config';
import { scaleLayer } from '../group';
import { EDGE, SCRIPT_FONTS, edgeOf, scaleEdge, uid, type Cut, type Design, type Layer } from '../model';
import { cutFace } from '../troquel';
import { WHITE, edgeInk } from '../borde';
import { bg, type AnyTemplate, type AreaTemplate, type Made, type Template } from './kit';
import { AREA_IDS, areaIn, areaOf, fitScale, isButton, shapeOf, type SurfaceId } from '../../productos/superficies';
import { PRODUCTS, TECHS } from '../../productos/catalogo';
import { capOf } from '../../productos/revision';
import { refrescar } from '../vivos';
import { completos } from '../../proyectos/ajustes';
import { unionOf } from '../../proyectos/rotulo';

/** Letra más chica que se sigue leyendo en el botón armado, en mm (alto del cuerpo). */
export const MIN_TEXT = 2.5;
/** Formas que prueba una plantilla adaptable (el corazón solo con `fits` o con su variante). */
const AUTO: ShapeId[] = ['square', 'round', 'round37', 'round25'];

/** Todo lo que mide mm, por `k`: capas y trama del fondo; el marco se escala solo al pintarlo. */
export function scaleMade(m: Made, k: number): Made {
  if (k === 1) return m;
  const layers = m.layers.map((l) => {
    const c = structuredClone(l) as Layer;
    scaleLayer(c, l, k, [0, 0]);
    return c;
  });
  return { ...m, bg: { ...m.bg, tile: Math.round(m.bg.tile * k * 100) / 100 }, layers };
}

export const isAreaTemplate = (t: AnyTemplate): t is AreaTemplate => 'product' in t;

/** El diseño de `t` para la superficie `s`: su variante, o el de referencia escalado. `cut`: en un sticker, con qué forma sale una plantilla de botón. */
export const build = (t: AnyTemplate, s: SurfaceId, cut?: Cut): Made => {
  const made = isAreaTemplate(t) ? buildArea(t, s) : isButton(s) ? buildButton(t, s) : buildSticker(t, s, cutFor(t, cut));
  refrescar({ layers: made.layers, shape: s, ...(isAreaTemplate(t) && t.tech ? { tech: t.tech } : {}) });
  return made;
};

function buildButton(t: Template, s: ShapeId): Made {
  const own = t.variants?.[s];
  if (own) return own(s);
  const ref = refOf(s);
  return scaleMade(t.make(ref), SHAPES[s].face / SHAPES[ref].face);
}
/** Como el botón de esa forma, con su cara al ancho del sticker. Lo que se doblaba queda fuera (`Design.cut`). */
function buildSticker(t: Template, s: SurfaceId, cut: Cut): Made {
  const face = cutFace({ shape: s }), small = shapesOf(t).filter((x) => refOf(x) === cut);
  // una hecha solo para los chicos, o con su dibujo propio para ellos, usa el de la medida más parecida
  const from = small.includes('round37') && (!small.includes('round') || (t.variants?.round37 && face < 48)) ? 'round37' : cut;
  return scaleMade(buildButton(t, from), face / SHAPES[from].face);
}
function buildArea(t: AreaTemplate, s: SurfaceId): Made {
  const ref = areaIn(t.product, t.size, t.zone), { face, tall = 1 } = shapeOf(ref);
  const made = t.make({ w: face, h: face * tall });
  return scaleMade({ layers: made.layers, bg: made.bg ?? bg({ kind: 'none' }) }, fitScale(ref, s));
}

/** Las manuscritas necesitan más cuerpo para leerse. */
export const MIN_SCRIPT = 3.2;
/** Hueco de foto más chico donde aún se reconoce una cara, en mm. */
export const MIN_PHOTO = 12;

/** Lo que tiene que leerse: la letra (más para las manuscritas) y los huecos de foto, cada uno con su mínimo. */
const sizesOf = (m: Made): [size: number, min: number][] => m.layers.flatMap((l): [number, number][] => {
  if (l.hidden) return [];
  if (l.type === 'text') return l.text.trim() ? [[l.size, SCRIPT_FONTS.has(l.font) ? MIN_SCRIPT : MIN_TEXT]] : [];
  return l.type === 'image' && !l.photo ? [[l.mask.shape !== 'none' ? Math.min(l.mask.size, l.mask.h ?? l.mask.size) : l.w, MIN_PHOTO]] : [];
});
/** ¿Se sigue leyendo? */
export const legible = (m: Made) => sizesOf(m).every(([size, min]) => size >= min);
const refSizes = new Map<Template, Map<ShapeId, ReturnType<typeof sizesOf>>>();
/** Lo mismo con el diseño de `ref` a escala `k`, armándolo una sola vez: hay cientos y cada uno cuesta varios milisegundos. */
function legibleAt(t: Template, ref: ShapeId, k: number) {
  const had = refSizes.get(t) ?? refSizes.set(t, new Map()).get(t)!, list = had.get(ref) ?? had.set(ref, sizesOf(buildButton(t, ref))).get(ref)!;
  return list.every(([size, min]) => Math.round(size * k * 100) / 100 >= min);
}

/** Las formas para las que está escrita, sin medir si la letra se lee en las chicas. */
const shapesOf = (t: Template): ShapeId[] => [...new Set([...(t.fits ?? ['square', 'round'] as const), ...(Object.keys(t.variants ?? {}) as ShapeId[])])];
/** Con qué formas sale de sticker una plantilla de botón; la primera es como se pensó. */
export function cutsOf(t: AnyTemplate): Cut[] {
  if (isAreaTemplate(t)) return [];
  const all = new Set(shapesOf(t).map(refOf)), first = t.fits && !t.fits.includes('round') ? refOf(t.fits[0]) : 'round';
  return (['round', 'square', 'heart'] as const).filter((c) => all.has(c)).sort((a, b) => Number(b === first) - Number(a === first));
}
const cutFor = (t: Template, want?: Cut): Cut => { const all = cutsOf(t); return want && all.includes(want) ? want : all[0]; };

const fitsCache = new Map<AnyTemplate, SurfaceId[]>();
const remember = (t: AnyTemplate, make: () => SurfaceId[]) => fitsCache.get(t) ?? fitsCache.set(t, make()).get(t)!;
/** Superficies donde funciona `t`, en el orden del catálogo. Una de botón, también en sticker, con la forma de su pieza. */
export const fitsOf = (t: AnyTemplate): SurfaceId[] => (isAreaTemplate(t) ? remember(t, () => areasFor(t)) : [...buttonsOf(t), ...STICKERS.filter((s) => asSticker(t, s))]);
/** Los botones donde funciona una plantilla de botón. */
export const buttonsOf = (t: Template) => remember(t, () => shapesFor(t)) as ShapeId[];

const STICKERS = AREA_IDS.filter((id) => areaOf(id)!.product.contour);
/** Las hechas para 37 y 25 mm son de un solo dibujo: más grandes se ven vacías. */
const MINI_MAX = 60;
/** En 4 cm, las mismas que en el botón de 37: con las demás la letra no se lee (y medirla de nuevo sería armar cientos). */
function asSticker(t: Template, s: SurfaceId): boolean {
  const face = cutFace({ shape: s }), big = shapesOf(t).filter((x) => SHAPES[x].face >= 50);
  if (!big.length) return face <= MINI_MAX;
  return face >= Math.min(...big.map((x) => SHAPES[x].face)) || buttonsOf(t).includes('round37');
}
const homes = new Map<Template, SurfaceId>();
/**
 * Con qué medida se abre de sticker una plantilla de botón si nadie eligió: 6 cm, o 9 si en 6 la letra queda chica. Las de lugares
 * (`lug-*`) van todas en 9: son de una serie y se arman juntas.
 */
export const stickerSize = (t: Template): SurfaceId => homes.get(t) ?? homes.set(t, (() => {
  const m = areaIn('sticker', 'm'), l = areaIn('sticker', 'l');
  return asSticker(t, l) && (t.id.startsWith('lug-') || build(t, m).layers.some((x) => x.type === 'text' && !x.hidden && x.text.trim() && capOf(x) < TECHS.adhesivo.cap * 0.97)) ? l : m;
})()).get(t)!;
const areasFor = (t: AreaTemplate) => AREA_IDS.filter((id) => { const a = areaOf(id)!; return a.product.id === t.product && a.zoneId === t.zone; });
function shapesFor(t: Template): ShapeId[] {
  const own = Object.keys(t.variants ?? {}) as ShapeId[];
  const f = t.fits ? [...t.fits] : AUTO.filter((s) => s === 'square' || s === 'round' || own.includes(s) || legibleAt(t, 'round', SHAPES[s].face / SHAPES.round.face));
  for (const s of own) if (!f.includes(s)) f.push(s);
  const order = Object.keys(SHAPES);
  return f.sort((a, b) => order.indexOf(a) - order.indexOf(b));
}
export const fitsIn = (t: AnyTemplate, s: SurfaceId) => (isAreaTemplate(t) ? fitsOf(t).includes(s) : isButton(s) ? buttonsOf(t).includes(s) : STICKERS.includes(s as (typeof STICKERS)[number]) && asSticker(t, s));

/** Dónde funciona, en corto: «58 · 37 mm y sticker», «Corazón y sticker», «Espalda»… Vacío si va en todas las medidas comunes. */
export function fitsLabel(t: AnyTemplate): string {
  if (isAreaTemplate(t)) return PRODUCTS[t.product].zones[t.zone];
  const f = buttonsOf(t);
  if (AUTO.every((s) => f.includes(s))) return f.includes('heart') ? 'También corazón' : '';
  if (f.length === 1 && f[0] === 'heart') return 'Corazón y sticker';
  const rounds = f.filter((s) => SHAPES[s].round).map((s) => SHAPES[s].mm.replace(' mm', ''));
  const where = [
    ...(rounds.length ? [`${rounds.join(' · ')} mm`] : []),
    ...(f.includes('square') ? ['cuadrado'] : []),
    ...(f.includes('heart') ? ['corazón'] : []),
  ].join(', ');
  return `${where[0].toUpperCase()}${where.slice(1)} y sticker`;
}

/** Diseño nuevo a partir de una plantilla de fábrica o de una guardada. `cut`: ver `build`. */
export function fromTemplate(t: AnyTemplate | Design, shape: SurfaceId, cut?: Cut): Design {
  const made = !('make' in t) ? copyOf(t) : isAreaTemplate(t) ? { ...build(t, shape), shape, base: t.base, ...(t.tech ? { tech: t.tech } : {}), ...(PRODUCTS[t.product].contour ? { edge: edgeFor(t, shape) } : {}) } : fromButton(t, shape, cut);
  made.layers.forEach((l) => (l.id = uid()));
  if ('make' in t) groupDrawing(made.layers);
  return { id: uid(), name: t.name, qty: 1, updated: Date.now(), ...made, ...('ajustes' in t && t.ajustes ? { ajustes: 'make' in t ? { de: t.id, v: completos(t.ajustes) } : structuredClone(t.ajustes) } : {}) };
}
const edgeInks = new Map<Template, Map<Cut, string>>();
/** El color del borde con que sale; se mira una vez por forma. */
function inkFor(t: Template, d: Made & { shape: SurfaceId; cut: Cut }): string {
  const had = edgeInks.get(t) ?? edgeInks.set(t, new Map()).get(t)!;
  return had.get(d.cut) ?? had.set(d.cut, edgeInk(d as unknown as Design & { cut: Cut })).get(d.cut)!;
}
function fromButton(t: Template, shape: SurfaceId, cut?: Cut) {
  if (isButton(shape)) return { ...build(t, shape), shape };
  const d = { ...build(t, shape, cut), shape, cut: cutFor(t, cut) };
  return { ...d, base: inkFor(t, d), edge: scaleEdge(EDGE.def, cutFace({ shape }) / cutFace({ shape: areaIn('sticker') })) };
}

/** Con menos de tres partes, el dibujo no es un dibujo: son piezas sueltas. */
const PARTS = 3;
/** Una ilustración en muchas capas se elige y se mueve entera, como un recurso. Los textos, las fotos y lo que sale de un dato quedan sueltos. */
function groupDrawing(layers: Layer[]) {
  const parts = layers.filter((l) => l.type === 'shape' && l.drawing && !l.group && !l.vivo && !l.locked);
  if (parts.length < PARTS) return;
  // en un imán de rompecabezas, lo que encaja con los vecinos es otro grupo: mover el dibujo no lo desarma
  const union = unionOf(parts), group = uid(), joint = uid();
  for (const l of parts) l.group = union.includes(l) ? joint : group;
}

/** Si `d` es una plantilla tal como salió de fábrica, cuál. Lo que comparte con las piezas de su proyecto (`link`) y cómo está agrupada no cuentan como cambio. */
function untouched(d: Design, list: readonly AnyTemplate[], may: (t: Template) => boolean): Template | undefined {
  const bare = ({ bg: ground, layers }: Pick<Design, 'bg' | 'layers'>) => JSON.stringify([ground, layers.map((l) => ({ ...l, id: '', link: undefined, own: undefined, group: undefined }))]), mine = d.name.split(' · ')[0];
  const t = list.find((x): x is Template => x.name === mine && !isAreaTemplate(x) && fitsIn(x, d.shape) && may(x));
  return t && bare(fromTemplate(t, d.shape, d.cut)) === bare(d) ? t : undefined;
}
/** Si la plantilla de la que salió `d` tiene un diseño propio para `to`, ese diseño.
 *  Con algo cambiado no hay: se pasa el de la persona (`reshape`), para no perder lo suyo. */
export function ownFor(d: Design, to: SurfaceId, list: readonly AnyTemplate[]): Design | undefined {
  if (!isButton(to) || !isButton(d.shape) || d.frame) return;
  const t = untouched(d, list, (x) => Boolean(x.variants?.[to] || x.variants?.[d.shape as ShapeId]) && fitsIn(x, to));
  return t && fromTemplate(t, to);
}
/** Lo mismo al cambiar la forma de un sticker: la plantilla vuelve a acomodar sus textos y su dibujo. */
export function ownCut(d: Design, cut: Cut, list: readonly AnyTemplate[]): Design | undefined {
  const t = d.cut && d.cut !== cut ? untouched(d, list, (x) => cutsOf(x).includes(cut) && cutsOf(x).includes(d.cut!)) : undefined;
  return t && fromTemplate(t, d.shape, cut);
}
const edgeFor = (t: AreaTemplate, on: SurfaceId) => scaleEdge(edgeOf(t), shapeOf(on).side / shapeOf(areaIn(t.product, undefined, t.zone)).side);
/** Lo que se ve de un diseño guardado, sin su identidad. */
const copyOf = ({ bg, layers, shape, frame, base, tech, edge, cut }: Design) =>
  structuredClone({ bg, layers, shape, ...(frame ? { frame } : {}), ...(base ? { base } : {}), ...(tech ? { tech } : {}), ...(edge !== undefined ? { edge } : {}), ...(cut ? { cut } : {}) });

export type { AnyTemplate, AreaTemplate, Template };
