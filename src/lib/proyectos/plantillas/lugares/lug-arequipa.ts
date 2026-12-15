import { claro, fondoCerca, fondoLejos, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { arco, caja, dib, lugar, simetrico } from './_lugar';

export default lugar({
  id: 'arequipa', order: 10, nombre: 'Arequipa', dato: 'El Misti, 5822 m', tono: 2,
  dibujo: () => [
    fondoLejos([[-18, -3], [-9, -9], [-2.4, -16.4], [2, -16.8], [9, -10], [18, -3.6]]),
    dib('Nieve', claro, poly([[-5.6, -12.8], [-2.4, -16.4], [2, -16.8], [5.4, -13.6], [3.4, -13.8], [2.2, -11.6], [0.2, -13.6], [-1.8, -11], [-3.2, -13]])),
    // la catedral: larga, de sillar, con dos torres finas
    dib('Catedral', claro, caja(-19, -1, 38, 7), ...[-13, 13].map((x) => simetrico(x, [[2.2, 0], [2.2, -4.6], [2.7, -4.6], [2.7, -5.3], [1.6, -5.3], [1.6, -8.6], [2, -8.6], [2, -9.2], [1.2, -9.2], [0.3, -13.2], [0, -14.4]])), poly([[-5, -1], [0, -3.8], [5, -1]])),
    dib('Vanos', tierra, ...[-17, -13, -9, 9, 13, 17].map((x) => arco(x, 4.8, 2, 4)), arco(0, 4.8, 3, 5), arco(-4.6, 4.8, 2, 4), arco(4.6, 4.8, 2, 4), arco(-13, -5.8, 1.4, 2.2), arco(13, -5.8, 1.4, 2.2)),
    fondoCerca([[-20, 4.6], [20, 4.6]]),
  ],
});
