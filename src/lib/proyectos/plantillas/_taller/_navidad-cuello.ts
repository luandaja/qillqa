// Imaginería de San Blas: figuras de pasta de cuello muy largo, manto que cae como campana y cenefas. Cada una devuelve trazos por color.
import { curva, ov } from './_b';
export type Trazos = Record<string, string[]>;
const suma = (t: Trazos, c: string, ...d: string[]) => { (t[c] ??= []).push(...d); };
/** Rey de frente: 40 de ancho por 100 de alto, los pies en y = 50. `corona` cambia la silueta: 0 puntas, 1 turbante, 2 alta. */
export const rey = (corona: 0 | 1 | 2) => {
  const t: Trazos = {};
  suma(t, 'manto', curva([[-4, -14, 1], [4, -14, 1], [10, -9], [14, 2], [17, 24], [20.5, 47, 1], [14, 50], [0, 51], [-14, 50], [-20.5, 47, 1], [-17, 24], [-14, 2], [-10, -9]]));
  suma(t, 'cara', curva([[-2.6, -30, 1], [2.6, -30, 1], [2.4, -20], [4, -13, 1], [0, -11], [-4, -13, 1], [-2.4, -20]]), ov(0, -35, 5, 6.6));
  suma(t, 'barba', corona === 1 ? curva([[-5, -35.4], [-3, -33], [0, -33.8], [3, -33], [5, -35.4], [4.2, -29.4], [0, -26.6], [-4.2, -29.4]]) : corona === 0 ? curva([[-5, -35.6], [-3, -33], [0, -33.8], [3, -33], [5, -35.6], [4.4, -28], [1.4, -21.6], [0, -19], [-1.4, -21.6], [-4.4, -28]]) : curva([[-2.8, -32.4], [0, -33.6], [2.8, -32.4], [1.4, -31.6], [0, -32], [-1.4, -31.6]]));
  suma(t, 'corona', corona === 0 ? 'M-5.6 -39.4L-7.6 -49L-3.4 -44.6L0 -52L3.4 -44.6L7.6 -49L5.6 -39.4Z' : corona === 1 ? curva([[-5.6, -38.6, 1], [-7.6, -43], [-4, -47.6], [0, -48.6], [4, -47.6], [7.6, -43], [5.6, -38.6, 1]]) + curva([[-1.4, -47.6, 1], [-2, -52], [0, -56], [2, -52], [1.4, -47.6, 1]]) : curva([[-5.2, -39.4, 1], [-8, -50.6, 1], [-5.2, -49], [-2.8, -51.4, 1], [0, -49.6], [2.8, -51.4, 1], [5.2, -49], [8, -50.6, 1], [5.2, -39.4, 1]]) + ov(0, -53, 1.5));
  return t;
};
