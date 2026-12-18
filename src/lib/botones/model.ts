// Un botón: fondo + capas (imágenes, textos y formas). Todo en mm, con el origen en el centro de la pieza.
import { alCentro } from './alinear';
import { FAMILY_REF, SHAPES, print, shapePath, type ShapeId } from './config';
import { areaIn, areaOf, faceBox, isSurface, nearestSurface, shapeOf, type SurfaceId } from '../productos/superficies';
import type { TechId } from '../productos/catalogo';
import type { CartaOpts } from '../cartas/armado';
import { luma, mix } from './color';
import { filterPixels } from './filters';
import { FRAMES, frameWindow, paintFrame, type Frame } from './frames';
import { esRecorte, muestraDe } from './muestras';
import type { Vivo } from './vivos/tipos';
import { tintaDe, type OpCapa } from '../plumon/capa';
import { CURVE_K as CURVA, anchosDe, ajustado, fuenteDe, trazosDeTexto } from '../plumon/texto';
import type { Plumon } from '../plumon/tipos';
import type { IdPlumon } from '../plumon/tipos';

export {
  FRAMES, FRAME_GAPS, FRAME_GAP, FRAME_WIDTH, FRAME_FIXED, FRAME_DENS, FRAME_GAP_SIZE, newFrame, frameWindow, frameWidth, frameInk, paintFrame,
  type Frame, type FrameId, type FrameGap, type FrameWindow,
} from './frames';

export const FONTS = [
  { family: 'Bricolage Grotesque Variable', label: 'Bricolage', weights: [400, 700, 800], pkg: '@fontsource-variable/bricolage-grotesque' },
  { family: 'Anton', label: 'Anton', weights: [400], pkg: '@fontsource/anton' },
  { family: 'Archivo Black', label: 'Archivo Black', weights: [400], pkg: '@fontsource/archivo-black' },
  { family: 'Rubik Mono One', label: 'Rubik Mono', weights: [400], pkg: '@fontsource/rubik-mono-one' },
  { family: 'Fraunces Variable', label: 'Fraunces', weights: [400, 700, 900], pkg: '@fontsource-variable/fraunces' },
  { family: 'DM Serif Display', label: 'DM Serif', weights: [400], pkg: '@fontsource/dm-serif-display' },
  { family: 'Pacifico', label: 'Pacifico', weights: [400], pkg: '@fontsource/pacifico' },
  { family: 'Caveat Variable', label: 'Caveat', weights: [400, 700], pkg: '@fontsource-variable/caveat' },
  { family: 'JetBrains Mono', label: 'JetBrains Mono', weights: [400, 700], pkg: '@fontsource/jetbrains-mono' },
  // display y de otros ánimos
  { family: 'Bebas Neue', label: 'Bebas Neue', weights: [400], pkg: '@fontsource/bebas-neue' },
  { family: 'Space Grotesk Variable', label: 'Space Grotesk', weights: [400, 700], pkg: '@fontsource-variable/space-grotesk' },
  { family: 'Fredoka Variable', label: 'Fredoka', weights: [400, 700], pkg: '@fontsource-variable/fredoka' },
  { family: 'Titan One', label: 'Titan One', weights: [400], pkg: '@fontsource/titan-one' },
  { family: 'Bungee', label: 'Bungee', weights: [400], pkg: '@fontsource/bungee' },
  { family: 'Bungee Inline', label: 'Bungee Inline', weights: [400], pkg: '@fontsource/bungee-inline' },
  { family: 'Alfa Slab One', label: 'Alfa Slab', weights: [400], pkg: '@fontsource/alfa-slab-one' },
  { family: 'Abril Fatface', label: 'Abril Fatface', weights: [400], pkg: '@fontsource/abril-fatface' },
  { family: 'Instrument Serif', label: 'Instrument Serif', weights: [400], pkg: '@fontsource/instrument-serif' },
  { family: 'Shrikhand', label: 'Shrikhand', weights: [400], pkg: '@fontsource/shrikhand' },
  { family: 'Permanent Marker', label: 'Marcador', weights: [400], pkg: '@fontsource/permanent-marker' },
  { family: 'Special Elite', label: 'Máquina de escribir', weights: [400], pkg: '@fontsource/special-elite' },
  { family: 'Monoton', label: 'Monoton (neón)', weights: [400], pkg: '@fontsource/monoton' },
  { family: 'Press Start 2P', label: 'Pixel', weights: [400], pkg: '@fontsource/press-start-2p' },
] as const;

/** Manuscritas: a igual cuerpo, letra más chica y fina. */
export const SCRIPT_FONTS = new Set<string>(['Pacifico', 'Caveat Variable', 'Permanent Marker', 'Shrikhand']);

export const PATTERNS = {
  rombos: 'Rombos', grada: 'Grada', zigzag: 'Zigzag', chakana: 'Chakana', rayas: 'Rayas',
  tocapu: 'Tocapu', kene: 'Kené', lunares: 'Lunares', cuadros: 'Cuadros', diagonal: 'Diagonales',
  rayos: 'Rayos de sol', ondas: 'Ondas', semitono: 'Semitono', semitono_centro: 'Semitono al centro',
  estrellas: 'Estrellas', confeti: 'Confeti', flores: 'Flores', cuadricula: 'Cuadrícula', escamas: 'Escamas',
  escoces: 'Escocés',
} as const;
export type PatternId = keyof typeof PATTERNS;
/** Motivos que usan el tercer color (`bg.c`). */
export const PATTERNS_C: readonly PatternId[] = ['tocapu', 'estrellas', 'confeti', 'flores', 'escoces'];

export const MASKS = { none: 'Sin forma', circle: 'Círculo', rounded: 'Redondeado', arch: 'Arco', star: 'Estrella', heart: 'Corazón', rect: 'Rectángulo' } as const;
export type MaskId = keyof typeof MASKS;

export const MODES = {
  color: 'Color', bn: 'Blanco y negro', sepia: 'Sepia', vintage: 'Vintage', duo: 'Duotono', tri: 'Tritono',
  stencil: 'Esténcil', halftone: 'Semitono', poster: 'Posterizar', palette: 'Paleta del botón',
} as const;
export type ModeId = keyof typeof MODES;

/**
 * `mid`: tono medio del tritono; `cut`: umbral del esténcil (0–100); `dots`: puntos a lo ancho del semitono;
 * `inks`: colores del modo «paleta» (los del botón, de oscuro a claro, tomados al elegirlo).
 */
export interface Filter { bright: number; contrast: number; sat: number; mode: ModeId; dark: string; light: string; levels: number; mid?: string; cut?: number; dots?: number; inks?: string[] }
/** Recorte de la foto: `size` = ancho; `h` = alto (solo rectángulo); `x`,`y` = centro del recorte (por defecto el centro de la pieza); `rot` = giro en grados (al girar un grupo). */
export interface Mask { shape: MaskId; size: number; stroke: number; color: string; x?: number; y?: number; h?: number; rot?: number }

/** `group`: las capas con el mismo valor se eligen, mueven y escalan juntas. */
interface Base { id: string; x: number; y: number; rot: number; hidden: boolean; name: string; opacity: number; locked?: boolean; group?: string;
  /** En un proyecto: la misma capa en sus otras piezas. Con `own`, cada pieza tiene la suya; sin él, es del máster (`proyectos/maestro`). */
  link?: string; own?: boolean;
  /** Sale de un dato (una ruta, un QR) y se pone al día sola (`vivos/`). Lo que se ve sigue siendo su `drawing` o su `text`. */
  vivo?: Vivo;
  /** En un texto: cómo lo llaman los datos vivos que lo usan (`{nombre}`). */
  dato?: string;
  /** En la carta y la lámina: si la Cricut la corta o la dibuja con plumón, y con cuál. Sin esto, lo de siempre del producto (`plumon/capa`). */
  op?: OpCapa; plumon?: IdPlumon }
/**
 * Foto o elemento de la biblioteca. `photo` = id de la foto guardada, `asset:<file>` para un asset de /botones/assets
 * o '' para un hueco. `tint` tiñe todo el dibujo de un color (solo assets de una tinta, `recolor`).
 */
export interface ImageLayer extends Base {
  type: 'image'; photo: string; w: number; flip: boolean; filter: Filter; mask: Mask; tint?: string;
  /** Con `tint`: relleno no liso (degradado, tejido o foto) en vez del color parejo; `grain` = textura (0–1). */
  surface?: Surface; grain?: number;
  /** Ilustración (línea + acento): colores y rellenos propios. Sin esto se ve como viene. */
  illo?: Illo;
  /** Una foto partida entre dos piezas: dónde queda el centro de esta pieza, en mm, dentro del conjunto. Las partes se mueven juntas. */
  part?: [x: number, y: number];
  /** Con qué foto de muestra se ve mientras está vacío: `pareja@500,380,560,350` (`muestras.ts`). Con la foto puesta no se usa. */
  muestra?: string;
}

/** Relleno de una parte de una ilustración: nada, liso, degradado, tejido o una foto. Usa los campos de Background. */
export interface Fill {
  kind: 'none' | 'solid' | 'gradient' | 'pattern' | 'photo';
  a: string; b: string; angle: number; pattern: PatternId; tile: number; c?: string;
  /** Id de una foto de «Fotos» (kind = 'photo'). */
  photo?: string;
}
/** Ilustración por partes: la línea, el acento (lo que venía en color) y el cuerpo (todo lo encerrado por la silueta). */
export interface Illo { line?: string; accent?: Partial<Fill>; body?: Partial<Fill> }
export const ILLO_DEFAULT = { line: '#000000', accent: '#ff5678' } as const;
export const fillOf = (f: Partial<Fill> | undefined, fallback: Fill['kind'], color: string): Fill => ({
  kind: fallback, a: color, b: '#f4cc2e', angle: 135, pattern: 'lunares', tile: 6, ...f,
});
/**
 * Relleno de un elemento teñido o de una figura que no es un color parejo. El primer color (`a`) es siempre
 * el de la capa (`tint` o `fill`), así una paleta lo cambia igual que antes.
 */
export type Surface = Partial<Omit<Fill, 'a' | 'kind'>> & { kind: 'gradient' | 'pattern' | 'photo' };
export const surfaceFill = (s: Surface, a: string): Fill => fillOf({ ...s, a }, s.kind, a);
export interface TextLayer extends Base {
  type: 'text'; text: string; font: string; weight: number; size: number; color: string;
  spacing: number; curve: number; outline: number; outlineColor: string; shadow: number; shadowColor: string;
  /** Sombra desplazada en mm (si alguno existe, reemplaza a la sombra clásica). Con shadowBlur 0 queda nítida, como de imprenta. */
  shadowX?: number; shadowY?: number; shadowBlur?: number;
  /** Con `curve`: el arco llega solo a un cuarto de vuelta y el texto sigue derecho por los dos lados, como quien dobla una esquina.
   *  El número corre el texto por ese camino, en mm (0 = centrado en la esquina). */
  corner?: number;
  /** Ancho máximo en mm: si el texto no cabe, la letra se achica sola (un nombre largo no se sale del área). */
  maxW?: number;
  /** Los renglones se alinean a ese lado y `x` es ese borde: al escribir más, el margen no se mueve. Sin él, centrado. Con `curve` no aplica. */
  align?: Align;
  /** Letra en degradado vertical, como el de las figuras: de `color` (arriba) a `fill2` (abajo). En curva, cada letra lo lleva derecho. */
  gradient?: boolean; fill2?: string;
}
export type Align = 'left' | 'right';
export const FIGURES = {
  circle: 'Círculo', rect: 'Rectángulo', rounded: 'Redondeado', rombo: 'Rombo', star: 'Estrella',
  heart: 'Corazón', chakana: 'Chakana', arch: 'Arco', sol: 'Inti', ola: 'Ola',
  estallido: 'Estallido', sello: 'Sello', cinta: 'Cinta', 'cinta-adhesiva': 'Cinta adhesiva', rayo: 'Rayo',
  flor: 'Flor', margarita: 'Margarita', laurel: 'Laurel', nube: 'Nube', escudo: 'Escudo', ticket: 'Ticket',
  hexagono: 'Hexágono', triangulo: 'Triángulo', luna: 'Luna', cruz: 'Cruz', flecha: 'Flecha', globo: 'Globo',
  gota: 'Gota', semicirculo: 'Semicírculo', cuarto: 'Cuarto de círculo', arcoiris: 'Arcoíris',
} as const;
export type FigureId = keyof typeof FIGURES;
/** Proporción alto / ancho con la que nace cada figura (las demás, 1). */
export const FIGURE_ASPECT: Partial<Record<FigureId, number>> = {
  ola: 0.3, cinta: 0.34, 'cinta-adhesiva': 0.3, hexagono: 0.87, triangulo: 0.87, flecha: 0.6, ticket: 0.55,
  globo: 0.8, gota: 1.3, semicirculo: 0.5, arcoiris: 0.5, rayo: 1.4, escudo: 1.15, nube: 0.68,
};
/** Figuras con puntas/pétalos ajustables: valores por defecto de `points` e `inner`. */
export const FIGURE_PARAMS: Partial<Record<FigureId, { points?: number; inner?: number }>> = {
  star: { points: 5, inner: 0.48 }, sol: { points: 16, inner: 0.72 }, estallido: { points: 24, inner: 0.8 },
  sello: { points: 14, inner: 0.86 }, flor: { points: 5, inner: 0.45 }, margarita: { points: 16, inner: 0.3 },
  arcoiris: { inner: 0.62 },
};
/** Ancho y alto con que nace una figura de tamaño `size` (el lado mayor). */
export const figureSize = (f: FigureId, size: number): [number, number] => {
  const k = FIGURE_ASPECT[f] ?? 1;
  return k <= 1 ? [size, size * k] : [size / k, size];
};
export interface ShapeLayer extends Base {
  type: 'shape'; figure: FigureId; w: number; h: number; filled: boolean; fill: string; stroke: number; strokeColor: string;
  /** Borde en guiones de este largo (mm), con puntas redondas: costura. 0 o ausente = continuo. */
  dash?: number;
  /** Relleno degradado vertical de `fill` (arriba) a `fill2` (abajo). */
  gradient?: boolean; fill2?: string;
  /** Puntas, rayos o pétalos (estallido, sello, star, sol, flor, margarita). */
  points?: number;
  /** Radio interior relativo, 0–1 (profundidad de las puntas, centro de la margarita, grosor del arcoíris). */
  inner?: number;
  /** Relleno con tejido o foto (el degradado de siempre sigue en `gradient`); `grain` = textura (0–1). */
  surface?: Surface; grain?: number;
  /** Dibujo propio en vez de la figura. */
  drawing?: Drawing;
}
/** Trazo SVG con su caja, centrada en el origen; se estira al `w × h` de la capa. `holes`: lo de adentro queda calado; `fondo`: un color detrás, en toda la caja. */
export interface Drawing { d: string; box: [w: number, h: number]; holes?: boolean; fondo?: string }
export type Layer = ImageLayer | TextLayer | ShapeLayer;
export type LayerType = Layer['type'];

