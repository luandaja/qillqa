// Recolorear un botón entero con una paleta: se juntan sus colores, se ordenan de oscuro a claro y se les asignan
// los de la paleta en el mismo orden. Así lo oscuro sigue oscuro y el contraste del diseño se mantiene.
// Fotos y emojis a todo color no se tocan; sí los assets teñidos (tint) y el duotono de las fotos.
import { areaOf } from '../productos/superficies';
import { build } from './armonia';
import { FRAMES, newFrame, type Frame, type FrameId } from './frames';
import { groundOf, type Design } from './model';

interface Slot { get: () => string; set: (c: string) => void }

import { contrast, deltaE, isHex, luminance, norm } from './color';
import { PALETTE_INKS, usesInks } from './filters';

export { luminance };

/** Todos los colores que se ven en el diseño, como lugares donde leer y escribir. */
function slots(d: Design): Slot[] {
  const out: Slot[] = [];
  const add = <T extends object>(o: T, k: keyof T) => {
    if (isHex(o[k])) out.push({ get: () => o[k] as string, set: (c) => { (o[k] as unknown as string) = c; } });
  };
  // en un sticker el borde es tinta, no el color de una prenda
  if (areaOf(d.shape)?.product.contour && d.base) add(d, 'base');
  if (d.bg.kind !== 'none') add(d.bg, 'a');
  if (d.bg.kind === 'gradient' || d.bg.kind === 'pattern') add(d.bg, 'b');
  if (d.bg.kind === 'pattern') add(d.bg, 'c');
  for (const l of d.layers) {
    if (l.type === 'text') {
      add(l, 'color');
      if (l.gradient) add(l, 'fill2');
      if (l.outline > 0) add(l, 'outlineColor');
      if (l.shadow > 0 || l.shadowX !== undefined || l.shadowY !== undefined) add(l, 'shadowColor');
    } else if (l.type === 'shape') {
      if (l.filled) { add(l, 'fill'); if (l.gradient) add(l, 'fill2'); if (l.surface && l.surface.kind !== 'photo') add(l.surface, 'b'); }
      if (l.stroke > 0) add(l, 'strokeColor');
      if (l.drawing?.fondo) add(l.drawing, 'fondo');
    } else {
      if (l.mask.stroke > 0) add(l.mask, 'color');
      if (l.tint) { add(l, 'tint'); if (l.surface && l.surface.kind !== 'photo') add(l.surface, 'b'); }
      if (usesInks(l.filter)) { add(l.filter, 'dark'); add(l.filter, 'light'); if (l.filter.mode === 'tri' && l.filter.mid) add(l.filter, 'mid'); }
      if (l.filter.mode === 'palette' && l.filter.inks) { const inks = l.filter.inks; inks.forEach((_, i) => add(inks, i)); }
      if (l.illo) {
        add(l.illo, 'line');
        for (const p of [l.illo.accent, l.illo.body]) {
          if (!p || p.kind === 'none' || p.kind === 'photo') continue;
          add(p, 'a');
          if (p.kind !== 'solid') add(p, 'b');
        }
      }
    }
  }
  if (d.frame && FRAMES[d.frame.id as FrameId]) {
    for (const i of FRAMES[d.frame.id as FrameId].inks) add(d.frame, i);
    if ((d.frame.line ?? 0) > 0) add(d.frame, 'lineColor');
  }
  return out;
}

/** Cuántas combinaciones distintas da una misma paleta (toques seguidos). */
export const VARIANTS = 4;

/** Orden de la paleta según la variante: normal, invertida (claro↔oscuro) y con los medios rotados. */
function order(palette: string[], variant: number) {
  const p = [...palette].map(norm).sort((a, b) => luminance(a) - luminance(b));
  const mids = p.slice(1, -1);
  const rot = (k: number) => mids.map((_, i) => mids[(i + k) % mids.length]);
  switch (((variant % VARIANTS) + VARIANTS) % VARIANTS) {
    case 1: return [p[p.length - 1], ...rot(0).reverse(), p[0]];
    case 2: return [p[0], ...rot(1), p[p.length - 1]];
    case 3: return [p[p.length - 1], ...rot(1).reverse(), p[0]];
    default: return p;
  }
}

