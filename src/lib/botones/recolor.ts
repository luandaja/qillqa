// Recolorear un botón entero con una paleta: se juntan sus colores, se ordenan de oscuro a claro y se les asignan
// los de la paleta en el mismo orden. Así lo oscuro sigue oscuro y el contraste del diseño se mantiene.
// Fotos y emojis a todo color no se tocan; sí los assets teñidos (tint) y el duotono de las fotos.
import { FRAMES, type FrameId } from './frames';
import type { Design } from './model';

interface Slot { get: () => string; set: (c: string) => void }

const norm = (c: string) => {
  const x = c.trim().toLowerCase();
  return /^#[0-9a-f]{3}$/.test(x) ? '#' + x.slice(1).replace(/./g, (d) => d + d) : x.slice(0, 7);
};
const isHex = (c: unknown): c is string => typeof c === 'string' && /^#[0-9a-f]{3}([0-9a-f]{3})?/i.test(c);

/** Luminancia relativa (WCAG). */
export function luminance(hex: string) {
  const v = parseInt(norm(hex).slice(1), 16);
  const ch = [(v >> 16) & 255, (v >> 8) & 255, v & 255].map((x) => {
    const s = x / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

/** Todos los colores que se ven en el diseño, como lugares donde leer y escribir. */
function slots(d: Design): Slot[] {
  const out: Slot[] = [];
  const add = <T extends object>(o: T, k: keyof T) => {
    if (isHex(o[k])) out.push({ get: () => o[k] as string, set: (c) => { (o[k] as unknown as string) = c; } });
  };
  add(d.bg, 'a');
  if (d.bg.kind !== 'solid') add(d.bg, 'b');
  if (d.bg.kind === 'pattern') add(d.bg, 'c');
  for (const l of d.layers) {
    if (l.type === 'text') {
      add(l, 'color');
      if (l.outline > 0) add(l, 'outlineColor');
      if (l.shadow > 0 || l.shadowX !== undefined || l.shadowY !== undefined) add(l, 'shadowColor');
    } else if (l.type === 'shape') {
      if (l.filled) { add(l, 'fill'); if (l.gradient) add(l, 'fill2'); }
      if (l.stroke > 0) add(l, 'strokeColor');
    } else {
      if (l.mask.stroke > 0) add(l.mask, 'color');
      if (l.tint) add(l, 'tint');
      if (l.filter.mode === 'duo') { add(l.filter, 'dark'); add(l.filter, 'light'); }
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
  const pal = order(palette, variant);
  const used = [...new Set(list.map((s) => norm(s.get())))].sort((a, b) => luminance(a) - luminance(b));
  const n = used.length;
  const map = new Map(used.map((c, i) => [c, pal[n === 1 ? Math.floor(pal.length / 2) : Math.round((i * (pal.length - 1)) / (n - 1))]]));
  list.forEach((s) => s.set(map.get(norm(s.get()))!));
  // pares que deben seguir distinguiéndose (motivo y base; base y motivo del marco)
  const apart = (o: Record<string, unknown>, x: string, y: string) => {
    if (isHex(o[x]) && o[x] === o[y]) o[y] = pal.find((c) => c !== o[x] && Math.abs(luminance(c) - luminance(o[x] as string)) > 0.15) ?? o[y];
  };
  if (d.bg.kind !== 'solid') apart(d.bg as unknown as Record<string, unknown>, 'a', 'b');
  if (d.frame) apart(d.frame as unknown as Record<string, unknown>, 'a', 'b');
  return d;
}

/** Los colores del diseño (para mostrar su paleta actual). */
export const colorsOf = (d: Design) => [...new Set(slots(d).map((s) => norm(s.get())))].sort((a, b) => luminance(a) - luminance(b));
