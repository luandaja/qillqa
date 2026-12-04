// Plantillas de fábrica. Cada una se arma para la forma elegida, así sirve igual en cuadrado o en círculo.
import { SHAPES, print, type ShapeId } from './config';
import { CURVE_K, newImage, newShape, newText, uid, type Background, type Design, type Layer, type TextLayer } from './model';

type Make = (shape: ShapeId) => { bg: Background; layers: Layer[] };

const bg = (b: Partial<Background>): Background => ({ kind: 'solid', a: '#b3124c', b: '#f6dbe3', angle: 90, pattern: 'rombos', tile: 8, ...b });

const text = (t: string, o: Partial<TextLayer> = {}): TextLayer => ({ ...newText(t), name: t.split('\n')[0], ...o });

/** Texto que sigue el borde de la cara, arriba o abajo. */
const arc = (shape: ShapeId, t: string, where: 'top' | 'bottom', o: Partial<TextLayer> = {}) => {
  const size = o.size ?? 5;
  const R = SHAPES[shape].face / 2 - print.safe - size * 0.6;
  const up = where === 'top';
  return text(t, { size, curve: (up ? 1 : -1) * (CURVE_K / R), y: up ? -R : R, ...o });
};

const photo = (size: number, o: Partial<ReturnType<typeof newImage>> = {}) => {
  const l = newImage('', size, 1);
  return Object.assign(l, { w: size, name: 'Foto', ...o });
};

