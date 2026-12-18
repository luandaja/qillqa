// Inspector: los controles salen de un esquema por tipo de capa. Para un tipo nuevo, basta agregar su esquema.
import { FIGURES, FIGURE_PARAMS, FRAMES, FRAME_WIDTH, FRAME_FIXED, FRAME_DENS, FRAME_GAP_SIZE, frameInk, onFrame, type FrameGap, type FrameId, MASKS, MODES, PATTERNS, PATTERNS_C, accentOf, alignOf, mix, type FigureId, type Layer, type LayerType, type PatternId, type TextLayer } from '../../lib/botones/model';
import { S, bitmaps, commit, ensureFonts, esc, isIllo, layer, on, picked, say, shape } from './state';
import { ILLO_DEFAULT, fillOf, filterKey, plainFilter, surfaceFill, type Background, type Fill, type ImageLayer, type Surface } from '../../lib/botones/model';
import { FILTER_PRESETS, isPreset, midOf, usesInks, withPreset } from '../../lib/botones/filters';
import { colorsOf, paletteInks } from '../../lib/botones/recolor';
import { combos, tuneTo } from '../../lib/botones/armonia';
import { PALETTES } from '../../lib/botones/palettes';
import { accent, namedPalette, palette, pinPalette, suggested } from './paleta';
import { ACTIONS, addLayer, boxOf, duplicatePicked, fillTarget, groupPicked, isAsset, nameOf, pickedIsGroup, removePicked, toggle, ungroupPicked } from './ops';
import { alinear, centrarEn, girarA } from '../../lib/botones/alinear';
import { boundsOf, moveLayer } from '../../lib/botones/group';
import { onBand } from '../../lib/botones/templates/kit';
import { openBase, openPanel, startReplace } from './panels';
import { focusPalette } from './paletas';
import { assetOf } from '../../lib/botones/assets';
import { corner, setCorner } from '../../lib/botones/config';
import { frameUnit, framesFit } from '../../lib/botones/frames';
import { arrowStep, clamp, closePop, decimals, fmtNum, parseNum, popOpen, togglePop } from './controls';
import { WEIGHT_NAME, fontInfo } from './fonts';
import { openFontPicker } from './fontpicker';
import { backThumb, figureThumb, filterThumb } from './thumbs';
import { inkFrom } from '../../lib/botones/armonia';
import { contrast, deltaE } from '../../lib/botones/color';
import { areaOf, isButton } from '../../lib/productos/superficies';
import { designKey, productGroup, textsGroup, wordGroup } from './inspector-product';
import { cartaGroup } from './carta';
import { sinSoltar, vivoGroups, vivoKey } from './vivos';
import { plumonDisenoGroup, plumonGroup, plumonKey, seMuestra } from './plumon';
import { seDibuja } from '../../lib/plumon/capa';
import { esDePlumon } from '../../lib/plumon/texto';

type Target = Record<string, any>;
type When = (t: Target) => boolean;
interface Base {
  k: string; label: string; when?: When; in?: string;
  /** valor que se muestra si la capa no tiene el campo (diseños viejos) */
  def?: (t: Target) => unknown;
  /** leer y escribir algo que no es un campo directo (modo de relleno, preset de sombra…) */
  get?: (t: Target) => unknown;
  put?: (t: Target, v: any) => void;
}
interface Num extends Base { min: number; max: number | ((t: Target) => number); step: number; unit?: string; /** mm del marco: en 37/25 mm se muestran a escala */ sized?: boolean }
type Opt = [value: string, label: string];
type Look = 'segment' | 'chips' | 'icons' | 'thumbs';
export type Field =
  | (Num & { t: 'range' })
  | (Num & { t: 'num'; btn?: [act: string, label: string, aria: string] })
  | { t: 'pair'; a: Num; b: Num; lock?: boolean; when?: When; in?: string }
  | (Base & { t: 'color' })
  | (Base & { t: 'choice'; look: Look; options: Opt[]; hideLabel?: boolean; cols?: number; art?: (v: string, t: Target) => string | HTMLElement; artKey?: (t: Target) => string })
  | (Base & { t: 'toggle' })
  | (Base & { t: 'info' })
  | (Base & { t: 'textarea'; /** Cuántas letras caben. */ max?: number })
  | (Base & { t: 'font' })
  | (Base & { t: 'figure' })
  /** Un bloque que se dibuja y se atiende solo (los datos vivos). */
  | { t: 'propio'; html: () => string; sync: (el: HTMLElement) => void; when?: When; in?: string }
  | { t: 'actions'; items: [act: string, label: string, icon?: string][]; /** Es lo único que falta hacer: botón lleno y de lado a lado. */ main?: boolean; when?: When; in?: string };
export interface Group { title: string; fields: Field[] }

const side = () => shape().side;
/** La capa la dibuja el plumón: no tiene color propio (es el del plumón), ni relleno, sombra o contorno. */
const pen = (l: Target) => seDibuja(S.d, l as Layer);
const param = (l: Target) => FIGURE_PARAMS[l.figure as FigureId] ?? {};
const isPattern = (d: Target) => d.bg.kind === 'pattern';
/** En una miniatura de ~50 px un motivo de 1–3 mm es solo ruido (y miles de celdas): se muestra a 5 mm como mínimo. */
const shownTile = (t: number) => Math.max(5, t);
const svg = (d: string) => `<svg viewBox="0 0 20 20" aria-hidden="true">${d}</svg>`;

/* ---------- piezas de esquema ---------- */

/* relleno no liso de un elemento teñido o una figura: el primer color es el de la capa (tint o fill) */
const baseOf = (l: Target): string => (l.type === 'shape' ? l.fill : l.tint ?? '#b3124c');
/** Tintas con que arranca un modo de la foto. Entre modos de tinta se conservan las que ya tenía. */
function filterInks(l: Target, mode: string) {
  if (mode === 'palette') return { inks: paletteInks(S.d, l.id) };
  if (!usesInks({ mode } as ImageLayer['filter']) || usesInks(l.filter)) return {};
  const [dark, , mid, , light] = palette();
  return { dark, light, mid };
}
const surfOf = (l: Target) => surfaceFill(l.surface ?? { kind: 'pattern' }, baseOf(l));
const putSurf = (l: Target, patch: Partial<Fill>) => { const { a: _, ...rest } = { ...surfOf(l), ...l.surface, ...patch }; l.surface = rest as Surface; };
/** Cambia el tipo de relleno; la primera vez, el segundo color es un tono claro del primero. Elegir «Foto» abre «Fotos». */
function setSurface(l: Target, kind: Surface['kind'] | undefined) {
  if (!kind) { delete l.surface; return; }
  // segundo color: el de la paleta que más contrasta con el primero
  const base = baseOf(l), b = [...palette()].sort((p, q) => contrast(q, base) - contrast(p, base))[0];
  l.surface = { b, ...l.surface, kind };
  if (kind === 'photo' && !l.surface.photo) queueMicrotask(() => pickSurfacePhoto(l));
}
function pickSurfacePhoto(l: Target) {
  fillTarget.v = { id: l.id, part: 'surface' };
  openPanel('fotos');
  say(`Elige o sube una foto en «Fotos»: rellenará ${l.type === 'shape' ? 'la figura' : 'el elemento'}.`);
}
const surfIs = (...k: Surface['kind'][]) => (l: Target) => Boolean(l.surface && k.includes(l.surface.kind) && (l.type !== 'shape' || l.filled));
const SURFACE_FIELDS: Field[] = [
  { t: 'color', k: 'surface.b', label: 'Color 2', when: surfIs('gradient', 'pattern'), get: (l) => surfOf(l).b, put: (l, v) => putSurf(l, { b: v }) },
  { t: 'range', k: 'surface.angle', label: 'Ángulo', min: 0, max: 360, step: 5, unit: '°', when: surfIs('gradient'), get: (l) => surfOf(l).angle, put: (l, v) => putSurf(l, { angle: Number(v) }) },
  {
    t: 'choice', look: 'thumbs', k: 'surface.pattern', label: 'Motivo', cols: 4, when: surfIs('pattern'), options: Object.entries(PATTERNS),
    get: (l) => surfOf(l).pattern, put: (l, v) => putSurf(l, { pattern: v }),
    art: (v, l) => backThumb({ ...surfOf(l), kind: 'pattern', pattern: v as PatternId, tile: shownTile(surfOf(l).tile) } as Background, 'round', 44),
    artKey: (l) => { const f = surfOf(l); return `${f.a}|${f.b}|${shownTile(f.tile)}`; },
  },
  { t: 'range', k: 'surface.tile', label: 'Tamaño', min: 1, max: 15, step: 0.5, unit: 'mm', when: surfIs('pattern'), get: (l) => surfOf(l).tile, put: (l, v) => putSurf(l, { tile: Number(v) }) },
  { t: 'actions', items: [['surface-photo', 'Elegir foto…']], when: surfIs('photo') },
];
const GRAIN: Field = { t: 'range', k: 'grain', label: 'Textura', min: 0, max: 1, step: 0.05, unit: '%', def: () => 0 };

const LAYOUT: Group = {
  title: 'Disposición',
  fields: [
    { t: 'pair', a: { k: 'x', label: 'X', min: -100, max: 100, step: 0.5, unit: 'mm' }, b: { k: 'y', label: 'Y', min: -100, max: 100, step: 0.5, unit: 'mm' } },
    { t: 'num', k: 'rot', label: 'Giro', min: -180, max: 180, step: 1, unit: '°', put: (l, v) => girarA(l as Layer, Number(v)), btn: ['rot90', '↻ 90°', 'Girar 90° a la derecha'] },
    {
      t: 'actions',
      items: [
        ['center-h', 'Centrar en horizontal', svg('<path d="M10 2.5v15"/><rect x="5" y="6" width="10" height="8" rx="1.5"/>')],
        ['center-v', 'Centrar en vertical', svg('<path d="M2.5 10h15"/><rect x="6" y="5" width="8" height="10" rx="1.5"/>')],
        ['front', 'Al frente', svg('<rect x="3" y="3" width="9" height="9" rx="1.5"/><rect x="8" y="8" width="9" height="9" rx="1.5" fill="currentColor"/>')],
        ['back', 'Al fondo', svg('<rect x="8" y="8" width="9" height="9" rx="1.5" fill="currentColor"/><rect x="3" y="3" width="9" height="9" rx="1.5" fill="var(--paper)"/>')],
      ],
    },
  ],
};

