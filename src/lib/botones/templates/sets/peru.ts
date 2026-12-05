// Fechas peruanas: Día del Cusco / Inti Raymi, Fiestas Patrias, Carnaval, Pascua y Primavera.
// La mitad lleva marco (`frame()`): con marco el contenido vive dentro de la ventana (`inside()`).
import type { ShapeId } from '../../config';
import { newFilter, type Filter, type Layer, type TextLayer } from '../../model';
import { bg, dims, frame, inside, onBand, photo, shape, text, type Template } from '../kit';

/** Cuánto sube el centro de las mayúsculas respecto de `y` (baseline al medio), en em. Medido con el render. */
const CAP_MID: Record<string, number> = { Anton: 0.149, 'Bebas Neue': 0.1, Bungee: 0.082, 'Archivo Black': 0.038 };
/** `y` para que el centro de las mayúsculas quede en `at`. */
const capAt = (font: string, size: number, at: number) => at + (CAP_MID[font] ?? 0.1) * size;
/** Texto de una línea con las mayúsculas centradas en `at`. */
const cap = (t: string, font: string, size: number, at: number, o: Partial<TextLayer> = {}): TextLayer =>
  text(t, { font, size, ...o, y: capAt(font, size, at) });
/** Sombra desplazada nítida (de imprenta). */
const crisp = (d: number, color: string): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: color });
const look = (o: Partial<Filter>): Filter => ({ ...newFilter(), ...o });
const sq = (s: ShapeId) => !dims(s).round;

/** Bandera del Cusco, de arriba abajo. */
const CUSCO = ['#E4202A', '#F28C28', '#F7D417', '#3A9B48', '#36A9E1', '#1D4F9E', '#6B3A8E'];

