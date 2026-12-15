import type { Layer } from '../../../botones/model';
import { drawing, shape } from '../../../botones/templates/kit';
import { hueco } from '../_piezas';

const BLANCO = '#f8f8f6', PLATA = '#b9bcc1', NARANJA = '#ea7b2e', ROJO = '#c3242f';

/** Casco de astronauta con la foto en el visor: 64 × 76 a escala 1, centrado en el visor. */
export const casco = (k: number, x: number, y: number): Layer[] => {
  const at = (dx: number, dy: number) => ({ x: x + dx * k, y: y + dy * k, group: 'casco' });
  return [
    shape('rect', 2.2 * k, { name: 'Antena', h: 14 * k, ...at(24.5, -30), rot: 22, fill: PLATA }),
    shape('circle', 6.4 * k, { name: 'Punta de la antena', ...at(27.5, -37.4), fill: ROJO }),
    shape('rounded', 52 * k, { name: 'Cuello', h: 17 * k, ...at(0, 29.5), fill: PLATA }),
    ...[-1, 1].map((s) => shape('rounded', 10 * k, { name: s < 0 ? 'Audífono izquierdo' : 'Audífono derecho', h: 22 * k, ...at(s * 31, 1), fill: NARANJA })),
    shape('circle', 64 * k, { name: 'Casco', ...at(0, 0), fill: BLANCO }),
    shape('rect', 30 * k, { name: 'Franja del cuello', h: 2.6 * k, ...at(0, 34.4), fill: NARANJA }),
    hueco('circle', 49 * k, x, y, { stroke: 3.6 * k, color: PLATA }),
    drawing('M-17 2C-16-8-8-16 2-17C5-17.2 5-13 2-12.6C-6-11.6-11.6-6-12.6 2C-13 5-17.2 5-17 2Z', [34, 34], { name: 'Reflejo', w: 34 * k, h: 34 * k, ...at(-1.2, -1.2), fill: BLANCO, opacity: 0.6 }),
  ];
};