/* sombra: presets y «Personalizar» */
const offset = (l: Target) => l.shadowX !== undefined || l.shadowY !== undefined || l.shadowBlur !== undefined;
const SUAVE = { shadowX: 0.3, shadowY: 0.5, shadowBlur: 1.2 };
const NITIDA = { shadowX: 0.6, shadowY: 0.6, shadowBlur: 0 };
const near = (a: number, b: number) => Math.abs(a - b) < 0.01;
function shadowPreset(l: Target) {
  const o = offset(l);
  const sx = o ? l.shadowX ?? 0 : 0, sy = o ? l.shadowY ?? l.shadow : l.shadow, blur = o ? l.shadowBlur ?? 0 : l.shadow;
  if (!sx && !sy && !blur) return 'none';
  if (!o) return '';
  if (near(sx, NITIDA.shadowX) && near(sy, NITIDA.shadowY) && blur === 0) return l.outline > 0 ? 'contorno' : 'nitida';
  if (near(sx, SUAVE.shadowX) && near(sy, SUAVE.shadowY) && near(blur, SUAVE.shadowBlur)) return 'suave';
  return '';
}
function applyShadow(l: Target, v: string) {
  const was = shadowPreset(l);
  if (v === 'none') { l.shadow = 0; delete l.shadowX; delete l.shadowY; delete l.shadowBlur; return; }
  l.shadow = 0;
  Object.assign(l, v === 'suave' ? SUAVE : NITIDA);
  if (v === 'contorno') l.outline = l.outline || 0.6;
  if (v === 'nitida' && was === 'contorno') l.outline = 0;
}
/** Editar a mano pasa la sombra clásica a la desplazada sin que salte. */
const shadowPut = (k: string) => (l: Target, v: number) => {
  if (!offset(l)) Object.assign(l, { shadowX: 0, shadowY: l.shadow, shadowBlur: l.shadow });
  l[k] = v;
};

const ALIGN_ICON: Record<string, string> = { left: '<path d="M3.5 5.5h13M3.5 10h7.5M3.5 14.5h10.5"/>', center: '<path d="M3.5 5.5h13M6.2 10h7.6M4.8 14.5h10.4"/>', right: '<path d="M3.5 5.5h13M9 10h7.5M6 14.5h10.5"/>' };
const MASK_ICON: Record<string, string> = {
  none: '<rect x="3.5" y="3.5" width="13" height="13" rx="1"/><path d="m4 16 12-12"/>',
  circle: '<circle cx="10" cy="10" r="6.5"/>',
  rounded: '<rect x="3.5" y="3.5" width="13" height="13" rx="3.8"/>',
  rect: '<rect x="2.5" y="5.5" width="15" height="9" rx="0.5"/>',
  arch: '<path d="M3.5 16.5V10a6.5 6.5 0 0 1 13 0v6.5Z"/>',
  star: `<path d="${Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 3.3 : 7.2;
    return `${i ? 'L' : 'M'}${(10 + Math.cos(a) * r).toFixed(1)} ${(10.6 + Math.sin(a) * r).toFixed(1)}`;
  }).join('')}Z"/>`,
  heart: '<path d="M10 16.5C4.2 12.6 2.6 9.6 3.6 7.1c1-2.5 4.4-3 6.4-.6 2-2.4 5.4-1.9 6.4.6 1 2.5-.6 5.5-6.4 9.4Z"/>',
};
const MODE_SHORT: Record<string, string> = { color: 'Color', bn: 'BN', sepia: 'Sepia', vintage: 'Vintage', duo: 'Duotono', tri: 'Tritono', stencil: 'Esténcil', halftone: 'Semitono', poster: 'Póster', palette: 'Paleta' };

function arc(l: Target, where: 'top' | 'bottom') { ACTIONS[where === 'top' ? 'arc-top' : 'arc-bottom'](l as Layer); }

