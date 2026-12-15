import { cerca, cielo, claro, fondoCerca, fondoLejos, lejos, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { dib, lugar } from './_lugar';

const CASAS = [[1.6, 2.4, 5], [8.2, 3, 5.4], [14.8, 2, 4.8]] as const;
export default lugar({
  id: 'machupicchu', order: 27, nombre: 'Machu Picchu', dato: '2430 m, Cusco', tono: 3,
  dibujo: () => [
    fondoLejos([[-20, -6], [-14, -10], [-8, -6], [8, -7], [16, -10], [21, -5]]),
    dib('Huayna Picchu', cerca, poly([[-9, 9], [-5, 0], [-2, -6], [0, -13], [2, -16.6], [4.6, -16.2], [7, -11], [8.6, -4], [12, 0], [18, 9]]), poly([[-16, 9], [-12, 1], [-9.4, -3.6], [-6.8, -4], [-4, 1], [0, 9]])),
    dib('Luz', lejos, poly([[2, -16.6], [4.6, -16.2], [7, -11], [8.6, -4], [12, 0], [7, -2], [4.6, -8]])),
    // andenes: muros escalonados que suben por la izquierda
    ...[2, 1, 0].flatMap((i) => [
      dib(`Andén ${3 - i}`, i % 2 ? cielo : lejos, poly([[-32, 4.4 - i * 2.5], [-3.6 - i * 3.4, 4.4 - i * 2.5], [-2.6 - i * 3.4, 8.6], [-32, 8.6]])),
    ]),
    dib('Muros', tierra, ...[0, 1, 2].map((i) => poly([[-32, 4.4 - i * 2.5], [-3.6 - i * 3.4, 4.4 - i * 2.5], [-3.4 - i * 3.4, 5 - i * 2.5], [-32, 5 - i * 2.5]]))),
    dib('Recintos', claro, ...CASAS.map(([x, y, w]) => poly([[x - w / 2, y + 5], [x - w / 2, y], [x, y - 3.2], [x + w / 2, y], [x + w / 2, y + 5]]))),
    dib('Vanos', tierra, ...CASAS.map(([x, y]) => poly([[x - 1, y + 3.6], [x - 0.65, y + 0.6], [x + 0.65, y + 0.6], [x + 1, y + 3.6]]))),
    fondoCerca([[-19, 5.6], [-8, 6.8], [8, 6.8], [19, 5.6]], { fill: tierra }),
  ],
});
