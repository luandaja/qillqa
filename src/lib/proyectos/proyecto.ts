// Proyectos: piezas que van juntas (un set de cumpleaños, polos de pareja, el botón y el imán que se completan).
// Cada pieza es una plantilla de fábrica con sus textos. Abrir un proyecto crea todas las piezas, editables por capas.
import { mapColors } from '../botones/recolor';
import { uid, type Design } from '../botones/model';
import { fitsOf, fromTemplate, isAreaTemplate, type AnyTemplate } from '../botones/templates/engine';
import { areaIn, type SurfaceId } from '../productos/superficies';
import { linkPieces } from './maestro';
import type { Occasion } from './ocasiones';

export interface Piece {
  /** Id de la plantilla. */
  template: string;
  /** Para quién o qué es: «Para ella», «Mamá», «Souvenir». */
  label?: string;
  /** Medida si no es la de referencia: `polo:n8:frente`, `round25`. */
  on?: SurfaceId;
  /** Color del producto si no es el de la plantilla. */
  base?: string;
  /** Textos que cambian, por nombre de capa. */
  texts?: Record<string, string>;
  /** Colores que cambian (hex → hex), para que las piezas combinen. */
  colors?: Record<string, string>;
  qty?: number;
}
export interface Project {
  id: string; name: string; occasion: Occasion;
  kind: 'pareja' | 'familia' | 'set';
  /** Una frase: qué es y por qué van juntas. */
  about: string;
  pieces: Piece[];
}

/** Dónde se abre una plantilla si no se dice: la medida de referencia de su zona, o la primera forma donde funciona. */
export const homeOf = (t: AnyTemplate): SurfaceId =>
  isAreaTemplate(t) ? areaIn(t.product, undefined, t.zone) : fitsOf(t).find((s) => s === 'round') ?? fitsOf(t)[0];

/** Un diseño por pieza, unidos por `project` y por las capas que tienen en común (el máster). */
export function openProject(p: Project, find: (id: string) => AnyTemplate | undefined): Design[] {
  const id = uid();
  return linkPieces(p.pieces.flatMap((piece, at) => {
    const t = find(piece.template);
    return t ? [{ ...openPiece(t, piece), project: { id, name: p.name, at, from: p.id } }] : [];
  }), p.kind);
}

export function openPiece(t: AnyTemplate, { on, base, texts = {}, colors = {}, label, qty = 1 }: Omit<Piece, 'template'>): Design {
  const d = fromTemplate(t, on ?? homeOf(t));
  for (const l of d.layers) if (l.type === 'text' && texts[l.name] !== undefined) l.text = texts[l.name];
  if (base) d.base = base;
  mapColors(d, (c) => colors[c] ?? c);
  return { ...d, name: label ? `${t.name} · ${label}` : t.name, qty };
}