export interface Background {
  /** `none`: sin fondo (vinil, estampado suelto): se ve el color del producto. */
  kind: 'none' | 'solid' | 'gradient' | 'pattern'; a: string; b: string; angle: number; pattern: PatternId; tile: number;
  /** Tercer color (acento) de algunos motivos (`PATTERNS_C`); sin él se deriva de a y b. */
  c?: string;
  /** Giro del motivo en grados, alrededor del centro de la pieza. */
  rot?: number;
  /** Opacidad de la tinta del motivo (0–1); el color de base queda pleno. */
  alpha?: number;
  /** Textura de impresión (0–1) sobre toda la pieza. */
  grain?: number;
}

/** El botón de donde salió un diseño que ahora es un producto. */
export interface ButtonSelf {
  shape: ShapeId; bg: Background; layers: Layer[];
  /** Cuánto se escaló desde entonces. */
  k: number;
  /** Cada capa tal como quedó al convertirla: si sigue igual, al volver vale la original. */
  made: Record<string, string>;
}

/** Las formas que puede tener un sticker: las de los botones. */
export type Cut = keyof typeof FAMILY_REF;
export interface Design {
  id: string; name: string; shape: SurfaceId; qty: number; bg: Background; layers: Layer[]; updated: number; template?: boolean;
  /** Marco decorativo encima de las capas (opcional). */
  frame?: Frame;
  /** Su paleta, de oscuro a claro: de ahí salen los colores que se ofrecen. Si no está, la dicen sus colores (`paletteOf`). */
  palette?: string[];
  /** Color del producto (polo, vaso, auto…) donde va el diseño. Los botones no lo usan. */
  base?: string;
  /** Borde alrededor del dibujo en un sticker, en mm. */
  edge?: number;
  /** Sticker de forma fija: el fondo llena la forma y el borde va alrededor. Sin él, el corte sigue al dibujo. */
  cut?: Cut;
  /** Con qué se hace, si no es la técnica de siempre del producto. */
  tech?: TechId;
  /** Carta: cómo se arma sin goma, cómo se dobla y si lleva sobre (`lib/cartas`). Sin esto, con inserto y marcada. */
  carta?: CartaOpts;
  /** Con qué se arma un botón. Si no está, lo dice su nombre. */
  back?: 'alfiler' | 'iman';
  /** Cómo era de botón, mientras es un producto: al volver se le devuelve tal cual (`reshape`). */
  button?: ButtonSelf;
  /** Piezas de un mismo proyecto (set, pareja): se abren juntas. */
  project?: { id: string; name: string; /** Orden en el proyecto. */ at: number; /** El proyecto de fábrica de donde salió. */ from?: string; /** En una colección: la plantilla y el tono de esta pieza. */ mold?: string; tone?: number; /** En una ruta, por dónde va la carretera (`Via`). */ via?: string };
  /** Salió de una plantilla que se configura: cuál, con qué opciones y, en una ruta, por dónde va el camino. */
  ajustes?: { de: string; via?: string; v: Record<string, string> };
  /** Recién abierto y sin cambios: vive solo en memoria hasta el primer cambio. */
  draft?: boolean;
}

export const uid = () => Math.random().toString(36).slice(2, 10);

export const newFilter = (): Filter => ({ bright: 0, contrast: 0, sat: 0, mode: 'color', dark: '#18211d', light: '#f4cc2e', levels: 4 });

export function newDesign(shape: SurfaceId = 'square'): Design {
  const product = areaOf(shape)?.product, s = shapeOf(shape);
  const word = newText('qillqa');
  if (product) Object.assign(word, { size: Math.min(s.face * 0.2, s.face * (s.tall ?? 1) * 0.5), color: inkOn(areaOf(shape)!.zone.ground ?? product.colors[0][0]) });
  return {
    id: uid(),
    name: product ? product.fresh : 'Botón nuevo',
    shape,
    qty: 1,
    bg: { kind: product ? 'none' : 'solid', a: '#b3124c', b: '#f6dbe3', angle: 90, pattern: 'rombos', tile: 8 },
    layers: [word],
    updated: Date.now(),
    ...(product ? { base: product.colors[0][0] } : {}),
  };
}

/** Lo que puede ocupar el dibujo para que, con su borde, el sticker llegue a la medida. */
export function stickerRoom(shape: SurfaceId) {
  const [w, h] = faceBox(shapeOf(shape));
  return { w: w - 2 * EDGE.def, h: h - 2 * EDGE.def };
}
/** Un sticker con solo esa imagen: con su borde, el lado largo llega a la medida elegida. */
export function stickerOf(photo: string, aspect: number, name = '', shape: SurfaceId = areaIn('sticker')): Design {
  const d = newDesign(shape), { w, h } = stickerRoom(shape);
  return { ...d, name: name || d.name, layers: [{ ...newImage(photo, 1, 1), w: Math.round(Math.min(w, h * aspect) * 10) / 10 }] };
}

/** Tinta que se lee sobre `ground`. */
export const inkOn = (ground: string) => (luma(ground) > 150 ? '#18211d' : '#ffffff');
/** Color del producto donde va el diseño. */
export const baseOf = (d: Pick<Design, 'shape' | 'base'>) => d.base ?? areaOf(d.shape)?.product.colors[0][0] ?? '#ffffff';
/** Borde de un sticker si no se eligió otro, y hasta cuánto se puede (mm). */
export const EDGE = { def: 2, max: 8 };
export const edgeOf = (d: Pick<Design, 'edge'>) => d.edge ?? EDGE.def;
/** El borde crece con el dibujo, para que la silueta sea la misma en todo tamaño; nunca tan fino que no se pueda cortar. */
export const scaleEdge = (edge: number, k: number) => Math.round(Math.min(EDGE.max, Math.max(edge * k, Math.min(edge, 1))) * 100) / 100;
/** Lo que se ve detrás de las capas: el fondo del botón o el color del producto. */
export const groundOf = (d: Pick<Design, 'shape' | 'base' | 'bg'>) => (d.bg.kind !== 'none' ? d.bg.a : areaOf(d.shape)?.zone.ground ?? baseOf(d));
export const techOf = (d: Pick<Design, 'shape' | 'tech'>): TechId => {
  const techs = areaOf(d.shape)?.product.techs;
  return !techs ? 'impreso' : d.tech && techs.includes(d.tech) ? d.tech : techs[0];
};

export function newText(text = 'Texto'): TextLayer {
  return {
    type: 'text', id: uid(), name: 'Texto', x: 0, y: 0, rot: 0, hidden: false, opacity: 1,
    text, font: 'Archivo Black', weight: 400, size: 9, color: '#ffffff',
    spacing: 0, curve: 0, outline: 0, outlineColor: '#18211d', shadow: 0, shadowColor: '#000000',
  };
}

export const newImage = (photo: string, face: number, aspect: number): ImageLayer => ({
  type: 'image', id: uid(), name: 'Imagen', x: 0, y: 0, rot: 0, hidden: false, opacity: 1,
  photo, w: aspect >= 1 ? face * aspect : face, flip: false, filter: newFilter(),
  mask: { shape: 'none', size: face, stroke: 0, color: '#ffffff' },
});

export const newShape = (figure: FigureId, size = 20, fill = '#f4cc2e'): ShapeLayer => {
  const [w, h] = figureSize(figure, size);
  return {
    type: 'shape', id: uid(), name: FIGURES[figure], x: 0, y: 0, rot: 0, hidden: false, opacity: 1,
    figure, w, h, filled: true, fill, stroke: 0, strokeColor: '#18211d',
  };
};

/** Capas guardadas antes de que existieran algunos campos. */
export function upgrade(d: Design) {
  // una medida que ya no existe: la más cercana del mismo producto (o un botón, si el producto tampoco existe)
  if (!isSurface(d.shape)) d.shape = nearestSurface(d.shape) ?? 'square';
  // fondo: c, rot, alpha y grain son opcionales (sin ellos: acento derivado, sin giro, tinta plena, sin textura)
  d.layers.forEach((l) => {
    l.opacity ??= 1;
    if (l.type === 'text') l.curve ??= 0;
  });
  // marco: opcional; uno de un catálogo viejo que ya no existe se quita
  if (d.frame && !Object.hasOwn(FRAMES, d.frame.id)) delete d.frame;
  // forma fija: solo en stickers, y de las que hay
  if (d.cut && !(areaOf(d.shape)?.product.contour && Object.hasOwn(FAMILY_REF, d.cut))) delete d.cut;
  return d;
}

/* ---------- filtros ---------- */

export { mix };

export const filterKey = (f: Filter) => `${f.bright}|${f.contrast}|${f.sat}|${f.mode}|${f.dark}|${f.light}|${f.levels}|${f.mid}|${f.cut}|${f.dots}|${f.inks?.join()}`;
export const plainFilter = (f: Filter) => f.mode === 'color' && !f.bright && !f.contrast && !f.sat;

/** Aplica el filtro píxel a píxel (igual en la vista y en la impresión). */
export function applyFilter(src: CanvasImageSource & { width: number; height: number }, f: Filter): HTMLCanvasElement {
  const c = Object.assign(document.createElement('canvas'), { width: src.width, height: src.height });
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(src, 0, 0);
  if (plainFilter(f)) return c;
  const img = ctx.getImageData(0, 0, c.width, c.height);
  filterPixels(img.data, c.width, c.height, f);
  ctx.putImageData(img, 0, 0);
  return c;
}

/* ---------- teñir ---------- */

type Src = CanvasImageSource & { width: number; height: number };
const tints = new WeakMap<object, Map<string, HTMLCanvasElement>>();
/** El dibujo entero de un solo color (respeta la transparencia). Se guarda por fuente y color. */
export function tinted(src: Src, color: string): Src {
  let byColor = tints.get(src);
  if (!byColor) tints.set(src, (byColor = new Map()));
  let c = byColor.get(color);
  if (!c) {
    c = Object.assign(document.createElement('canvas'), { width: src.width, height: src.height });
    const ctx = c.getContext('2d')!;
    ctx.drawImage(src, 0, 0);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, c.width, c.height);
    byColor.set(color, c);
  }
  return c;
}

/* ---------- fondos ---------- */

/** Azar fijo: el mismo número para la misma celda, en la vista y en la impresión. */
const rnd = (i: number, j: number, k = 0) => {
  const v = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453;
  return v - Math.floor(v);
};

/** Color de acento del fondo (tercer color); sin `c`, uno derivado de a y b. */
export function accentOf(bg: Background): string {
  if (bg.c) return bg.c;
  switch (bg.pattern) {
    case 'flores': return bg.b;
    case 'tocapu': return mix(bg.a, '#000000', 0.35);
    case 'escoces': return mix(bg.a, '#000000', 0.5);
    case 'confeti': return mix(bg.a, bg.b, 0.5);
    default: return bg.a;
  }
}