export const TEMPLATES: { id: string; name: string; make: Make }[] = [
  {
    id: 'cumple', name: 'Cumpleaños',
    make: (s) => {
      const F = SHAPES[s].face;
      return {
        bg: bg({ a: '#b3124c' }),
        layers: [
          { ...newShape('circle', F - 9, '#b3124c'), filled: false, stroke: 0.8, strokeColor: '#f6dbe3' },
          arc(s, 'FELIZ CUMPLE', 'top', { font: 'Archivo Black', color: '#f6dbe3', spacing: 0.4 }),
          text('Tu\nnombre', { font: 'Pacifico', size: F * 0.2, color: '#ffffff', shadow: 0.6, shadowColor: '#7b2135' }),
          arc(s, '★ 2026 ★', 'bottom', { font: 'Rubik Mono One', size: 4, color: '#f4cc2e' }),
        ],
      };
    },
  },
  {
    id: 'chakana', name: 'Chakana',
    make: (s) => {
      const F = SHAPES[s].face;
      return {
        bg: bg({ kind: 'pattern', pattern: 'chakana', a: '#b3124c', b: '#f6dbe3', tile: 9 }),
        layers: [
          { ...newShape('circle', F * 0.62, '#f6dbe3'), stroke: 1.2, strokeColor: '#b3124c' },
          text('KUSI', { font: 'Anton', size: F * 0.22, color: '#b3124c' }),
        ],
      };
    },
  },
  {
    id: 'foto-circulo', name: 'Foto en círculo',
    make: (s) => {
      const F = SHAPES[s].face;
      const p = photo(F * 0.7, { y: -2 });
      p.mask = { shape: 'circle', size: F * 0.62, stroke: 1.4, color: '#ffffff' };
      return {
        bg: bg({ kind: 'gradient', a: '#f4cc2e', b: '#e5762c', angle: 160 }),
        layers: [p, arc(s, 'TE QUIERO', 'bottom', { font: 'Archivo Black', size: 5, color: '#ffffff', outline: 0.5, outlineColor: '#7b2135' })],
      };
    },
  },
  {
    id: 'foto-completa', name: 'Foto completa',
    make: (s) => {
      const F = SHAPES[s].face;
      return {
        bg: bg({ a: '#18211d' }),
        layers: [
          photo(SHAPES[s].side),
          text('Hola', { font: 'Pacifico', size: F * 0.16, color: '#ffffff', y: F * 0.28, shadow: 0.8, shadowColor: '#000000' }),
        ],
      };
    },
  },
  {
    id: 'insignia', name: 'Insignia',
    make: (s) => {
      const F = SHAPES[s].face;
      return {
        bg: bg({ a: '#25594b' }),
        layers: [
          { ...newShape(s === 'round' ? 'circle' : 'rounded', F - 6, '#25594b'), filled: false, stroke: 0.6, strokeColor: '#d9ad55' },
          { ...newShape(s === 'round' ? 'circle' : 'rounded', F - 8.5, '#25594b'), filled: false, stroke: 0.3, strokeColor: '#d9ad55' },
          { ...newShape('star', 5, '#d9ad55'), x: -F * 0.3 },
          { ...newShape('star', 5, '#d9ad55'), x: F * 0.3 },
          text('MAESTRA\nDEL TEJIDO', { font: 'Archivo Black', size: F * 0.1, color: '#f6f5f1' }),
          text('desde 2026', { font: 'DM Serif Display', size: F * 0.075, color: '#d9ad55', y: F * 0.22 }),
        ],
      };
    },
  },
  {
    id: 'grada', name: 'Grada andina',
    make: (s) => {
      const F = SHAPES[s].face;
      const side = SHAPES[s].side;
      return {
        bg: bg({ kind: 'pattern', pattern: 'grada', a: '#e5762c', b: '#f4cc2e', tile: 7 }),
        layers: [
          { ...newShape('rect', side, '#18211d'), h: F * 0.32 },
          text('ALLIN\nPUNCHAW', { font: 'Rubik Mono One', size: F * 0.09, color: '#f4cc2e' }),
        ],
      };
    },
  },
  {
    id: 'frase', name: 'Frase',
    make: (s) => {
      const F = SHAPES[s].face;
      return {
        bg: bg({ a: '#efe4c8' }),
        layers: [
          text('lo bonito\nse hace\ncon calma', { font: 'Caveat Variable', weight: 700, size: F * 0.15, color: '#18211d' }),
          { ...newShape('ola', F * 0.5, '#b3124c'), y: F * 0.33 },
        ],
      };
    },
  },
  {
    id: 'corazon', name: 'Corazón',
    make: (s) => {
      const F = SHAPES[s].face;
      return {
        bg: bg({ kind: 'pattern', pattern: 'rombos', a: '#f4c5d2', b: '#f6dbe3', tile: 6 }),
        layers: [
          { ...newShape('heart', F * 0.72, '#b3124c'), y: 1 },
          text('munay', { font: 'Pacifico', size: F * 0.15, color: '#ffffff', y: -1 }),
        ],
      };
    },
  },
  {
    id: 'inti', name: 'Inti',
    make: (s) => {
      const F = SHAPES[s].face;
      return {
        bg: bg({ kind: 'gradient', a: '#2e3b7c', b: '#5a2c85', angle: 180 }),
        layers: [
          newShape('sol', F * 0.66, '#f4cc2e'),
          { ...newShape('circle', F * 0.4, '#e5762c') },
          text('INTI', { font: 'Anton', size: F * 0.16, color: '#2e3b7c', spacing: 0.5 }),
        ],
      };
    },
  },
  {
    id: 'zigzag', name: 'Zigzag',
    make: (s) => {
      const F = SHAPES[s].face;
      return {
        bg: bg({ kind: 'pattern', pattern: 'zigzag', a: '#17785a', b: '#c0e2c7', tile: 8 }),
        layers: [
          { ...newShape('rounded', F * 0.62, '#ffffff'), h: F * 0.4, stroke: 0.8, strokeColor: '#17785a' },
          text('qillqa', { font: 'Bricolage Grotesque Variable', weight: 800, size: F * 0.15, color: '#17785a' }),
        ],
      };
    },
  },
];

/** Diseño nuevo a partir de una plantilla de fábrica o de una guardada. */
export function fromTemplate(t: { name: string; make: Make } | Design, shape: ShapeId): Design {
  const base = 'make' in t ? { ...t.make(shape), shape } : structuredClone({ bg: t.bg, layers: t.layers, shape: t.shape });
  base.layers.forEach((l) => (l.id = uid()));
  return { id: uid(), name: t.name, qty: 1, updated: Date.now(), ...base };
}