export const SCHEMA: Record<LayerType, Group[]> = {
  text: [
    {
      title: 'Texto',
      fields: [
        { t: 'textarea', k: 'text', label: 'Frase' },
        { t: 'font', k: 'font', label: 'Fuente' },
        { t: 'range', k: 'size', label: 'Tamaño', min: 1.5, max: 30, step: 0.5, unit: 'mm' },
        { t: 'color', k: 'color', label: 'Color', when: (l) => !pen(l) && (!l.gradient || esDePlumon(l.font)) },
        { t: 'color', k: 'color', label: 'Color de arriba', when: (l) => !pen(l) && l.gradient && !esDePlumon(l.font) },
        { t: 'color', k: 'fill2', label: 'Color de abajo', when: (l) => !pen(l) && l.gradient && !esDePlumon(l.font), def: (l) => mix(l.color, '#000000', 0.4) },
        { t: 'toggle', k: 'gradient', label: 'En degradado', when: (l) => !pen(l) && !esDePlumon(l.font), put: (l, v) => { l.gradient = v; if (v) l.fill2 ??= mix(l.color, '#000000', 0.4); } },
        {
          t: 'choice', look: 'icons', k: 'align', label: 'Alineación', when: (l) => !l.curve, options: [['left', 'A la izquierda'], ['center', 'Centrado'], ['right', 'A la derecha']],
          get: (l) => alignOf(l as TextLayer) ?? 'center', put: (l, v) => alinear(l as TextLayer, v === 'center' ? undefined : v), art: (v) => svg(ALIGN_ICON[v]),
        },
        { t: 'range', k: 'spacing', label: 'Espaciado', min: -1, max: 4, step: 0.1, unit: 'mm' },
      ],
    },
    {
      title: 'Curva',
      fields: [
        {
          t: 'choice', look: 'segment', k: 'curve-dir', label: 'Dirección de la curva', hideLabel: true,
          options: [['top', '⌒ Arriba'], ['flat', '— Recto'], ['bottom', '⌣ Abajo']],
          get: (l) => (l.curve > 0 ? 'top' : l.curve < 0 ? 'bottom' : 'flat'),
          put: (l, v) => { delete l.corner; if (v === 'flat') l.curve = 0; else arc(l, v); },
        },
        {
          t: 'range', k: 'curve', label: 'Intensidad', min: 1, max: 200, step: 1, when: (l) => l.curve !== 0,
          get: (l) => Math.abs(l.curve), put: (l, v) => (l.curve = Math.sign(l.curve || 1) * v),
        },
        {
          t: 'range', k: 'corner', label: 'Correr por la esquina', min: -20, max: 20, step: 0.5, unit: 'mm', when: (l) => l.corner !== undefined,
          get: (l) => l.corner ?? 0, put: (l, v) => (l.corner = v),
        },
      ],
    },
    {
      title: 'Contorno',
      fields: [
        { t: 'range', k: 'outline', label: 'Grosor', min: 0, max: 2.5, step: 0.1, unit: 'mm' },
        { t: 'color', k: 'outlineColor', label: 'Color', when: (l) => l.outline > 0 },
      ],
    },
    {
      title: 'Sombra',
      fields: [
        {
          t: 'choice', look: 'chips', k: 'shadow-preset', label: 'Sombra', hideLabel: true,
          options: [['none', 'Ninguna'], ['suave', 'Suave'], ['nitida', 'Nítida'], ['contorno', 'Contorno + sombra']],
          get: shadowPreset, put: applyShadow,
        },
        { t: 'range', k: 'shadowX', label: 'X', min: -3, max: 3, step: 0.1, unit: 'mm', in: 'Personalizar', put: shadowPut('shadowX') },
        { t: 'range', k: 'shadowY', label: 'Y', min: -3, max: 3, step: 0.1, unit: 'mm', in: 'Personalizar', def: (l) => l.shadow, put: shadowPut('shadowY') },
        { t: 'range', k: 'shadowBlur', label: 'Difuminar', min: 0, max: 3, step: 0.1, unit: 'mm', in: 'Personalizar', def: (l) => (offset(l) ? 0 : l.shadow), put: shadowPut('shadowBlur') },
        { t: 'color', k: 'shadowColor', label: 'Color', in: 'Personalizar' },
      ],
    },
    LAYOUT,
  ],
  image: [
    {
      title: 'Imagen',
      fields: [
        { t: 'actions', items: [['replace-photo', 'Cambiar foto'], ['cutout', 'Quitar fondo…'], ['fit', 'Llenar la cara']] },
        { t: 'range', k: 'w', label: 'Tamaño', min: 5, max: 200, step: 0.5, unit: 'mm' },
        { t: 'toggle', k: 'flip', label: 'Espejo' },
      ],
    },
    {
      title: 'Recorte',
      fields: [
        { t: 'choice', look: 'icons', k: 'mask.shape', label: 'Forma del recorte', hideLabel: true, options: Object.entries(MASKS), art: (v) => svg(MASK_ICON[v]) },
        { t: 'range', k: 'mask.size', label: 'Tamaño', min: 10, max: () => side(), step: 0.5, unit: 'mm', when: (l) => l.mask.shape !== 'none' && l.mask.shape !== 'rect' },
        { t: 'range', k: 'mask.size', label: 'Ancho', min: 10, max: () => side(), step: 0.5, unit: 'mm', when: (l) => l.mask.shape === 'rect' },
        { t: 'range', k: 'mask.h', label: 'Alto', min: 10, max: () => side(), step: 0.5, unit: 'mm', when: (l) => l.mask.shape === 'rect' },
        { t: 'range', k: 'mask.stroke', label: 'Borde', min: 0, max: 4, step: 0.1, unit: 'mm', when: (l) => l.mask.shape !== 'none' },
        { t: 'color', k: 'mask.color', label: 'Color del borde', when: (l) => l.mask.shape !== 'none' && l.mask.stroke > 0 },
      ],
    },
    {
      title: 'Efectos',
      fields: [
        {
          // un toque: modo + colores + ajustes que combinan bien; después se afina en «Personalizar»
          t: 'choice', look: 'thumbs', k: 'filter.preset', label: 'Efectos', hideLabel: true, cols: 4,
          options: [['original', 'Original'], ...FILTER_PRESETS.map((p) => [p.id, p.name] as Opt)],
          get: (l) => (plainFilter((l as ImageLayer).filter) ? 'original' : FILTER_PRESETS.find((p) => isPreset((l as ImageLayer).filter, p))?.id ?? ''),
          put: (l, v) => {
            const f = (l as ImageLayer).filter;
            if (v === 'original') { Object.assign(f, { mode: 'color', bright: 0, contrast: 0, sat: 0 }); return; }
            const p = FILTER_PRESETS.find((x) => x.id === v);
            if (p) (l as ImageLayer).filter = withPreset(f, p);
          },
          art: (v, l) => filterThumb(l.photo, v === 'original' ? { ...l.filter, mode: 'color', bright: 0, contrast: 0, sat: 0 } : withPreset(l.filter, FILTER_PRESETS.find((p) => p.id === v)!)),
          artKey: (l) => `${l.photo}|${bitmaps.has(l.photo)}`,
        },
        {
          t: 'choice', look: 'thumbs', k: 'filter.mode', label: 'Modo', cols: 5, in: 'Personalizar',
          options: Object.keys(MODES).map((m) => [m, MODE_SHORT[m]] as Opt),
          // «Paleta» toma los colores del botón en el momento de elegirla
          // (los de dos o tres tintas, los de la paleta)
          put: (l, v) => { Object.assign(l.filter, { mode: v }, filterInks(l, v)); },
          art: (v, l) => filterThumb(l.photo, { ...l.filter, mode: v, ...filterInks(l, v) }),
          artKey: (l) => `${l.photo}|${bitmaps.has(l.photo)}|${filterKey({ ...l.filter, mode: 'color' })}|${paletteInks(S.d, l.id).join()}|${palette().join()}|${l.filter.dark}${l.filter.light}`,
        },
        { t: 'actions', items: [['palette-refresh', 'Tomar de nuevo los colores del botón']], when: (l) => l.filter.mode === 'palette', in: 'Personalizar' },
        { t: 'color', k: 'filter.dark', label: 'Sombras', when: (l) => usesInks(l.filter), in: 'Personalizar' },
        { t: 'color', k: 'filter.mid', label: 'Medios', when: (l) => l.filter.mode === 'tri', def: (l) => midOf((l as ImageLayer).filter), in: 'Personalizar' },
        { t: 'color', k: 'filter.light', label: 'Luces', when: (l) => usesInks(l.filter), in: 'Personalizar' },
        { t: 'range', k: 'filter.cut', label: 'Corte', min: 0.05, max: 0.95, step: 0.01, unit: '%', when: (l) => l.filter.mode === 'stencil', def: () => 50, get: (l) => ((l as ImageLayer).filter.cut ?? 50) / 100, put: (l, v) => ((l as ImageLayer).filter.cut = Math.round(Number(v) * 100)), in: 'Personalizar' },
        { t: 'range', k: 'filter.dots', label: 'Puntos', min: 15, max: 150, step: 1, when: (l) => l.filter.mode === 'halftone', def: () => 60, in: 'Personalizar' },
        { t: 'range', k: 'filter.levels', label: 'Tonos', min: 2, max: 8, step: 1, when: (l) => l.filter.mode === 'poster', in: 'Personalizar' },
        { t: 'range', k: 'filter.bright', label: 'Brillo', min: -100, max: 100, step: 1, in: 'Personalizar' },
        { t: 'range', k: 'filter.contrast', label: 'Contraste', min: -100, max: 100, step: 1, in: 'Personalizar' },
        { t: 'range', k: 'filter.sat', label: 'Saturación', min: -100, max: 100, step: 1, in: 'Personalizar' },
      ],
    },
    LAYOUT,
  ],
  shape: [
    {
      title: 'Forma',
      fields: [
        { t: 'figure', k: 'figure', label: 'Figura', when: (l) => !l.vivo && !l.drawing },
        { t: 'pair', lock: true, a: { k: 'w', label: 'Ancho', min: 1, max: 200, step: 0.5, unit: 'mm' }, b: { k: 'h', label: 'Alto', min: 1, max: 200, step: 0.5, unit: 'mm' } },
        { t: 'range', k: 'points', label: 'Puntas', min: 3, max: 48, step: 1, when: (l) => param(l).points !== undefined, def: (l) => param(l).points ?? 5 },
        { t: 'range', k: 'inner', label: 'Profundidad', min: 0.05, max: 0.98, step: 0.01, when: (l) => param(l).inner !== undefined, def: (l) => param(l).inner ?? 0.5 },
      ],
    },
    {
      title: 'Relleno',
      fields: [
        {
          t: 'choice', look: 'segment', k: 'fill-mode', label: 'Relleno', hideLabel: true,
          options: [['none', 'Ninguno'], ['solid', 'Liso'], ['gradient', 'Degradado'], ['pattern', 'Tejido'], ['photo', 'Foto']],
          get: (l) => (!l.filled ? 'none' : l.surface?.kind ?? (l.gradient ? 'gradient' : 'solid')),
          put: (l, v) => {
            l.filled = v !== 'none';
            l.gradient = v === 'gradient';
            if (l.gradient) l.fill2 ??= mix(l.fill, '#000000', 0.4);
            setSurface(l, v === 'pattern' || v === 'photo' ? v : undefined);
          },
        },
        { t: 'color', k: 'fill', label: 'Color', when: (l) => l.filled && !l.gradient && l.surface?.kind !== 'photo' },
        { t: 'color', k: 'fill', label: 'Arriba', when: (l) => l.filled && l.gradient },
        { t: 'color', k: 'fill2', label: 'Abajo', when: (l) => l.filled && l.gradient, def: (l) => mix(l.fill, '#000000', 0.4) },
        ...SURFACE_FIELDS,
        { ...GRAIN, when: (l) => l.filled },
      ],
    },
    {
      title: 'Borde',
      fields: [
        { t: 'range', k: 'stroke', label: 'Grosor', min: 0, max: 5, step: 0.1, unit: 'mm' },
        { t: 'color', k: 'strokeColor', label: 'Color', when: (l) => l.stroke > 0 },
        {
          t: 'choice', look: 'segment', k: 'dash-mode', label: 'Tipo de borde', hideLabel: true, when: (l) => l.stroke > 0,
          options: [['solid', 'Continuo'], ['dash', 'Costura']],
          get: (l) => (l.dash > 0 ? 'dash' : 'solid'),
          put: (l, v) => (l.dash = v === 'dash' ? 1.2 : 0),
        },
        { t: 'range', k: 'dash', label: 'Puntada', min: 0.3, max: 5, step: 0.1, unit: 'mm', when: (l) => l.stroke > 0 && l.dash > 0 },
      ],
    },
    LAYOUT,
  ],
};

/** Un hueco sin foto: lo único que falta es elegirla; los filtros y «Quitar fondo» vienen después. */
// una letra de un trazo no tiene contorno ni sombra: es una línea (los grupos se esconden solos si no les queda nada)
for (const g of SCHEMA.text.filter((x) => x.title === 'Contorno' || x.title === 'Sombra'))
  g.fields = g.fields.map((f) => { const was = (f as { when?: When }).when; return { ...f, when: (l: Target) => !esDePlumon(l.font) && (was?.(l) ?? true) } as Field; });

const EMPTY_PHOTO: Group[] = [
  {
    title: 'Imagen',
    fields: [
      { t: 'actions', items: [['replace-photo', 'Elegir foto']], main: true },
      { t: 'range', k: 'w', label: 'Tamaño', min: 5, max: 200, step: 0.5, unit: 'mm' },
    ],
  },
  SCHEMA.image.find((g) => g.title === 'Recorte')!,
  LAYOUT,
];

/* ---------- elementos de la biblioteca (capas de imagen con `asset:`) ---------- */

