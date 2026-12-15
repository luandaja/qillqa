import { cerca, claro, fondoCerca, fondoLejos, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { arco, caja, dib, linea, lugar, simetrico } from './_lugar';

export default lugar({
  id: 'cajamarca', order: 14, nombre: 'Cajamarca', dato: 'Cerro Santa Apolonia', tono: 3,
  dibujo: () => [
    fondoLejos([[-19, -5], [-11, -8], [11, -7], [19, -4]]),
    dib('Cerro', cerca, 'M-20 6Q-10 4 -5.4 -7H5.4Q10 4 20 6V9H-20Z'),
    dib('Capilla', claro, caja(-3, -11, 6, 4.4), ...[-3.4, 3.4].map((x) => simetrico(x, [[1.2, -6.6], [1.2, -12.6], [0, -15]])), poly([[-2.4, -11], [0, -13], [2.4, -11]])),
    dib('Puerta', tierra, arco(0, -6.6, 1.8, 3), arco(-3.4, -10.4, 0.9, 1.5), arco(3.4, -10.4, 0.9, 1.5)),
    dib('Escalinata', claro, poly([[-1.1, -6.6], [1.1, -6.6], [3.6, 9], [-3.6, 9]])),
    linea('Peldaños', cerca, 0.4, ...Array.from({ length: 10 }, (_, i) => `M-4 ${-5.2 + i * 1.4}H4`)),
    fondoCerca([[-19, 5.4], [-12, 7], [-7, 8.7], [7, 8.7], [12, 7], [19, 5.4]], { fill: tierra }),
  ],
});
