// Superficie = dónde se diseña: una forma de la botonera (`round`, `square`…) o una zona de un producto (`polo:m:frente`).
// El motor (lienzo, pintura, miniaturas) solo conoce la superficie; nadie más arma ni separa estos ids.
//
// Una medida a mano lleva sus números en el id: `polo:m@520:frente@260x310` es el frente de un polo M de 52 cm de pecho,
// con un área de 26 × 31 cm. Así un diseño guardado o compartido se abre igual en cualquier navegador, aunque la medida
// guardada con nombre se haya borrado. `@` y la medida del área se escriben solo si no son las de fábrica.
import { SHAPES, shapeClass, type Shape, type ShapeId } from '../botones/config';
import { PRODUCTS, PRODUCT_IDS, type Product, type ProductId, type Size, type Zone } from './catalogo';
import { inRange, nearestPreset, onOwnSizes, ownSizes, presetOf, round1, scaled, type Medida, type OwnSize } from './medidas';

export type AreaId = `${ProductId}:${string}:${string}`;
export type SurfaceId = ShapeId | AreaId;
export interface Area { id: AreaId; product: Product; size: Size; zoneId: string; zone: Zone }

const cm = (mm: number) => String(Math.round(mm) / 10).replace('.', ',');
export const cmBox = (z: { w: number; h: number }) => `${cm(z.w)} × ${cm(z.h)} cm`;

const shapeFor = ({ product, size, zoneId, zone }: Area): Shape => ({
  label: `${product.label} ${size.label}`, family: 'area', mm: cmBox(zone), size: product.contour ? `Hasta ${cmBox(zone)}, más el borde` : `${product.zones[zoneId]} de ${cmBox(zone)}`,
  side: Math.max(zone.w, zone.h), face: zone.w, tall: zone.h / zone.w, round: false,
});

const areas = new Map<string, Area>();
const shapes = new Map<string, Shape>();
for (const pid of PRODUCT_IDS) for (const size of PRODUCTS[pid].sizes) for (const [zoneId, zone] of Object.entries(size.zones)) {
  const product = PRODUCTS[pid], id = areaId(pid, size.id, zoneId), area = { id, product, size, zoneId, zone };
  areas.set(id, area);
  shapes.set(id, shapeFor(area));
}
/** Las de fábrica no cambian. Las a medida se arman al pedirlas y se olvidan si cambian las guardadas (por su nombre). */
const custom = new Map<string, Area>();
onOwnSizes(() => {
  for (const id of custom.keys()) shapes.delete(id);
  custom.clear();
});

export function areaId(product: ProductId, size: string, zone: string): AreaId { return `${product}:${size}:${zone}`; }
export const isSurface = (id: unknown): id is SurfaceId => typeof id === 'string' && (Object.hasOwn(SHAPES, id) || areas.has(id) || Boolean(parse(id)));
export const areaOf = (id: SurfaceId): Area | undefined => areas.get(id) ?? customArea(id);
export const isButton = (id: SurfaceId): id is ShapeId => Object.hasOwn(SHAPES, id);
/** Solo las de fábrica: las plantillas se miden contra estas. */
export const AREA_IDS = [...areas.keys()] as AreaId[];

/** Medidas de la superficie. Es la única puerta a `SHAPES` para un diseño cualquiera. */
export function shapeOf(id: SurfaceId): Shape {
  let s = isButton(id) ? SHAPES[id] : shapes.get(id);
  if (!s) {
    const a = customArea(id);
    if (a) shapes.set(id, (s = shapeFor(a)));
  }
  if (!s) throw new Error(`superficie desconocida: ${id}`);
  return s;
}
export const surfaceClass = (id: SurfaceId) => (isButton(id) ? shapeClass(id) : areaOf(id)?.product.contour ? 'suelto' : 'zona');
/** Ancho y alto de lo que se ve, en mm. */
export const faceBox = ({ face, tall = 1 }: Shape): [w: number, h: number] => [face, face * tall];
/** Ancho y alto de la pieza entera (en un botón, con lo que se dobla), en mm. */
export const extent = (s: Shape): [w: number, h: number] => (s.family === 'area' ? faceBox(s) : [s.side, s.side]);

