// Superficie = dónde se diseña: una forma de la botonera (`round`, `square`…) o una zona de un producto (`polo:m:frente`).
// El motor (lienzo, pintura, miniaturas) solo conoce la superficie; nadie más arma ni separa estos ids.
import { SHAPES, shapeClass, type Shape, type ShapeId } from '../botones/config';
import { PRODUCTS, PRODUCT_IDS, type Product, type ProductId, type Size, type Zone } from './catalogo';

export type AreaId = `${ProductId}:${string}:${string}`;
export type SurfaceId = ShapeId | AreaId;
export interface Area { id: AreaId; product: Product; size: Size; zoneId: string; zone: Zone }

const cm = (mm: number) => String(Math.round(mm) / 10).replace('.', ',');
export const cmBox = (z: { w: number; h: number }) => `${cm(z.w)} × ${cm(z.h)} cm`;

const areas = new Map<string, Area>();
const shapes = new Map<string, Shape>();
for (const pid of PRODUCT_IDS) for (const size of PRODUCTS[pid].sizes) for (const [zoneId, zone] of Object.entries(size.zones)) {
  const product = PRODUCTS[pid], id = areaId(pid, size.id, zoneId);
  areas.set(id, { id, product, size, zoneId, zone });
  shapes.set(id, {
    label: `${product.label} ${size.label}`, family: 'area', mm: cmBox(zone), size: `${product.zones[zoneId]} de ${cmBox(zone)}`,
    side: Math.max(zone.w, zone.h), face: zone.w, tall: zone.h / zone.w, round: false,
  });
}

export function areaId(product: ProductId, size: string, zone: string): AreaId { return `${product}:${size}:${zone}`; }
export const isSurface = (id: unknown): id is SurfaceId => typeof id === 'string' && (Object.hasOwn(SHAPES, id) || areas.has(id));
export const areaOf = (id: SurfaceId): Area | undefined => areas.get(id);
export const isButton = (id: SurfaceId): id is ShapeId => Object.hasOwn(SHAPES, id);
export const AREA_IDS = [...areas.keys()] as AreaId[];

/** Medidas de la superficie. Es la única puerta a `SHAPES` para un diseño cualquiera. */
export function shapeOf(id: SurfaceId): Shape {
  const s = isButton(id) ? SHAPES[id] : shapes.get(id);
  if (!s) throw new Error(`superficie desconocida: ${id}`);
  return s;
}
export const surfaceClass = (id: SurfaceId) => (isButton(id) ? shapeClass(id) : 'zona');
/** Alto y ancho de la pieza entera, en mm. */
export const extent = (s: Shape): [w: number, h: number] => (s.family === 'area' ? [s.face, s.face * (s.tall ?? 1)] : [s.side, s.side]);

/** Cuánto crece un diseño al pasar de una superficie a otra sin salirse. */
export function fitScale(from: SurfaceId, to: SurfaceId) {
  const a = shapeOf(from), b = shapeOf(to);
  return Math.min(b.face / a.face, (b.face * (b.tall ?? 1)) / (a.face * (a.tall ?? 1)));
}

/** La zona de otra medida del mismo producto; si esa medida no la tiene, la primera que tenga. */
export function areaIn(product: ProductId, sizeId?: string, zoneId?: string): AreaId {
  const p = PRODUCTS[product], size = p.sizes.find((s) => s.id === sizeId) ?? defaultSize(p);
  return areaId(product, size.id, zoneId && size.zones[zoneId] ? zoneId : Object.keys(size.zones)[0]);
}
const DEFAULT_SIZE: Partial<Record<ProductId, string>> = { polo: 'm' };
const defaultSize = (p: Product) => p.sizes.find((s) => s.id === DEFAULT_SIZE[p.id]) ?? p.sizes[0];
