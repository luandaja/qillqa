// Motor de plantillas (sin Vite, para que lo usen también los tests y las herramientas): escala, compatibilidad y etiquetas.
import { SHAPES, refOf, type ShapeId } from '../config';
import { scaleLayer } from '../group';
import { SCRIPT_FONTS, edgeOf, scaleEdge, uid, type Design, type Layer } from '../model';
import { bg, type AnyTemplate, type AreaTemplate, type Made, type Template } from './kit';
import { AREA_IDS, areaIn, areaOf, fitScale, shapeOf, type SurfaceId } from '../../productos/superficies';
import { PRODUCTS } from '../../productos/catalogo';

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

/** El diseño de `t` para la superficie `s`: su variante, o el de referencia escalado. */
export const build = (t: AnyTemplate, s: SurfaceId): Made => (isAreaTemplate(t) ? buildArea(t, s) : buildButton(t, s as ShapeId));

function buildButton(t: Template, s: ShapeId): Made {
  const own = t.variants?.[s];
  if (own) return own(s);
  const ref = refOf(s);
  return scaleMade(t.make(ref), SHAPES[s].face / SHAPES[ref].face);
}
function buildArea(t: AreaTemplate, s: SurfaceId): Made {
  const ref = areaIn(t.product, undefined, t.zone), { face, tall = 1 } = shapeOf(ref);
  const made = t.make({ w: face, h: face * tall });
  return scaleMade({ layers: made.layers, bg: made.bg ?? bg({ kind: 'none' }) }, fitScale(ref, s));
}

/** Las manuscritas necesitan más cuerpo para leerse. */
export const MIN_SCRIPT = 3.2;
/** Hueco de foto más chico donde aún se reconoce una cara, en mm. */
export const MIN_PHOTO = 12;

/** ¿Se sigue leyendo? Letra (más para las manuscritas) y huecos de foto con un mínimo de tamaño. */
export function legible(m: Made) {
  return m.layers.every((l) => {
    if (l.hidden) return true;
    if (l.type === 'text') return !l.text.trim() || l.size >= (SCRIPT_FONTS.has(l.font) ? MIN_SCRIPT : MIN_TEXT);
    if (l.type === 'image' && !l.photo) return Math.min(l.mask.shape !== 'none' ? Math.min(l.mask.size, l.mask.h ?? l.mask.size) : l.w) >= MIN_PHOTO;
    return true;
  });
}

const fitsCache = new Map<AnyTemplate, SurfaceId[]>();
/** Superficies donde funciona `t`, en el orden del catálogo. */
export function fitsOf(t: Template): ShapeId[];
export function fitsOf(t: AnyTemplate): SurfaceId[];
export function fitsOf(t: AnyTemplate): SurfaceId[] {
  let f = fitsCache.get(t);
  if (!f) fitsCache.set(t, (f = isAreaTemplate(t) ? areasFor(t) : shapesFor(t)));
  return f;
}
const areasFor = (t: AreaTemplate) => AREA_IDS.filter((id) => { const a = areaOf(id)!; return a.product.id === t.product && a.zoneId === t.zone; });
function shapesFor(t: Template): ShapeId[] {
  const own = Object.keys(t.variants ?? {}) as ShapeId[];
  const f = t.fits ? [...t.fits] : AUTO.filter((s) => s === 'square' || s === 'round' || own.includes(s) || legible(build(t, s)));
  for (const s of own) if (!f.includes(s)) f.push(s);
  const order = Object.keys(SHAPES);
  return f.sort((a, b) => order.indexOf(a) - order.indexOf(b));
}
export const fitsIn = (t: AnyTemplate, s: SurfaceId) => fitsOf(t).includes(s);

/** Dónde funciona, en corto: «58 · 37 mm», «Solo corazón», «Espalda»… Vacío si va en todas las medidas comunes. */
export function fitsLabel(t: AnyTemplate): string {
  if (isAreaTemplate(t)) return PRODUCTS[t.product].zones[t.zone];
  const f = fitsOf(t);
  if (AUTO.every((s) => f.includes(s))) return f.includes('heart') ? 'También corazón' : '';
  if (f.length === 1 && f[0] === 'heart') return 'Solo corazón';
  const rounds = f.filter((s) => SHAPES[s].round).map((s) => SHAPES[s].mm.replace(' mm', ''));
  return [
    ...(rounds.length ? [`${rounds.join(' · ')} mm`] : []),
    ...(f.includes('square') ? ['cuadrado'] : []),
    ...(f.includes('heart') ? ['corazón'] : []),
  ].join(' · ');
}

/** Diseño nuevo a partir de una plantilla de fábrica o de una guardada. */
export function fromTemplate(t: AnyTemplate | Design, shape: SurfaceId): Design {
  const made = 'make' in t ? { ...build(t, shape), shape, ...(isAreaTemplate(t) ? { base: t.base, ...(t.tech ? { tech: t.tech } : {}), ...(isAreaTemplate(t) && PRODUCTS[t.product].contour ? { edge: edgeFor(t, shape) } : {}) } : {}) } : copyOf(t);
  made.layers.forEach((l) => (l.id = uid()));
  return { id: uid(), name: t.name, qty: 1, updated: Date.now(), ...made };
}
/** Si `d` es una plantilla tal como salió de fábrica y esa plantilla tiene un diseño propio para `to`, ese diseño.
 *  Lo que comparte con las piezas de su proyecto (`link`) no cuenta como cambio. Con algo cambiado no hay: se pasa el de la persona (`reshape`), para no perder lo suyo. */
export function ownFor(d: Design, to: SurfaceId, list: readonly AnyTemplate[]): Design | undefined {
  const bare = ({ bg: ground, layers }: Pick<Design, 'bg' | 'layers'>) => JSON.stringify([ground, layers.map((l) => ({ ...l, id: '', link: undefined, own: undefined }))]), mine = d.name.split(' · ')[0];
  const t = list.find((x) => x.name === mine && !isAreaTemplate(x) && (x.variants?.[to as ShapeId] || x.variants?.[d.shape as ShapeId]) && fitsIn(x, to) && fitsIn(x, d.shape));
  return t && !d.frame && bare(fromTemplate(t, d.shape)) === bare(d) ? fromTemplate(t, to) : undefined;
}
const edgeFor = (t: AreaTemplate, on: SurfaceId) => scaleEdge(edgeOf(t), shapeOf(on).side / shapeOf(areaIn(t.product, undefined, t.zone)).side);
/** Lo que se ve de un diseño guardado, sin su identidad. */
const copyOf = ({ bg, layers, shape, frame, base, tech, edge }: Design) =>
  structuredClone({ bg, layers, shape, ...(frame ? { frame } : {}), ...(base ? { base } : {}), ...(tech ? { tech } : {}), ...(edge !== undefined ? { edge } : {}) });

export type { AnyTemplate, AreaTemplate, Template };
