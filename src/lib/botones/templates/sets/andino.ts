// Andino (tocapu, chakana, grada, kené) y Chicha (afiche flúor peruano en colores que sí salen en impresora casera).
import type { ShapeId } from '../../config';
import { newFilter, type Layer, type TextLayer } from '../../model';
import { band, bg, dims, photo, shape, text, type Template } from '../kit';

/** Cuánto sube el centro de las mayúsculas respecto de `y` (texto con baseline al medio), en em. */
const CAP_MID: Record<string, number> = { Anton: 0.15, Bungee: 0.085, Shrikhand: 0.135, 'Bebas Neue': 0.1 };
/** `y` para que las mayúsculas queden centradas visualmente en `at`. */
const capAt = (font: string, size: number, at: number) => at + (CAP_MID[font] ?? 0.1) * size;

/** Texto con sombra desplazada nítida (look de imprenta desfasada). */
const punch = (t: string, font: string, size: number, at: number, o: Partial<TextLayer> = {}): TextLayer =>
  text(t, { font, size, y: capAt(font, size, at), shadowBlur: 0, ...o });

const sq = (s: ShapeId) => !dims(s).round;

const ANDINO: Template[] = [
  /* ---------- Chicha ---------- */
  {
    style: 'Chicha', id: 'chicha-habla-causa', name: 'Habla causa',
    make: (s) => {
      const { side } = dims(s);
      const z = sq(s) ? 12 : 13; // tamaño de letra
      const gap = sq(s) ? 5.6 : 6.1; // medio paso entre líneas (centro de mayúsculas)
      return {
        bg: bg({ kind: 'pattern', pattern: 'ondas', a: '#FFC400', b: '#FFE500', tile: 8 }),
        layers: [
          shape('rect', side, { h: sq(s) ? 27 : 29, fill: '#B5006A', name: 'Franja' }),
          punch('HABLA', 'Bungee', z, -gap, { color: '#FFE500', shadowX: 0.9, shadowY: 0.9, shadowColor: '#111111' }),
          punch('CAUSA', 'Bungee', z, gap, { color: '#FFFFFF', shadowX: 0.9, shadowY: 0.9, shadowColor: '#111111' }),
        ],
      };
    },
  },
  {
    style: 'Chicha', id: 'chicha-que-bacan', name: '¡Qué bacán!',
    make: (s) => {
      const { side } = dims(s);
      const k = sq(s) ? 1 : 1.12;
      const rot = -8;
      return {
        bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FF9F00', b: '#FFE500', tile: 9 }),
        layers: [
          shape('rect', side * 1.5, { h: 19 * k, rot, y: 3 * k, fill: '#C8006E', name: 'Franja' }),
          punch('¡QUÉ', 'Bungee', 6.2 * k, -12.6 * k, { x: -11.5 * k, rot, color: '#111111' }),
          punch('bacán!', 'Shrikhand', 12 * k, 3 * k, { x: -0.8 * k, rot, color: '#FFFFFF', shadowX: 0.9, shadowY: 0.9, shadowColor: '#111111' }),
        ],
      };
    },
  },
  {
    style: 'Chicha', id: 'chicha-gran-baile', name: 'Gran baile',
    make: (s) => {
      const { R } = dims(s);
      const size = 5;
      const mid = R - 3.5 - (size + 2.8) / 2;
      const inner = mid - (size + 2.8) / 2;
      const z = sq(s) ? 13 : 15;
      return {
        bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#FFE500', b: '#E4007C', tile: 7 }),
        layers: [
          shape('circle', inner * 2 + 0.4, { fill: '#FFE500', name: 'Centro' }),
          ...band(s, 'GRAN BAILE', 'SÁB · 9 PM', { inset: 3.5, size, color: '#662D91', ink: '#FFE500', font: 'Bungee', spacing: 0.5 }),
          punch('12', 'Bungee', z, -3, { color: '#662D91', shadowX: 0.9, shadowY: 0.9, shadowColor: '#F06EAA' }),
          punch('DIC', 'Bungee', 5, inner * 0.55, { color: '#662D91', spacing: 0.6 }),
        ],
      };
    },
  },
  {
    style: 'Chicha', id: 'chicha-ya-fue', name: '¡Ya fue!',
    make: (s) => {
      const w = sq(s) ? 40 : 46;
      const z = sq(s) ? 11 : 12.5;
      const star = { points: 18, inner: 0.85 };
      return {
        bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#6DCFF6', b: '#00AEEF', tile: 8 }),
        layers: [
          shape('estallido', w + 2.6, { ...star, x: 1, y: 1, fill: '#662D91', name: 'Sombra' }),
          shape('estallido', w + 2.6, { ...star, fill: '#FFFFFF', name: 'Borde' }),
          shape('estallido', w, { ...star, fill: '#662D91', name: 'Sticker' }),
          punch('¡YA\nFUE!', 'Bungee', z, 0, { color: '#FFE500', shadowX: 0.8, shadowY: 0.8, shadowColor: '#E4007C' }),
        ],
      };
    },
  },
  {
    style: 'Chicha', id: 'chicha-mi-gente', name: 'Mi gente',
    make: (s) => {
      const { side } = dims(s);
      const k = sq(s) ? 1 : 1.12;
      const rot = -7;
      const by = sq(s) ? 11.5 : 9.5; // centro de la franja
      const p = photo(side);
      p.filter = { ...newFilter(), mode: 'duo', dark: '#5B0E6B', light: '#FFE500' };
      return {
        bg: bg({ a: '#FFE500' }),
        layers: [
          p,
          shape('rect', side * 1.5, { h: 13 * k, rot, y: by + 2, fill: '#FFE500', name: 'Franja sombra' }),
          shape('rect', side * 1.5, { h: 12 * k, rot, y: by, fill: '#E4007C', name: 'Franja' }),
          punch('MI GENTE', 'Bungee', sq(s) ? 8 : 8.4, by, { rot, color: '#FFFFFF', shadowX: 0.7, shadowY: 0.7, shadowColor: '#5B0E6B' }),
        ] as Layer[],
      };
    },
  },

  /* ---------- Andino ---------- */
  {
    style: 'Andino', id: 'andino-tocapu-kusi', name: 'Tocapu kusi',
    make: (s) => {
      const t = sq(s) ? 10 : 11;
      return {
        bg: bg({ kind: 'pattern', pattern: 'tocapu', a: '#B3122E', c: '#1D3557', b: '#F2B705', tile: t }),
        layers: [
          shape('rect', t * 3, { fill: '#F4EDE1', name: 'Placa' }),
          text('KUSI', { font: 'Anton', size: t * 1.45, color: '#B3122E', y: capAt('Anton', t * 1.45, -t * 0.28) }),
          text('ALEGRÍA', { font: 'Anton', size: t * 0.48, spacing: 0.9, color: '#1D3557', y: capAt('Anton', t * 0.48, t * 0.98) }),
        ],
      };
    },
  },
  {
    style: 'Andino', id: 'andino-chakana', name: 'Chakana allin',
    make: (s) => {
      const { side } = dims(s);
      const u = side / 5; // un escalón de la chakana
      return {
        bg: bg({ a: '#F28C28' }),
        layers: [
          shape('chakana', side, { x: 1, y: 1, fill: '#6A0F49', name: 'Sombra' }),
          shape('chakana', side, { fill: '#B3122E', name: 'Chakana' }),
          text('ALLIN', { font: 'Anton', size: u * 1.25, color: '#FFF4E0', y: capAt('Anton', u * 1.25, -u * 0.3) }),
          text('KAWSAY', { font: 'Anton', size: u * 0.38, spacing: 0.8, color: '#FFF4E0', y: capAt('Anton', u * 0.38, u * 1.05) }),
        ],
      };
    },
  },
  {
    style: 'Andino', id: 'andino-franja-sumaq', name: 'Franja sumaq',
    make: (s) => {
      const { side } = dims(s);
      const t = sq(s) ? 10 : 11;
      const top = -t / 2; // corte justo en el aire entre dos filas de grada
      const z = sq(s) ? 12.5 : 14;
      const mid = sq(s) ? 9 : 9.5;
      return {
        bg: bg({ kind: 'pattern', pattern: 'grada', a: '#2A9D8F', b: '#E9C46A', tile: t }),
        layers: [
          shape('rect', side, { h: side / 2 - top, y: (top + side / 2) / 2, fill: '#2B5361', name: 'Franja' }),
          text('SUMAQ', { font: 'Anton', size: z, spacing: 0.4, color: '#E9C46A', y: capAt('Anton', z, mid) }),
          text('QUÉ BONITO', { font: 'Anton', size: 4.6, spacing: 0.9, color: '#E9C46A', y: capAt('Anton', 4.6, mid + z * 0.43 + 5) }),
        ],
      };
    },
  },
  {
    style: 'Andino', id: 'andino-ayllu', name: 'Ayllu (foto)',
    make: (s) => {
      const a = sq(s) ? 36 : 38;
      const p = photo(a + 2);
      p.mask = { shape: 'arch', size: a, stroke: 1.2, color: '#D9542B' };
      const cw = sq(s) ? 38 : 42;
      const ch = cw * 0.34;
      const cy = sq(s) ? 15 : 16.5;
      return {
        bg: bg({ kind: 'pattern', pattern: 'kene', a: '#7A1F1F', b: '#E8D9B5', tile: 12, alpha: 0.7 }),
        layers: [
          p,
          shape('cinta', cw, { h: ch, y: cy, fill: '#7A1F1F', name: 'Cinta' }),
          text('AYLLU', { font: 'Anton', size: 7.5, spacing: 0.8, color: '#E8D9B5', y: capAt('Anton', 7.5, cy - ch * 0.125) }),
        ] as Layer[],
      };
    },
  },
];

export default ANDINO;
