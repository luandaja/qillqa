// Para que la revisión mida el dibujo y no el aire que lo rodea: cada capa con la caja de lo que dibuja.
import { n, type Layer } from './_b';
/** Las mismas capas, con una caja de `w × h` mm centrada en su origen. Solo cambia lo que se elige y se mide, no lo que se ve. */
export const enCaja = (w: number, h: number, capas: Layer[]): Layer[] => capas.map((l) => (l.type === 'shape' && l.drawing ? { ...l, w: (w * l.w) / l.drawing.box[0], h: (h * l.h) / l.drawing.box[1], drawing: { ...l.drawing, box: [w, h] } } : l));
/** Corre un trazo escrito con mayúsculas (M L H V C Q A Z). */
export const corre = (d: string, dx: number, dy: number) => { let c = '', i = 0; return d.replace(/[A-Za-z]|-?\d*\.?\d+/g, (t) => { if (/[A-Za-z]/.test(t)) { c = t; i = 0; return t; } const v = Number(t), k = i++, x = c === 'H' || (c === 'A' ? k % 7 === 5 : c !== 'V' && k % 2 === 0), y = c === 'V' || (c === 'A' ? k % 7 === 6 : c !== 'H' && k % 2 === 1); return n(v + (x ? dx : y ? dy : 0)); }); };