const CHAKANA = [[-0.5, -2.5], [0.5, -2.5], [0.5, -1.5], [1.5, -1.5], [1.5, -0.5], [2.5, -0.5], [2.5, 0.5], [1.5, 0.5], [1.5, 1.5], [0.5, 1.5], [0.5, 2.5], [-0.5, 2.5], [-0.5, 1.5], [-1.5, 1.5], [-1.5, 0.5], [-2.5, 0.5], [-2.5, -0.5], [-1.5, -0.5], [-1.5, -1.5], [-0.5, -1.5]];

function starPath(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, rot: number, inner = 0.45, n = 5) {
  for (let i = 0; i < n * 2; i++) {
    const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * inner : r;
    if (i) ctx.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); else ctx.moveTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q);
  }
  ctx.closePath();
}
const dot = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number) => { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2); };

/**
 * Dibuja el motivo con el origen en el centro de la pieza (ya girado). Cubre un círculo de radio `side`·0,75,
 * y siempre deja un motivo justo en el centro. `ink` = opacidad de la tinta.
 */
function drawPattern(ctx: CanvasRenderingContext2D, bg: Background, side: number, ink: number) {
  const t = Math.max(1, bg.tile);
  const R = side * 0.75 + t;
  const n = Math.ceil(R / t) + 1;
  const a = bg.a, c = accentOf(bg);
  const thin = (k: number) => Math.max(0.3, t * k);
  /**
   * Recorre celdas: (x, y) = centro de cada una. Con `flush` se pinta cada tanto y se empieza otro trazo:
   * un solo trazo con miles de figuras que se tocan tarda más que proporcional (flores a 1 mm: ~30 s).
   * Solo para motivos cuyas figuras de celdas distintas no se pisan (con tinta translúcida se notaría).
   */
  const cells = (fn: (x: number, y: number, i: number, j: number) => void, step = t, flush?: () => void) => {
    const m = Math.ceil(R / step) + 1;
    let k = 0;
    for (let j = -m; j <= m; j++) for (let i = -m; i <= m; i++) {
      fn(i * step, j * step, i, j);
      if (flush && ++k % 128 === 0) { flush(); ctx.beginPath(); }
    }
  };
  const fill = () => ctx.fill(), stroke = () => ctx.stroke();
  const rows = (fn: (y: number, j: number) => void, step = t) => {
    const m = Math.ceil(R / step) + 1;
    for (let j = -m; j <= m; j++) fn(j * step, j);
  };
  ctx.globalAlpha = ink;
  ctx.fillStyle = a;
  ctx.strokeStyle = a;
  ctx.beginPath();
  switch (bg.pattern) {
    case 'rombos':
      cells((cx, cy) => {
        const x = cx - t / 2, y = cy - t / 2, h = t / 2;
        ctx.moveTo(x + h, y + t * 0.12); ctx.lineTo(x + t * 0.88, y + h); ctx.lineTo(x + h, y + t * 0.88); ctx.lineTo(x + t * 0.12, y + h); ctx.closePath();
      }, t, fill);
      break;
    case 'chakana':
      cells((cx, cy) => {
        const u = t / 7;
        CHAKANA.forEach(([p, q], i) => (i ? ctx.lineTo(cx + p * u, cy + q * u) : ctx.moveTo(cx + p * u, cy + q * u)));
        ctx.closePath();
      }, t, fill);
      break;
    case 'rayas':
      // franja gruesa centrada en cada fila y una fina debajo
      rows((y) => { ctx.rect(-R, y - t * 0.11, 2 * R, t * 0.22); ctx.rect(-R, y + t * 0.31, 2 * R, t * 0.08); });
      break;
    case 'zigzag': {
      const h = t * 0.28;
      rows((yc) => {
        const y = yc - h * 1.3;
        ctx.moveTo(-(n + 0.5) * t, y);
        for (let k = -n; k <= n; k++) { ctx.lineTo(k * t, y + h * 1.6); ctx.lineTo(k * t + t / 2, y); }
        ctx.lineTo((n + 0.5) * t, y + h);
        for (let k = n; k >= -n; k--) { ctx.lineTo(k * t, y + h * 2.6); ctx.lineTo(k * t - t / 2, y + h); }
        ctx.closePath();
      });
      break;
    }
    case 'grada': {
      // banda de gradas: sube y baja en escalones; la cima queda en el centro
      const s = t / 4;
      rows((yc) => {
        const y = yc - (5 * t) / 8;
        ctx.moveTo(-(n + 1) * t, y + t * 0.75);
        for (let k = -n - 1; k <= n; k++) {
          const x0 = k * t - 1.5 * s;
          ctx.lineTo(x0, y + 3 * s); ctx.lineTo(x0, y + 2 * s); ctx.lineTo(x0 + s, y + 2 * s); ctx.lineTo(x0 + s, y + s);
          ctx.lineTo(x0 + 2 * s, y + s); ctx.lineTo(x0 + 2 * s, y + 2 * s); ctx.lineTo(x0 + 3 * s, y + 2 * s); ctx.lineTo(x0 + 3 * s, y + 3 * s);
        }
        ctx.lineTo((n + 1) * t, y + t); ctx.lineTo(-(n + 1) * t, y + t); ctx.closePath();
      });
      break;
    }
    case 'lunares':
      cells((x, y) => { dot(ctx, x, y, t * 0.2); dot(ctx, x + t / 2, y + t / 2, t * 0.2); });
      break;
    case 'cuadros': {
      const s = t / 2;
      cells((x, y) => { ctx.rect(x - s / 2, y - s / 2, s, s); ctx.rect(x + s / 2, y + s / 2, s, s); });
      break;
    }
    case 'diagonal':
      ctx.rotate(-Math.PI / 4);
      rows((y) => ctx.rect(-R, y - t * 0.2, 2 * R, t * 0.4), t * 0.75);
      break;
    case 'rayos': {
      // rayos desde el centro: `tile` ≈ ancho de cada par de rayos a 20 mm del centro
      const k = Math.max(6, Math.round((2 * Math.PI * 20) / t));
      const half = Math.PI / k / 2;
      for (let i = 0; i < k; i++) {
        const m = -Math.PI / 2 + (i * 2 * Math.PI) / k;
        ctx.moveTo(0, 0); ctx.lineTo(Math.cos(m - half) * R * 1.5, Math.sin(m - half) * R * 1.5); ctx.lineTo(Math.cos(m + half) * R * 1.5, Math.sin(m + half) * R * 1.5); ctx.closePath();
      }
      break;
    }
    case 'ondas': {
      const A = t * 0.16, L = t * 1.6, th = t * 0.34;
      const wave = (x: number) => A * Math.cos((2 * Math.PI * x) / L);
      const x0 = -Math.ceil(R / L) * L, x1 = -x0, dx = L / 24;
      rows((y) => {
        ctx.moveTo(x0, y - th / 2 + wave(x0));
        for (let x = x0; x <= x1 + 1e-6; x += dx) ctx.lineTo(x, y - th / 2 + wave(x));
        for (let x = x1; x >= x0 - 1e-6; x -= dx) ctx.lineTo(x, y + th / 2 + wave(x));
        ctx.closePath();
      });
      break;
    }
    case 'semitono':
    case 'semitono_centro': {
      const radial = bg.pattern === 'semitono_centro';
      const size = (x: number, y: number) => {
        const s = radial ? 1 - Math.hypot(x, y) / (side * 0.45) : (y + side / 2) / side;
        return t * (0.04 + 0.36 * Math.max(0, Math.min(1, s)));
      };
      const put = (x: number, y: number) => { const r = size(x, y); if (r >= 0.15) dot(ctx, x, y, r); };
      cells((x, y) => { put(x, y); put(x + t / 2, y + t / 2); });
      break;
    }
    case 'estrellas': {
      const ink2: number[][] = [];
      cells((x0, y, i, j) => {
        const x = x0 + (j & 1 ? t / 2 : 0);
        const centre = i === 0 && j === 0;
        const jx = centre ? 0 : (rnd(i, j, 1) - 0.5) * 0.3 * t, jy = centre ? 0 : (rnd(i, j, 2) - 0.5) * 0.3 * t;
        const r = centre ? t * 0.3 : t * (0.18 + 0.12 * rnd(i, j, 3)), rot = centre ? 0 : rnd(i, j, 4) * Math.PI;
        if (!centre && rnd(i, j, 5) < 0.18) { dot(ctx, x + jx, y + jy, Math.max(0.25, t * 0.06)); return; }
        if (!centre && rnd(i, j, 6) < 0.35) ink2.push([x + jx, y + jy, r, rot]);
        else starPath(ctx, x + jx, y + jy, r, rot);
      }, t, fill);
      ctx.fill();
      ctx.fillStyle = c;
      ctx.beginPath();
      ink2.forEach(([x, y, r, rot]) => starPath(ctx, x, y, r, rot));
      break;
    }
    case 'confeti': {
      const s = t / 2;
      ctx.lineCap = 'round';
      ctx.lineWidth = Math.max(0.3, s * 0.22);
      for (const [col, pass] of [[a, 0], [c, 1]] as const) {
        ctx.fillStyle = ctx.strokeStyle = col;
        ctx.beginPath();
        cells((x, y, i, j) => {
          if ((rnd(i, j, 7) < 0.5 ? 0 : 1) !== pass || stripe(i, j)) return;
          dot(ctx, x + (rnd(i, j, 1) - 0.5) * s * 0.3, y + (rnd(i, j, 2) - 0.5) * s * 0.3, s * (0.12 + 0.06 * rnd(i, j, 3)));
        }, s, fill);
        ctx.fill();
        ctx.beginPath();
        cells((x, y, i, j) => {
          if ((rnd(i, j, 7) < 0.5 ? 0 : 1) !== pass || !stripe(i, j)) return;
          const o = i || j ? 1 : 0; // la tira del centro queda justo en el centro
          const cx = x + o * (rnd(i, j, 1) - 0.5) * s * 0.24, cy = y + o * (rnd(i, j, 2) - 0.5) * s * 0.24;
          const m = o ? rnd(i, j, 4) * Math.PI : Math.PI / 4, l = s * (0.24 + 0.1 * rnd(i, j, 3));
          ctx.moveTo(cx - Math.cos(m) * l, cy - Math.sin(m) * l); ctx.lineTo(cx + Math.cos(m) * l, cy + Math.sin(m) * l);
        }, s);
        ctx.stroke();
      }
      ctx.beginPath();
      break;
    }
    case 'flores': {
      const rf = t * 0.34;
      const flower = (x: number, y: number, rot: number) => {
        for (let k = 0; k < 5; k++) {
          const m = rot - Math.PI / 2 + (k * 2 * Math.PI) / 5;
          const px = x + Math.cos(m) * rf * 0.52, py = y + Math.sin(m) * rf * 0.52;
          ctx.moveTo(px + Math.cos(m) * rf * 0.48, py + Math.sin(m) * rf * 0.48);
          ctx.ellipse(px, py, rf * 0.48, rf * 0.34, m, 0, Math.PI * 2);
        }
      };
      cells((x, y) => { flower(x, y, 0); flower(x + t / 2, y + t / 2, Math.PI / 5); }, t, fill);
      ctx.fill();
      ctx.fillStyle = c;
      ctx.beginPath();
      cells((x, y) => { dot(ctx, x, y, rf * 0.24); dot(ctx, x + t / 2, y + t / 2, rf * 0.24); }, t, fill);
      break;
    }
    case 'cuadricula': {
      const lw = thin(0.07);
      rows((y) => { ctx.rect(-R, y + t / 2 - lw / 2, 2 * R, lw); ctx.rect(y + t / 2 - lw / 2, -R, lw, 2 * R); });
      break;
    }
    case 'escamas': {
      // de abajo hacia arriba: cada fila tapa la de abajo y las escamas cuelgan
      const r = t / 2, m = Math.ceil(R / (t / 2)) + 2;
      ctx.lineWidth = thin(0.07);
      for (let j = m; j >= -m; j--) {
        const y = j * (t / 2), off = j & 1 ? t / 2 : 0;
        for (let i = -n - 1; i <= n + 1; i++) {
          const x = i * t + off;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = bg.b; ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.arc(x, y, r * 0.5, 0, Math.PI); ctx.lineWidth = thin(0.05); ctx.stroke(); ctx.lineWidth = thin(0.07);
        }
      }
      ctx.beginPath();
      break;
    }
    case 'tocapu': {
      // cuadros con glifos distintos; el color de cada cuadro alterna entre a y c, el glifo va en el color de base
      const g = thin(0.06), s = t - g, u = s / 8;
      cells((x, y, i, j) => {
        ctx.fillStyle = (i + j) & 1 ? c : a;
        ctx.beginPath(); ctx.rect(x - s / 2, y - s / 2, s, s); ctx.fill();
        ctx.fillStyle = bg.b;
        ctx.beginPath();
        const kind = (((i + 2 * j) % 5) + 5) % 5;
        if (kind === 0) {
          ctx.rect(x - 2.6 * u, y - 2.6 * u, 5.2 * u, 5.2 * u); ctx.rect(x - 1.6 * u, y - 1.6 * u, 3.2 * u, 3.2 * u);
          ctx.rect(x - 0.6 * u, y - 0.6 * u, 1.2 * u, 1.2 * u);
          ctx.fill('evenodd');
          return;
        }
        if (kind === 1) {
          CHAKANA.forEach(([p, q], k) => (k ? ctx.lineTo(x + p * u * 1.1, y + q * u * 1.1) : ctx.moveTo(x + p * u * 1.1, y + q * u * 1.1)));
          ctx.closePath();
        } else if (kind === 2) {
          for (let p = -1; p <= 1; p++) for (let q = -1; q <= 1; q++) if (!((p + q) & 1)) ctx.rect(x + (p * 1.8 - 0.9) * u, y + (q * 1.8 - 0.9) * u, 1.8 * u, 1.8 * u);
        } else if (kind === 3) {
          for (let k = -2; k <= 2; k++) { ctx.rect(x + k * 1.2 * u - 0.6 * u, y + k * 1.2 * u - 0.6 * u, 1.2 * u, 1.2 * u); if (k) ctx.rect(x + k * 1.2 * u - 0.6 * u, y - k * 1.2 * u - 0.6 * u, 1.2 * u, 1.2 * u); }
        } else {
          ctx.moveTo(x - 2.6 * u, y - 2.6 * u); ctx.lineTo(x + 2.6 * u, y - 2.6 * u); ctx.lineTo(x, y); ctx.closePath();
          ctx.moveTo(x - 2.6 * u, y + 2.6 * u); ctx.lineTo(x + 2.6 * u, y + 2.6 * u); ctx.lineTo(x, y); ctx.closePath();
        }
        ctx.fill();
      });
      ctx.beginPath();
      break;
    }
    case 'kene': {
      // trama shipibo: rejilla diagonal de líneas gruesas, una cruz escalonada en cada rombo,
      // un cuadro donde se tocan los rombos y líneas finas de eco por dentro
      const W = thin(0.085), w = thin(0.035);
      ctx.lineWidth = W;
      ctx.lineJoin = 'miter';
      ctx.lineCap = 'square';
      // líneas diagonales continuas (pasan por los puntos medios de los lados de cada celda)
      const m = Math.ceil(R / t) + 2;
      for (let k = -m; k <= m; k++) {
        const o = k * t + t / 2;
        ctx.moveTo(o - R * 2, -R * 2); ctx.lineTo(o + R * 2, R * 2);
        ctx.moveTo(o - R * 2, R * 2); ctx.lineTo(o + R * 2, -R * 2);
      }
      ctx.stroke();
      ctx.beginPath();
      const q = t * 0.075, arm = t * 0.17, hook = t * 0.08;
      cells((x, y) => {
        // cruz con remates simétricos (en T) en el centro del rombo
        for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
          ctx.moveTo(x, y); ctx.lineTo(x + dx * arm, y + dy * arm);
          ctx.moveTo(x + dx * arm - dy * hook, y + dy * arm - dx * hook); ctx.lineTo(x + dx * arm + dy * hook, y + dy * arm + dx * hook);
        }
        // cuadro donde se cruzan las diagonales
        ctx.rect(x + t / 2 - q, y - q, 2 * q, 2 * q);
      }, t, stroke);
      ctx.stroke();
      ctx.lineWidth = w;
      ctx.lineCap = 'butt';
      ctx.beginPath();
      cells((x, y) => {
        const d = t * 0.36;
        ctx.moveTo(x, y - d); ctx.lineTo(x + d, y); ctx.lineTo(x, y + d); ctx.lineTo(x - d, y); ctx.closePath();
      }, t, stroke);
      ctx.stroke();
      ctx.beginPath();
      break;
    }
    case 'escoces': {
      // tartán: bandas anchas y finas de a en las dos direcciones (se oscurecen al cruzarse) y filetes de c
      const S = t * 2;
      const bands = (vertical: boolean) => {
        ctx.beginPath();
        rows((p) => {
          const r = (o: number, wd: number) => (vertical ? ctx.rect(p + o - wd / 2, -R, wd, 2 * R) : ctx.rect(-R, p + o - wd / 2, 2 * R, wd));
          r(0, S * 0.36); r(S / 2, S * 0.09);
        }, S);
        ctx.fill();
      };
      ctx.globalAlpha = ink * 0.55;
      bands(false); bands(true);
      ctx.globalAlpha = ink * 0.9;
      ctx.fillStyle = c;
      ctx.beginPath();
      const lw = thin(0.025 * 2);
      rows((p) => {
        for (const o of [S / 2 - S * 0.12, S / 2 + S * 0.12, 0]) { ctx.rect(-R, p + o - lw / 2, 2 * R, lw); ctx.rect(p + o - lw / 2, -R, lw, 2 * R); }
      }, S);
      break;
    }
  }
  ctx.fill();

  function stripe(i: number, j: number) { return (!i && !j) || rnd(i, j, 8) < 0.6; }
}

