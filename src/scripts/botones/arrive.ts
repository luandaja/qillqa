// Lo que trae el enlace al abrir el editor: una plantilla, un proyecto entero o un producto en blanco.
import { newDesign } from '../../lib/botones/model';
import { PRODUCT_IDS, type ProductId } from '../../lib/productos/catalogo';
import { fitsIn } from '../../lib/botones/templates/engine';
import { areaIn, isSurface } from '../../lib/productos/superficies';
import type { Arrival } from './state';
import { homeOf, openPiece, openProject, projectById, templateById } from '../../lib/proyectos';

const KEYS = ['plantilla', 'medida', 'proyecto', 'producto'];

/** Quita de la dirección lo que trajo: recargar ya no vuelve a crearlo. */
export function forgetArrival() {
  const url = new URL(location.href);
  if (!KEYS.some((k) => url.searchParams.has(k))) return;
  KEYS.forEach((k) => url.searchParams.delete(k));
  history.replaceState(null, '', url);
}

export function arrival(): Arrival | undefined {
  const params = new URLSearchParams(location.search), get = (k: string) => params.get(k);
  const [template, size, project, product] = KEYS.map(get);

  const p = project ? projectById(project) : undefined;
  if (p) return { designs: openProject(p, templateById), draft: false, project: p.id };
  const t = template ? templateById(template) : undefined;
  if (t) return { designs: [openPiece(t, { on: isSurface(size) && fitsIn(t, size) ? size : homeOf(t) })], draft: true };
  if (PRODUCT_IDS.includes(product as ProductId)) return { designs: [newDesign(areaIn(product as ProductId))], draft: true };
}
