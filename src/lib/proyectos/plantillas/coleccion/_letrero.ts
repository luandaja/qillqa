// El letrero verde de las carreteras: el tablero y la flecha. Lo usan «Viaje a tu medida», con sus postes, y los que van solos.
import { shape } from '../../../botones/templates/kit';
import type { Layer } from '../../../botones/model';
import { claro } from '../_coleccion';
import { MONTE, capa } from './_biomas';
import type { Pt } from '../_trazos';

export const filo = (x: number, y: number, w: number, h: number, grueso = 0.36): Layer => shape('rounded', w, { name: 'Filo del tablero', h, x, y, filled: false, stroke: grueso, strokeColor: claro });
/** El tablero, con su filo blanco. */
export const tablero = (x: number, y: number, w: number, h: number, fill: string = MONTE, conFilo = true): Layer[] => [shape('rounded', w, { name: 'Tablero', h, x, y, fill }), ...(conFilo ? [filo(x, y, w - 1.2, h - 1.2)] : [])];
/** Lo que entra la punta de la flecha: por ahí no va texto. */
export const punta = (h: number) => h * 0.36;
/** La flecha que apunta a la derecha. El filo va dentro, a la misma distancia en todos los lados. */
export const flecha = (x: number, y: number, w: number, h: number): Layer[] => {
  const p = punta(h), k = Math.hypot(p, h / 2) / (h / 2), de = (d: number): Pt[] => {
    const l = x - w / 2 + d, r = x + w / 2 - d * k, t = h / 2 - d, q = p * (t / (h / 2));
    return [[l, y - t], [r - q, y - t], [r, y], [r - q, y + t], [l, y + t]];
  };
  return [capa('Tablero', MONTE, [de(0)]), capa('Filo del tablero', claro, [de(0.6), de(0.96)], { holes: true })];
};