const assetInfo = (l: Target) => assetOf(l.photo);
const IMAGE_STYLE = SCHEMA.image.filter((g) => g.title === 'Efectos');
const ASSET_MAIN: Group = {
  title: 'Elemento',
  fields: [
    { t: 'info', k: 'photo', label: 'Elemento', get: (l) => assetInfo(l)?.label ?? '—' },
    { t: 'actions', items: [['change-asset', 'Cambiar elemento']] },
    { t: 'range', k: 'w', label: 'Ancho', min: 3, max: 200, step: 0.5, unit: 'mm' },
    { t: 'toggle', k: 'flip', label: 'Espejo' },
  ],
};
/** Solo los assets de una tinta (`recolor`) se pueden teñir. */
const ASSET_TINT: Group = {
  title: 'Color',
  fields: [
    {
      t: 'choice', look: 'segment', k: 'tint-mode', label: 'Color del elemento', hideLabel: true,
      options: [['original', 'Original'], ['solid', 'Liso'], ['gradient', 'Degradado'], ['pattern', 'Tejido'], ['photo', 'Foto']],
      get: (l) => (!l.tint ? 'original' : l.surface?.kind ?? 'solid'),
      put: (l, v) => {
        if (v === 'original') { delete l.tint; delete l.surface; delete l.grain; return; }
        l.tint ??= accent();
        setSurface(l, v === 'solid' ? undefined : v);
      },
    },
    { t: 'color', k: 'tint', label: 'Color', when: (l) => Boolean(l.tint) && l.surface?.kind !== 'photo' },
    ...SURFACE_FIELDS,
    { ...GRAIN, when: (l) => Boolean(l.tint) },
  ],
};
/* ilustraciones (línea + acento): la línea, el acento y el cuerpo se pintan por separado */
type Part = 'accent' | 'body';
const PART_DEF: Record<Part, [Fill['kind'], string]> = { accent: ['solid', ILLO_DEFAULT.accent], body: ['none', '#ffffff'] };
const partOf = (l: Target, p: Part) => fillOf(l.illo?.[p], ...PART_DEF[p]);
const putPart = (l: Target, p: Part, patch: Partial<Fill>) => { l.illo ??= {}; l.illo[p] = { ...partOf(l, p), ...patch }; };
const kindIs = (p: Part, ...k: Fill['kind'][]) => (l: Target) => k.includes(partOf(l, p).kind);
function fillFields(p: Part, label: string): Field[] {
  const kinds: Opt[] = [['solid', 'Liso'], ['gradient', 'Degradado'], ['pattern', 'Tejido'], ['photo', 'Foto']];
  return [
    {
      t: 'choice', look: 'segment', k: `illo.${p}.kind`, label, options: p === 'body' ? [['none', 'Nada'], ...kinds] : kinds,
      get: (l) => partOf(l, p).kind, put: (l, v) => putPart(l, p, { kind: v }),
    },
    { t: 'color', k: `illo.${p}.a`, label: p === 'body' ? 'Color del relleno' : 'Color', when: kindIs(p, 'solid', 'gradient', 'pattern'), get: (l) => partOf(l, p).a, put: (l, v) => putPart(l, p, { a: v }) },
    { t: 'color', k: `illo.${p}.b`, label: 'Color 2', when: kindIs(p, 'gradient', 'pattern'), get: (l) => partOf(l, p).b, put: (l, v) => putPart(l, p, { b: v }) },
    { t: 'range', k: `illo.${p}.angle`, label: 'Ángulo', min: 0, max: 360, step: 5, unit: '°', when: kindIs(p, 'gradient'), get: (l) => partOf(l, p).angle, put: (l, v) => putPart(l, p, { angle: Number(v) }) },
    {
      t: 'choice', look: 'thumbs', k: `illo.${p}.pattern`, label: 'Motivo', cols: 4, when: kindIs(p, 'pattern'), options: Object.entries(PATTERNS),
      get: (l) => partOf(l, p).pattern, put: (l, v) => putPart(l, p, { pattern: v }),
      art: (v, l) => backThumb({ ...partOf(l, p), kind: 'pattern', pattern: v as PatternId, tile: shownTile(partOf(l, p).tile) } as Background, 'round', 44),
      artKey: (l) => { const f = partOf(l, p); return `${f.a}|${f.b}|${shownTile(f.tile)}`; },
    },
    { t: 'range', k: `illo.${p}.tile`, label: 'Tamaño', min: 2, max: 15, step: 0.5, unit: 'mm', when: kindIs(p, 'pattern'), get: (l) => partOf(l, p).tile, put: (l, v) => putPart(l, p, { tile: Number(v) }) },
    { t: 'actions', items: [[`illo-photo-${p}`, 'Elegir foto…']], when: kindIs(p, 'photo') },
  ];
}
const ILLO_COLORS: Group = {
  title: 'Colores de la ilustración',
  fields: [
    { t: 'color', k: 'illo.line', label: 'Línea', get: (l) => l.illo?.line ?? ILLO_DEFAULT.line, put: (l, v) => { l.illo ??= {}; l.illo.line = v; } },
    ...fillFields('accent', 'Acento'),
    { t: 'actions', items: [['illo-reset', 'Colores originales']], when: (l) => Boolean(l.illo) },
  ],
};
const ILLO_BODY: Group = { title: 'Relleno del cuerpo', fields: fillFields('body', 'Relleno') };
const assetGroups = (l: Layer): Group[] => [
  ASSET_MAIN,
  ...(l.type === 'image' && isIllo(l.photo) ? [ILLO_COLORS, ILLO_BODY] : assetInfo(l)?.recolor ? [ASSET_TINT] : []),
  ...IMAGE_STYLE, LAYOUT,
];

/* ---------- marco (Design.frame) ---------- */

type Ink = 'a' | 'b' | 'c' | 'd';
const frameInfo = (d: Target) => FRAMES[d.frame.id as FrameId] as { label: string; inks: readonly Ink[]; gap: boolean } & Record<Ink, string | undefined>;
const INK_NAME: Record<Ink, string> = { a: 'Base', b: 'Motivo', c: 'Acento', d: 'Acento 2' };
const inkField = (i: Ink): Field => ({
  t: 'color', k: `frame.${i}`, label: INK_NAME[i],
  when: (d) => frameInfo(d).inks.includes(i), def: (d) => frameInfo(d)[i] ?? d.frame.b,
});
/** Huecos en el marco que ya tienen texto encima. */
function bandTexts() {
  const over = onFrame(S.d);
  const used = { top: false, bottom: false };
  for (const l of S.d.layers) if (over(l)) used[l.y < 0 ? 'top' : 'bottom'] = true;
  return used;
}
const FRAME_GROUP: Group = {
  title: 'Marco',
  fields: [
    { t: 'info', k: 'frame.id', label: 'Marco', get: (d) => frameInfo(d).label },
    { t: 'actions', items: [['frame-change', 'Cambiar…'], ['frame-remove', 'Quitar']] },
    { t: 'range', k: 'frame.width', label: 'Grosor', min: FRAME_WIDTH.min, max: FRAME_WIDTH.max, step: 0.5, unit: 'mm', sized: true },
    { t: 'range', k: 'frame.dens', label: 'Motivos', min: FRAME_DENS.min, max: FRAME_DENS.max, step: 0.1, unit: '%', def: () => 1, when: (d) => !FRAME_FIXED.includes(d.frame.id) },
    { t: 'range', k: 'frame.alpha', label: 'Opacidad', min: 0.3, max: 1, step: 0.05, unit: '%', def: () => 1 },
    {
      t: 'choice', look: 'segment', k: 'frame.gap', label: 'Espacio para texto', when: (d) => frameInfo(d).gap, def: () => 'none',
      options: [['none', 'Ninguno'], ['top', 'Arriba'], ['bottom', 'Abajo'], ['both', 'Ambos']],
    },
    { t: 'range', k: 'frame.gapSize', label: 'Largo del espacio', min: FRAME_GAP_SIZE.min, max: FRAME_GAP_SIZE.max, step: 0.05, unit: '%', def: () => 1, when: (d) => frameInfo(d).gap && (d.frame.gap ?? 'none') !== 'none' },
    { t: 'actions', items: [['frame-text', 'Escribir en el marco']], when: (d) => frameInfo(d).gap && (d.frame.gap ?? 'none') !== 'none' },
  ],
};
const swatches = (cs: string[]) => `<span class="paleta-mini">${cs.map((c) => `<i style="background:${c}"></i>`).join('')}</span>`;
/** Reparto de la paleta en el marco. */
const combo = (id: string) => combos(palette()).find((c) => c.id === id)!;
const FRAME_COLORS: Group = {
  title: 'Colores del marco',
  fields: [
    {
      t: 'choice', look: 'thumbs', k: 'frame.palette', label: 'Combinaciones', cols: 4,
      options: combos(PALETTES[0].colors).map((p) => [p.id, p.label] as Opt),
      art: (v) => { const p = combo(v); return swatches([p.a, p.b, p.c, p.d]); }, artKey: () => palette().join(),
      get: (d) => combos(palette()).find((p) => frameInfo(d).inks.every((i) => (d.frame[i] ?? '').toLowerCase() === p[i]))?.id ?? '',
      put: (d, v) => { pinPalette(); const p = combo(v); for (const i of frameInfo(d).inks) d.frame[i] = p[i]; },
    },
    inkField('a'), inkField('b'), inkField('c'), inkField('d'),
    { t: 'actions', items: [['frame-swap', 'Invertir base y motivo']], when: (d) => frameInfo(d).inks.includes('b') },
  ],
};
const FRAME_EXTRA: Group = {
  title: 'Acabado del marco',
  fields: [
    { t: 'range', k: 'frame.line', label: 'Filete interior', min: 0, max: 1.5, step: 0.1, unit: 'mm', def: () => 0 },
    { t: 'color', k: 'frame.lineColor', label: 'Color del filete', when: (d) => (d.frame.line ?? 0) > 0, def: (d) => frameInk(d.frame) },
    { t: 'toggle', k: 'frame.shade', label: 'Sombra hacia adentro' },
  ],
};

/** Pone un texto sobre el tramo liso que esté libre (arriba primero). */
function writeOnFrame() {
  const fr = S.d.frame;
  if (!fr || !framesFit(S.d.shape)) return;
  const gap: FrameGap = fr.gap ?? 'none';
  if (gap === 'none') return;
  const used = bandTexts();
  const where = gap === 'both' ? (used.top && !used.bottom ? 'bottom' : 'top') : gap;
  addLayer(onBand(S.d.shape, fr, where === 'top' ? 'ESCRIBE AQUÍ' : 'Y AQUÍ', where));
  say('Texto sobre el marco. Doble clic para escribir.');
}

/** Un tejido tono sobre tono es bonito en el botón, pero en chico todos los motivos se ven iguales: ahí va con contraste. */
const readable = (bg: Target) => (deltaE(bg.a, bg.b) < 22 || (bg.alpha ?? 1) < 0.5 ? { b: inkFrom(palette(), bg.a), alpha: 1 } : {});

