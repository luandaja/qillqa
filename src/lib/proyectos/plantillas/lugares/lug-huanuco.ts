import { cerca, claro, fondoCerca, fondoLejos, lejos, tierra } from '../_coleccion';
import { poly, type Pt } from '../_trazos';
import { caja, dib, lugar, simetrico } from './_lugar';

/** Antebrazo en diagonal con la mano abierta; `s` = lado. */
const brazo = (s: number) => {
  const p = (u: number, v: number): Pt => [s * (-9.4 + u * 1.34 - v * 0.6), -3.6 + u * 0.5 + v * 1.45];
  return poly([p(0, -1.1), p(8.6, -1.1), p(9.4, -1.7), p(13.4, -1.7), p(13.4, -0.8), p(10.6, -0.8), p(10.6, -0.6), p(14, -0.6), p(14, 0.3), p(10.6, 0.3), p(10.6, 0.5), p(13.6, 0.5), p(13.6, 1.4), p(10.2, 1.4), p(8.8, 1.1), p(0, 1.1)]);
};
export default lugar({
  id: 'huanuco', order: 24, nombre: 'Huánuco', dato: 'Templo de Kotosh', tono: 5,
  dibujo: () => [
    fondoLejos([[-19, -6], [-12, -11], [-3, -7], [6, -12], [14, -8], [20, -5]]),
    // el templo de las Manos Cruzadas
    dib('Templo', cerca, simetrico(0, [[18, 6], [18, 1], [15.4, 1], [15.4, -10.6], [13.4, -10.6], [13.4, -13], [0, -13]])),
    dib('Muro', claro, caja(-12, -10.6, 24, 14.6)),
    dib('Nicho', lejos, poly([[-4.6, -9.6], [4.6, -9.6], [5, -6.2], [-5, -6.2]])),
    dib('Mano de abajo', cerca, brazo(-1)),
    dib('Mano de arriba', tierra, brazo(1)),
    fondoCerca([[-19, 4.4], [19, 4.4]], { fill: tierra }),
  ],
});
