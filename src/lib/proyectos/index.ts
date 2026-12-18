// Todos los proyectos de fábrica y la galería: proyectos y plantillas de todos los productos, por ocasión.
import { TEMPLATES, isAreaTemplate, type AnyTemplate } from '../botones/templates';
import { OCCASIONS, type Occasion } from './ocasiones';
import type { Project } from './proyecto';

const files: Record<string, { default: Project[] }> = import.meta.glob('./colecciones/*.ts', { eager: true });
export const PROJECTS: Project[] = Object.keys(files).sort().flatMap((k) => files[k].default);

const byId = new Map(TEMPLATES.map((t) => [t.id, t]));
export const templateById = (id: string) => byId.get(id);
export const projectById = (id: string) => PROJECTS.find((p) => p.id === id);

/** Las plantillas de botón nombran algunas ocasiones más corto. */
const SAME: Record<string, Occasion> = { Halloween: 'Halloween y Canción Criolla', 'Canción Criolla': 'Halloween y Canción Criolla', Aniversario: 'San Valentín', Amistad: 'Grupo de amigos' };
const isOccasion = (o: string): o is Occasion => (OCCASIONS as readonly string[]).includes(o);
export const EVERYDAY = 'Cualquier día';
/** Ocasión de la galería: una de la lista, o «Cualquier día» para las demás (memes, deportes, minimal…). */
export function occasionOf(t: AnyTemplate): Occasion | typeof EVERYDAY {
  const o = t.occasion ?? '';
  return SAME[o] ?? (isOccasion(o) ? o : EVERYDAY);
}

/** Una de cada producto por vuelta: así las primeras de cada ocasión muestran de todo. */
function mixed(list: AnyTemplate[]): AnyTemplate[] {
  const kinds = (['polo', 'boton', 'sticker', 'tomatodo', 'gorro', 'auto'] as const).map((k) => list.filter((t) => (isAreaTemplate(t) ? t.product : 'boton') === k));
  return Array.from({ length: Math.max(...kinds.map((k) => k.length)) }, (_, i) => kinds.flatMap((k) => k[i] ?? [])).flat();
}

/** Los dibujos de un set de lugar ya se ven uno por uno en el set: no se repiten sueltos; tampoco los que son una opción de otra plantilla. */
const inSet = new Set(PROJECTS.filter((p) => p.loose).flatMap((p) => p.pieces.map((x) => x.template)));

/** ¿Está en este estante solo de visita (`also`)? Entonces la búsqueda y «Ver todo» no la repiten. */
export const isGuest = (x: { occasion?: string } | AnyTemplate, shelf: string) => ('product' in x || 'make' in x ? occasionOf(x as AnyTemplate) : x.occasion) !== shelf;

export interface Shelf { occasion: Occasion | typeof EVERYDAY; projects: Project[]; templates: AnyTemplate[] }
export const SHELVES: Shelf[] = [...OCCASIONS, EVERYDAY as typeof EVERYDAY]
  .map((occasion) => ({
    occasion,
    // primero las suyas y después las que vienen de otra ocasión (`also`)
    projects: [...PROJECTS.filter((p) => p.occasion === occasion), ...PROJECTS.filter((p) => p.occasion !== occasion && p.also?.includes(occasion as Occasion))],
    templates: mixed(TEMPLATES.filter((t) => (occasionOf(t) === occasion || (occasionOf(t) !== occasion && t.also?.includes(occasion as Occasion))) && !inSet.has(t.id) && !('dentro' in t && t.dentro))),
  }))
  .filter((s) => s.projects.length + s.templates.length > 0);

export * from './proyecto';
export * from './serie';
export * from './ajustes';
export * from './configurar';