/** Cuánto crece un diseño al pasar de una superficie a otra sin salirse. */
export function fitScale(from: SurfaceId, to: SurfaceId) {
  const [W, H] = faceBox(shapeOf(from)), [w, h] = faceBox(shapeOf(to));
  return Math.min(w / W, h / H);
}

/**
 * La zona de otra medida del mismo producto; si esa medida no la tiene, la primera que tenga. `sizeId` puede ser una
 * a medida (`m@520`): la zona sale de la de fábrica, escalada.
 */
export function areaIn(product: ProductId, sizeId?: string, zoneId?: string): AreaId {
  const [from, ref] = (sizeId ?? '').split('@'), p = PRODUCTS[product], size = presetOf(product, from) ?? defaultSize(p);
  const zone = zoneId && size.zones[zoneId] ? zoneId : Object.keys(size.zones)[0];
  return size.id === from && ref ? areaAt(product, size.id, zone, Number(ref)) : areaId(product, size.id, zone);
}
const defaultSize = (p: Product) => p.sizes.find((s) => s.id === p.defaultSize) ?? p.sizes[0];

/* ---------- a medida ---------- */

const N = String.raw`(\d{1,4}(?:\.\d)?)`;
const CUSTOM = new RegExp(String.raw`^([a-z]+):([a-z0-9]+)(?:@${N})?:([a-z]+)(?:@${N}x${N})?$`);
interface Parsed { product: ProductId; base: Size; ref?: number; zoneId: string; box?: [number, number] }

function parse(id: string): Parsed | undefined {
  const m = CUSTOM.exec(id);
  if (!m || (!m[3] && !m[5])) return;
  const product = m[1] as ProductId, base = PRODUCT_IDS.includes(product) ? presetOf(product, m[2]) : undefined;
  if (!base || !Object.hasOwn(base.zones, m[4])) return;
  const ref = m[3] ? Number(m[3]) : undefined, box = m[5] ? [Number(m[5]), Number(m[6])] as [number, number] : undefined;
  if ((ref !== undefined && (!PRODUCTS[product].measure || !inRange(ref))) || (box && !box.every(inRange))) return;
  // la forma corta de la misma medida es la que vale: así dos diseños iguales tienen la misma superficie
  if (areaAt(product, base.id, m[4], ref, box) !== id) return;
  return { product, base, ref, zoneId: m[4], box };
}

/** Una zona puesta a mano: centrada donde estaba, o colgada de su borde de arriba. */
const resize = (z: Zone, w: number, h: number): Zone => ({ ...z, w, h, y: z.top ? z.y - z.h / 2 + h / 2 : z.y });

function customArea(id: string): Area | undefined {
  const got = custom.get(id);
  if (got) return got;
  const p = parse(id);
  if (!p) return;
  const product = PRODUCTS[p.product], ref = p.ref ?? p.base.ref.main, sized = scaled(p.base, ref);
  const zones = p.box ? { ...sized.zones, [p.zoneId]: resize(sized.zones[p.zoneId], ...p.box) } : sized.zones;
  const own = ownSizes(p.product).find((o) => o.from === p.base.id && o.ref === round1(ref) && same(o.zones[p.zoneId], zones[p.zoneId]));
  const label = own?.name ?? (product.contour ? cutLabel(zones[p.zoneId]) : 'A medida');
  const size: Size = { ...sized, id: id.split(':')[1], label, zones, from: p.base.id, ...(own ? { own: own.id } : {}) };
  const area: Area = { id: id as AreaId, product, size, zoneId: p.zoneId, zone: zones[p.zoneId] };
  custom.set(id, area);
  return area;
}
const same = (a: [number, number] | undefined, z: Zone) => Boolean(a) && a![0] === round1(z.w) && a![1] === round1(z.h);
/** Un sticker se nombra por lo que mide: «7 cm», «8 × 5 cm». */
const cutLabel = (z: Zone) => (z.w === z.h ? `${cm(z.w)} cm` : cmBox(z));

