// Lo que dibuja el plumón en una carta: la puerta entre las caras del editor y las capas «cortar» y «dibujar» del SVG.
// Cada capa dice si se corta o se dibuja (`plumon/capa`): en el interior se dibuja todo salvo lo que se marque «Cortar»;
// en el frente se cala todo salvo lo que se marque «Dibujar con plumón» (solo en una carta plana o en la tarjeta hecha,
// donde el frente queda hacia arriba en el tapete). Lo que se ve es lo que sale: una letra «para plumón» se escribe de
// un solo trazo; una de contorno, por su borde (letra hueca); una figura, por su línea.
import type { Design } from '../botones/model';
import type { Point } from '../corte/trazo';
import { operacionesDe, type Contorno } from '../plumon/diseno';
import { dDe } from '../plumon/svg';

const n = (v: number) => String(Math.round(v * 100) / 100);
export const lazosAD = (loops: Point[][]) => loops.map((l) => `M${l.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`);

/** Lo que se corta y lo que se dibuja en una cara: lazos en mm y `d` del plumón en mm, con el origen arriba a la izquierda de la cara. */
export function caraDe(d: Design | undefined, contorno: Contorno): { cortar: Point[][]; dibujar: string[] } {
  if (!d) return { cortar: [], dibujar: [] };
  const o = operacionesDe(d, contorno);
  // un solo trazado para la carta: en Design Space es una capa que se pasa a «Pen» de una vez
  return { cortar: o.cortar, dibujar: o.dibujar.flatMap((g) => g.trazos.map((t) => dDe(t))) };
}

/** Los trazos del plumón de una cara (`d` en mm, con el origen arriba a la izquierda). */
export const dibujoDe = (d: Design | undefined, contorno: Contorno): string[] => caraDe(d, contorno).dibujar;
