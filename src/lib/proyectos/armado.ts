// Dónde va cada pieza de un juego con carretera, en casillas. Lo usan la vista de grupo, la galería y el agente: todos lo arman igual.
import type { Design } from '../botones/model';
import { columnasDeBorde } from './borde';
import { viaDe } from './configurar';
import { columnasDeVuelta, plano } from './vias';

export const esRuta = (d: Design) => Boolean(d.ajustes?.de.startsWith('col-ruta-')) || (d.layers.some((l) => l.name === 'Asfalto') && Boolean(d.project?.mold?.startsWith('col-ruta-')));
/** Qué parte del marco de un juego lleva, si lleva uno. */
export const puestoDe = (d: Design) => (d.ajustes?.de.startsWith('col-marco-') ? d.ajustes.v.lugar : undefined);
export interface Armado { casillas: { x: number; y: number }[]; columnas: number }
/** Una ruta sigue su carretera; si la carretera o un marco da la vuelta a otras piezas (un letrero al centro), en el orden en que se lee. Si no es nada de eso, no dice nada. */
export function armado(list: readonly Design[]): Armado | undefined {
  if (list.length < 2) return;
  const vias = list.map((d) => (esRuta(d) ? viaDe(d) : undefined));
  if (vias.every((v) => v !== undefined)) return plano(vias);
  const columnas = columnasDeVuelta(vias) ?? columnasDeBorde(list.map(puestoDe));
  return columnas ? { columnas, casillas: vias.map((_, i) => ({ x: i % columnas, y: Math.floor(i / columnas) })) } : undefined;
}