const num = (n: number) => String(round1(n));
/** El id de una zona a medida, en su forma más corta: igual a la de fábrica, es la de fábrica. */
export function areaAt(product: ProductId, from: string, zoneId: string, ref?: number, box?: [number, number]): AreaId {
  const base = presetOf(product, from)!, r = PRODUCTS[product].measure && ref !== undefined ? round1(ref) : base.ref.main;
  const def = scaled(base, r).zones[zoneId], size = r === base.ref.main ? base.id : `${base.id}@${num(r)}`;
  const zone = box && (round1(box[0]) !== round1(def.w) || round1(box[1]) !== round1(def.h)) ? `${zoneId}@${num(box[0])}x${num(box[1])}` : zoneId;
  return areaId(product, size, zone);
}

/** Una medida (guardada o a medio escribir) en una de sus zonas: la que se está diseñando, si la tiene. */
export const areaOfMedida = (m: Medida, zoneId?: string): AreaId => {
  const z = zoneId && m.zones[zoneId] ? zoneId : Object.keys(m.zones)[0];
  return areaAt(m.product, m.from, z, m.ref, m.zones[z]);
};
export const ownArea = (o: OwnSize, zoneId?: string) => areaOfMedida(o, zoneId);

/** Otra zona de la misma medida: en una guardada, con el área que se le puso a esa zona. */
export function zoneIn({ product, size }: Area, zoneId: string): AreaId {
  const own = size.own && ownSizes(product.id).find((o) => o.id === size.own);
  return own ? ownArea(own, zoneId) : areaIn(product.id, size.id, zoneId);
}

/** ¿De qué medida de fábrica sale? (La misma, si es de fábrica.) */
export const presetIdOf = (a: Area) => a.size.from ?? a.size.id;
/** ¿Es a medida (cambiada a mano o guardada con nombre)? */
export const isCustom = (a: Area) => Boolean(a.size.from);

/** Toda la medida de una zona: la de su producto y el área de cada zona. Para empezar a cambiarla. */
export function medidaIn(a: Area): Medida {
  const own = a.size.own && ownSizes(a.product.id).find((o) => o.id === a.size.own);
  if (own) return { product: own.product, from: own.from, ref: own.ref, zones: { ...own.zones } };
  return { product: a.product.id, from: presetIdOf(a), ref: round1(a.size.ref.main), zones: Object.fromEntries(Object.entries(a.size.zones).map(([id, z]) => [id, [round1(z.w), round1(z.h)]])) };
}

/**
 * Una superficie que ya no existe (una medida de fábrica que se quitó, o números que esta versión no acepta), llevada a la
 * más cercana del mismo producto: se conserva la zona y, si se puede, el área. Un producto desconocido no tiene cercana.
 */
export function nearestSurface(raw: unknown): SurfaceId | undefined {
  if (typeof raw !== 'string') return;
  if (isSurface(raw)) return raw;
  const m = /^([a-z]+):([a-z0-9]*)(?:@([\d.]+))?:([a-z]*)(?:@([\d.]+)x([\d.]+))?/.exec(raw);
  const product = m?.[1] as ProductId;
  if (!m || !PRODUCT_IDS.includes(product)) return;
  const ref = m[3] ? Number(m[3]) : undefined, box = m[5] ? [Number(m[5]), Number(m[6])] as [number, number] : undefined;
  const base = presetOf(product, m[2]) ?? nearestPreset(product, inRange(ref) ? ref : undefined, box?.every(inRange) ? box : undefined);
  const zoneId = Object.hasOwn(base.zones, m[4]) ? m[4] : Object.keys(base.zones)[0];
  const keep = PRODUCTS[product].measure && inRange(ref) ? ref : undefined;
  return areaAt(product, base.id, zoneId, keep, zoneId === m[4] && box?.every(inRange) ? box : undefined);
}
