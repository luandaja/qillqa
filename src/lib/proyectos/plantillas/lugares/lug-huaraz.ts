import { claro, fondoCerca, fondoLejos, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { dib, lugar, simetrico } from './_lugar';

export default lugar({
  id: 'huaraz', order: 15, nombre: 'Huaraz', dato: 'Huascarán, 6768 m', tono: 4,
  dibujo: () => [
    fondoLejos([[-20, -7], [-15, -6], [-7, -14], [-3.6, -11.6], [4, -17], [13, -8], [17, -9], [21, -4]]),
    dib('Nieve', claro, poly([[-12.4, -8.6], [-7, -14], [-3.6, -11.6], [4, -17], [11, -10], [8.4, -10.4], [6.6, -7.4], [4, -10.6], [1.4, -6.8], [-1.4, -9.2], [-4.4, -6.4], [-7, -10], [-9.6, -7.4]])),
    fondoCerca([[-19, 1.6], [-9, 4], [4, 5.4], [16, 3]]),
    // la puya Raimondi
    dib('Puya', claro, simetrico(15, [[1.5, 3], [1.7, -6], [0.9, -11.4], [0, -13.4]])),
    dib('Roseta', tierra, ...[-165, -145, -125, -105, -75, -55, -35, -15].map((a) => { const r = (a * Math.PI) / 180; return poly([[14.1, 4.4], [15 + 6.6 * Math.cos(r), 4 + 6.2 * Math.sin(r)], [15.9, 4.4]]); })),
  ],
});