/** Textura de impresión: motas claras y oscuras fijas, más densas con `grain`. */
function paintGrain(ctx: CanvasRenderingContext2D, side: number, grain: number) {
  const g = Math.max(0, Math.min(1, grain));
  if (!g) return;
  let seed = 1234567;
  const next = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const count = Math.round(side * side * 5 * g);
  ctx.save();
  for (const [col, alpha] of [['#000000', 0.22], ['#ffffff', 0.28]] as const) {
    ctx.globalAlpha = alpha * (0.4 + 0.6 * g);
    ctx.fillStyle = col;
    ctx.beginPath();
    for (let i = 0; i < count / 2; i++) {
      const s = 0.06 + next() * 0.14;
      ctx.rect(next() * side, next() * side, s, s);
    }
    ctx.fill();
  }
  ctx.restore();
}

export function paintBackground(ctx: CanvasRenderingContext2D, bg: Background, side: number) {
  if (bg.kind === 'none') return;
  if (bg.kind === 'gradient') {
    const a = ((bg.angle - 90) * Math.PI) / 180;
    const r = side / 2;
    const g = ctx.createLinearGradient(r - Math.cos(a) * r, r - Math.sin(a) * r, r + Math.cos(a) * r, r + Math.sin(a) * r);
    g.addColorStop(0, bg.a); g.addColorStop(1, bg.b);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, side, side);
    return;
  }
  ctx.fillStyle = bg.kind === 'pattern' ? bg.b : bg.a;
  ctx.fillRect(0, 0, side, side);
  if (bg.kind === 'pattern') {
    ctx.save();
    // el motivo queda centrado en la pieza (y gira alrededor de su centro)
    ctx.beginPath();
    ctx.rect(0, 0, side, side);
    ctx.clip();
    ctx.translate(side / 2, side / 2);
    if (bg.rot) ctx.rotate((bg.rot * Math.PI) / 180);
    drawPattern(ctx, bg, side, Math.max(0, Math.min(1, bg.alpha ?? 1)));
    ctx.restore();
  }
}

/**
 * Un motivo menudo son miles de celdas en un solo trazo: rehacerlo en cada cuadro (al mover, pasar el puntero,
 * acercar) congela el editor. Se pinta una vez en un lienzo aparte, a la escala en px del destino, y se estampa.
 */
const tiles = new Map<string, HTMLCanvasElement>();
const TILE_PX = 4096, TILES_BUDGET = 24e6;
let tilesPx = 0;
function patternTile(bg: Background, side: number, k: number, px: number) {
  const key = `${k}|${side}|${bg.a}|${bg.b}|${bg.c}|${bg.pattern}|${bg.tile}|${bg.rot}|${bg.alpha}`;
  let c = tiles.get(key);
  if (c) { tiles.delete(key); tiles.set(key, c); return c; }
  c = Object.assign(document.createElement('canvas'), { width: px, height: px });
  const x = c.getContext('2d')!;
  // la escala exacta del destino (no px/side): si no, el motivo se estira una fracción y se corre en el borde
  x.scale(k, k);
  paintBackground(x, bg, side);
  tiles.set(key, c);
  tilesPx += px * px;
  // los menos usados salen primero
  for (const [id, old] of tiles) {
    if (tilesPx <= TILES_BUDGET || old === c) break;
    tiles.delete(id);
    tilesPx -= old.width * old.height;
  }
  return c;
}

/** Como `paintBackground`, pero los motivos salen de un lienzo ya pintado. */
function paintBackgroundCached(ctx: CanvasRenderingContext2D, bg: Background, side: number) {
  if (bg.kind !== 'pattern' || typeof document === 'undefined') return paintBackground(ctx, bg, side);
  const m = ctx.getTransform();
  const k = Math.hypot(m.a, m.b);
  const px = Math.ceil(side * k - 1e-6);
  if (!(px > 0) || px > TILE_PX || Math.abs(Math.hypot(m.c, m.d) - k) > 1e-6 * k) return paintBackground(ctx, bg, side);
  const c = patternTile(bg, side, k, px);
  if (Math.abs(m.b) < 1e-9 && Math.abs(m.c) < 1e-9 && m.a > 0 && m.d > 0) {
    // sin giro: se estampa en px enteros para que el motivo no se emborrone
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(c, Math.round(m.e), Math.round(m.f));
    ctx.restore();
  } else ctx.drawImage(c, 0, 0, px / k, px / k);
}

/* ---------- formas de recorte ---------- */

export function maskPath(ctx: CanvasRenderingContext2D, shape: MaskId, s: number, h = s) {
  const r = s / 2;
  ctx.beginPath();
  if (shape === 'rect') { ctx.rect(-r, -h / 2, s, h); return; }
  if (shape === 'circle') ctx.arc(0, 0, r, 0, Math.PI * 2);
  else if (shape === 'rounded') ctx.roundRect(-r, -r, s, s, s * 0.18);
  else if (shape === 'arch') { ctx.moveTo(-r, r); ctx.lineTo(-r, 0); ctx.arc(0, 0, r, Math.PI, 0); ctx.lineTo(r, r); ctx.closePath(); }
  else if (shape === 'star') {
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.48 : r;
      ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q);
    }
    ctx.closePath();
  } else if (shape === 'heart') {
    ctx.moveTo(0, r * 0.95);
    ctx.bezierCurveTo(-r * 1.25, r * 0.1, -r * 0.75, -r * 1.05, 0, -r * 0.45);
    ctx.bezierCurveTo(r * 0.75, -r * 1.05, r * 1.25, r * 0.1, 0, r * 0.95);
    ctx.closePath();
  } else ctx.rect(-r, -r, s, s);
}

/** Contorno del recorte en su sitio (con desplazamiento y alto del rectángulo). */
export function clipPath(ctx: CanvasRenderingContext2D, m: Mask) {
  ctx.save();
  ctx.translate(m.x ?? 0, m.y ?? 0);
  if (m.rot) ctx.rotate((m.rot * Math.PI) / 180);
  maskPath(ctx, m.shape, m.size, m.h ?? m.size);
  ctx.restore();
}

/** Ancho de foto que cubre el recorte (o la cara si no hay recorte). */
export function coverWidth(m: Mask, aspect: number, face: number) {
  const w = m.shape === 'none' ? face : m.size;
  const h = m.shape === 'none' ? face : (m.h ?? m.size);
  return Math.max(w, h * aspect);
}

/* ---------- formas ---------- */

export interface FigureOpts { points?: number; inner?: number }

/** Contorno estrellado: `n` puntas entre radio 0,5 y `inner`·0,5 (en unidades de la caja). */
const radial = (n: number, r: (a: number) => number, steps: number) =>
  Array.from({ length: steps }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / steps;
    const q = r(a + Math.PI / 2);
    return [Math.cos(a) * q, Math.sin(a) * q];
  });

/** Lleva una lista de puntos a llenar la caja [-0,5, 0,5]². */
const fit = (pts: number[][]) => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  return pts.map(([x, y]) => [(x - x0) / (x1 - x0) - 0.5, (y - y0) / (y1 - y0) - 0.5]);
};

/** Distancia desde el origen hasta salir de un círculo, por un rayo de ángulo a. */
const rayCircle = (a: number, [cx, cy, r]: number[]) => {
  const dx = Math.cos(a), dy = Math.sin(a);
  const b = dx * cx + dy * cy, d = b * b - (cx * cx + cy * cy - r * r);
  return d < 0 ? 0 : b + Math.sqrt(d);
};

