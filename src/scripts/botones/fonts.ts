// Fuentes del lado de la interfaz: categorías para el selector, nombres de los pesos y fuentes recientes.
// Las categorías viven aquí (no en el modelo) y van por familia: una fuente sin categoría solo sale en «Todas».
import { FONTS } from '../../lib/botones/model';
import { LETRAS_PLUMON, esDePlumon, trazosDeTexto } from '../../lib/plumon/texto';

export const CATS = { bloque: 'Bloque', serif: 'Serif', mano: 'A mano', deco: 'Decorativas', sans: 'Sans', maquina: 'Máquina', plumon: 'Para plumón' } as const;
export type Cat = keyof typeof CATS;

export const CAT_OF: Record<string, Cat> = {
  Anton: 'bloque', 'Archivo Black': 'bloque', 'Bebas Neue': 'bloque', Bungee: 'bloque', 'Titan One': 'bloque', 'Alfa Slab One': 'bloque',
  'Bungee Inline': 'deco', Monoton: 'deco', Shrikhand: 'deco', 'Press Start 2P': 'deco', 'Rubik Mono One': 'deco',
  'Fraunces Variable': 'serif', 'DM Serif Display': 'serif', 'Abril Fatface': 'serif', 'Instrument Serif': 'serif',
  Pacifico: 'mano', 'Caveat Variable': 'mano', 'Permanent Marker': 'mano',
  'Bricolage Grotesque Variable': 'sans', 'Space Grotesk Variable': 'sans', 'Fredoka Variable': 'sans',
  'JetBrains Mono': 'maquina', 'Special Elite': 'maquina',
  ...Object.fromEntries(LETRAS_PLUMON.map((f) => [f.family, 'plumon'])),
};

export interface FontInfo { family: string; label: string; weights: readonly number[] }
/** Las de contorno (`FONTS`) y las de un solo trazo, que no se cargan: las dibuja `lib/plumon`. */
export const ALL_FONTS: readonly FontInfo[] = [...FONTS, ...LETRAS_PLUMON.map((f) => ({ family: f.family, label: f.label, weights: [400] }))];
export const fontInfo = (family: string): FontInfo => ALL_FONTS.find((f) => f.family === family) ?? FONTS[0];

/** Fuentes en el orden de las categorías (las que no tienen categoría, al final). */
export const ORDERED: readonly FontInfo[] = [...ALL_FONTS].sort((a, b) => rank(a.family) - rank(b.family));
function rank(family: string) {
  const i = Object.keys(CATS).indexOf(CAT_OF[family] ?? '');
  return i < 0 ? 99 : i;
}

export const WEIGHT_NAME: Record<number, string> = { 400: 'Normal', 700: 'Negrita', 800: 'Extra', 900: 'Extra' };

/** Peso que se queda al cambiar de fuente: el mismo si existe; si no, el más grueso. */
export const weightFor = (family: string, wanted: number) => {
  const w = fontInfo(family).weights as readonly number[];
  return w.includes(wanted) ? wanted : w[w.length - 1];
};

const RECENT_KEY = 'qillqa:botones:fonts-recent';
export const recentFonts = (): string[] => {
  try { return (JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]') as string[]).filter((f) => ALL_FONTS.some((x) => x.family === f)).slice(0, 4); } catch { return []; }
};
export const pushRecent = (family: string) =>
  localStorage.setItem(RECENT_KEY, JSON.stringify([family, ...recentFonts().filter((f) => f !== family)].slice(0, 4)));

/** Muestra de una letra de un trazo: no es una fuente del navegador, así que se dibuja en SVG con su propio motor. */
export function muestraPlumon(family: string, text: string, alto = 22): string {
  if (!esDePlumon(family)) return '';
  const t = trazosDeTexto({ text: text.slice(0, 24) || 'Aa', font: family, size: 10, spacing: 0, curve: 0, align: 'left' });
  const d = t.trazos.map((tr) => `M${tr.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}`).join('');
  const w = Math.max(1, t.ancho + 1.2), h = t.alto + 1.2;
  return `<svg class="muestra-plumon" viewBox="-0.6 ${(-h / 2).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}" height="${alto}" width="${Math.round((alto * w) / h)}" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="0.55" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
