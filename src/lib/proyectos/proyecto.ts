// Proyectos: piezas que van juntas (un set de cumpleaños, polos de pareja, el botón y el imán que se completan).
// Cada pieza es una plantilla de fábrica con sus textos. Abrir un proyecto crea todas las piezas, editables por capas.
import { mapColors } from '../botones/recolor';
import { uid, type Design } from '../botones/model';
import { escritos, ponEscrito, refrescar } from '../botones/vivos';
import { buttonsOf, fromTemplate, isAreaTemplate, type AnyTemplate } from '../botones/templates/engine';
import { areaIn, type SurfaceId } from '../productos/superficies';
import { linkPieces } from './maestro';
import { isTitle, putName } from './rotulo';
import { isPair, isSerie, linkSerie, placeOf, toneOf, type Serie } from './serie';
import type { Occasion } from './ocasiones';
import { completos, type Valores } from './ajustes';
import { RECTA, type Via } from './vias';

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
  /** En una colección, el tono que le toca (`Serie.tones`). */
  tone?: number;
  /** En una ruta, por dónde va la carretera, si no es de lado a lado. */
  via?: Via;
  /** En una plantilla que se configura, lo que cambia de lo de siempre. */
  ajustes?: Valores;
  /** Colores que cambian (hex → hex), para que las piezas combinen. */
  colors?: Record<string, string>;
  qty?: number;
}
export interface Project {
  id: string; name: string; occasion: Occasion;
  /** Otras ocasiones donde también se muestra (ver `ocasiones.ts`). */
  also?: readonly Occasion[];
  /** `serie`: una colección que crece; sus piezas de fábrica son la muestra y se empieza con la primera. */
  kind: 'pareja' | 'familia' | 'set' | 'serie';
  serie?: Serie;
  /** Una frase: qué es y por qué van juntas. */
  about: string;
  pieces: Piece[];
  /** Cada pieza es un dibujo distinto: mover o borrar algo en una no toca a las demás, aunque se llame igual. */
  loose?: boolean;
  /** Cada pieza va por su cuenta: ninguna comparte capas con otra, y cada una lleva su foto. */
  sueltas?: boolean;
  /** Se arma como un cuadro de tantas columnas, en el orden de las piezas. */
  cuadro?: number;
  /** El nombre de la ciudad va solo en la pieza del título. */
  titulo?: boolean;
  /** Es otra forma de armar el proyecto `de`: en la galería sale como un enlace en la tarjeta de ese. */
  version?: { de: string; enlace: string };
}

/** Dónde se abre una plantilla si no se dice: la medida de referencia de su zona, el botón redondo si es una de las suyas, o la primera.
 *  Una plantilla cuadrada que además tiene versión en redondo sigue abriendo en cuadrado. */
export const homeOf = (t: AnyTemplate): SurfaceId =>
  isAreaTemplate(t) ? areaIn(t.product, t.size, t.zone) : t.fits && !t.fits.includes('round') ? t.fits[0] : buttonsOf(t).find((s) => s === 'round') ?? buttonsOf(t)[0];

/** Un diseño por pieza, unidos por `project` y por las capas que tienen en común (el máster). */
export function openProject(p: Project, find: (id: string) => AnyTemplate | undefined): Design[] {
  const id = uid(), tones = p.serie?.tones;
  let turn = -1;
  const pieces = p.pieces.flatMap((piece, i) => {
    const t = find(piece.template);
    if (!t) return [];
    const d: Design = { ...openPiece(t, piece), project: { id, name: p.name, at: i, from: p.id, ...(piece.via && piece.via !== RECTA && !('ajustes' in t && t.ajustes) ? { via: piece.via } : {}) } };
    if (!tones) return [d];
    const from = toneOf(d, tones), tone = piece.tone ?? from;
    // el dibujo de un lugar trae sus propios colores
    if (!placeOf(p.serie!, piece.template)) mapColors(d, (c) => tones[tone][tones[from].indexOf(c)] ?? c);
    Object.assign(d.project!, { mold: piece.template, tone });
    // la foto de un lugar va pegada a su dibujo
    d.project!.at = p.serie && isPair(d, p.serie) ? turn + 0.5 : (turn += 1);
    return [d];
  });
  if (p.titulo) putName(pieces, pieces.find(isTitle));
  if (p.sueltas) return pieces;
  return isSerie(p) ? linkSerie(pieces, p.serie) : linkPieces(pieces, p.kind, p.loose);
}

/** La misma plantilla con la carretera por otro lado o con otras opciones. */
const along = (t: AnyTemplate, via?: Via, v?: Valores): AnyTemplate => {
  if ('ajustes' in t && t.ajustes) { const { ajustes } = t, todo = completos(ajustes, v); return { ...t, make: () => ajustes.make(todo, via ?? RECTA) }; }
  const make = via && 'vias' in t ? t.vias?.[via] : undefined;
  return make ? { ...t, make } as AnyTemplate : t;
};

export function openPiece(t: AnyTemplate, { on, base, texts = {}, colors = {}, label, qty = 1, via, ajustes }: Omit<Piece, 'template'>): Design {
  const d = fromTemplate(along(t, via, ajustes), on ?? homeOf(t));
  if (d.ajustes && 'ajustes' in t && t.ajustes) d.ajustes = { de: t.id, ...(via && via !== RECTA ? { via } : {}), v: completos(t.ajustes, ajustes) };
  for (const e of escritos(d)) if (texts[e.rotulo] !== undefined) ponEscrito(d, e.capa, texts[e.rotulo]);
  for (const l of d.layers) if (l.type === 'text' && l.hidden && texts[l.name] !== undefined) l.text = texts[l.name];
  refrescar(d);
  if (base) d.base = base;
  mapColors(d, (c) => colors[c] ?? c);
  return { ...d, name: label && label !== t.name ? `${t.name} · ${label}` : t.name, qty };
}
