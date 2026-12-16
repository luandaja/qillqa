// La paleta activa del diseño abierto y las paletas propias. De aquí salen todos los colores que ofrece el editor.
import { contrast, isHex, norm } from '../../lib/botones/color';
import { inkFrom, relatives } from '../../lib/botones/armonia';
import { groundOf, uid } from '../../lib/botones/model';
import { PALETTES, type Palette } from '../../lib/botones/palettes';
import { paletteOf } from '../../lib/botones/recolor';
import { S } from './state';

/** Los cinco colores del diseño abierto, de oscuro a claro. */
export const palette = () => paletteOf(S.d);
/** La deja fija: al cambiar un color suelto, las sugerencias no se mueven. */
export const pinPalette = () => { S.d.palette ??= palette(); };

let kinKey = '', kin: string[] = [];
/** Neutros y tonos que combinan con la paleta activa. */
export function suggested() {
  const p = palette(), key = p.join();
  if (key !== kinKey) { kinKey = key; kin = relatives(p); }
  return kin;
}
/** Tinta que se lee sobre el fondo del diseño. */
export const ink = () => inkFrom(palette(), groundOf(S.d));
/** El color de la paleta para lo que debe resaltar sobre el fondo. */
export const accent = () => {
  const ground = groundOf(S.d);
  return palette().slice(1, -1).sort((a, b) => contrast(b, ground) - contrast(a, ground))[0];
};

/* ---------- paletas propias ---------- */

const KEY = 'qillqa:botones:paletas';
export const OWN = 'Mías';

function load(): Palette[] {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    if (!Array.isArray(list)) return [];
    return list.flatMap((p) => (p && typeof p.id === 'string' && Array.isArray(p.colors) && p.colors.length === 5 && p.colors.every(isHex)
      ? [{ id: p.id, name: String(p.name ?? '').slice(0, 40) || 'Mi paleta', group: OWN, colors: p.colors.map(norm) }] : []));
  } catch { return []; }
}
let own = load();
export const ownPalettes = () => own;
/** Vuelve a leerlas, si llegaron en una copia. */
export const reloadPalettes = () => { own = load(); };
/** Guarda la lista; `false` si el navegador no deja. */
function keep(list: Palette[]) {
  own = list;
  try { localStorage.setItem(KEY, JSON.stringify(list)); return true; } catch { return false; }
}
/** Agrega una paleta o reemplaza la del mismo id. */
export function savePalette(name: string, colors: string[], id = `mia-${uid()}`) {
  const p: Palette = { id, name: name.trim().slice(0, 40) || 'Mi paleta', group: OWN, colors: colors.map(norm) };
  const ok = keep(own.some((x) => x.id === id) ? own.map((x) => (x.id === id ? p : x)) : [p, ...own]);
  return { p, ok };
}
/** La quita y devuelve cómo recuperarla. */
export function dropPalette(id: string) {
  const before = own;
  keep(own.filter((x) => x.id !== id));
  return () => keep(before);
}

const same = (a: string[], b: string[]) => a.length === b.length && a.every((c, i) => norm(c) === norm(b[i]));
/** La paleta conocida (propia o de fábrica) con estos colores. */
export const namedPalette = (colors: string[]) => [...own, ...PALETTES].find((p) => same(p.colors, colors));
