// Estilos de foto píxel a píxel (sin DOM, para poder probarlos) y presets que combinan bien.
import { hex } from './color';
import type { Filter } from './model';

/** Modos que pintan con los colores del filtro (sombras, medios, luces) en vez de los de la foto. */
export const INK_MODES = ['duo', 'tri', 'stencil', 'halftone'] as const;
/** Cuántos colores del botón usa el modo «paleta» como máximo. */
export const PALETTE_INKS = 5;
export const usesInks = (f: Pick<Filter, 'mode'>) => (INK_MODES as readonly string[]).includes(f.mode);

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Aplica el filtro a los píxeles RGBA (`w`×`h`) en su lugar.
 * Primero brillo, contraste y saturación; después el modo.
 */
export function filterPixels(d: Uint8ClampedArray, w: number, h: number, f: Filter) {
  const b = f.bright * 1.28;
  const k = f.contrast >= 0 ? 1 + f.contrast / 50 : 1 + f.contrast / 100;
  const s = 1 + f.sat / 100;
  const Y = new Float32Array(w * h);
  for (let p = 0, i = 0; i < d.length; i += 4, p++) {
    let r = (d[i] - 128) * k + 128 + b;
    let g = (d[i + 1] - 128) * k + 128 + b;
    let bl = (d[i + 2] - 128) * k + 128 + b;
    const y = 0.299 * r + 0.587 * g + 0.114 * bl;
    d[i] = y + (r - y) * s; d[i + 1] = y + (g - y) * s; d[i + 2] = y + (bl - y) * s;
    Y[p] = Math.min(255, Math.max(0, y));
  }
  const dark = hex(f.dark), light = hex(f.light), mid = hex(f.mid ?? midOf(f));
  const ink = (i: number, c: number[]) => { d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; };
  const ramp = (i: number, t: number, a: number[], z: number[]) => { d[i] = lerp(a[0], z[0], t); d[i + 1] = lerp(a[1], z[1], t); d[i + 2] = lerp(a[2], z[2], t); };

  if (f.mode === 'halftone') return halftone(d, w, h, Y, dark, light, f.dots ?? 60);
  const cut = ((f.cut ?? 50) / 100) * 255;
  const inks = (f.inks && f.inks.length >= 2 ? f.inks : [f.dark, f.light]).map(hex);
  const steps = Math.max(2, f.levels) - 1;
  for (let p = 0, i = 0; i < d.length; i += 4, p++) {
    const y = Y[p], t = y / 255;
    switch (f.mode) {
      case 'bn': d[i] = d[i + 1] = d[i + 2] = y; break;
      case 'sepia': d[i] = y * 1.07 + 20; d[i + 1] = y * 0.95 + 8; d[i + 2] = y * 0.78 - 4; break;
      // vintage: negros levantados, cálido y algo apagado
      case 'vintage': {
        const r = lerp(y, d[i], 0.55), g = lerp(y, d[i + 1], 0.55), bl = lerp(y, d[i + 2], 0.55);
        d[i] = 34 + r * 0.82 + 8; d[i + 1] = 28 + g * 0.8; d[i + 2] = 30 + bl * 0.68;
        break;
      }
      case 'duo': ramp(i, t, dark, light); break;
      case 'tri': if (t < 0.5) ramp(i, t * 2, dark, mid); else ramp(i, (t - 0.5) * 2, mid, light); break;
      // la foto pintada con los colores del botón: lo oscuro con el más oscuro, lo claro con el más claro
      case 'palette': {
        const seg = t * (inks.length - 1), j = Math.min(inks.length - 2, Math.floor(seg));
        ramp(i, seg - j, inks[j], inks[j + 1]);
        break;
      }
      // dos tintas planas, como una plantilla para cortar
      case 'stencil': ink(i, y >= cut ? light : dark); break;
      case 'poster':
        d[i] = Math.round((d[i] / 255) * steps) * (255 / steps);
        d[i + 1] = Math.round((d[i + 1] / 255) * steps) * (255 / steps);
        d[i + 2] = Math.round((d[i + 2] / 255) * steps) * (255 / steps);
        break;
    }
  }
}

/** Semitono: puntos de tinta (sombras) sobre papel (luces); más oscuro = punto más grande. `dots` = puntos a lo ancho. */
function halftone(d: Uint8ClampedArray, w: number, h: number, Y: Float32Array, dark: number[], light: number[], dots: number) {
  const cell = Math.max(2, w / Math.max(4, dots));
  const cols = Math.ceil(w / cell), rows = Math.ceil(h / cell);
  const sum = new Float32Array(cols * rows), count = new Uint32Array(cols * rows);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = Math.floor(y / cell) * cols + Math.floor(x / cell);
    sum[c] += Y[y * w + x];
    count[c]++;
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const cx = Math.floor(x / cell), cy = Math.floor(y / cell), c = cy * cols + cx;
    const lum = sum[c] / Math.max(1, count[c]) / 255;
    // radio por área: a 50 % de gris el punto cubre la mitad de la celda
    const r = cell * Math.sqrt((1 - lum) / Math.PI) * 1.02;
    const dx = x + 0.5 - (cx + 0.5) * cell, dy = y + 0.5 - (cy + 0.5) * cell;
    const c2 = dx * dx + dy * dy <= r * r ? dark : light;
    const i = (y * w + x) * 4;
    d[i] = c2[0]; d[i + 1] = c2[1]; d[i + 2] = c2[2];
  }
}

