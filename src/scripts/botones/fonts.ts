// Fuentes del lado de la interfaz: categorías para el selector, nombres de los pesos y fuentes recientes.
// Las categorías viven aquí (no en el modelo) y van por familia: una fuente sin categoría solo sale en «Todas».
import { FONTS } from '../../lib/botones/model';

export const CATS = { bloque: 'Bloque', serif: 'Serif', mano: 'A mano', deco: 'Decorativas', sans: 'Sans', maquina: 'Máquina' } as const;
export type Cat = keyof typeof CATS;

export const CAT_OF: Record<string, Cat> = {
  Anton: 'bloque', 'Archivo Black': 'bloque', 'Bebas Neue': 'bloque', Bungee: 'bloque', 'Titan One': 'bloque', 'Alfa Slab One': 'bloque',
  'Bungee Inline': 'deco', Monoton: 'deco', Shrikhand: 'deco', 'Press Start 2P': 'deco', 'Rubik Mono One': 'deco',
  'Fraunces Variable': 'serif', 'DM Serif Display': 'serif', 'Abril Fatface': 'serif', 'Instrument Serif': 'serif',
  Pacifico: 'mano', 'Caveat Variable': 'mano', 'Permanent Marker': 'mano',
  'Bricolage Grotesque Variable': 'sans', 'Space Grotesk Variable': 'sans', 'Fredoka Variable': 'sans',
  'JetBrains Mono': 'maquina', 'Special Elite': 'maquina',
};

export type FontInfo = (typeof FONTS)[number];
export const fontInfo = (family: string): FontInfo => FONTS.find((f) => f.family === family) ?? FONTS[0];

/** Fuentes en el orden de las categorías (las que no tienen categoría, al final). */
export const ORDERED: readonly FontInfo[] = [...FONTS].sort((a, b) => rank(a.family) - rank(b.family));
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
  try { return (JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]') as string[]).filter((f) => FONTS.some((x) => x.family === f)).slice(0, 4); } catch { return []; }
};
export const pushRecent = (family: string) =>
  localStorage.setItem(RECENT_KEY, JSON.stringify([family, ...recentFonts().filter((f) => f !== family)].slice(0, 4)));