const BG_KINDS: Opt[] = [['solid', 'Liso'], ['gradient', 'Degradado'], ['pattern', 'Tejido']];
/** Sin selección: la pieza y su fondo. El nombre está arriba y las copias, en Imprimir. */
const BACK_GROUP: Group = {
  title: 'Fondo',
  fields: [
    { t: 'choice', look: 'segment', k: 'bg.kind', label: 'Tipo de fondo', hideLabel: true, options: BG_KINDS, when: (d) => isButton(d.shape) },
    { t: 'choice', look: 'segment', k: 'bg.kind', label: 'Tipo de fondo', hideLabel: true, options: [['none', 'Ninguno'], ...BG_KINDS], when: (d) => !isButton(d.shape) },
    { t: 'color', k: 'bg.a', label: 'Color', when: (d) => d.bg.kind !== 'none' },
    { t: 'color', k: 'bg.b', label: 'Color 2', when: (d) => d.bg.kind === 'gradient' || isPattern(d) },
    { t: 'range', k: 'bg.angle', label: 'Ángulo', min: 0, max: 360, step: 5, unit: '°', when: (d) => d.bg.kind === 'gradient' },
    {
      t: 'choice', look: 'thumbs', k: 'bg.pattern', label: 'Motivo', hideLabel: true, cols: 4, when: isPattern, options: Object.entries(PATTERNS), in: 'Cambiar motivo',
      art: (v, d) => backThumb({ ...d.bg, ...readable(d.bg), kind: 'pattern', pattern: v as PatternId, tile: shownTile(d.bg.tile) }, d.shape, 52),
      artKey: (d) => `${d.shape}|${palette().join()}|${d.bg.a}|${d.bg.b}|${d.bg.c}|${shownTile(d.bg.tile)}|${d.bg.rot}|${d.bg.alpha}`,
    },
    { t: 'range', k: 'bg.tile', label: 'Tamaño', min: 3, max: 25, step: 0.5, unit: 'mm', when: isPattern },
    { t: 'color', k: 'bg.c', label: 'Acento', when: (d) => isPattern(d) && PATTERNS_C.includes(d.bg.pattern), def: (d) => accentOf(d.bg) },
    { t: 'range', k: 'bg.rot', label: 'Giro', min: -180, max: 180, step: 5, unit: '°', when: isPattern },
    { t: 'range', k: 'bg.alpha', label: 'Intensidad', min: 0, max: 1, step: 0.05, unit: '%', when: isPattern, def: () => 1 },
  ],
};
const CORNERS_GROUP: Group = {
  title: 'Esquinas',
  // es de la botonera, no del diseño: vale para todos los cuadrados y se guarda en este navegador
  fields: [
    { t: 'range', k: 'corner.face', label: 'Cara', min: 0, max: 15, step: 0.5, unit: 'mm', get: () => corner.face, put: (_d, v) => setCorner('face', Number(v)) },
    { t: 'range', k: 'corner.cut', label: 'Corte', min: 0, max: 20, step: 0.5, unit: 'mm', get: () => corner.cut, put: (_d, v) => setCorner('cut', Number(v)) },
  ],
};
const TEXTURE_GROUP: Group = {
  title: 'Textura',
  fields: [{ t: 'range', k: 'bg.grain', label: 'Grano de impresión', min: 0, max: 1, step: 0.05, unit: '%' }],
};

/** Cabecera de una capa: la opacidad vive en un popover. */
const HEAD: Field[] = [{ t: 'range', k: 'opacity', label: 'Opacidad', min: 0, max: 1, step: 0.05, unit: '%' }];

/* ---------- lectura y escritura ---------- */

const insp = document.querySelector<HTMLElement>('.inspector')!;
const head = document.querySelector<HTMLElement>('[data-inspector-head]')!;
const root = document.querySelector<HTMLElement>('[data-inspector]')!;
const title = document.querySelector<HTMLElement>('[data-inspector-title]')!;

// el alto del rectángulo vale lo que el ancho mientras no se toque
const get = (o: Target, path: string) => path === 'mask.h' ? ((o as any).mask.h ?? (o as any).mask.size) : path.split('.').reduce((v, k) => v?.[k], o);
const set = (o: Target, path: string, v: unknown) => {
  const keys = path.split('.');
  const end = keys.pop()!;
  keys.reduce((x, k) => x[k], o)[end] = v;
};

const target = (): Target => layer() ?? S.d;
const kind = () => { const l = layer(); return isAsset(l) ? 'asset' : l?.type ?? 'design'; };
/** Sin selección: Textos → Fondo → Marco (si hay) → Textura. Un elemento de la biblioteca tiene su propio esquema. */
const groups = (): Group[] => {
  const l = layer(), word = wordGroup(picked());
  if (S.many.length > 1) return word ? [word] : [];
  if (l?.type === 'image' && !l.photo) return EMPTY_PHOTO;
  const cricut = l && plumonGroup(l);
  if (isAsset(l)) return [...(cricut ? [cricut] : []), ...assetGroups(l).filter((g) => seMuestra(l, g.title))];
  if (l) return [...(word ? [word] : []), ...vivoGroups(l), ...(cricut ? [cricut] : []), ...SCHEMA[l.type].filter((g) => !(g.title === 'Borde' && l.vivo?.tipo === 'qr') && seMuestra(l, g.title))];
  const button = isButton(S.d.shape);
  return [
    productGroup(),
    cartaGroup(),
    plumonDisenoGroup(),
    // lo primero que se cambia es el nombre
    textsGroup(),
    ...vivoGroups(),
    BACK_GROUP,
    ...(S.d.frame && framesFit(S.d.shape) ? [FRAME_GROUP, FRAME_COLORS, FRAME_EXTRA] : []),
    ...(S.d.shape === 'square' ? [CORNERS_GROUP] : []),
    ...(button ? [TEXTURE_GROUP] : []),
  ].filter((g): g is Group => Boolean(g));
};
const fieldAt = (g: string, f: string): Field => (g === 'h' ? HEAD : groups()[Number(g)].fields)[Number(f)];

/** El campo de un control (en un par, el de su mitad) y el par si lo hay. */
function fieldOf(el: HTMLElement): { f: Field | Num; pair?: Extract<Field, { t: 'pair' }>; sub?: 'a' | 'b' } | undefined {
  const host = el.closest<HTMLElement>('[data-f]');
  if (!host) return;
  const f = fieldAt(host.dataset.g!, host.dataset.f!);
  if (f.t === 'pair') { const sub = el.dataset.s as 'a' | 'b'; return { f: f[sub], pair: f, sub }; }
  return { f };
}

const isNum = (f: Field | Num): f is Num => 'step' in f;
const read = (f: Base, t: Target) => {
  const v = f.get ? f.get(t) : get(t, f.k);
  return v ?? f.def?.(t) ?? (isNum(f as Field) ? 0 : undefined);
};
const write = (f: Base, t: Target, v: unknown) => (f.put ? f.put(t, v) : set(t, f.k, v));
const scaleOf = (f: Num) => (f.unit === '%' ? 100 : f.sized ? frameUnit(S.d.shape) : 1);
/** Los límites en mm se pensaron para un botón de 60: en un polo o una luneta crecen con el área. */
const room = (f: Num) => (f.unit === 'mm' && !isButton(S.d.shape) ? Math.max(1, side() / 60) : 1);
const maxOf = (f: Num, t: Target) => (typeof f.max === 'function' ? f.max(t) : Math.round(f.max * room(f) * 10) / 10);
/** Un mínimo negativo es un rango a los dos lados del centro: crece igual que el máximo. */
const minOf = (f: Num) => (f.min < 0 ? Math.round(f.min * room(f) * 10) / 10 : f.min);
const shown = (f: Num, v: number) => fmtNum(v * scaleOf(f), f.step * scaleOf(f));
const UNIT_NAME: Record<string, string> = { mm: 'milímetros', '°': 'grados', '%': 'por ciento' };

/* ---------- colores ---------- */

/** Los del diseño que no son de la paleta ni de sus tonos: una plantilla puede traer más de cinco. */
const extraColors = (shown: string[]) => colorsOf(S.d).filter((c) => !shown.includes(c)).slice(0, 8);
const swatch = (c: string) => `<button type="button" class="muestra" style="--c:${c}" data-color="${c}" aria-label="${c}" aria-pressed="false" title="${c}"></button>`;

/* ---------- html de cada campo ---------- */

let fid = 0;
const chevron = svg('<path d="m6 8 4 4 4-4"/>');

function numBox(f: Num, id: string, extra = '', aria = true) {
  const unit = f.unit ? `<span class="unidad" aria-hidden="true">${f.unit}</span>` : '';
  const label = aria ? ` aria-label="${esc(f.label)}${f.unit ? ` en ${UNIT_NAME[f.unit]}` : ''}"` : '';
  return `<span class="num-caja"><input id="${id}" class="num mono" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" data-k="${f.k}" data-num${label} ${extra} />${unit}</span>`;
}

