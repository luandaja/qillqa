// Lo que trae el enlace al abrir el editor: una plantilla, un proyecto entero o un producto en blanco.
import { newDesign } from '../../lib/botones/model';
import { PRODUCT_IDS, type ProductId } from '../../lib/productos/catalogo';
import { fitsIn, isAreaTemplate, stickerSize } from '../../lib/botones/templates/engine';
import { areaIn, isSurface } from '../../lib/productos/superficies';
import type { Arrival } from './state';
import { homeOf, isSerie, openPiece, openProject, projectById, templateById } from '../../lib/proyectos';

const KEYS = ['plantilla', 'medida', 'proyecto', 'producto', 'agregar'];

/** Quita de la dirección lo que trajo: recargar ya no vuelve a crearlo. */
export function forgetArrival() {
  const url = new URL(location.href);
  if (!KEYS.some((k) => url.searchParams.has(k))) return;
  KEYS.forEach((k) => url.searchParams.delete(k));
  history.replaceState(null, '', url);
}

/** «Agregar otro viaje» desde la galería: llega con la ficha abierta. */
export const wantsNext = () => new URLSearchParams(location.search).has('agregar');

export function arrival(): Arrival | undefined {
  const params = new URLSearchParams(location.search), get = (k: string) => params.get(k);
  const [template, size, project, product] = KEYS.map(get);

  const p = project ? projectById(project) : undefined;
  // una colección empieza con su primera pieza; las demás de la galería son la muestra de cómo crece
  if (p) { const designs = openProject(p, templateById); return { designs: isSerie(p) && !p.serie.whole ? designs.slice(0, 1) : designs, project: p.id }; }
  const t = template ? templateById(template) : undefined;
  // «sticker» sin talla: la medida donde su letra se lee
  const best = t && size === 'sticker' && !isAreaTemplate(t) ? stickerSize(t) : size;
  if (t) return { designs: [openPiece(t, { on: isSurface(best) && fitsIn(t, best) ? best : homeOf(t) })] };
  if (PRODUCT_IDS.includes(product as ProductId)) return { designs: [newDesign(areaIn(product as ProductId))] };
}
