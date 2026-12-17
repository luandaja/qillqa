// El nombre de la ciudad en un rompecabezas: en todas las piezas o en una sola, la del centro o la que se elija. Donde no va,
// la franja sigue con un motivo del lugar, para que no quede vacía.
// También puede ir en grande, en una pieza que es solo el título: ahí la franja va siempre sin nombre.
// Cada pieza trae las dos cosas; una está escondida. Ese dato es de cada pieza: no se pasa a las demás (`maestro`).
import type { Design, Layer } from '../botones/model';

export const NOMBRE = 'Nombre de la ciudad', FRANJA = 'Franja sin nombre', TITULO = 'Título';
const isName = (l: Layer) => l.name.startsWith(NOMBRE), isBand = (l: Layer) => l.name.startsWith(FRANJA);
export const isRotulo = (l: Layer) => isName(l) || isBand(l);

const DE_UNION = /de unión/, FIJO = /de unión|zócalo|^Cantonera|^(Sombra entre hilos|Brillo de la lana)$/i;
/** Lo que hace encajar una pieza con las otras: los motivos de unión, el zócalo, la franja, el nombre, la trama que los cubre y la cantonera
 *  del rótulo. Se queda en su sitio cuando se mueve el dibujo. Nada si la pieza no es de un rompecabezas. */
export const unionOf = (layers: readonly Layer[]): Layer[] => (layers.some((l) => DE_UNION.test(l.name)) ? layers.filter((l) => isRotulo(l) || FIJO.test(l.name)) : []);

const nameOf = (d: Design) => d.layers.find(isName);
/** ¿La foto tapa el nombre? Pasa en la mitad de arriba de una foto vertical. */
const covered = (d: Design) => d.layers.some((l) => l.type === 'image' && l.part && l.part[1] < 0);
export const isTitle = (d: Design) => d.layers.some((l) => l.name === TITULO);
export const canName = (d: Design) => Boolean(nameOf(d)) && !covered(d);
export const hasName = (d: Design) => canName(d) && (isTitle(d) || !nameOf(d)!.hidden);
/** Las capas de unión para la pieza del título: con la franja y sin el nombre chico. */
export const conTitulo = (union: Layer[]): Layer[] => union.map((l) => (isRotulo(l) ? { ...l, hidden: isName(l) } : l));

/** Las piezas de la misma ciudad que `d`: en una colección de viajes puede haber varias. */
export function samePlace(list: Design[], d: Design): Design[] {
  const mark = (x: Design) => { const l = nameOf(x); return l?.type === 'shape' ? l.drawing?.d : undefined; }, key = mark(d);
  return key && d.layers.some(isBand) ? list.filter((x) => mark(x) === key) : [];
}
/** La pieza del medio, o la más cercana donde el nombre se vea. */
export const middle = (list: Design[]) => { const c = (list.length - 1) / 2; return [...list].filter(canName).sort((a, b) => Math.abs(list.indexOf(a) - c) - Math.abs(list.indexOf(b) - c))[0]; };
/** ¿Va en una sola? La del título lo lleva siempre. */
export const onlyOne = (list: Design[]) => list.filter(hasName).length === 1 && list.filter(canName).length > 1;
/** Pone el nombre en todas, o solo en `only`. La del título no cambia. */
export function putName(list: Design[], only?: Design) {
  for (const d of list) {
    const on = !isTitle(d) && (!only || d === only);
    for (const l of d.layers) if (isRotulo(l)) l.hidden = isName(l) !== on;
  }
}