/** Los rótulos se escapan siempre: el de un texto es el nombre de su capa, y ese puede venir en un enlace compartido. */
function fieldHtml(f: Field, gi: number | 'h', fi: number): string {
  const id = `f${++fid}`;
  const ref = `data-g="${gi}" data-f="${fi}"`;
  switch (f.t) {
    case 'actions': {
      const icons = f.items.every((x) => x[2]);
      return `<div class="acciones${icons ? ' iconos' : ''}" ${ref}>${f.items.map(([act, label, icon]) => icon
        ? `<button type="button" class="icono" data-act="${act}" aria-label="${esc(label)}" title="${esc(label)}">${icon}</button>`
        : `<button type="button" class="boton chico ${f.main ? 'subir' : 'secundario'}" data-act="${act}">${esc(label)}</button>`).join('')}</div>`;
    }
    case 'range':
      return `<div class="campo rango" ${ref}><label for="${id}">${esc(f.label)}</label><input id="${id}" type="range" min="${minOf(f)}" step="${f.step}" data-k="${f.k}" />${numBox(f, `${id}n`)}</div>`;
    case 'num':
      return `<div class="par" ${ref}><label class="num-campo" for="${id}"><span>${esc(f.label)}</span>${numBox(f, id, '', false)}</label>${f.btn ? `<button type="button" class="boton chico secundario" data-act="${f.btn[0]}" aria-label="${f.btn[2]}">${f.btn[1]}</button>` : ''}</div>`;
    case 'pair': {
      const half = (n: Num, s: 'a' | 'b') => `<label class="num-campo" for="${id}${s}"><span>${esc(n.label)}</span>${numBox(n, `${id}${s}`, `data-s="${s}"`, false)}</label>`;
      const lock = f.lock ? `<button type="button" class="cadena" data-lock aria-pressed="false" aria-label="Mantener proporción" title="Mantener proporción">${svg('<path d="M8.5 11.5 11.5 8.5M7 9.5 5.5 11a2.5 2.5 0 0 0 3.5 3.5L10.5 13M13 10.5 14.5 9A2.5 2.5 0 0 0 11 5.5L9.5 7"/>')}</button>` : '';
      return `<div class="par${f.lock ? ' con-cadena' : ''}" ${ref}>${half(f.a, 'a')}${lock}${half(f.b, 'b')}</div>`;
    }
    case 'color':
      return `<div class="campo color" ${ref}>
        <div class="color-cabeza"><span id="${id}l">${esc(f.label)}</span><span class="mono hex" data-hex></span></div>
        <div class="muestras" role="group" aria-labelledby="${id}l">
          <div class="muestras-fila"><span class="muestras-grupo" role="group" aria-label="Tu paleta" data-pal></span>
            <label class="muestra mas" title="Otro color"><input type="color" data-k="${f.k}" aria-label="Otro color para ${esc(f.label)}" />${svg('<path d="M10 5v10M5 10h10"/>')}</label>
          </div>
          <div class="muestras-fila chicas" role="group" aria-label="Tonos que combinan" data-kin></div>
          <div class="muestras-fila chicas" role="group" aria-label="También en este diseño" data-doc></div>
        </div>
        <p class="color-choca" data-clash hidden></p></div>`;
    case 'choice': {
      const cols = f.cols ? ` style="--cols:${f.cols}"` : '';
      return `<fieldset class="eleccion ${f.look}" ${ref}><legend class="${f.hideLabel ? 'visually-hidden' : ''}">${esc(f.label)}</legend>
        <div class="eleccion-opciones" role="radiogroup" aria-label="${esc(f.label)}"${cols}>${f.options.map(([v, t]) =>
          `<label title="${esc(t)}"><input type="radio" name="${id}" value="${v}" data-k="${f.k}" />${f.art ? `<span class="arte" data-art="${v}"></span>` : ''}<span class="${f.look === 'icons' ? 'visually-hidden' : 'eti'}">${esc(t)}</span></label>`).join('')}</div></fieldset>`;
    }
    case 'propio':
      return `<div class="vivo" ${ref}>${f.html()}</div>`;
    case 'info':
      return `<p class="info" ${ref}><span>${esc(f.label)}</span><strong data-info></strong></p>`;
    case 'toggle':
      return `<label class="check" ${ref}><input id="${id}" type="checkbox" data-k="${f.k}" /> ${esc(f.label)}</label>`;
    case 'textarea':
      return `<div class="campo" ${ref}><label for="${id}">${esc(f.label)}</label><textarea id="${id}" rows="${f.max ? 1 : 2}"${f.max ? ` maxlength="${f.max}"` : ''} data-k="${f.k}"></textarea></div>`;
    case 'font':
      return `<div class="campo fuente" ${ref}><span id="${id}l">${esc(f.label)}</span>
        <div class="fuente-fila">
          <button type="button" class="selector fuente-boton" data-fontpick aria-haspopup="listbox" aria-expanded="false" aria-labelledby="${id}l ${id}"><span id="${id}" class="selector-nombre" data-fontname></span>${chevron}</button>
          <div class="peso" role="radiogroup" aria-label="Grosor" data-weights></div>
        </div></div>`;
    case 'figure':
      return `<div class="campo" ${ref}><span id="${id}l">${esc(f.label)}</span>
        <button type="button" class="selector figura-boton" data-figpick aria-haspopup="dialog" aria-expanded="false" aria-labelledby="${id}l ${id}"><span class="figura-arte" data-figart></span><span id="${id}" class="selector-nombre" data-figname></span>${chevron}</button>
        <div class="pop figuras-pop" role="dialog" aria-label="Elegir figura" data-figpop hidden><div class="figuras-rejilla" role="radiogroup" aria-label="Figuras" data-figgrid></div></div></div>`;
  }
}

/** Campos seguidos con el mismo `in` van juntos dentro de un desplegable («Personalizar»). */
function fieldsHtml(fields: Field[], gi: number) {
  let out = '';
  let box = '';
  fields.forEach((f, fi) => {
    const inn = f.in ?? '';
    if (inn !== box) {
      if (box) out += '</div></details>';
      if (inn) out += `<details class="mas"><summary>${esc(inn)}</summary><div class="mas-cuerpo">`;
      box = inn;
    }
    out += fieldHtml(f, gi, fi);
  });
  if (box) out += '</div></details>';
  return out;
}

/* ---------- grupos abiertos ---------- */

const OPEN_KEY = 'qillqa:botones:grupos';
const openState: Record<string, boolean> = (() => { try { return JSON.parse(localStorage.getItem(OPEN_KEY) ?? '{}'); } catch { return {}; } })();
/** Abiertos de entrada: lo que se toca casi siempre. Lo fino (curva, sombra, recorte, disposición…) empieza cerrado. */
const OPEN_FIRST = new Set(['Texto', 'Textos', 'Ruta', 'QR', 'Imagen', 'Elemento', 'Color', 'Forma', 'Relleno', 'Fondo', 'Marco', 'Efectos', 'Colores de la ilustración', 'Relleno del cuerpo', 'Colores del marco']);
const isOpen = (g: Group, gi: number) => openState[`${kind()}:${g.title}`] ?? (OPEN_FIRST.has(g.title) || gi === 0);

