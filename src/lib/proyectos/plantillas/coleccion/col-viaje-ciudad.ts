import { cada, caja, curva, linea, n, ov, pon, type Nodo } from '../_taller/_b';
import { cerca, cielo, claro, fondoCerca, fondoLejos, horizonte, lejos } from '../_coleccion';
import { MISTI } from '../_taller/_amigos-relieve';
const arco = (x: number, y: number, w: number, h: number) => `M${n(x - w / 2)} ${n(y)}V${n(y - h + w / 2)}A${n(w / 2)} ${n(w / 2)} 0 0 1 ${n(x + w / 2)} ${n(y - h + w / 2)}V${n(y)}Z`;
const MX = 0.2, p = (x: number, y: number) => `${n(x)} ${n(y)}`;
// la nieve del Misti se parte en lenguas; la ladera de la derecha va en sombra
const NIEVE = [[-5.2, -7.9], [-3.4, -9.6], [-1.6, -10.7], [-0.2, -11.25], [1.5, -10.7], [2.6, -10.5], [4.4, -9], [6, -7.2], [5, -7.5], [4.4, -5.8], [3.2, -7.6], [2.2, -5.2], [1.2, -7.6], [0, -4.6], [-1, -7.2], [-2.2, -5.6], [-3, -7.4], [-4.4, -6.6]].map(([x, y]) => p(x + MX, y * 1.12 - 0.6));
const ORDEN = [-18.6, -16.9, -13, -11.3, -5.6, -4.1, 4.1, 5.6, 11.3, 13, 16.9, 18.6];
const torre = (x: number) => [caja(x - 2.7, -7.4, 5.4, 6.6), caja(x - 3.2, -8.1, 6.4, 0.8), caja(x - 2.1, -12.4, 4.2, 4.4), caja(x - 2.6, -13, 5.2, 0.7), `M${p(x - 1.8, -13)}L${p(x - 0.5, -16.4)}L${p(x, -18.2)}L${p(x + 0.5, -16.4)}L${p(x + 1.8, -13)}Z`, ...[-2.9, 2.9].map((d) => `M${p(x + d - 0.35, -8.1)}L${p(x + d, -9.9)}L${p(x + d + 0.35, -8.1)}Z`)];
export default { order: 2, id: 'col-viaje-ciudad', name: 'Imán de viaje: ciudad', style: 'Colección', occasion: 'Viajes', fits: ['square'],
  make: () => horizonte([
    fondoLejos(MISTI.filter(([x]) => x > -24.5 - MX && x < 24.5 - MX).map(([x, y]) => [x + MX, y * 1.12 - 1] as const)),
    pon('Misti, sombra', cerca, `M${p(MX + 1.5, -12.9)}L${p(MX + 6.6, -8.6)}L${p(MX + 12.6, -3.8)}L${p(MX + 18, -1.9)}L${p(MX + 10, -1)}L${p(MX + 7.4, -3.4)}L${p(MX + 5.6, -2.6)}L${p(MX + 4, -6)}L${p(MX + 2.6, -4.6)}Z`, { opacity: 0.4 }), pon('Misti, nieve', claro, 'M' + NIEVE.join('L') + 'Z'),
    // casas de los portales, a los costados
    fondoCerca([[-21.6, 4], [-21.6, 2.8], [21.6, 2.8], [21.6, 4]]),
    // la catedral: frente larguísimo de columnas, dos torres y un arco en cada punta
    pon('Torres', claro, [...torre(-8.6), ...torre(8.6)]), pon('Frente', claro, [caja(-19.8, 0.2, 39.6, 8.6), caja(-20.4, -0.8, 40.8, 1.1), caja(-3.4, -1.8, 6.8, 1.1), `M${p(-3.8, -1.8)}L${p(0, -4.2)}L${p(3.8, -1.8)}Z`, ...cada(14, (i) => caja(-19.6 + i * 2.95, -1.7, 0.55, 0.95)), caja(-19.6, -1.8, 39.2, 0.3)]),
    pon('Arcos de las puntas', cerca, caja(-23.6, 0.6, 3.6, 8) + caja(20, 0.6, 3.6, 8)), pon('Arcos de las puntas, luz', cielo, [arco(-21.7, 8.6, 2, 6.2), arco(21.7, 8.6, 2, 6.2)]),
    pon('Frente, sombra', lejos, [caja(-19.8, 0.3, 39.6, 0.5), caja(-19.8, 4.2, 39.6, 0.35), ...[-8.6, 8.6].map((x) => caja(x + 1.2, -7.3, 1.5, 6.5)), ...[-8.6, 8.6].map((x) => caja(x + 0.9, -12.3, 1.2, 4.2)), ...[-8.6, 8.6].map((x) => `M${p(x + 0.3, -13)}L${p(x, -18.2)}L${p(x + 0.5, -16.4)}L${p(x + 1.8, -13)}Z`)]),
    pon('Columnas, sombra', lejos, ORDEN.map((x) => caja(x - 0.42, 0.9, 0.32, 7.6) + caja(x + 0.42, 0.9, 0.32, 7.6))),
    pon('Puertas y ventanas', cerca, [arco(0, 8.5, 3.2, 6.2), arco(-8.6, 8.5, 2.2, 5), arco(8.6, 8.5, 2.2, 5), ...[-14.95, 14.95].flatMap((x) => [arco(x, 3.9, 1.5, 2.6), arco(x, 8.2, 1.5, 2.7)]), ...[-8.6, 8.6].flatMap((x) => [arco(x - 0.3, -2, 1.9, 4), arco(x - 0.3, -9, 1.4, 2.8)]), ov(0, -2.7, 0.6)]),
  ], { lugar: 'AREQUIPA', dato: 'Perú, 2335 m', fecha: 'oct 2026', numero: 'N.º 2' }) };