/** Traza una figura de w × h mm centrada en el origen. */
export function figurePath(ctx: CanvasRenderingContext2D, f: FigureId, w: number, h: number, o: FigureOpts = {}) {
  const poly = (pts: number[][]) => pts.forEach(([x, y], i) => (i ? ctx.lineTo(x * w, y * h) : ctx.moveTo(x * w, y * h)));
  const def = FIGURE_PARAMS[f] ?? {};
  const n = Math.max(2, Math.round(o.points ?? def.points ?? 5));
  const inner = Math.max(0.05, Math.min(1, o.inner ?? def.inner ?? 0.5));
  /** Para curvas: dibuja en la caja unitaria (se estira a w × h). */
  const unit = (fn: () => void) => { ctx.save(); ctx.scale(w, h); fn(); ctx.restore(); };
  ctx.beginPath();
  if (f === 'circle') ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2);
  else if (f === 'rect') ctx.rect(-w / 2, -h / 2, w, h);
  else if (f === 'rounded') ctx.roundRect(-w / 2, -h / 2, w, h, Math.min(w, h) * 0.2);
  else if (f === 'rombo') poly([[0, -0.5], [0.5, 0], [0, 0.5], [-0.5, 0]]);
  else if (f === 'star' || f === 'sol' || f === 'estallido') {
    poly(Array.from({ length: n * 2 }, (_, i) => {
      const a = -Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? 0.5 * inner : 0.5;
      return [Math.cos(a) * q, Math.sin(a) * q];
    }));
  } else if (f === 'chakana') {
    const u = 1 / 7;
    poly(CHAKANA.map(([x, y]) => [x * u * 1.4, y * u * 1.4]));
  } else if (f === 'heart') {
    const r = 0.5;
    ctx.moveTo(0, r * 0.95 * h);
    ctx.bezierCurveTo(-r * 1.25 * w, r * 0.1 * h, -r * 0.75 * w, -r * 1.05 * h, 0, -r * 0.45 * h);
    ctx.bezierCurveTo(r * 0.75 * w, -r * 1.05 * h, r * 1.25 * w, r * 0.1 * h, 0, r * 0.95 * h);
  } else if (f === 'arch') {
    ctx.moveTo(-w / 2, h / 2);
    ctx.lineTo(-w / 2, -h / 2 + w / 2);
    ctx.ellipse(0, -h / 2 + w / 2, w / 2, w / 2, 0, Math.PI, 0);
    ctx.lineTo(w / 2, h / 2);
  } else if (f === 'ola') {
    const k = 4;
    ctx.moveTo(-w / 2, h / 2);
    for (let i = 0; i <= k * 8; i++) {
      const t = i / (k * 8);
      ctx.lineTo(-w / 2 + t * w, -h / 2 + (h / 2) * (1 - Math.cos(t * k * Math.PI * 2)) / 2);
    }
    ctx.lineTo(w / 2, h / 2);
  } else if (f === 'sello') {
    // borde festoneado: n ondas redondas
    const d = (1 - inner) * 0.5;
    poly(radial(n, (a) => 0.5 - d + d * Math.abs(Math.sin((n * a) / 2 + Math.PI / 2)), n * 24));
  } else if (f === 'flor') {
    const lo = inner;
    poly(radial(n, (a) => 0.5 * (lo + (1 - lo) * Math.sqrt(Math.abs(Math.cos((n * a) / 2)))), n * 40));
  } else if (f === 'margarita') {
    // pétalos finos y un disco al centro, separados por un aire
    const rc = 0.5 * inner * 0.85, r0 = rc + 0.035, pl = (0.5 - r0) / 2, pw = Math.min(pl * 0.5, (Math.PI * (r0 + pl)) / n * 0.42);
    unit(() => {
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / n, c = r0 + pl;
        ctx.moveTo(Math.cos(a) * (c + pl), Math.sin(a) * (c + pl));
        ctx.ellipse(Math.cos(a) * c, Math.sin(a) * c, pl, pw, a, 0, Math.PI * 2);
      }
      ctx.moveTo(rc, 0);
      ctx.arc(0, 0, rc, 0, Math.PI * 2);
    });
    return;
  } else if (f === 'cinta') {
    // banda principal y dos colas detrás, con muesca en V
    poly([[-0.38, -0.5], [0.38, -0.5], [0.38, 0.25], [-0.38, 0.25]]);
    ctx.closePath();
    for (const s of [-1, 1]) {
      poly([[s * 0.38, -0.25], [s * 0.5, -0.25], [s * 0.42, 0.125], [s * 0.5, 0.5], [s * 0.29, 0.5], [s * 0.38, 0.25]]);
      ctx.closePath();
    }
  } else if (f === 'cinta-adhesiva') {
    // tira con los extremos rasgados en zigzag (irregular, siempre igual)
    const k = Math.max(4, Math.round(h / 1.6)), a = Math.min(w * 0.06, h * 0.12);
    const edge = (side: number) => Array.from({ length: k + 1 }, (_, i) => {
      const y = -h / 2 + (i * h) / k;
      const tooth = i % 2 ? a * (0.6 + 0.4 * rnd(i, side, 9)) : 0;
      return [side * (w / 2 - a + tooth), y];
    });
    const R = edge(1), L = edge(-1).reverse();
    [...R, ...L].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  } else if (f === 'rayo') {
    poly([[0.16, -0.5], [-0.38, 0.08], [-0.04, 0.08], [-0.18, 0.5], [0.38, -0.12], [0.04, -0.12], [0.24, -0.5]]);
  } else if (f === 'nube') {
    const circles = [[-0.27, 0.1, 0.2], [-0.04, -0.06, 0.28], [0.24, 0.02, 0.22], [0.33, 0.14, 0.16]];
    const pts = Array.from({ length: 360 }, (_, i) => {
      const a = (i * 2 * Math.PI) / 360;
      const dx = Math.cos(a), dy = Math.sin(a);
      // base plana: una caja bajo los círculos
      const box = dy > 1e-6 ? Math.min(0.3 / dy, Math.abs(dx) > 1e-6 ? (dx > 0 ? 0.33 : 0.27) / Math.abs(dx) : 9) : 0;
      const q = Math.max(box, ...circles.map((c) => rayCircle(a, c)));
      return [Math.cos(a) * q, dy * q];
    });
    poly(fit(pts));
  } else if (f === 'escudo') {
    unit(() => {
      ctx.moveTo(-0.5, -0.42);
      ctx.quadraticCurveTo(-0.25, -0.44, 0, -0.5);
      ctx.quadraticCurveTo(0.25, -0.44, 0.5, -0.42);
      ctx.lineTo(0.5, -0.02);
      ctx.bezierCurveTo(0.5, 0.26, 0.24, 0.42, 0, 0.5);
      ctx.bezierCurveTo(-0.24, 0.42, -0.5, 0.26, -0.5, -0.02);
    });
  } else if (f === 'ticket') {
    const r = Math.min(w, h) * 0.16;
    ctx.moveTo(-w / 2 + r, -h / 2);
    ctx.lineTo(w / 2 - r, -h / 2);
    ctx.arc(w / 2, -h / 2, r, Math.PI, Math.PI / 2, true);
    ctx.lineTo(w / 2, h / 2 - r);
    ctx.arc(w / 2, h / 2, r, -Math.PI / 2, Math.PI, true);
    ctx.lineTo(-w / 2 + r, h / 2);
    ctx.arc(-w / 2, h / 2, r, 0, -Math.PI / 2, true);
    ctx.lineTo(-w / 2, -h / 2 + r);
    ctx.arc(-w / 2, -h / 2, r, Math.PI / 2, 0, true);
  } else if (f === 'hexagono') poly([[-0.5, 0], [-0.25, -0.5], [0.25, -0.5], [0.5, 0], [0.25, 0.5], [-0.25, 0.5]]);
  else if (f === 'triangulo') poly([[0, -0.5], [0.5, 0.5], [-0.5, 0.5]]);
  else if (f === 'luna') {
    // creciente: disco menos otro disco corrido arriba a la derecha
    const R1 = 0.5, C = [0.2, -0.12], R2 = 0.42;
    const d = Math.hypot(C[0], C[1]), u = Math.atan2(C[1], C[0]);
    const al = Math.acos((R1 * R1 - R2 * R2 + d * d) / (2 * d * R1));
    const pa = [Math.cos(u + al) * R1, Math.sin(u + al) * R1], pb = [Math.cos(u - al) * R1, Math.sin(u - al) * R1];
    unit(() => {
      ctx.arc(0, 0, R1, u + al, u - al, false);
      ctx.arc(C[0], C[1], R2, Math.atan2(pb[1] - C[1], pb[0] - C[0]), Math.atan2(pa[1] - C[1], pa[0] - C[0]), true);
    });
  } else if (f === 'cruz') {
    const t = 0.17;
    poly([[-t, -0.5], [t, -0.5], [t, -t], [0.5, -t], [0.5, t], [t, t], [t, 0.5], [-t, 0.5], [-t, t], [-0.5, t], [-0.5, -t], [-t, -t]]);
  } else if (f === 'flecha') {
    poly([[-0.5, -0.17], [0.06, -0.17], [0.06, -0.5], [0.5, 0], [0.06, 0.5], [0.06, 0.17], [-0.5, 0.17]]);
  } else if (f === 'globo') {
    const deg = Math.PI / 180;
    unit(() => {
      ctx.ellipse(0, -0.1, 0.5, 0.4, 0, 135 * deg, 105 * deg + 2 * Math.PI);
      ctx.lineTo(-0.34, 0.5);
    });
  } else if (f === 'gota') {
    const r = Math.min(w / 2, h * 0.38), cy = h / 2 - r, dd = h - r;
    const b = Math.acos(r / dd);
    ctx.moveTo(0, -h / 2);
    ctx.arc(0, cy, r, -Math.PI / 2 + b, -Math.PI / 2 - b + 2 * Math.PI, false);
  } else if (f === 'semicirculo') {
    ctx.ellipse(0, h / 2, w / 2, h, 0, Math.PI, 2 * Math.PI);
  } else if (f === 'cuarto') {
    ctx.moveTo(-w / 2, h / 2);
    ctx.ellipse(-w / 2, h / 2, w, h, 0, -Math.PI / 2, 0);
  } else if (f === 'arcoiris') {
    ctx.ellipse(0, h / 2, w / 2, h, 0, Math.PI, 2 * Math.PI);
    ctx.ellipse(0, h / 2, (w / 2) * inner, h * inner, 0, 2 * Math.PI, Math.PI, true);
  } else if (f === 'laurel') {
    // dos ramas de hojas que forman un aro abierto arriba
    const r0 = 0.35, deg = Math.PI / 180, k = 7;
    unit(() => {
      for (const s of [-1, 1]) {
        // tallo: banda fina de abajo hacia arriba
        const from = 90 + s * -12, to = 90 + s * -150;
        const band = (r: number, a0: number, a1: number) => {
          for (let i = 0; i <= 40; i++) { const a = (a0 + ((a1 - a0) * i) / 40) * deg; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
        };
        ctx.moveTo(Math.cos(from * deg) * (r0 + 0.012), Math.sin(from * deg) * (r0 + 0.012));
        if (s < 0) { band(r0 + 0.012, from, to); band(r0 - 0.012, to, from); }
        else { band(r0 - 0.012, from, to); band(r0 + 0.012, to, from); }
        ctx.closePath();
        for (let i = 0; i < k; i++) {
          const a = (from + ((to - from) * (i + 0.6)) / k) * deg;
          const tang = a - s * (Math.PI / 2); // hacia la punta de la rama
          for (const side of [-1, 1]) {
            const rr = r0 + side * 0.065, rot = tang + side * s * 0.55;
            const x = Math.cos(a) * rr + Math.cos(tang) * 0.02, y = Math.sin(a) * rr + Math.sin(tang) * 0.02;
            ctx.moveTo(x + Math.cos(rot) * 0.085, y + Math.sin(rot) * 0.085);
            ctx.ellipse(x, y, 0.085, 0.038, rot, 0, Math.PI * 2);
          }
        }
        // hoja de la punta
        const a = to * deg, tang = a - s * (Math.PI / 2);
        const x = Math.cos(a) * r0 + Math.cos(tang) * 0.06, y = Math.sin(a) * r0 + Math.sin(tang) * 0.06;
        ctx.moveTo(x + Math.cos(tang) * 0.07, y + Math.sin(tang) * 0.07);
        ctx.ellipse(x, y, 0.07, 0.03, tang, 0, Math.PI * 2);
      }
    });
    return;
  }
  ctx.closePath();
}

/** Pliegues de la cinta: un poco más oscuros. */
function figureShade(ctx: CanvasRenderingContext2D, f: FigureId, w: number, h: number) {
  if (f !== 'cinta') return false;
  ctx.beginPath();
  for (const s of [-1, 1]) {
    ctx.moveTo(s * 0.38 * w, 0.25 * h); ctx.lineTo(s * 0.38 * w, 0.5 * h); ctx.lineTo(s * 0.29 * w, 0.5 * h); ctx.closePath();
  }
  return true;
}

const drawings = new Map<string, Path2D>();
/** El dibujo de la capa a su tamaño (los trazos no engordan al estirarlo). */
function drawingPath(l: ShapeLayer, { d, box }: Drawing) {
  let raw = drawings.get(d);
  if (!raw) {
    if (drawings.size > 400) drawings.clear();
    drawings.set(d, (raw = new Path2D(d)));
  }
  const p = new Path2D();
  p.addPath(raw, new DOMMatrix([l.w / box[0], 0, 0, l.h / box[1], 0, 0]));
  return p;
}

