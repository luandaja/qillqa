// Todos los proyectos de fábrica y la galería: proyectos y plantillas de todos los productos, por ocasión.
import { TEMPLATES, type AnyTemplate } from '../botones/templates';
import { OCCASIONS, type Occasion } from './ocasiones';
import type { Project } from './proyecto';

const files: Record<string, { default: Project[] }> = import.meta.glob('./colecciones/*.ts', { eager: true });
export const PROJECTS: Project[] = Object.keys(files).sort().flatMap((k) => files[k].default);

const byId = new Map(TEMPLATES.map((t) => [t.id, t]));
export const templateById = (id: string) => byId.get(id);
export const projectById = (id: string) => PROJECTS.find((p) => p.id === id);

/** Las plantillas de botón nombran algunas ocasiones más corto. */
const SAME: Record<string, Occasion> = { Halloween: 'Halloween y Canción Criolla', 'Canción Criolla': 'Halloween y Canción Criolla', Aniversario: 'San Valentín' };
const isOccasion = (o: string): o is Occasion => (OCCASIONS as readonly string[]).includes(o);
export const EVERYDAY = 'Cualquier día';
/** Ocasión de la galería: una de la lista, o «Cualquier día» para las demás (memes, deportes, minimal…). */
export function occasionOf(t: AnyTemplate): Occasion | typeof EVERYDAY {
  const o = t.occasion ?? '';
  return SAME[o] ?? (isOccasion(o) ? o : EVERYDAY);
}

export interface Shelf { occasion: Occasion | typeof EVERYDAY; projects: Project[]; templates: AnyTemplate[] }
export const SHELVES: Shelf[] = [...OCCASIONS, EVERYDAY as typeof EVERYDAY]
  .map((occasion) => ({ occasion, projects: PROJECTS.filter((p) => p.occasion === occasion), templates: TEMPLATES.filter((t) => occasionOf(t) === occasion) }))
  .filter((s) => s.projects.length + s.templates.length > 0);

export * from './proyecto';
