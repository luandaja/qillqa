// Sellos de una tinta para la laptop o el tomatodo: la misma letra y los mismos datos, cada molde con su silueta.
import type { Layer } from '../../../botones/model';
import { text } from '../../../botones/templates/kit';
import { cerca } from '../_coleccion';

const SANS = 'Space Grotesk Variable';
export const datos = (t: { lugar: string; dato: string; fecha: string; numero: string }, y: { lugar: number; dato: number; fecha: number; numero: number }, w: { lugar: number; otros: number }, size = 10): Layer[] => [
  text(t.numero, { name: 'Número', font: SANS, weight: 700, size: 3.6, color: cerca, y: y.numero, maxW: w.otros }),
  text(t.lugar, { name: 'Lugar', font: 'Anton', size, color: cerca, y: y.lugar, maxW: w.lugar }),
  text(t.dato, { name: 'Dato', font: SANS, weight: 700, size: 3.4, color: cerca, y: y.dato, maxW: w.otros }),
  text(t.fecha, { name: 'Fecha', font: 'JetBrains Mono', weight: 700, size: 3.8, color: cerca, y: y.fecha, maxW: w.otros }),
];