function paintDrawing(ctx: CanvasRenderingContext2D, l: ShapeLayer, dr: Drawing, photoOf?: PhotoOf) {
  const p = drawingPath(l, dr), rule = dr.holes ? 'evenodd' : 'nonzero';
  if (dr.fondo) { ctx.fillStyle = dr.fondo; ctx.fillRect(-l.w / 2, -l.h / 2, l.w, l.h); }
  if (l.filled && !l.gradient && !l.surface && !l.grain) {
    // liso: directo. Recortar un rectángulo da lo mismo, pero cada recorte cuesta varias veces más
    ctx.fillStyle = l.fill;
    ctx.fill(p, rule);
  } else if (l.filled) {
    // el relleno (degradado, tejido, foto) es el de un rectángulo recortado por el dibujo
    ctx.save();
    ctx.clip(p, rule);
    paintShape(ctx, { ...l, drawing: undefined, figure: 'rect', stroke: 0 }, photoOf);
    ctx.restore();
  }
  if (l.stroke) {
    Object.assign(ctx, { strokeStyle: l.strokeColor, lineWidth: l.stroke, lineJoin: 'round', lineCap: 'round' });
    if (l.dash) ctx.setLineDash([l.dash, l.dash + l.stroke]);
    ctx.stroke(p);
    ctx.setLineDash([]);
  }
}

/** Una figura o un dibujo que hace el plumón: su línea (el trazo central de un dibujo de línea, el contorno de lo relleno), sin relleno. */
function paintPen(ctx: CanvasRenderingContext2D, l: ShapeLayer, pen: Plumon) {
  Object.assign(ctx, { strokeStyle: pen.tinta, lineWidth: pen.punta, lineJoin: 'round', lineCap: 'round' });
  if (l.dash) ctx.setLineDash([l.dash, l.dash + pen.punta]);
  if (l.drawing) ctx.stroke(drawingPath(l, l.drawing));
  else { figurePath(ctx, l.figure, l.w, l.h, l); ctx.stroke(); }
  ctx.setLineDash([]);
}

