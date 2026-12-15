import { cerca, claro, fondoCerca, fondoLejos } from '../_coleccion';
import { poly, type Pt } from '../_trazos';
import { caja, cinta, dib, lugar } from './_lugar';

const at = (pts: readonly Pt[], x: number, y: number) => poly(pts.map(([a, b]): Pt => [a + x, b + y]));
const VICUNA = at([[-3.9, 0], [-3.7, -2.6], [-4.5, -4.4], [-4.9, -6], [-4.1, -6.8], [-3, -7.2], [0.6, -6.9], [2.1, -7.6], [2.7, -11.4], [2.6, -13.3], [2.8, -14.6], [3.4, -13.5], [4.1, -13.6], [5.8, -12.6], [5.7, -11.9], [4.4, -11.6], [4.1, -9], [3.8, -6.2], [3, -4.6], [2.9, 0], [2.2, 0], [2, -4.1], [-1.6, -3.9], [-2.7, -2.9], [-3.1, 0]], -12, 3.4);
export default lugar({
  id: 'chalhuanca', order: 3, nombre: 'Chalhuanca', dato: 'Aymaraes, Apurímac', tono: 1,
  dibujo: () => [
    fondoLejos([[-20, -8], [-14, -13.5], [-8, -9], [-1, -1.5], [2, -1.5], [8, -8], [14, -12], [20, -7]]),
    dib('Ladera', cerca, poly([[25, -3], [18, -5], [8, 1], [4, 4.5], [6, 9], [32, 9], [32, -1]])),
    fondoCerca([[-17, 2], [-8, 3], [-3, 6], [0, 8.6], [8, 8.6], [14, 5]]),
    dib('Río', claro, cinta([[0.6, -1.6, 0.3], [1.8, 0.2, 0.6], [0.6, 2, 0.9], [2.4, 4, 1.4], [1.6, 6, 2], [3.4, 8.6, 3]])),
    dib('Vicuña', claro, VICUNA, caja(-15.5, -1.6, 0.7, 4.9), caja(-9.5, -1.6, 0.7, 4.9)),
  ],
});
