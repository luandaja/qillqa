import { claro, fondoCerca, fondoLejos, tierra } from '../_coleccion';
import { arco, caja, dib, lugar, raya, simetrico } from './_lugar';

export default lugar({
  id: 'huanca', order: 7, nombre: 'Señor de Huanca', dato: 'San Salvador, Cusco', tono: 4,
  dibujo: () => [
    // al pie del apu Pachatusan
    fondoLejos([[-21, -4], [-16, -9], [-12, -8], [-6, -15], [-1, -13], [4, -16.5], [10, -10], [14, -11], [21, -4]]),
    dib('Santuario', claro, caja(-11, -1.4, 22, 8), caja(-11.8, -2.4, 23.6, 1.2), simetrico(0, [[3.5, -1], [3.5, -7], [4, -7], [4, -7.8], [3.1, -7.8], [3.1, -11.6], [3.6, -11.6], [3.6, -12.4], [2.2, -12.4], [1.4, -14], [0.35, -14.6], [0.35, -16.8], [0, -16.8]]), ...[-10.6, 10.6].map((x) => simetrico(x, [[0.7, -2], [0.7, -4], [0, -5.4]]))),
    dib('Arcos', tierra, ...[-7.2, 0, 7.2].map((x) => arco(x, 6.6, 4.6, 6.2)), ...[-1.35, 1.35].flatMap((x) => [arco(x, -3.4, 1.7, 2.9), arco(x, -8.6, 1.5, 2.4)])),
    fondoCerca([[-19, 5.6], [-13, 6.4], [13, 6.4], [19, 5.6]]),
    dib('Gradas', claro, raya(0, 6.9, 12, 0.45), raya(0, 7.8, 15, 0.45)),
  ],
});