function paintShape(ctx: CanvasRenderingContext2D, l: ShapeLayer, photoOf?: PhotoOf) {
  if (l.drawing) return paintDrawing(ctx, l, l.drawing, photoOf);
  figurePath(ctx, l.figure, l.w, l.h, l);
  if (l.filled) {
    if (l.gradient) {
      const g = ctx.createLinearGradient(0, -l.h / 2, 0, l.h / 2);
      g.addColorStop(0, l.fill);
      g.addColorStop(1, l.fill2 ?? mix(l.fill, '#000000', 0.4));
      ctx.fillStyle = g;
    } else ctx.fillStyle = l.fill;
    const s = l.surface;
    if (s || l.grain) {
      // tejido, foto o textura: se pinta un cuadrado del lado mayor, recortado por la figura
      const S = Math.max(l.w, l.h);
      ctx.save();
      ctx.clip();
      if (s?.kind === 'photo') coverPhoto(ctx, s.photo ? photoOf?.(s.photo) : undefined, -l.w / 2, -l.h / 2, l.w, l.h);
      else if (s) { ctx.translate(-S / 2, -S / 2); paintBackgroundCached(ctx, surfaceFill(s, l.fill) as Background, S); ctx.translate(S / 2, S / 2); }
      else ctx.fillRect(-S / 2, -S / 2, S, S);
      if (l.grain) { ctx.translate(-S / 2, -S / 2); paintGrain(ctx, S, l.grain); }
      ctx.restore();
      figurePath(ctx, l.figure, l.w, l.h, l);
    } else ctx.fill();
    ctx.save();
    if (figureShade(ctx, l.figure, l.w, l.h)) { ctx.fillStyle = 'rgb(0 0 0 / 0.28)'; ctx.fill(); }
    ctx.restore();
    figurePath(ctx, l.figure, l.w, l.h, l);
  }
  if (l.stroke) {
    Object.assign(ctx, { strokeStyle: l.strokeColor, lineWidth: l.stroke, lineJoin: 'round' });
    if (l.dash) { ctx.setLineDash([l.dash, l.dash + l.stroke]); ctx.lineCap = 'round'; }
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

/** Una foto que cubre el rectángulo (recorta lo que sobra); sin foto aún, gris. */
function coverPhoto(ctx: CanvasRenderingContext2D, p: Pic | undefined, x: number, y: number, w: number, h: number) {
  if (!p) { ctx.fillStyle = '#c9c4bb'; ctx.fillRect(x, y, w, h); return; }
  const k = Math.max(w / p.width, h / p.height);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(p, x + (w - p.width * k) / 2, y + (h - p.height * k) / 2, p.width * k, p.height * k);
}

/* ---------- hueco para una foto ---------- */

/** Mientras no llega su muestra, y en la hoja que se imprime: gris parejo, con las tintas que tendrá la foto. */
function paintSlot(ctx: CanvasRenderingContext2D, f: Filter, w: number) {
  const g = ctx.createLinearGradient(0, -w / 2, 0, w / 2), [top, bottom] = slotTones(f);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(-w / 2, -w / 2, w, w);
}
const slotTones = (f: Filter): [string, string] =>
  f.mode === 'duo' || f.mode === 'tri' ? [mix(f.light, f.dark, 0.15), mix(f.light, f.dark, 0.75)] : f.mode === 'sepia' || f.mode === 'vintage' ? ['#b9a88f', '#6d5c4a'] : ['#b4b5b0', '#6f716d'];

/**
 * Las mismas imágenes para lo que sale del editor (hoja, PDF, PNG): un hueco sin foto va en gris y con su marca, nunca con la
 * muestra. Una muestra sin fondo deja su silueta: el sticker se corta como se vio.
 */
export const enHoja = (src: Sources): Sources => ({
  ...src,
  muestra: (l) => {
    const p = esRecorte(muestraDe(l).n) ? src.muestra?.(l) : undefined;
    if (!p) return;
    const c = Object.assign(document.createElement('canvas'), { width: p.width, height: p.height }), x = c.getContext('2d')!;
    x.drawImage(p, 0, 0);
    x.globalCompositeOperation = 'source-in';
    x.translate(p.width / 2, p.height / 2);
    paintSlot(x, l.filter, p.width);
    return c;
  },
});

/** Lo que se ve del hueco: dentro de su recorte, de la cara y de la ventana del marco. Centro, medidas y si un punto cae dentro. */
function seenSlot(l: ImageLayer, d: Design) {
  const cut = l.mask.shape !== 'none', sh = shapeOf(d.shape), win = d.frame && sh.family !== 'area' ? frameWindow(d.shape, d.frame) : undefined, [fw, fh] = win ? [win.w, win.h] : faceBox(sh);
  const axis = (c: number, len: number, fc: number, face: number) => { const from = Math.max(c - len / 2, fc - face / 2), to = Math.min(c + len / 2, fc + face / 2); return [(from + to) / 2, Math.max(1, to - from)] as const; };
  const [x, w] = axis((cut ? l.mask.x : l.x) ?? 0, cut ? l.mask.size : l.w, win?.x ?? 0, fw), [y, h] = axis((cut ? l.mask.y : l.y) ?? 0, cut ? (l.mask.h ?? l.mask.size) : l.w, win?.y ?? 0, fh);
  const probe = scratch(), hit = (px: number, py: number, path: () => void) => { probe.beginPath(); path(); return probe.isPointInPath(px, py); };
  const inside = (px: number, py: number) =>
    (!cut || hit(px, py, () => clipPath(probe, l.mask)))
    && (win ? (win.round ? Math.hypot(px - win.x, py - win.y) <= win.w / 2 : Math.abs(px - win.x) <= win.w / 2 && Math.abs(py - win.y) <= win.h / 2) : hit(px, py, () => shapePath(probe, sh, sh.face, 0, 0, 1)));
  return { x, y, w, h, rot: (cut ? l.mask.rot : l.rot) ?? 0, inside };
}

/** Las cajas de lo que va encima de la foto (letras y figuras chicas): la marca les deja el sitio. Lo que cubre casi todo, como un marco o un degradado, no cuenta. */
function sobreSlot(l: ImageLayer, d: Design, seen: { w: number; h: number }) {
  return d.layers.slice(d.layers.indexOf(l) + 1).flatMap((x) => {
    if (x.hidden || x.type === 'image') return [];
    const { w, h, cx = 0, cy = 0 } = layerBox(x), a = (x.rot * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
    const bw = Math.abs(w * c) + Math.abs(h * s), bh = Math.abs(w * s) + Math.abs(h * c);
    return bw > seen.w * 0.8 && bh > seen.h * 0.8 ? [] : [{ x: x.x + cx * c - cy * s, y: x.y + cx * s + cy * c, w: bw, h: bh }];
  });
}

const MARCA = 'tu foto aquí';
/** Letra más chica que se lee, en px de pantalla. */
const LEE = 8;
/** El visor con su etiqueta «tu foto aquí», donde la muestra lo pide y siempre a la vista; en miniatura, si no se lee, una cámara. */
function paintMarca(ctx: CanvasRenderingContext2D, l: ImageLayer, d: Design) {
  const seen = seenSlot(l, d), own = muestraDe(l).marca, u = l.w / 1000, m = ctx.getTransform();
  const turn = ((own ? l.rot : seen.rot) * Math.PI) / 180, cos = Math.cos(turn), sin = Math.sin(turn), at = (x: number, y: number, a: number, b: number): [number, number] => [x + a * cos - b * sin, y + a * sin + b * cos];
  const want = own
    ? { c: at(l.x, l.y, (own[0] - 500) * u * (l.flip ? -1 : 1), (own[1] - 500) * u), w: own[2] * u, h: own[3] * u }
    : { c: [seen.x, seen.y] as [number, number], w: seen.w * 0.62, h: Math.min(seen.h * 0.62, seen.w * 0.42) };
  const fits = ([x, y]: [number, number], w: number, h: number) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].every(([a, b]) => seen.inside(...at(x, y, (a * w) / 2, (b * h) / 2)));
  let { c, w, h } = want;
  // si la foto se corrió o se achicó el hueco, la marca entra a lo que se ve: primero se encoge un poco, después se acerca al centro
  for (let i = 0; i <= 20 && !fits(c, w, h); i++) {
    const k = i / 20, s = 1 - 0.55 * k;
    c = [want.c[0] + (seen.x - want.c[0]) * k, want.c[1] + (seen.y - want.c[1]) * k];
    w = Math.min(want.w, seen.w) * s; h = Math.min(want.h, seen.h) * s;
  }
  const px = Math.hypot(m.a, m.b), min = (LEE * (globalThis.devicePixelRatio || 1)) / px, font = (f: number) => `700 ${f}px "Bricolage Grotesque Variable"`;
  let f = Math.min(w * 0.1, h * 0.3);
  // medida a tamaño grande: las letras chicas se redondean
  const probe = scratch();
  probe.font = font(100); probe.letterSpacing = '0px';
  const wide = probe.measureText(MARCA).width / 100, pill = (z: number): [number, number] => [(1.15 + 0.38 + wide + 1.24) * z, 1.95 * z];
  if (f < min && min <= f * 2.2 && fits(c, ...pill(min))) f = min;
  const busy = sobreSlot(l, d, seen), free = ([x, y]: [number, number], a: number, b: number) => {
    const bw = Math.abs(a * cos) + Math.abs(b * sin), bh = Math.abs(a * sin) + Math.abs(b * cos);
    return busy.every((o) => Math.abs(o.x - x) >= (o.w + bw) / 2 || Math.abs(o.y - y) >= (o.h + bh) / 2);
  };
  if (!free(c, ...pill(f))) {
    // al sitio libre más cercano; si no hay, se queda donde estaba
    let best = Infinity, spot = c;
    for (let i = -10; i <= 10; i++) for (let j = -10; j <= 10; j++) {
      const q: [number, number] = [seen.x + (i * seen.w) / 22, seen.y + (j * seen.h) / 22], far = Math.hypot(q[0] - c[0], q[1] - c[1]);
      if (far < best && free(q, ...pill(f)) && fits(q, ...pill(f))) { best = far; spot = q; }
    }
    c = spot;
  }
  // el visor no cruza letras: se achica hasta librarlas y, si no puede, va solo la etiqueta
  for (let i = 0; i < 6 && !(free(c, w, h) && fits(c, w, h)); i++) { w *= 0.88; h *= 0.88; }
  if (busy.length && !free(c, w, h)) w = 0;
  ctx.save();
  // solo sobre lo ya pintado: en un sticker, la marca no agranda la silueta
  ctx.globalCompositeOperation = 'source-atop';
  ctx.globalAlpha = 1;
  ctx.translate(...c);
  ctx.rotate(turn);
  const reads = f >= min * 0.95, [W, H] = pill(f), a = w / 2, b = h / 2, q = Math.min(w, h) * 0.2;
  if (w > W * 1.02 && h > H * 1.1) {
    Object.assign(ctx, { strokeStyle: '#ffffff', lineWidth: Math.max(w * 0.017, 1 / px), lineCap: 'round', lineJoin: 'round', shadowColor: 'rgba(20,16,18,.45)', shadowBlur: w * 0.02 * px });
    ctx.beginPath();
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { ctx.moveTo(sx * a, sy * (b - q)); ctx.lineTo(sx * a, sy * b); ctx.lineTo(sx * (a - q), sy * b); }
    ctx.stroke();
    ctx.shadowColor = 'transparent';
  }
  const camera = (k: number, ink: string, paper: string) => {
    ctx.fillStyle = ink;
    ctx.beginPath(); ctx.roundRect(-k / 2, -k * 0.3, k, k * 0.7, k * 0.13); ctx.roundRect(-k * 0.2, -k * 0.44, k * 0.4, k * 0.2, k * 0.06); ctx.fill();
    ctx.fillStyle = paper;
    ctx.beginPath(); ctx.arc(0, k * 0.05, k * 0.2, 0, Math.PI * 2); ctx.fill();
  };
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  if (reads) {
    ctx.roundRect(-W / 2, -H / 2, W, H, H / 2); ctx.fill();
    Object.assign(ctx, { fillStyle: '#24211f', font: font(f), textAlign: 'left', textBaseline: 'middle' });
    ctx.letterSpacing = '0px';
    ctx.fillText(MARCA, -W / 2 + (0.62 + 1.15 + 0.38) * f, f * 0.02);
    ctx.translate(-W / 2 + (0.62 + 0.575) * f, 0);
    camera(f * 1.15, '#24211f', '#ffffff');
  } else {
    const r = Math.min(Math.max(f * 1.5, min * 1.35), Math.min(seen.w, seen.h) * 0.42);
    ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    camera(r * 1.15, '#24211f', '#ffffff');
  }
  ctx.restore();
}

/* ---------- texto ---------- */

export const fontOf = (l: TextLayer, px: number) => `${l.weight} ${px}px "${l.font}"`;
const LINE = 1.08;

function textLines(ctx: CanvasRenderingContext2D, l: TextLayer) {
  ctx.font = fontOf(l, l.size);
  ctx.letterSpacing = `${l.spacing}px`;
  const lines = l.text.split('\n');
  const widths = lines.map((t) => ctx.measureText(t).width);
  return { lines, w: Math.max(1, ...widths), h: lines.length * l.size * LINE };
}

/** Radio del arco en mm (con signo: positivo = arco arriba, centro debajo). 0 = recto. */
export const CURVE_K = CURVA;
export const radiusOf = (curve: number) => (curve ? CURVE_K / curve : 0);

let scratchCtx: CanvasRenderingContext2D | undefined;
const scratch = () => (scratchCtx ??= document.createElement('canvas').getContext('2d')!);

/** Ancho de cada letra en mm (medido a 100×: el canvas redondea las fuentes chicas). */
function advances(l: TextLayer, line: string) {
  if (fuenteDe(l.font)) return anchosDe(l, line);
  const ctx = scratch();
  // siempre al mismo tamaño: pasado cierto límite el navegador recorta la letra y la mide de menos
  ctx.font = fontOf(l, 1000);
  ctx.letterSpacing = '0px';
  return Array.from(line).map((ch) => ({ ch, w: (ctx.measureText(ch).width * l.size) / 1000 + l.spacing }));
}

/** Dónde va cada letra de una línea curvada: centro de la letra y giro. */
function arcPlaces(l: TextLayer, line: string, yo: number) {
  const R = radiusOf(l.curve);
  const r = R - yo;
  const chars = advances(l, line);
  const total = chars.reduce((sum, c) => sum + c.w, 0) - l.spacing;
  let s = -total / 2 + (l.corner ?? 0);
  return chars.map(({ ch, w }) => {
    const mid = s + (w - l.spacing) / 2;
    s += w;
    const t = l.corner === undefined ? mid / r : Math.max(-Math.PI / 4, Math.min(Math.PI / 4, mid / r));
    const recto = mid - t * r; // lo que ya pasó de la esquina
    return { ch, x: r * Math.sin(t) + recto * Math.cos(t), y: R - r * Math.cos(t) + recto * Math.sin(t), rot: t };
  });
}

/** El lado al que se alinea; nada si va centrado o en curva. Un valor que no se conoce es centrado. */
export const alignOf = (l: Pick<TextLayer, 'align' | 'curve'>): Align | undefined => (!l.curve && (l.align === 'left' || l.align === 'right') ? l.align : undefined);

/** La capa con la letra ya achicada a su `maxW` (la misma si cabe o si no tiene tope). */
export function fitted(l: TextLayer): TextLayer {
  if (!l.maxW) return l;
  if (fuenteDe(l.font)) return ajustado(l);
  const w = Math.max(0.1, ...l.text.split('\n').map((t) => advances(l, t).reduce((sum, c) => sum + c.w, 0) - l.spacing));
  const k = l.maxW / w;
  if (k >= 1) return l;
  return {
    ...l, size: l.size * k, spacing: l.spacing * k, outline: l.outline * k, shadow: l.shadow * k,
    ...(l.shadowX !== undefined ? { shadowX: l.shadowX * k } : {}), ...(l.shadowY !== undefined ? { shadowY: l.shadowY * k } : {}), ...(l.shadowBlur !== undefined ? { shadowBlur: l.shadowBlur * k } : {}),
  };
}

/** De dónde a dónde va el degradado de un texto: de lo más alto de la primera línea a lo más bajo de la última (mm, desde su centro). */
function inkSpan(l: TextLayer, lines: string[], h: number): [top: number, bottom: number] {
  const ctx = scratch(), was = ctx.textBaseline;
  // a 1000, como `advances`: con la letra chica el navegador redondea
  ctx.font = fontOf(l, 1000);
  ctx.letterSpacing = '0px';
  ctx.textBaseline = 'middle';
  let top = Infinity, bottom = -Infinity;
  lines.forEach((t, i) => {
    if (!t.trim()) return;
    const m = ctx.measureText(t), y = -h / 2 + (i + 0.5) * l.size * LINE;
    top = Math.min(top, y - (m.actualBoundingBoxAscent * l.size) / 1000);
    bottom = Math.max(bottom, y + (m.actualBoundingBoxDescent * l.size) / 1000);
  });
  ctx.textBaseline = was;
  return bottom > top ? [top, bottom] : [-h / 2, h / 2];
}

/** Una letra de un solo trazo: líneas del grosor del plumón (o, si no se dibuja, de un trazo parejo del color del texto). */
function paintPlumonText(ctx: CanvasRenderingContext2D, l: TextLayer, pen?: Plumon) {
  const { trazos } = trazosDeTexto(l);
  ctx.beginPath();
  for (const t of trazos) t.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  Object.assign(ctx, { strokeStyle: pen?.tinta ?? l.color, lineWidth: pen?.punta ?? monolinea(l), lineCap: 'round', lineJoin: 'round' });
  ctx.stroke();
}
/** El grueso de una letra de un trazo que no dibuja el plumón (en un botón, por ejemplo): como una letra de palo. */
export const monolinea = (l: Pick<TextLayer, 'size' | 'weight'>) => l.size * 0.075 * (l.weight >= 700 ? 1.5 : 1);

function paintText(ctx: CanvasRenderingContext2D, raw: TextLayer, pen?: Plumon) {
  if (fuenteDe(raw.font)) return paintPlumonText(ctx, raw, pen);
  const l = fitted(raw);
  const { lines, h } = textLines(ctx, l);
  const side = alignOf(l);
  ctx.textAlign = side ?? 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  // cada línea es una lista de letras con su lugar; recta = una sola pieza
  const pieces = lines.flatMap((t, i) => {
    const y = -h / 2 + (i + 0.5) * l.size * LINE;
    return l.curve ? arcPlaces(l, t, y).map((p) => ({ ...p, yo: y })) : [{ ch: t, x: side === 'right' ? l.spacing : 0, y, rot: 0, yo: y }]; // el espaciado también va tras la última letra
  });
  if (l.curve) ctx.letterSpacing = '0px';
  const each = (fn: (p: (typeof pieces)[number]) => void) =>
    pieces.forEach((p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      fn(p);
      ctx.restore();
    });
  if (pen) {
    // el plumón sigue el borde de cada letra: letra hueca, sin relleno, sombra ni contorno
    Object.assign(ctx, { strokeStyle: pen.tinta, lineWidth: pen.punta });
    return each((p) => ctx.strokeText(p.ch, 0, 0));
  }
  const offset = l.shadowX !== undefined || l.shadowY !== undefined || l.shadowBlur !== undefined;
  if (offset) {
    // sombra desplazada en mm (hacia abajo/derecha de la hoja, gire como gire el texto); blur 0 = copia nítida
    const sx = l.shadowX ?? 0, sy = l.shadowY ?? l.shadow, blur = Math.max(0, l.shadowBlur ?? 0);
    if (sx || sy || blur) {
      const m = ctx.getTransform();
      const k = Math.hypot(m.a, m.b);
      ctx.save();
      Object.assign(ctx, {
        shadowColor: l.shadowColor, shadowBlur: blur * k, shadowOffsetX: sx * k, shadowOffsetY: sy * k,
        fillStyle: l.shadowColor, strokeStyle: l.shadowColor, lineWidth: l.outline * 2,
      });
      if (l.outline) each((p) => ctx.strokeText(p.ch, 0, 0));
      each((p) => ctx.fillText(p.ch, 0, 0));
      ctx.restore();
    }
  } else if (l.shadow) {
    ctx.save();
    Object.assign(ctx, { shadowColor: l.shadowColor, shadowBlur: l.shadow * 2, shadowOffsetY: l.shadow, fillStyle: l.shadowColor });
    each((p) => ctx.fillText(p.ch, 0, 0));
    ctx.restore();
  }
  if (l.outline) {
    Object.assign(ctx, { strokeStyle: l.outlineColor, lineWidth: l.outline * 2 });
    each((p) => ctx.strokeText(p.ch, 0, 0));
  }
  ctx.fillStyle = l.color;
  if (!l.gradient) return each((p) => ctx.fillText(p.ch, 0, 0));
  const [top, bottom] = inkSpan(l, lines, h), end = l.fill2 ?? mix(l.color, '#000000', 0.4);
  each((p) => {
    const g = ctx.createLinearGradient(0, top - p.yo, 0, bottom - p.yo);
    g.addColorStop(0, l.color);
    g.addColorStop(1, end);
    ctx.fillStyle = g;
    ctx.fillText(p.ch, 0, 0);
  });
}

/* ---------- caja de cada capa (para tocarla y moverla) ---------- */

export function layerBox(raw: Layer, aspect = 1): { w: number; h: number; cx?: number; cy?: number } {
  if (raw.type === 'image') return { w: raw.w, h: raw.w / aspect };
  if (raw.type === 'shape') return { w: raw.w + raw.stroke, h: raw.h + raw.stroke };
  if (fuenteDe(raw.font)) {
    const t = trazosDeTexto(raw), pad = monolinea(raw);
    return { w: Math.max(1, t.ancho + pad), h: Math.max(1, t.alto + pad), ...(t.cx || t.cy ? { cx: t.cx, cy: t.cy } : {}) };
  }
  const l = fitted(raw);
  const ctx = scratch();
  // medir a 10× y volver a mm: el canvas redondea tamaños de fuente pequeños
  const big = { ...l, size: l.size * 10, spacing: l.spacing * 10 };
  const m = textLines(ctx, big);
  const pad = l.outline * 2;
  const side = alignOf(l);
  if (side) return { w: m.w / 10 + pad, h: m.h / 10 + pad, cx: side === 'left' ? m.w / 20 : l.spacing - m.w / 20, cy: 0 };
  if (!l.curve) return { w: m.w / 10 + pad, h: m.h / 10 + pad };
  // curvado: la caja justa de las letras, con su centro corrido (cx, cy)
  const half = l.size * 0.6;
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const lines = l.text.split('\n');
  const H = lines.length * l.size * LINE;
  lines.forEach((t, i) => {
    for (const p of arcPlaces(l, t, -H / 2 + (i + 0.5) * l.size * LINE)) {
      x0 = Math.min(x0, p.x - half); x1 = Math.max(x1, p.x + half);
      y0 = Math.min(y0, p.y - half); y1 = Math.max(y1, p.y + half);
    }
  });
  if (x0 === Infinity) return { w: 1, h: 1 };
  return { w: x1 - x0 + pad, h: y1 - y0 + pad, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
}

/* ---------- pintar el botón ---------- */

/** Con marco: ¿la capa es un texto cuyo ancla cae sobre la banda (fuera de la ventana)? Esos se pintan encima del marco. */
export function onFrame(d: Design) {
  const v = frameWindow(d.cut ?? d.shape, d.frame), k = d.cut ? shapeOf(d.shape).face / SHAPES[d.cut].face : 1;
  return (l: Layer) => {
    if (l.type !== 'text') return false;
    const [ax, ay] = alCentro(l), dx = (l.x + ax) / k - v.x, dy = (l.y + ay) / k - v.y;
    return v.round ? Math.hypot(dx, dy) > v.w / 2 : Math.abs(dx) > v.w / 2 || Math.abs(dy) > v.h / 2;
  };
}

/** De dónde salen las imágenes: devuelve la imagen lista (teñida y filtrada) o nada si aún no está. */
export interface Sources {
  image: (l: ImageLayer) => (CanvasImageSource & { width: number; height: number }) | undefined;
  /** En un hueco sin foto: su muestra, con el filtro de la capa (`muestras.ts`). Sin ella, gris. */
  muestra?: (l: ImageLayer) => Pic | undefined;
  /** Fotos guardadas, para rellenar figuras (undefined si aún no cargan). */
  photo?: PhotoOf;
  /** El contorno de una imagen que dibuja el plumón, en mm con el centro de la capa en el origen (lo traza quien tiene lienzo). */
  contorno?: (l: ImageLayer) => Path2D | undefined;
}

/** Pinta el botón completo en mm × scale, con el origen arriba a la izquierda de la pieza. */
export function paint(ctx: CanvasRenderingContext2D, d: Design, scale: number, src: Sources) {
  const { side } = shapeOf(d.shape);
  ctx.save();
  ctx.scale(scale, scale);
  paintBackgroundCached(ctx, d.bg, side);
  // con marco, los textos anclados sobre la banda van encima del marco (para escribir en el tramo liso)
  const over = d.frame ? onFrame(d) : () => false;
  const one = (l: Layer) => {
    ctx.save();
    ctx.globalAlpha = l.opacity ?? 1;
    // lo que dibuja el plumón se ve como lo dejará: líneas del grosor de la punta y del color de la tinta
    const pen = tintaDe(d, l);
    if (pen && l.type === 'image') {
      ctx.translate(side / 2 + l.x, side / 2 + l.y);
      ctx.rotate((l.rot * Math.PI) / 180);
      if (l.flip) ctx.scale(-1, 1);
      const c = l.photo ? src.contorno?.(l) : undefined;
      if (c) {
        Object.assign(ctx, { strokeStyle: pen.tinta, lineWidth: pen.punta, lineJoin: 'round', lineCap: 'round' });
        ctx.stroke(c);
      } else if (l.photo) {
        // mientras se traza su contorno (o donde no hay quien lo trace), la imagen apenas se insinúa
        const img = src.image(l);
        if (img) { ctx.globalAlpha *= 0.25; ctx.drawImage(img, -l.w / 2, (-l.w * img.height) / img.width / 2, l.w, (l.w * img.height) / img.width); }
      }
    } else if (l.type === 'image') {
      const img = l.photo ? src.image(l) : src.muestra?.(l);
      if (l.photo && !img) { ctx.restore(); return; }
      ctx.translate(side / 2, side / 2);
      if (l.mask.shape !== 'none') { clipPath(ctx, l.mask); ctx.save(); ctx.clip(); }
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate((l.rot * Math.PI) / 180);
      if (l.flip) ctx.scale(-1, 1);
      if (img) {
        const h = (l.w * img.height) / img.width;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, -l.w / 2, -h / 2, l.w, h);
      } else paintSlot(ctx, l.filter, l.w);
      ctx.restore();
      if (!l.photo) paintMarca(ctx, l, d);
      if (l.mask.shape !== 'none') {
        ctx.restore();
        if (l.mask.stroke) {
          clipPath(ctx, l.mask);
          Object.assign(ctx, { strokeStyle: l.mask.color, lineWidth: l.mask.stroke, lineJoin: 'round' });
          ctx.stroke();
        }
      }
    } else {
      ctx.translate(side / 2 + l.x, side / 2 + l.y);
      ctx.rotate((l.rot * Math.PI) / 180);
      if (l.type === 'text') paintText(ctx, l, pen);
      else if (pen) paintPen(ctx, l, pen);
      else paintShape(ctx, l, src.photo);
    }
    ctx.restore();
  };
  for (const l of d.layers) if (!l.hidden && !over(l)) one(l);
  if (d.cut && d.frame) {
    // el marco es del botón de esa forma, a la escala del sticker
    const of = SHAPES[d.cut], k = shapeOf(d.shape).face / of.face, at = (side - of.side * k) / 2;
    ctx.save();
    ctx.translate(at, at);
    ctx.scale(k, k);
    paintFrame(ctx, d.frame, d.cut);
    ctx.restore();
  } else paintFrame(ctx, d.frame, d.shape);
  for (const l of d.layers) if (!l.hidden && over(l)) one(l);
  if (d.bg.grain) paintGrain(ctx, side, d.bg.grain);
  ctx.restore();
}

/** Líneas de ayuda: doblez (lo que se ve) y zona segura, cada una si se pide. Solo en pantalla. */
export function paintGuides(ctx: CanvasRenderingContext2D, d: Design, scale: number, show = { fold: true, safe: true }) {
  const sh = shapeOf(d.shape), button = sh.family !== 'area';
  const { side, face } = sh;
  const c = (side / 2) * scale;
  const ring = (size: number) => {
    ctx.beginPath();
    shapePath(ctx, sh, size, c, c, scale);
  };
  // trazos claros y de color alternados: la línea se ve sobre cualquier fondo
  const dashed = (size: number, color: string) => {
    ring(size);
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.lineDashOffset = 0;
    ctx.strokeStyle = 'rgb(255 255 255 / 0.95)';
    ctx.stroke();
    ctx.lineDashOffset = 4;
    ctx.strokeStyle = color;
    ctx.stroke();
  };
  ctx.save();
  if (show.fold) {
    // fuera de la cara: se dobla hacia atrás (en un producto, la línea es el borde del área)
    ctx.beginPath();
    ctx.rect(0, 0, side * scale, side * scale);
    shapePath(ctx, sh, face, c, c, scale);
    if (button) { ctx.fillStyle = 'rgb(236 238 232 / 0.55)'; ctx.fill('evenodd'); }
    dashed(face, 'rgb(24 33 29)');
  }
  if (show.safe && button) dashed(face - print.safe * 2, 'rgb(179 18 76)');
  ctx.restore();
}

/* ---------- ilustraciones por partes ---------- */

/** Las tres máscaras de una ilustración (alfa = parte), del mismo tamaño en px. */
export interface IlloParts { line: HTMLCanvasElement; accent: HTMLCanvasElement; body: HTMLCanvasElement }
type Pic = CanvasImageSource & { width: number; height: number };
type PhotoOf = (id: string) => Pic | undefined;

/** Un lienzo W×H px pintado con el relleno. `mm` = ancho real, para que tejidos, degradados y textura tengan su tamaño en el botón. */
function fillCanvas(f: Fill, W: number, H: number, mm: number, photoOf: PhotoOf, grain = 0) {
  const c = Object.assign(document.createElement('canvas'), { width: W, height: H });
  const x = c.getContext('2d')!;
  const k = W / mm, side = Math.max(W, H) / k;
  if (f.kind === 'photo') coverPhoto(x, f.photo ? photoOf(f.photo) : undefined, 0, 0, W, H);
  x.scale(k, k);
  if (f.kind !== 'photo') paintBackground(x, f as Background, side);
  if (grain) paintGrain(x, side, grain);
  x.setTransform(1, 0, 0, 1, 0, 0);
  return c;
}

/** Lo dibujado en `src` (su transparencia) relleno con `f`: un elemento teñido con tejido, foto o textura. */
export function surfaced(src: Pic, f: Fill, mm: number, photoOf: PhotoOf, grain = 0) {
  const c = fillCanvas(f, src.width, src.height, mm, photoOf, grain);
  const x = c.getContext('2d')!;
  x.globalCompositeOperation = 'destination-in';
  x.drawImage(src, 0, 0);
  return c;
}

/**
 * Arma la ilustración: cuerpo (debajo) → acento → línea (encima), cada parte recortada por su máscara.
 * `mm` = ancho de la capa en mm, para que tejidos y degradados tengan el tamaño real en el botón.
 */
export function composeIllo(parts: IlloParts, il: Illo, mm: number, photoOf: PhotoOf) {
  const { width: W, height: H } = parts.line;
  const out = Object.assign(document.createElement('canvas'), { width: W, height: H });
  const ctx = out.getContext('2d')!;
  const layer = (mask: HTMLCanvasElement, f: Fill) => {
    if (f.kind === 'none') return;
    ctx.drawImage(surfaced(mask, f, mm, photoOf), 0, 0);
  };
  layer(parts.body, fillOf(il.body, 'none', '#ffffff'));
  layer(parts.accent, fillOf(il.accent, 'solid', ILLO_DEFAULT.accent));
  layer(parts.line, fillOf({ kind: 'solid', a: il.line ?? ILLO_DEFAULT.line }, 'solid', ILLO_DEFAULT.line));
  return out;
}

/** ¿Ese color es de la línea? */
export const illoDark = (c: string) => {
  const x = c.trim().toLowerCase();
  if (x === 'black') return true;
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(x) && luma(x) < 70;
};
/**
 * Separa una ilustración SVG (línea oscura + acento) en máscaras. El cuerpo es lo que no se alcanza desde el borde
 * sin cruzar la línea (con la línea engrosada `close` px para tapar rendijas, y luego devuelto a su tamaño).
 */
export async function illoParts(svg: string, W: number, H: number): Promise<IlloParts> {
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
  const root = doc.documentElement;
  root.setAttribute('width', String(W));
  root.setAttribute('height', String(H));
  root.setAttribute('preserveAspectRatio', 'none');
  const variant = (keepDark: boolean) => {
    const clone = root.cloneNode(true) as Element;
    clone.querySelectorAll('[fill],[stroke]').forEach((el) => {
      for (const attr of ['fill', 'stroke']) {
        const v = el.getAttribute(attr);
        if (!v || v === 'none') continue;
        el.setAttribute(attr, illoDark(v) === keepDark ? '#000' : 'none');
      }
    });
    return new XMLSerializer().serializeToString(clone);
  };
  const raster = async (src: string) => {
    const img = new Image();
    img.src = URL.createObjectURL(new Blob([src], { type: 'image/svg+xml' }));
    await img.decode();
    const c = Object.assign(document.createElement('canvas'), { width: W, height: H });
    c.getContext('2d')!.drawImage(img, 0, 0, W, H);
    URL.revokeObjectURL(img.src);
    return c;
  };
  const [line, accent] = await Promise.all([raster(variant(true)), raster(variant(false))]);
  return illoFrom(line, accent);
}
/** Las tres máscaras a partir de la línea y el acento ya pintados. */
export function illoFrom(line: HTMLCanvasElement, accent: HTMLCanvasElement): IlloParts {
  const { width: W, height: H } = line;
  // cuerpo: relleno desde el borde sobre la línea + acento (engrosados), lo que no se alcanza es adentro
  const n = W * H;
  const la = line.getContext('2d')!.getImageData(0, 0, W, H).data;
  const aa = accent.getContext('2d')!.getImageData(0, 0, W, H).data;
  const close = Math.max(2, Math.round(W / 220));
  const wall = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (la[i * 4 + 3] > 60 || aa[i * 4 + 3] > 60) wall[i] = 1;
  const grow = (src: Uint8Array, r: number) => {
    // engrosa en cuadrado de lado 2r+1 (dos pasadas)
    const tmp = new Uint8Array(n), out = new Uint8Array(n);
    for (let y = 0; y < H; y++) { let run = -1e9; for (let x = 0; x < W; x++) { if (src[y * W + x]) run = x; if (x - run <= r) tmp[y * W + x] = 1; } run = 1e9; for (let x = W - 1; x >= 0; x--) { if (src[y * W + x]) run = x; if (run - x <= r) tmp[y * W + x] = 1; } }
    for (let x = 0; x < W; x++) { let run = -1e9; for (let y = 0; y < H; y++) { if (tmp[y * W + x]) run = y; if (y - run <= r) out[y * W + x] = 1; } run = 1e9; for (let y = H - 1; y >= 0; y--) { if (tmp[y * W + x]) run = y; if (run - y <= r) out[y * W + x] = 1; } }
    return out;
  };
  const thick = grow(wall, close);
  const outside = new Uint8Array(n);
  const queue = new Int32Array(n);
  let head = 0, tail = 0;
  const push = (i: number) => { if (!outside[i] && !thick[i]) { outside[i] = 1; queue[tail++] = i; } };
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
  while (head < tail) {
    const i = queue[head++], x = i % W;
    if (x > 0) push(i - 1);
    if (x < W - 1) push(i + 1);
    if (i >= W) push(i - W);
    if (i < n - W) push(i + W);
  }
  // el exterior vuelve a crecer lo que se engrosó la línea: el cuerpo no se sale de la silueta
  const out = grow(outside, close);
  const body = Object.assign(document.createElement('canvas'), { width: W, height: H });
  const bctx = body.getContext('2d')!;
  const img = bctx.createImageData(W, H);
  for (let i = 0; i < n; i++) if (!out[i] || wall[i]) img.data[i * 4 + 3] = 255;
  bctx.putImageData(img, 0, 0);
  return { line, accent, body };
}
