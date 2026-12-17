import { curva, hoja, lleva, ov, type Nodo } from './_b';
/** Uva con su luz calada y su cabito. `g` gira; `k` = radio en mm. */
export const uva = (x: number, y: number, k: number, g = 0) => curva(lleva([[0, -1.08], [0.72, -0.8], [0.98, 0], [0.74, 0.8], [0, 1.12], [-0.74, 0.8], [-0.98, 0], [-0.72, -0.8]], x, y, k, g));
export const luz = (x: number, y: number, k: number, g = 0) => curva(lleva([[-0.66, -0.2], [-0.5, -0.62], [-0.14, -0.78], [-0.3, -0.46], [-0.46, -0.06]], x, y, k, g));
/** La misma, con dos mordidas. */
export const mordida = (x: number, y: number, k: number, g = 0) => curva(lleva([[-0.98, 0], [-0.74, 0.8], [0, 1.12], [0.74, 0.8], [0.98, 0.1, 1], [0.6, 0.18], [0.42, -0.16, 1], [0.04, -0.06], [-0.16, -0.46, 1], [-0.54, -0.34], [-0.72, -0.72, 1], [-0.9, -0.4]] as Nodo[], x, y, k, g));
export const cabo = (x: number, y: number, k: number, g = 0) => curva(lleva([[-0.13, -1, 1], [-0.1, -1.4], [0.16, -1.62, 1], [0.34, -1.5, 1], [0.12, -1.3], [0.13, -1, 1]], x, y, k, g));
export const hora = (i: number, r: number, cy = 0): [number, number] => [Math.sin((i * Math.PI) / 6) * r, cy - Math.cos((i * Math.PI) / 6) * r];
