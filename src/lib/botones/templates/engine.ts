// Motor de plantillas (sin Vite, para que lo usen también los tests y las herramientas): escala, compatibilidad y etiquetas.
import { SHAPES, refOf, type ShapeId } from '../config';
import { scaleLayer } from '../group';
import { uid, type Design, type Layer } from '../model';
import type { Made, Template } from './kit';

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

/** El diseño de `t` para la forma `s`: su variante, o el de la referencia de la familia escalado. */
export function build(t: Template, s: ShapeId): Made {
  const own = t.variants?.[s];
  if (own) return own(s);
  const ref = refOf(s);
  return scaleMade(t.make(ref), SHAPES[s].face / SHAPES[ref].face);
}

/** Las manuscritas necesitan más cuerpo para leerse. */
export const MIN_SCRIPT = 3.2;
const SCRIPTS = new Set(['Pacifico', 'Caveat Variable', 'Permanent Marker', 'Shrikhand']);
/** Hueco de foto más chico donde aún se reconoce una cara, en mm. */
export const MIN_PHOTO = 12;

/** ¿Se sigue leyendo? Letra (más para las manuscritas) y huecos de foto con un mínimo de tamaño. */
export function legible(m: Made) {
  return m.layers.every((l) => {
    if (l.hidden) return true;
    if (l.type === 'text') return !l.text.trim() || l.size >= (SCRIPTS.has(l.font) ? MIN_SCRIPT : MIN_TEXT);
    if (l.type === 'image' && !l.photo) return Math.min(l.mask.shape !== 'none' ? Math.min(l.mask.size, l.mask.h ?? l.mask.size) : l.w) >= MIN_PHOTO;
    return true;
  });
}

const fitsCache = new Map<Template, ShapeId[]>();
/** Formas donde funciona `t`, en el orden de SHAPES. */
export function fitsOf(t: Template): ShapeId[] {
  let f = fitsCache.get(t);
  if (!f) {
    const own = Object.keys(t.variants ?? {}) as ShapeId[];
    f = t.fits ? [...t.fits] : AUTO.filter((s) => s === 'square' || s === 'round' || own.includes(s) || legible(build(t, s)));
    for (const s of own) if (!f.includes(s)) f.push(s);
    const order = Object.keys(SHAPES);
    f.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    fitsCache.set(t, f);
  }
  return f;
}
export const fitsIn = (t: Template, s: ShapeId) => fitsOf(t).includes(s);

/** Dónde funciona, en corto: «58 · 37 mm», «Solo corazón»… Vacío si va en todas las medidas comunes. */
export function fitsLabel(t: Template): string {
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
export function fromTemplate(t: Template | Design, shape: ShapeId): Design {
  const made = 'make' in t
    ? { ...build(t, shape), shape }
    : structuredClone({ bg: t.bg, layers: t.layers, shape: t.shape, ...(t.frame ? { frame: t.frame } : {}) });
  made.layers.forEach((l) => (l.id = uid()));
  return { id: uid(), name: t.name, qty: 1, updated: Date.now(), ...made };
}

export type { Template };
