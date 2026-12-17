// Pita de algodón torcida: alma oscura, hilo claro y la torsión marcada a puntadas.
export * from './_b';
import { hebras, pasos } from '../lugares/_bordado';
import { contorno, type Nodo, type Pt } from '../lugares/_dibujo';
import type { Layer } from './_b';
export const hebras2 = (nombre: string, ejes: readonly Nodo[][], w = 1.35): Layer[] => { const c = ejes.map((e) => contorno(e, true, 6));
  return [...hebras(`${nombre}, canto`, '#1b4d39', w + 0.7, c), ...hebras(nombre, '#fff3d8', w, c), ...hebras(`${nombre}, torsión`, '#d9b98a', 0.3, c.flatMap((q) => pasos(q, w * 1.05).map((p): Pt[] => { const g = w * 0.34; return [[p.x + p.nx * g - p.ny * g * 0.8, p.y + p.ny * g + p.nx * g * 0.8], [p.x - p.nx * g + p.ny * g * 0.8, p.y - p.ny * g - p.nx * g * 0.8]]; })))]; };