/** El tono medio por defecto del tritono: la mezcla de sombras y luces. */
export const midOf = (f: Pick<Filter, 'dark' | 'light'>) => {
  const a = hex(f.dark), b = hex(f.light);
  return `#${a.map((v, i) => Math.round((v + b[i]) / 2).toString(16).padStart(2, '0')).join('')}`;
};

/* ---------- presets ---------- */

export interface FilterPreset { id: string; name: string; f: Partial<Filter> }

/** Combinaciones probadas: cada una deja el resto de ajustes en cero. */
export const FILTER_PRESETS: FilterPreset[] = [
  { id: 'duo-cantuta', name: 'Cantuta', f: { mode: 'duo', dark: '#5b0e2d', light: '#f6dbe3', contrast: 10 } },
  // la retama de los caminos de la sierra: tallo verde oscuro en las sombras, flor amarilla en las luces
  { id: 'duo-retama', name: 'Retama', f: { mode: 'duo', dark: '#123c2f', light: '#f2c94c', contrast: 12 } },
  { id: 'duo-atardecer', name: 'Atardecer', f: { mode: 'duo', dark: '#2e3b7c', light: '#f6a96b', contrast: 8 } },
  { id: 'duo-oceano', name: 'Océano', f: { mode: 'duo', dark: '#0b2545', light: '#9fd8f0', contrast: 8 } },
  { id: 'duo-chicha', name: 'Chicha', f: { mode: 'duo', dark: '#3a0ca3', light: '#ff8fab', contrast: 15 } },
  { id: 'duo-coral', name: 'Coral', f: { mode: 'duo', dark: '#1d3557', light: '#ff7b6b', contrast: 10 } },
  { id: 'duo-tinta', name: 'Periódico', f: { mode: 'duo', dark: '#18211d', light: '#f2ead3', contrast: 18 } },
  { id: 'tri-fiesta', name: 'Fiesta', f: { mode: 'tri', dark: '#2e3b7c', mid: '#e5762c', light: '#fbe6c8', contrast: 10 } },
  { id: 'tri-bosque', name: 'Bosque', f: { mode: 'tri', dark: '#123c2f', mid: '#6f9a5d', light: '#f2ead3', contrast: 10 } },
  { id: 'tri-cereza', name: 'Cereza', f: { mode: 'tri', dark: '#2b0f1e', mid: '#b3124c', light: '#ffd9e2', contrast: 10 } },
  { id: 'esten-tinta', name: 'Plantilla', f: { mode: 'stencil', dark: '#18211d', light: '#ffffff', cut: 50, contrast: 20 } },
  { id: 'esten-dorado', name: 'Dorado', f: { mode: 'stencil', dark: '#25594b', light: '#e2b866', cut: 50, contrast: 20 } },
  { id: 'semi-comic', name: 'Cómic', f: { mode: 'halftone', dark: '#18211d', light: '#f4cc2e', dots: 50, contrast: 15 } },
  { id: 'semi-prensa', name: 'Prensa', f: { mode: 'halftone', dark: '#18211d', light: '#f2ead3', dots: 70, contrast: 10 } },
  { id: 'vintage', name: 'Vintage', f: { mode: 'vintage', contrast: -8, sat: -15 } },
  { id: 'bn-drama', name: 'BN dramático', f: { mode: 'bn', contrast: 45, bright: -6 } },
  { id: 'pop', name: 'Pop', f: { mode: 'poster', levels: 3, sat: 40, contrast: 15 } },
];

/** El filtro con el preset aplicado (brillo, contraste y saturación vuelven a cero salvo que el preset diga otra cosa). */
export const withPreset = (f: Filter, p: FilterPreset): Filter => {
  const next: Filter = { ...f, bright: 0, contrast: 0, sat: 0, ...p.f };
  if (!('mid' in p.f)) delete next.mid;
  return next;
};

/** ¿El filtro es exactamente este preset? */
export const isPreset = (f: Filter, p: FilterPreset) => {
  const want = withPreset(f, p);
  return (['mode', 'dark', 'light', 'mid', 'levels', 'cut', 'dots', 'bright', 'contrast', 'sat'] as const).every((k) => f[k] === want[k]);
};
