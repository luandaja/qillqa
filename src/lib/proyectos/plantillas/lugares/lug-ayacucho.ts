import { cerca, claro, fondoCerca, fondoLejos, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { caja, dib, lugar } from './_lugar';

export default lugar({
  id: 'ayacucho', order: 9, nombre: 'Ayacucho', dato: 'Pampa de la Quinua', tono: 0,
  dibujo: () => [
    fondoLejos([[-20, -5], [-12, -10], [-5, -6], [4, -9], [12, -12], [19, -6]]),
    // el obelisco de la Quinua: losas de distinto alto, una contra otra
    dib('Obelisco', claro, poly([[-4.2, 3.4], [-3.3, -8.4], [-1.9, -10.4], [-1.5, -15.2], [0.2, -17.2], [1.7, -15], [2, -11], [3.3, -9], [4.2, 3.4]])),
    dib('Sombra', cerca, poly([[0.4, 3.4], [0.2, -17.2], [1.7, -15], [2, -11], [1.6, 3.4]]), poly([[2.9, 3.4], [2.6, -10], [3.3, -9], [4.2, 3.4]])),
    dib('Base', claro, caja(-8, 2.2, 16, 1.6), caja(-10.5, 3.6, 21, 1.6)),
    fondoCerca([[-18, 5], [-10, 5.2], [10, 5.2], [18, 5]]),
    dib('Casitas', claro, ...[-19, 18].map((x) => caja(x - 2.6, 1.8, 5.2, 4))),
    dib('Tejados', tierra, ...[-19, 18].map((x) => poly([[x - 3.4, 2], [x - 2, -0.4], [x + 2, -0.4], [x + 3.4, 2]])), ...[-19, 18].map((x) => caja(x - 0.7, 3.4, 1.4, 2.4))),
  ],
});
