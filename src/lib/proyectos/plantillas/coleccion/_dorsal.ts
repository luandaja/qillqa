// El número que se prende al polo, con sus cuatro agujeros, y abajo lo que se hizo.
import type { Layer } from '../../../botones/model';
import { bg, drawing, shape, text, type Made } from '../../../botones/templates/kit';
import { cerca, cielo, claro, tierra } from '../_coleccion';

const SANS = 'Space Grotesk Variable';
const disco = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const AGUJEROS = [[-21.5, -21.5], [21.5, -21.5], [-21.5, 21.5], [21.5, 21.5]].map(([x, y]) => disco(x, y, 1.3)).join('');
export interface Corrida { carrera: string; distancia: string; tiempo: string; ritmo: string; fecha: string }
/** `centro`: lo que se celebra en grande. `sin`: el dato que ya está en grande. */
export function dorsal(centro: Layer[], t: Corrida, sin?: 'Tiempo' | 'Distancia'): Made {
  const datos = ([['Distancia', t.distancia], ['Tiempo', t.tiempo], ['Ritmo', t.ritmo]] as const).filter(([k]) => k !== sin);
  const paso = 41 / datos.length;
  return {
    bg: bg({ a: claro }),
    layers: [
      shape('rect', 64, { name: 'Banda', h: 20, y: -23.2, fill: tierra }),
      shape('rect', 64, { name: 'Pie', h: 18, y: 22.2, fill: cielo }),
      ...centro,
      text(t.carrera, { name: 'Carrera', font: 'Archivo Black', size: 4.6, color: claro, y: -20, maxW: 37 }),
      text(t.fecha, { name: 'Fecha', font: SANS, weight: 700, size: 3.2, color: cielo, y: -15.8, maxW: 30 }),
      ...datos.flatMap(([k, v], i) => {
        const x = -20.5 + paso * (i + 0.5);
        return [
          text(v, { name: k, font: SANS, weight: 700, size: 3.9, color: tierra, x, y: 15.4, maxW: paso - 0.8 }),
          text({ Distancia: 'distancia', Tiempo: 'tiempo', Ritmo: 'min/km' }[k], { name: `Rótulo ${k.toLowerCase()}`, font: SANS, weight: 600, size: 2.6, color: tierra, x, y: 19, maxW: paso - 1.4 }),
        ];
      }),
      drawing(AGUJEROS, [50, 50], { name: 'Agujeros', fill: cerca }),
    ],
  };
}