/** Pinta el diseño con la paleta (en el lugar). */
export function recolor(d: Design, palette: string[], variant = 0) {
  if (!palette.length) return d;
  const list = slots(d);
  // sobre una prenda o un vidrio no se usan las tintas que se pierden en su color
  const area = areaOf(d.shape);
  if (area && !area.product.contour && d.bg.kind === 'none') {
    const ground = groundOf(d), seen = palette.filter((c) => contrast(c, ground) >= 1.8);
    if (seen.length > 1) palette = seen;
  }
  const pal = order(palette, variant);
  const used = [...new Set(list.map((s) => norm(s.get())))].sort((a, b) => luminance(a) - luminance(b));
  const n = used.length;
  const map = new Map(used.map((c, i) => [c, pal[n === 1 ? Math.floor(pal.length / 2) : Math.round((i * (pal.length - 1)) / (n - 1))]]));
  list.forEach((s) => s.set(map.get(norm(s.get()))!));
  // pares que deben seguir distinguiéndose (motivo y base; base y motivo del marco)
  const apart = (o: Record<string, unknown>, x: string, y: string) => {
    if (isHex(o[x]) && o[x] === o[y]) o[y] = pal.find((c) => c !== o[x] && Math.abs(luminance(c) - luminance(o[x] as string)) > 0.15) ?? o[y];
  };
  if (d.bg.kind === 'gradient' || d.bg.kind === 'pattern') apart(d.bg as unknown as Record<string, unknown>, 'a', 'b');
  if (d.frame) apart(d.frame as unknown as Record<string, unknown>, 'a', 'b');
  return d;
}

/**
 * Los colores del botón para pintar una foto (modo «paleta»): de oscuro a claro, como mucho `max`,
 * repartidos en luminosidad. Sin contar los que la propia foto ya tenga por su filtro.
 */
export function paletteInks(d: Design, layerId: string, max = PALETTE_INKS): string[] {
  const copy = structuredClone(d);
  const own = copy.layers.find((l) => l.id === layerId);
  if (own?.type === 'image') own.filter = { ...own.filter, mode: 'color' };
  let list = colorsOf(copy);
  if (list.length > max) list = Array.from({ length: max }, (_, i) => list[Math.round((i * (list.length - 1)) / (max - 1))]);
  if (list.length < 2) list = ['#18211d', ...list, '#ffffff'].slice(0, Math.max(2, list.length + 1));
  return list;
}

/** Cambia cada color del diseño (en el lugar). */
export function mapColors(d: Design, fn: (color: string) => string) {
  slots(d).forEach((s) => s.set(fn(norm(s.get()))));
  return d;
}

/** Los colores del diseño, de oscuro a claro. */
export const colorsOf = (d: Design) => [...new Set(slots(d).map((s) => norm(s.get())))].sort((a, b) => luminance(a) - luminance(b));

const known = new Map<string, string[]>();
/** La paleta del diseño: la que se le puso o, si no, la que forman sus propios colores (completada a cinco). */
export function paletteOf(d: Design): string[] {
  if (d.palette) return d.palette;
  const used = colorsOf(d), key = used.join();
  let p = known.get(key);
  if (!p) {
    if (known.size > 200) known.clear();
    // dos rojos casi iguales (la sombra de un tejido) cuentan como uno
    const apart = used.reduce<string[]>((list, c) => (list.some((x) => deltaE(x, c) < 6) ? list : [...list, c]), []);
    known.set(key, (p = build(apart, true).colors));
  }
  return p;
}

/** Un marco de fábrica con los colores de la paleta en vez de los suyos. */
export function frameIn(id: FrameId, palette: string[]): Frame {
  return recolor({ shape: 'round', bg: { kind: 'none' }, layers: [], frame: newFrame(id) } as unknown as Design, palette).frame!;
}
