// Herramientas para escribir plantillas. Todo en mm, origen en el centro de la pieza.
// F = cara visible (50 cuadrado / 58 círculo), side = corte (60 / 69). Lo que pase de la cara se dobla hacia atrás.
import { SHAPES, print, type ShapeId } from '../config';
import type { Ajustes } from '../../proyectos/ajustes';
import type { Via } from '../../proyectos/vias';
import type { ProductId, TechId } from '../../productos/catalogo';
import type { Occasion } from '../../proyectos/ocasiones';
import { assetOf, assetRef } from '../assets';
import {
  CURVE_K, frameInk, frameWidth, frameWindow, newFrame, newImage, newShape, newText,
  type Background, type FigureId, type Frame, type FrameId, type ImageLayer, type Layer, type ShapeLayer, type TextLayer,
} from '../model';

export { letra, qr, ruta } from '../vivos/plantilla';

/** Lo que arma una plantilla: fondo, capas y marco, en mm de la forma que recibe. */
export type Made = { bg: Background; layers: Layer[]; frame?: Frame };
export type Maker = (shape: ShapeId) => Made;

/**
 * Una plantilla por archivo. `make` recibe el tamaño de referencia de la familia (cuadrado, circular de 58 o corazón)
 * y el motor la escala a los tamaños chicos (37 y 25). Tres clases:
 * - adaptable: sin `fits`; sale en cuadrado y 58, y en 37/25 si la letra escalada se sigue leyendo;
 * - de una medida: `fits` con esa sola forma (p. ej. `['round']`);
 * - exclusiva: `fits` con formas que el resto no usa (`['heart']`, `['round25', 'round37']`).
 * `variants` = un diseño propio para un tamaño (recibe ese tamaño exacto), en vez de escalar el de referencia.
 */
export interface Template {
  id: string;
  /** Orden dentro de su carpeta (el panel las muestra por carpeta y por este número). */
  order?: number;
  fits?: ShapeId[];
  variants?: Partial<Record<ShapeId, Maker>>;
  /** En un imán de ruta, los otros recorridos de la carretera; `make` es el de lado a lado. */
  vias?: Partial<Record<Via, Maker>>;
  /** Una sola plantilla con opciones (paisaje, clima, camino…): `make` es la de siempre. Lo elegido queda en `Design.ajustes`. */
  ajustes?: Ajustes;
  /** Ya es una opción de otra plantilla (su `id`): no sale suelta en el catálogo, pero sigue en su colección y en lo guardado. */
  dentro?: string;
  name: string;
  /** Para agrupar en el panel: andino, retro, tipográfico, foto, gráfico, divertido, minimal… */
  style: string;
  /** Ocasión para filtrar en el panel: Navidad, Año Nuevo, San Valentín, Cumpleaños, Día del Cusco… (opcional) */
  occasion?: string;
  /** Otras ocasiones donde también se muestra (ver `ocasiones.ts`); la principal sigue siendo `occasion`. */
  also?: readonly Occasion[];
  make: Maker;
}

/** El área de un producto, en mm: el origen está en el centro, así que va de -w/2 a w/2 y de -h/2 a h/2. */
export interface Board { w: number; h: number }
/**
 * Plantilla para un producto (polo, gorro, tomatodo, auto). `make` recibe el área de la medida de referencia (la primera
 * del catálogo; en polo, la M) y el motor la escala a las demás. Sin `bg`, se ve el color del producto.
 */
export interface AreaTemplate {
  id: string;
  order?: number;
  name: string;
  style: string;
  occasion?: Occasion;
  /** Otras ocasiones donde también se muestra (ver `ocasiones.ts`). */
  also?: readonly Occasion[];
  product: ProductId;
  zone: string;
  /** La medida para la que se dibujó (y donde se abre), si no es la de referencia del producto. */
  size?: string;
  /** Color del producto con que se pensó (uno del catálogo). */
  base: string;
  /** Borde del sticker (mm), si no es el de siempre. */
  edge?: number;
  /** Si no es la técnica de siempre del producto (p. ej. `impreso` para un polo con foto). */
  tech?: TechId;
  make: (board: Board) => { bg?: Background; layers: Layer[] };
}
export type AnyTemplate = Template | AreaTemplate;

/** Medidas útiles de la forma: F cara, side corte, R radio de la cara, safe margen interior, round. */
export const dims = (s: ShapeId) => {
  const { face, side, round } = SHAPES[s];
  return { F: face, side, R: face / 2, safe: print.safe, round };
};

export const bg = (b: Partial<Background>): Background => ({ kind: 'solid', a: '#ffffff', b: '#000000', angle: 90, pattern: 'rombos', tile: 8, ...b });

export const text = (t: string, o: Partial<TextLayer> = {}): TextLayer => ({ ...newText(t), name: t.split('\n')[0], ...o });

/**
 * Texto curvado que sigue el borde de la cara (arriba o abajo).
 * `inset` = mm hacia adentro desde el borde de la cara hasta el centro de las letras (por defecto margen + media letra).
 */
export const arc = (s: ShapeId, t: string, where: 'top' | 'bottom', o: Partial<TextLayer> & { inset?: number } = {}) => {
  const { inset, ...rest } = o;
  const size = rest.size ?? 5;
  const R = dims(s).R - (inset ?? print.safe + size * 0.6);
  const up = where === 'top';
  return text(t, { size, ...rest, curve: (up ? 1 : -1) * (CURVE_K / R), x: 0, y: up ? -R : R });
};