/** Abre un grupo y lo trae a la vista (al elegir un fondo o un marco en el panel). */
let revealing = '';
function revealNow() {
  if (!revealing) return;
  const d = [...root.querySelectorAll<HTMLDetailsElement>('details.grupo')].find((x) => x.querySelector(':scope > summary')?.textContent === revealing);
  if (!d) return;
  revealing = '';
  d.open = true;
  d.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
document.addEventListener('qillqa:reveal', (e) => { revealing = (e as CustomEvent<string>).detail; setTimeout(revealNow, 0); });

/* ---------- cabecera ---------- */

const ICON = {
  opacity: svg('<circle cx="10" cy="10" r="6.5"/><path d="M10 3.5a6.5 6.5 0 0 1 0 13Z" fill="currentColor"/>'),
  lock: svg('<rect x="4.5" y="9" width="11" height="8" rx="1.5"/><path d="M7 9V6.5a3 3 0 0 1 5.8-1.1"/>'),
  locked: svg('<rect x="4.5" y="9" width="11" height="8" rx="1.5" fill="currentColor"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9"/>'),
  dup: svg('<rect x="6.5" y="6.5" width="10" height="10" rx="1.8"/><path d="M3.5 13V4.8c0-.7.6-1.3 1.3-1.3H13"/>'),
  del: svg('<path d="M3.5 5.5h13M8 5.5V3.8h4v1.7M5.5 5.5l.7 10.7h7.6l.7-10.7"/>'),
};
const KIND_NAME: Record<string, string> = { text: 'Texto', image: 'Imagen', shape: 'Forma', asset: 'Elemento' };

const pieceName = () => areaOf(S.d.shape)?.product.label ?? 'Botón';
function headHtml() {
  const l = layer();
  if (!l) return `<p class="insp-titulo" aria-hidden="true">${pieceName()}</p>`;
  return `<input class="insp-nombre" type="text" data-layer-name aria-label="Nombre de la capa" autocomplete="off" spellcheck="false" />
    <div class="insp-iconos">
      <button type="button" class="pildora" data-pop-opacity aria-haspopup="dialog" aria-expanded="false" title="Opacidad">${ICON.opacity}<span class="mono" data-opacity-label></span></button>
      <div class="pop opacidad-pop" role="dialog" aria-label="Opacidad" data-opacity-pop hidden>${fieldHtml(HEAD[0], 'h', 0)}</div>
      <button type="button" class="icono" data-act="lock" aria-label="Bloquear en el lienzo" title="Bloquear en el lienzo">${ICON.lock}</button>
      <button type="button" class="icono" data-act="duplicate" aria-label="Duplicar (⌘D)" title="Duplicar (⌘D)">${ICON.dup}</button>
      <button type="button" class="icono" data-act="remove" aria-label="Borrar (Supr)" title="Borrar (Supr)">${ICON.del}</button>
    </div>`;
}

/* ---------- render ---------- */

/** Varias capas elegidas: acciones de conjunto en vez de los controles de una capa. */
function buildMany() {
  const list = picked();
  const isGroup = pickedIsGroup();
  const anyGroup = list.some((l) => l.group);
  insp.dataset.kind = 'many';
  head.innerHTML = `<p class="insp-titulo">${isGroup ? 'Grupo' : 'Varias capas'} <span class="mono insp-cuenta">${list.length}</span></p>
    <div class="insp-iconos">
      <button type="button" class="icono" data-many="duplicate" aria-label="Duplicar todo (⌘D)" title="Duplicar todo (⌘D)">${ICON.dup}</button>
      <button type="button" class="icono" data-many="remove" aria-label="Borrar todo (Supr)" title="Borrar todo (Supr)">${ICON.del}</button>
    </div>`;
  const word = groups()[0];
  root.innerHTML = `${word ? `<details class="grupo" open data-g="0"><summary>${esc(word.title)}</summary><div class="grupo-cuerpo">${fieldsHtml(word.fields, 0)}</div></details>` : ''}<div class="grupo-varias">
    <div class="acciones">
      ${isGroup ? '' : `<button type="button" class="boton chico secundario" data-many="group">Agrupar <kbd>⌘G</kbd></button>`}
      ${anyGroup ? `<button type="button" class="boton chico secundario" data-many="ungroup">Desagrupar <kbd>⇧⌘G</kbd></button>` : ''}
      <button type="button" class="boton chico secundario" data-many="center">Centrar</button>
    </div>
    <p class="nota">Arrastra una esquina para cambiar el tamaño de todo junto, o el círculo de arriba para girarlo. ${isGroup ? 'Para editar una sola capa, elígela en Capas.' : 'Agrúpalas para que se elijan juntas con un toque.'}</p>
    <p class="nota">Mayús + clic suma o quita capas; Mayús + arrastrar en un espacio vacío elige con un recuadro.</p>
  </div>`;
  title.textContent = `${list.length} capas`;
  syncWord(true);
}

function build() {
  if (popOpen()) closePop('outside');
  if (S.many.length > 1) return buildMany();
  const l = layer();
  insp.dataset.kind = kind();
  head.innerHTML = headHtml();
  const list = groups();
  // una sola barra: de ahí salen los colores de todos los campos
  root.innerHTML = (list.some((g) => g.fields.some((f) => f.t === 'color')) ? `<button type="button" class="paleta-barra" data-open-palette><span>Paleta</span><span data-bar></span><strong>Cambiar</strong></button>` : '') + list
    .map((g, gi) => `<details class="grupo" ${isOpen(g, gi) ? 'open' : ''} data-g="${gi}"><summary>${esc(g.title)}</summary><div class="grupo-cuerpo">${fieldsHtml(g.fields, gi)}</div></details>`)
    .join('');
  title.textContent = l ? `${KIND_NAME[kind()]}: ${nameOf(l)}` : pieceName();
  // efectos a mano (no son un estilo listo): «Personalizar» se abre solo
  if (l?.type === 'image' && !plainFilter(l.filter) && !FILTER_PRESETS.some((p) => isPreset(l.filter, p))) {
    root.querySelectorAll<HTMLDetailsElement>('details.grupo').forEach((g) => { if (g.querySelector(':scope > summary')?.textContent === 'Efectos') g.querySelector<HTMLDetailsElement>('details.mas')?.setAttribute('open', ''); });
  }
  sync(true);
  revealNow();
}

/**
 * Las miniaturas (motivos, filtros…) son caras: rehacer 20 por cada paso de un deslizador congela la página.
 * Al armar el inspector salen al momento; mientras se ajusta un valor, cuando se deja quieto.
 */
const artTimers = new WeakMap<HTMLElement, number>();
const ART_WAIT = 220;
function paintArt(el: HTMLElement, f: Extract<Field, { t: 'choice' }>, t: Target, now = false) {
  if (!f.art) return;
  const key = f.artKey?.(t) ?? 'static';
  clearTimeout(artTimers.get(el));
  if (el.dataset.artKey === key) return;
  if (!now && el.dataset.artKey) {
    artTimers.set(el, window.setTimeout(() => { if (el.isConnected) paintArt(el, f, target(), true); }, ART_WAIT));
    return;
  }
  el.dataset.artKey = key;
  el.querySelectorAll<HTMLElement>('[data-art]').forEach((box) => {
    const art = f.art!(box.dataset.art!, t);
    if (typeof art === 'string') box.innerHTML = art;
    else box.replaceChildren(art);
  });
}

function syncNum(input: HTMLInputElement, f: Num, v: number, full: boolean) {
  if (full || input !== document.activeElement) input.value = shown(f, v);
}

/** Con las capas de una palabra elegidas juntas, solo hay un campo: el de la palabra. */
function syncWord(full = false) {
  const ta = root.querySelector('textarea'), f = groups()[0]?.fields[0];
  if (ta && f?.t === 'textarea' && (full || ta !== document.activeElement)) ta.value = String(read(f, S.d) ?? '');
}
function sync(full = false) {
  if (S.many.length > 1) return syncWord(full);
  const t = target();
  const active = document.activeElement;
  const bar = insp.querySelector<HTMLElement>('[data-bar]'), key = palette().join();
  if (bar && bar.dataset.key !== key) {
    bar.dataset.key = key;
    bar.innerHTML = swatches(palette());
    bar.parentElement!.setAttribute('aria-label', `Paleta ${namedPalette(palette())?.name ?? 'de este diseño'}. Cambiar`);
  }
  insp.querySelectorAll<HTMLElement>('[data-f]').forEach((el) => {
    const f = fieldAt(el.dataset.g!, el.dataset.f!);
    el.hidden = f.when ? !f.when(t) : false;
    if (el.hidden && !full) return;
    switch (f.t) {
      case 'range': {
        const v = Number(read(f, t));
        const range = el.querySelector<HTMLInputElement>('input[type="range"]')!;
        range.min = String(minOf(f));
        range.max = String(maxOf(f, t));
        range.value = String(v);
        syncNum(el.querySelector<HTMLInputElement>('[data-num]')!, f, v, full);
        break;
      }
      case 'num':
        syncNum(el.querySelector<HTMLInputElement>('[data-num]')!, f, Number(read(f, t)), full);
        break;
      case 'pair':
        syncNum(el.querySelector<HTMLInputElement>('[data-s="a"]')!, f.a, Number(read(f.a, t)), full);
        syncNum(el.querySelector<HTMLInputElement>('[data-s="b"]')!, f.b, Number(read(f.b, t)), full);
        el.querySelector('[data-lock]')?.setAttribute('aria-pressed', String(keepRatio));
        break;
      case 'color': {
        const v = String(read(f, t) ?? '#000000').toLowerCase();
        const input = el.querySelector<HTMLInputElement>('input[type="color"]')!;
        if (full || input !== active) input.value = v;
        el.querySelector('[data-hex]')!.textContent = v;
        const pal = palette(), kin = suggested();
        for (const [row, list] of [['pal', pal], ['kin', kin], ['doc', extraColors([...pal, ...kin])]] as const) {
          const box = el.querySelector<HTMLElement>(`[data-${row}]`)!;
          if (box.dataset.key === list.join()) continue;
          box.dataset.key = list.join();
          box.innerHTML = list.map(swatch).join('');
          box.hidden = !list.length;
        }
        // un color de afuera que choca: al lado, el mismo girado hasta que combine
        const clash = el.querySelector<HTMLElement>('[data-clash]')!, tuned = tuneTo(v, pal);
        clash.hidden = tuned === v || kin.includes(v);
        if (!clash.hidden && clash.dataset.key !== tuned) { clash.dataset.key = tuned; clash.innerHTML = `No combina con tu paleta. ${swatch(tuned)} Este sí.`; }
        el.querySelectorAll<HTMLElement>('[data-color]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.color === v)));
        break;
      }
      case 'choice': {
        const v = String(read(f, t));
        el.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((r) => (r.checked = r.value === v));
        paintArt(el, f, t, full);
        break;
      }
      case 'info':
        el.querySelector('[data-info]')!.textContent = String(read(f, t) ?? '');
        break;
      case 'toggle':
        el.querySelector<HTMLInputElement>('input')!.checked = Boolean(read(f, t));
        break;
      case 'textarea': {
        const ta = el.querySelector('textarea')!;
        if (full || ta !== active) ta.value = String(read(f, t) ?? '');
        break;
      }
      case 'font':
        syncFont(el, t as TextLayer);
        break;
      case 'figure':
        syncFigure(el, t);
        break;
      case 'propio':
        f.sync(el);
        break;
    }
  });
  // un desplegable sin nada visible tampoco se muestra
  insp.querySelectorAll<HTMLDetailsElement>('details.mas').forEach((d) => (d.hidden = ![...d.querySelectorAll<HTMLElement>('.mas-cuerpo > [data-f]')].some((x) => !x.hidden)));
  // ni un grupo (la sombra de una letra de un trazo, por ejemplo)
  root.querySelectorAll<HTMLDetailsElement>('details.grupo').forEach((d) => (d.hidden = ![...d.querySelectorAll<HTMLElement>('[data-f]')].some((x) => !x.hidden)));
  syncHead(full);
}

function syncHead(full: boolean) {
  const l = layer();
  if (!l) return;
  const name = head.querySelector<HTMLInputElement>('[data-layer-name]')!;
  if (full || name !== document.activeElement) name.value = nameOf(l);
  const pct = `${Math.round((l.opacity ?? 1) * 100)} %`;
  head.querySelector('[data-opacity-label]')!.textContent = pct;
  head.querySelector('[data-pop-opacity]')!.setAttribute('aria-label', `Opacidad ${pct}`);
  const lock = head.querySelector<HTMLButtonElement>('[data-act="lock"]')!;
  const tip = l.locked ? 'Desbloquear (está fija en el lienzo)' : 'Bloquear en el lienzo';
  lock.setAttribute('aria-pressed', String(Boolean(l.locked)));
  lock.setAttribute('aria-label', tip);
  lock.title = tip;
  lock.innerHTML = l.locked ? ICON.locked : ICON.lock;
  title.textContent = `${KIND_NAME[kind()]}: ${nameOf(l)}`;
}

function syncFont(el: HTMLElement, l: TextLayer) {
  const info = fontInfo(l.font);
  const name = el.querySelector<HTMLElement>('[data-fontname]')!;
  name.textContent = info.label;
  name.style.fontFamily = esDePlumon(l.font) ? '' : `'${l.font}'`;
  const box = el.querySelector<HTMLElement>('[data-weights]')!;
  if (box.dataset.font !== l.font) {
    box.dataset.font = l.font;
    const id = `w${++fid}`;
    box.innerHTML = info.weights.map((w) => `<label style="font-weight:${w}"><input type="radio" name="${id}" value="${w}" data-k="weight" />${WEIGHT_NAME[w]}</label>`).join('');
  }
  // una fuente de un solo peso no muestra «Grosor»
  box.hidden = info.weights.length < 2;
  box.querySelectorAll<HTMLInputElement>('input').forEach((r) => (r.checked = Number(r.value) === l.weight));
}

function syncFigure(el: HTMLElement, l: Target) {
  const art = el.querySelector<HTMLElement>('[data-figart]')!;
  if (art.dataset.fig === l.figure) return;
  art.dataset.fig = l.figure;
  art.replaceChildren(figureThumb(l.figure, 22));
  el.querySelector('[data-figname]')!.textContent = FIGURES[l.figure as FigureId];
  el.querySelectorAll('[data-fig]').forEach((b) => {
    const on = (b as HTMLElement).dataset.fig === l.figure;
    b.setAttribute('aria-checked', String(on));
    (b as HTMLElement).tabIndex = on ? 0 : -1;
  });
}

/* ---------- eventos ---------- */

const KEEP_KEY = 'qillqa:botones:proporcion';
let keepRatio = localStorage.getItem(KEEP_KEY) !== '0';

function apply(el: HTMLElement, v: unknown) {
  const hit = fieldOf(el);
  if (!hit) return;
  const { f, pair, sub } = hit;
  const t = target();
  if (pair?.lock && keepRatio && sub) {
    // con la cadena puesta, la otra medida acompaña
    const other = sub === 'a' ? pair.b : pair.a;
    const before = Number(read(f as Num, t));
    if (before > 0) set(t, other.k, clamp(Number(read(other, t)) * (Number(v) / before), minOf(other), maxOf(other, t)));
  }
  if ('t' in f && f.t === 'color') pinPalette();
  write(f as Base, t, v);
  commit(`${(f as Base).k}:${S.sel ?? 'd'}`);
}

/** Número escrito o con flechas: se ajusta al rango y al paso. */
function applyNum(input: HTMLInputElement, raw: number, strict: boolean) {
  const f = fieldOf(input)?.f as Num | undefined;
  if (!f) return;
  const t = target();
  let v = raw / scaleOf(f);
  const min = minOf(f), max = maxOf(f, t);
  if (strict && (v < min || v > max)) return;
  v = Number(clamp(v, min, max).toFixed(decimals(f.step) + 1));
  apply(input, v);
}

insp.addEventListener('input', (e) => {
  const el = e.target as HTMLInputElement;
  if (el.matches('[data-layer-name]')) {
    const l = layer();
    if (!l) return;
    const named = el.value.trim() !== '';
    l.name = named ? el.value : l.name;
    // nombre puesto a mano: manda sobre la primera línea del texto
    (l as Layer & { named?: boolean }).named = named || undefined;
    commit(`name:${l.id}`);
    return;
  }
  if (!el.dataset.k) return;
  if (el.type === 'radio' && !el.checked) return;
  if (el.dataset.k === 'weight') {
    const l = layer();
    if (l?.type !== 'text') return;
    l.weight = Number(el.value);
    void ensureFonts([S.d]);
    commit(`weight:${l.id}`);
    return;
  }
  if ('num' in el.dataset) {
    const n = parseNum(el.value);
    if (Number.isFinite(n)) applyNum(el, n, true);
    return;
  }
  const v = el.type === 'checkbox' ? el.checked : el.type === 'range' ? Number(el.value) : el.value;
  apply(el, v);
});

insp.addEventListener('change', (e) => {
  const el = e.target as HTMLInputElement;
  if (el.matches('[data-layer-name]')) { syncHead(true); return; }
  if (!('num' in el.dataset)) return;
  const n = parseNum(el.value);
  if (Number.isFinite(n)) applyNum(el, n, false);
  sync(true);
});

insp.addEventListener('keydown', (e) => {
  const el = e.target as HTMLInputElement;
  if ('num' in el.dataset) {
    const hit = fieldOf(el);
    if (!hit) return;
    const f = hit.f as Num;
    if (e.key === 'Enter') { e.preventDefault(); el.dispatchEvent(new Event('change', { bubbles: true })); return; }
    const d = arrowStep(e, f.step);
    if (!d) return;
    e.preventDefault();
    const now = Number(read(f, target()));
    applyNum(el, (now + d) * scaleOf(f), false);
    el.value = shown(f, Number(read(f, target())));
    return;
  }
  // rejilla de figuras: flechas para moverse
  const fig = el.closest<HTMLElement>('[data-figgrid]');
  if (fig) {
    const all = [...fig.querySelectorAll<HTMLButtonElement>('[data-fig]')];
    const i = all.indexOf(el as unknown as HTMLButtonElement);
    const cols = 5;
    const d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols, Home: -i, End: all.length - 1 - i }[e.key];
    if (d === undefined || i < 0) return;
    e.preventDefault();
    all[clamp(i + d, 0, all.length - 1)].focus();
  }
});

// recordar qué grupos quedan abiertos
root.addEventListener('toggle', (e) => {
  const d = e.target as HTMLDetailsElement;
  if (!d.classList?.contains('grupo')) return;
  const g = groups()[Number(d.dataset.g)];
  if (!g) return;
  openState[`${kind()}:${g.title}`] = d.open;
  localStorage.setItem(OPEN_KEY, JSON.stringify(openState));
}, true);

function openFigures(btn: HTMLElement) {
  const pop = btn.parentElement!.querySelector<HTMLElement>('[data-figpop]')!;
  const grid = pop.querySelector<HTMLElement>('[data-figgrid]')!;
  const l = layer();
  if (!l || l.type !== 'shape') return;
  if (!grid.childElementCount) {
    for (const [fig, label] of Object.entries(FIGURES)) {
      const b = Object.assign(document.createElement('button'), { type: 'button', className: 'figura-opcion', title: label });
      b.dataset.fig = fig;
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-label', label);
      b.append(figureThumb(fig as FigureId, 36));
      grid.append(b);
    }
  }
  grid.querySelectorAll<HTMLElement>('[data-fig]').forEach((b) => {
    const on = b.dataset.fig === l.figure;
    b.setAttribute('aria-checked', String(on));
    b.tabIndex = on ? 0 : -1;
  });
  togglePop({ trigger: btn, panel: pop, width: 264 });
  if (!pop.hidden) grid.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
}

const LOCAL: Record<string, (l: Layer) => void> = {
  'palette-refresh': (l) => {
    if (l.type !== 'image') return;
    l.filter.inks = paletteInks(S.d, l.id);
    commit();
    say('La foto tomó los colores actuales del diseño.');
  },
  'center-h': (l) => { centrarEn(l, { x: 0 }); commit(); },
  'center-v': (l) => { centrarEn(l, { y: 0 }); commit(); },
  rot90: (l) => { let r = Math.round(l.rot) + 90; if (r > 180) r -= 360; girarA(l, r); commit(); },
  lock: (l) => {
    toggle(l.id, 'locked');
    say(`${nameOf(l)} bloqueada: no se mueve en el lienzo. Desbloquéala en Capas.`);
  },
};

insp.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
  if (!btn) return;
  const many = btn.dataset.many;
  if (many === 'group') return groupPicked();
  if (many === 'ungroup') return ungroupPicked();
  if (many === 'duplicate') return duplicatePicked();
  if (many === 'remove') return removePicked();
  if (many === 'center') {
    const list = picked();
    const b = boundsOf(list, boxOf);
    for (const l of list) moveLayer(l, -b.cx, -b.cy);
    commit();
    return;
  }
  if ('openPalette' in btn.dataset) { openPanel('paletas'); return void setTimeout(focusPalette, 90); }
  const l = layer();
  if (btn.dataset.color) {
    const input = btn.closest('.campo')!.querySelector<HTMLInputElement>('input[type="color"]')!;
    input.value = btn.dataset.color;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    return;
  }
  if ('fontpick' in btn.dataset && l?.type === 'text') return openFontPicker(btn, l);
  if ('figpick' in btn.dataset) return openFigures(btn);
  if (btn.dataset.fig && l?.type === 'shape') {
    if (l.figure !== btn.dataset.fig) {
      l.figure = btn.dataset.fig as FigureId;
      delete l.points;
      delete l.inner;
      commit();
    }
    closePop('done');
    return;
  }
  if ('popOpacity' in btn.dataset) {
    const pop = head.querySelector<HTMLElement>('[data-opacity-pop]')!;
    togglePop({ trigger: btn, panel: pop, width: 248 });
    if (!pop.hidden) pop.querySelector<HTMLInputElement>('input[type="range"]')!.focus();
    return;
  }
  if ('lock' in btn.dataset) {
    keepRatio = !keepRatio;
    localStorage.setItem(KEEP_KEY, keepRatio ? '1' : '0');
    btn.setAttribute('aria-pressed', String(keepRatio));
    return;
  }
  const act = btn.dataset.act;
  if (act === 'frame-change') return openBase('marco');
  if (act === 'frame-swap' && S.d.frame) { const f = S.d.frame; [f.a, f.b] = [f.b, f.a]; commit(); return; }
  if (act === 'frame-remove') { delete S.d.frame; commit(); say('Marco quitado. ⌘Z para recuperarlo.'); return; }
  if (act === 'frame-text') return writeOnFrame();
  if (act?.startsWith('carta-')) return void document.dispatchEvent(new CustomEvent('qillqa:carta', { detail: act }));
  if (!act || !l) return;
  if (act === 'change-asset') return startReplace(l.id);
  if (act === 'illo-reset' && l.type === 'image') { delete l.illo; commit(); say('Colores originales.'); return; }
  if (act === 'surface-photo') return pickSurfacePhoto(l);
  if (act.startsWith('illo-photo-')) {
    fillTarget.v = { id: l.id, part: act.slice('illo-photo-'.length) as Part };
    openPanel('fotos');
    say('Elige o sube una foto en «Fotos»: rellenará esa parte de la ilustración.');
    return;
  }
  if (act === 'cutout') return void document.dispatchEvent(new CustomEvent('qillqa:cutout'));
  if (LOCAL[act]) return LOCAL[act](l);
  if (ACTIONS[act]) ACTIONS[act](l);
});

let showing = '';
// con o sin marco cambian los grupos del botón
// un elemento de la biblioteca cambia de esquema (y de grupo «Color») según el asset
const shownKey = () => { const l = layer(); return `${S.many.join()}|${picked().map((x) => x.group ?? '').join()}|${S.sel}|${l?.type}|${l?.type === 'image' && !l.photo}|${Boolean(S.d.frame) && framesFit(S.d.shape)}|${l ? '' : designKey()}|${vivoKey(l)}|${plumonKey(l)}|${isAsset(l) ? assetInfo(l)?.recolor : '-'}`; };
on(['select', 'open'], () => { showing = shownKey(); build(); });
on(['change', 'drag'], () => {
  const now = shownKey();
  if (now !== showing) { showing = now; sinSoltar(build); } else sync();
});
// la foto llega después: las miniaturas de estilo la necesitan
// sin nada elegido también: lo que mide un sticker sale de su foto, que puede llegar después
on('photos', () => { const l = layer(); if (!l || l.type === 'image') sync(); });