const PERU: Template[] = [
  /* ---------- Día del Cusco / Inti Raymi ---------- */
  {
    style: 'Andino', occasion: 'Día del Cusco', id: 'peru-haylli-qosqo', name: '¡Haylli Qosqo! (bandera)',
    make: (s) => {
      const { side } = dims(s);
      const top = sq(s) ? 5 : 6; // empieza la bandera
      const bottom = sq(s) ? 25 : 29; // borde de la cara: la última franja sangra hasta el corte
      const t = (bottom - top) / 7;
      const z = sq(s) ? 15 : 15.5;
      return {
        bg: bg({ a: '#F4EDE1' }),
        layers: [
          ...CUSCO.map((c, i) => {
            const y0 = top + i * t, y1 = i === 6 ? side / 2 + 1 : y0 + t + 0.05;
            return shape('rect', side + 2, { h: y1 - y0, y: (y0 + y1) / 2, fill: c, name: `Franja ${i + 1}` });
          }),
          cap('¡HAYLLI!', 'Bebas Neue', 6.2, sq(s) ? -17.5 : -18, { color: '#1D3557', spacing: 1.2 }),
          cap('QOSQO', 'Anton', z, top - 1.8 - 0.43 * z, { color: '#1D3557', spacing: 0.3 }),
        ] as Layer[],
      };
    },
  },
  {
    style: 'Andino', occasion: 'Día del Cusco', id: 'peru-inti-raymi', name: 'Inti Raymi (chakana)',
    make: (s) => {
      const fr = frame('chakana', { a: '#1D3557', b: '#F2B705', c: '#B3122E' });
      const win = inside(s, fr);
      const w = win.w * 0.94; // el inti
      const z = sq(s) ? 11 : 13;
      const z2 = sq(s) ? 5 : 5.6;
      const g = 1.6; // aire entre INTI y RAYMI
      const block = 0.86 * z + g + 0.71 * z2;
      const c1 = -block / 2 + 0.43 * z;
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#BD1F36', b: '#B3122E', tile: 7 }),
        frame: fr,
        layers: [
          shape('sol', w, { points: 16, inner: 0.76, x: 0.9, y: 0.9, fill: '#1D3557', name: 'Sombra' }),
          shape('sol', w, { points: 16, inner: 0.76, fill: '#F2B705', name: 'Inti' }),
          cap('INTI', 'Anton', z, c1, { color: '#1D3557', spacing: 0.3 }),
          cap('RAYMI', 'Bebas Neue', z2, block / 2 - 0.355 * z2, { color: '#1D3557', spacing: 1 }),
        ].map((l) => ({ ...l, y: l.y + win.y })) as Layer[],
      };
    },
  },
  {
    style: 'Fotos', occasion: 'Día del Cusco', id: 'peru-qosqo-foto', name: 'Qosqo 24·06 (foto tocapu)',
    make: (s) => {
      const { side } = dims(s);
      const fr = frame('tocapu', { gap: 'bottom' });
      return {
        bg: bg({ a: '#F4EDE1' }),
        frame: fr,
        layers: [
          photo(side + 2, { filter: look({ contrast: 8, sat: 8 }) }),
          onBand(s, fr, 'QOSQO · 24·06', 'bottom', { font: 'Anton', size: 4.2, spacing: 0.5, color: '#B3122E' }),
        ],
      };
    },
  },

  /* ---------- Fiestas Patrias ---------- */
  {
    style: 'Fiesta', occasion: 'Fiestas Patrias', id: 'peru-viva-peru', name: '¡Viva el Perú! (escarapela)',
    make: (s) => {
      const fr = frame('bandera', { gap: 'both' });
      const z = sq(s) ? 14 : 16.5;
      const hy = sq(s) ? 4.5 : 5; // centro de mayúsculas de PERÚ
      const band = { font: 'Bebas Neue', size: 5, spacing: 0.45, color: '#D91023' };
      return {
        bg: bg({ a: '#D91023' }),
        frame: fr,
        layers: [
          cap('¡VIVA EL', 'Bebas Neue', sq(s) ? 6 : 6.6, hy - 0.43 * z - 0.24 * z - 4.2, { color: '#FFFFFF', spacing: 1.1 }),
          cap('PERÚ', 'Anton', z, hy, { color: '#FFFFFF', spacing: 0.4 }),
          onBand(s, fr, '28 DE JULIO', 'top', band),
          onBand(s, fr, '1821 · 2026', 'bottom', band),
        ],
      };
    },
  },
  {
    style: 'Consignas', occasion: 'Fiestas Patrias', id: 'peru-arriba-peru', name: 'Arriba Perú (franja)',
    make: (s) => {
      const { side } = dims(s);
      const rot = 45; // la franja de la camiseta: de arriba a la izquierda hacia abajo a la derecha
      const a = (rot * Math.PI) / 180;
      const W = sq(s) ? 32 : 33; // ancho de la franja
      const z = sq(s) ? 11 : 12;
      const off = 0.43 * z + 2.2; // medio paso entre las dos líneas (deja aire para la tilde de PERÚ)
      // punto a `d` mm perpendicular a la franja (hacia arriba a la derecha es negativo)
      const at = (d: number): [number, number] => [-Math.sin(a) * d, Math.cos(a) * d];
      const c = 0.149 * z - 0.6; // centro de mayúsculas + medio alto de la tilde
      const [x1, y1] = at(-off + c), [x2, y2] = at(off + c);
      return {
        bg: bg({ a: '#FFFFFF' }),
        layers: [
          shape('rect', side * 1.6, { h: W, rot, fill: '#D91023', name: 'Franja' }),
          text('ARRIBA', { font: 'Anton', size: z, color: '#FFFFFF', spacing: 0.4, rot, x: x1, y: y1 }),
          text('PERÚ', { font: 'Anton', size: z, color: '#FFFFFF', spacing: 0.6, rot, x: x2, y: y2 }),
        ],
      };
    },
  },
  {
    style: 'Fotos', occasion: 'Fiestas Patrias', id: 'peru-feliz-28', name: '¡Feliz 28! (escarapela con foto)',
    make: (s) => {
      const { round } = dims(s);
      const ro = round ? 46 : 40; // escarapela (≥ 3,5 mm dentro de la cara)
      const ey = round ? -2.5 : -1.5; // su centro
      const pc = round ? 36 : 31; // foto (≥ 60 % de la cara)
      const p = photo(pc + 2, { y: ey, filter: look({ contrast: 8 }) });
      p.mask = { shape: 'circle', size: pc, stroke: 0, color: '#FFFFFF' };
      const cw = round ? 48 : 46, ch = cw * 0.3;
      const cy = round ? 15.5 : 15; // centro de la cinta
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FBE3E5', b: '#FFFFFF', tile: 8 }),
        layers: [
          shape('sello', ro, { points: 30, inner: 0.9, y: ey, fill: '#D91023', name: 'Escarapela' }),
          shape('circle', pc + 3.6, { y: ey, fill: '#FFFFFF', name: 'Aro blanco' }),
          p,
          shape('cinta', cw, { h: ch, y: cy, fill: '#D91023', name: 'Cinta' }),
          cap('¡FELIZ 28!', 'Bebas Neue', 8, cy - ch * 0.125, { color: '#FFFFFF', spacing: 0.8 }),
        ] as Layer[],
      };
    },
  },

  /* ---------- Carnaval ---------- */
  {
    style: 'Fiesta', occasion: 'Carnaval', id: 'peru-a-jugar', name: '¡A jugar! Carnaval (serpentinas)',
    make: (s) => {
      const fr = frame('serpentinas', { gap: 'bottom', b: '#E4007C', c: '#5A189A', d: '#E4007C' });
      const win = inside(s, fr);
      const z = sq(s) ? 10.5 : 12.5;
      const z2 = z * 0.7;
      const hy = sq(s) ? 4 : 4.5;
      // «¡A» alineado a la izquierda de JUGAR!, encima, girando juntos
      const rot = -6, t = (rot * Math.PI) / 180;
      const dx = -(2.616 * z + 1.5) / 2 + (0.712 * z2) / 2, dy = -(0.43 * z + 2 + 0.43 * z2);
      const ax = dx * Math.cos(t) - dy * Math.sin(t), ay = dx * Math.sin(t) + dy * Math.cos(t);
      return {
        bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#FFF27A', b: '#FFE500', tile: 7 }),
        frame: fr,
        layers: [
          cap('¡A', 'Anton', z2, hy + ay, { x: ax, color: '#5A189A', rot, ...crisp(0.8, '#E4007C') }),
          cap('JUGAR!', 'Anton', z, hy, { color: '#5A189A', spacing: 0.3, rot, ...crisp(0.9, '#E4007C') }),
          onBand(s, fr, 'CARNAVAL', 'bottom', { font: 'Bebas Neue', size: 5, spacing: 0.8, color: '#E4007C' }),
        ].map((l) => ({ ...l, y: l.y + win.y })),
      };
    },
  },
  {
    style: 'Chicha', occasion: 'Carnaval', id: 'peru-agua-va', name: '¡Agua va! (gota)',
    make: (s) => {
      const { round } = dims(s);
      const w = round ? 42 : 38, h = w * 1.3;
      const y = round ? -5 : -4.5; // la punta sale por arriba
      const r = Math.min(w / 2, h * 0.38), cy = y + h / 2 - r; // centro de la parte redonda
      const z = round ? 11 : 10;
      return {
        bg: bg({ kind: 'pattern', pattern: 'ondas', a: '#3CC8EC', b: '#6FD8F2', tile: 9 }),
        layers: [
          shape('gota', w + 2.6, { h: h + 2.6, x: 1.1, y: y + 1.1, fill: '#0057B8', name: 'Sombra' }),
          shape('gota', w + 2.6, { h: h + 2.6, y, fill: '#FFFFFF', name: 'Borde' }),
          shape('gota', w, { h, y, fill: '#0057B8', name: 'Gota' }),
          text('¡AGUA\nVA!', { font: 'Anton', size: z, color: '#FFE500', spacing: 0.4, y: cy + 0.149 * z + 3.6 }),
        ],
      };
    },
  },

  /* ---------- Pascua ---------- */
  {
    style: 'Kawaii', occasion: 'Pascua', id: 'peru-felices-pascuas', name: 'Felices Pascuas (huevito)',
    make: (s) => {
      const { round } = dims(s);
      const z = round ? 12 : 10.5;
      const hy = round ? -5 : -6; // centro de mayúsculas de PASCUAS
      const k = round ? 1.08 : 1;
      const top = round ? 6 : 5.5; // donde asoman los huevos
      // dos huevitos que asoman desde abajo y sangran hasta el corte
      const egg = (w: number, x: number, dy: number, rot: number, fill: string, name: string) =>
        shape('circle', w * k, { h: w * k * 1.3, x: x * k, y: top + dy + (w * k * 1.3) / 2, rot, fill, name });
      return {
        bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#D7C2E4', b: '#CDB4DB', tile: 8 }),
        layers: [
          egg(19, 9.5, 4, 14, '#FFF4E0', 'Huevo crema'),
          egg(22, -7, 0, -12, '#FF8FAB', 'Huevo rosado'),
          text('felices', { font: 'Pacifico', size: round ? 7.5 : 7, color: '#3A3042', y: hy - 0.43 * z - 6.4 }),
          cap('PASCUAS', 'Anton', z, hy, { color: '#3A3042', spacing: 0.3 }),
        ],
      };
    },
  },

  /* ---------- Primavera / Día de la Juventud ---------- */
  {
    style: 'Retro', occasion: 'Primavera', id: 'peru-primavera', name: 'Primavera ¡llegó! (flores)',
    make: (s) => {
      const fr = frame('flores', { gap: 'both', a: '#F7E7CE', b: '#E07A5F', c: '#3D405B', d: '#F2CC8F' });
      const win = inside(s, fr);
      const z = sq(s) ? 10.5 : 12.5;
      const hy = sq(s) ? 5.5 : 6.5;
      const m = sq(s) ? 13 : 15; // margarita
      const band = { font: 'Bebas Neue', size: 5, spacing: 0.5, color: '#3D405B' };
      return {
        bg: bg({ a: '#3D405B' }),
        frame: fr,
        layers: [
          shape('margarita', m, { points: 16, inner: 0.34, y: hy - 0.43 * z - 0.25 * z - 2 - m / 2, fill: '#F2CC8F', name: 'Margarita' }),
          cap('¡LLEGÓ!', 'Anton', z, hy, { color: '#F7E7CE', spacing: 0.4 }),
          onBand(s, fr, 'PRIMAVERA', 'top', band),
          onBand(s, fr, '23 SETIEMBRE', 'bottom', band),
        ],
      };
    },
  },
];

export default PERU;