export const shape = (f: FigureId, w: number, o: Partial<ShapeLayer> = {}): ShapeLayer => ({ ...newShape(f, w), ...o });

/**
 * Dibujo propio: trazo SVG `d` en una caja de `box` mm **centrada en el origen** (de -w/2 a w/2). Sale relleno con `fill`;
 * con `stroke` y `filled: false`, solo línea. `holes: true` cala lo de adentro (regla par-impar).
 */
export const drawing = (d: string, box: [number, number], o: Partial<ShapeLayer> & { holes?: boolean } = {}): ShapeLayer => {
  const { holes, ...rest } = o;
  return { ...newShape('rect', box[0]), name: 'Dibujo', w: box[0], h: box[1], drawing: { d, box, ...(holes ? { holes } : {}) }, ...rest };
};

/** Aro: figura sin relleno, solo borde. */
export const ring = (f: FigureId, w: number, stroke: number, color: string, o: Partial<ShapeLayer> = {}): ShapeLayer =>
  shape(f, w, { filled: false, stroke, strokeColor: color, name: 'Aro', ...o });

/**
 * Insignia clásica: una banda (aro relleno) junto al borde con texto arriba y abajo, centrado en la banda.
 * Devuelve [banda, textoArriba, textoAbajo]. `inset` = mm desde el borde de la cara hasta el borde exterior de la banda.
 * En el cuadrado la banda sigue siendo redonda: combínala con algo en las esquinas.
 */
export const band = (
  s: ShapeId,
  top: string,
  bottom: string,
  o: { inset?: number; size?: number; color?: string; ink?: string; font?: string; spacing?: number; weight?: number } = {},
): Layer[] => {
  const { R } = dims(s);
  const size = o.size ?? 4;
  const width = size + 2 * 1.4;
  const outer = R - (o.inset ?? 2);
  const mid = outer - width / 2;
  const style: Partial<TextLayer> = { size, color: o.ink ?? '#ffffff', font: o.font ?? 'Archivo Black', spacing: o.spacing ?? 0.4, weight: o.weight ?? 400 };
  return [
    ring('circle', mid * 2, width, o.color ?? '#18211d', { name: 'Banda' }),
    { ...text(top, style), curve: CURVE_K / mid, y: -mid },
    { ...text(bottom, style), curve: -CURVE_K / mid, y: mid },
  ];
};

/** Hueco para foto: la persona la pone después. `frame` = tamaño del recorte (con mask) o ancho de la foto. */
export const photo = (size: number, o: Partial<ImageLayer> = {}): ImageLayer => {
  const l = newImage('', size, 1);
  return Object.assign(l, { w: size, name: 'Foto', ...o });
};

/**
 * Elemento de la biblioteca (emoji, sticker, bandera, ilustración) como capa de imagen.
 * `file` = ruta en /botones/assets (`'emoji/llama.svg'`) o id del asset (`'llama'`); `size` = lado largo en mm.
 * `o.tint` tiñe los assets de una tinta (`recolor`); el resto de `o` (x, y, rot, opacity, flip…) se copia tal cual.
 */
export const asset = (file: string, size: number, o: Partial<ImageLayer> = {}): ImageLayer => {
  const a = assetOf(file);
  if (!a) throw new Error(`asset desconocido: ${file}`);
  const aspect = a.w / a.h;
  const l = newImage(assetRef(a), size, aspect);
  return Object.assign(l, { w: aspect >= 1 ? size : size * aspect, name: a.label }, o);
};

/** Marco del catálogo (`FRAMES`) con sus valores por defecto; `o` cambia ancho, colores o el tramo liso (`gap`). */
export const frame = (id: FrameId, o: Partial<Omit<Frame, 'id'>> = {}): Frame => newFrame(id, o);

/**
 * Ventana del marco: donde se ve el contenido. x, y = centro (la polaroid la sube); w, h = tamaño;
 * r = medio lado o radio útil. Sin marco, la cara entera. Deja `safe` mm más adentro para textos y caras.
 */
export const inside = (s: ShapeId, fr?: Frame) => frameWindow(s, fr);

/**
 * Texto sobre la banda del marco, arriba o abajo, centrado en el ancho de la banda: en arco en el círculo,
 * recto en el cuadrado. Úsalo con `gap` para que no lo pisen los motivos. Los textos anclados sobre la banda
 * se pintan encima del marco. Tamaño por defecto: el que cabe con 1,2 mm de aire a cada lado.
 */
export const onBand = (s: ShapeId, fr: Frame, t: string, where: 'top' | 'bottom', o: Partial<TextLayer> = {}): TextLayer => {
  const { R, round } = dims(s);
  const w = frameWidth(s, fr);
  const mid = R - w / 2, up = where === 'top';
  const size = o.size ?? Math.max(3.5, (w - 2.4) / 0.72);
  return text(t, { font: 'Archivo Black', spacing: 0.4, color: frameInk(fr), size, ...o, x: 0, y: up ? -mid : mid, curve: round ? (up ? 1 : -1) * (CURVE_K / mid) : 0 });
};
