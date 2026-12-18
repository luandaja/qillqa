import { shape } from '../../../botones/templates/kit';
import { cerca, claro, lejos, tierra } from '../_coleccion';
import { AGUA, capa, ichu, linea, lomas, matas, nevado, PAJA, puesto, suave, type Pt } from './_biomas';
import { imanDeRuta, type Adorno, type Paisaje } from './_paisaje';

// Q'eswachaka: las sogas trenzadas de ichu colgadas entre los estribos de piedra, y el Apurímac abajo
const soga = (y0: number, baja: number) => (x: number) => y0 + baja * (1 - (x / 12.4) ** 2);
const piso = soga(-3.2, 4), mano = soga(-6.4, 4.1), xs = (n: number) => Array.from({ length: n + 1 }, (_, i) => -12.4 + (24.8 * i) / n);
const estribos = (x: number, y: number, k: number, hasta = 33) => {
  const p = puesto(x, y, k), lado = (s: 1 | -1) => (q: readonly Pt[]) => p(q.map(([u, v]): Pt => [u * s, v]));
  return [
    capa('Estribos', lejos, ([1, -1] as const).map((s) => lado(s)([[11.4, 0.8], [12, -2], [11.6, -4], [12.4, -6], [12.2, -7.6], [16.4, -8], [17, -5.4], [20, -4.6], [22, -2.4], ...(hasta > 30 ? [[26, -1], [hasta, -1], [hasta, 2]] as Pt[] : [[hasta, 1.4]] as Pt[]), [11, 2]]))),
    capa('Piedras de los estribos', cerca, ([1, -1] as const).flatMap((s) => ([[12.6, -6], [12.4, -3.8], [12.4, -1.6], [15, -4.8], [15.4, -2.6], [18, -3], [18.4, -1]] as const).map(([u, v]) => lado(s)([[u, v], [u + 2, v - 0.15], [u + 2.1, v + 0.12], [u, v + 0.25]]))), { opacity: 0.8 }),
  ];
};
const puente: Adorno = (x, y, k) => {
  const p = puesto(x, y, k), l = (w: number, ...q: Pt[]) => linea(w * k, ...p(q)), hilo = (f: (x: number) => number, w: number) => l(w, ...xs(28).map((u): Pt => [u, f(u)]));
  return [
    capa('Malla de soga', PAJA, xs(24).slice(1, -1).flatMap((u, i) => [l(0.2, [u, mano(u)], [u + (i % 2 ? 0.7 : -0.7), piso(u)])])),
    capa('Sogas', PAJA, [hilo(mano, 0.55), hilo((u) => piso(u) - 0.1, 1.15), ...([-1, 1] as const).flatMap((s) => [l(0.55, [12.4 * s, -6.4], [15.4 * s, -6.6]), l(1.1, [12.4 * s, -3.3], [14.4 * s, -3.6])])]),
    capa('Trenzado', tierra, xs(30).slice(1, -1).map((u) => l(0.16, [u - 0.25, piso(u) - 0.6], [u + 0.25, piso(u) + 0.4])), { opacity: 0.6 }),
  ];
};
export const paisaje: Paisaje = {
  km: { y: -13, size: 8 },
  fondo: () => [
    capa('Cerros', lejos, [[[-25, -1], [-21, -5], [-17, -7.4], [-12, -6], [-7, -8], [-2, -6.6], [3, -8.2], [9, -6.4], [14, -7.8], [19, -5.6], [25, -1], [25, 2], [-25, 2]]], { opacity: 0.6 }),
    capa('Paredes del cañón', cerca, [[[-16, 4], [-15, -4.4], [-10, -6], [-6, -5.2], [-2.4, -5.8], [2, -5], [6, -6], [10.6, -5.2], [15, -4.4], [16, 4]]]),
    capa('Grietas del cañón', tierra, [[[-8, -4.4], [-7.4, -1], [-8.2, 2.6], [-7, -0.6]], [[4.4, -4.6], [5.2, -1.6], [4.4, 2], [5.8, -1.4]], [[-1.6, -4.8], [-1, -2], [-1.8, 0.6], [-0.6, -1.8]]], { opacity: 0.45 }),
    capa('Río', AGUA, 'M-13 2.3C-6 1.7 -2 2.5 4 2C8 1.7 11 2.2 13 2.2V6H-13Z'), capa('Espuma', claro, 'M-8 3h5v0.3h-5ZM1 2.8h6v0.3h-6Z'),
    ...estribos(0, 2.2, 1),
    shape('rect', 64, { name: 'Campo', h: 29, y: 18.4, fill: lejos }),
    ...puente(0, 2.2, 1),
    capa('Ichu', cerca, [...ichu(-22.4, 4.2, 3.4, 5), ...ichu(22.4, 4.2, 3, 9), ...ichu(-16.4, 4.2, 2.2, 11)]),
  ],
  frente: () => [capa('Ichu de adelante', cerca, [...ichu(-20.4, 18, 4.8, 21, 19), ...ichu(-15, 18, 3.2, 23), ...ichu(3, 18, 2.8, 27), ...ichu(19.6, 18, 4.4, 29, 19)]), capa('Espigas', claro, [...ichu(-19.8, 18, 4.4, 31, 5), ...ichu(19, 18, 4.2, 37, 5)])],
  plano: {
    relieve: () => lomas(),
    adornos: [(x, y, k) => { const m = 0.62 * k, p = puesto(x, y, m); return [capa('Paredes del cañón', cerca, [p([[-15, 1.4], [-14, -4], [-8, -5], [0, -4.4], [8, -5], [14, -4], [15, 1.4]])]), capa('Río', AGUA, [suave(p([[-14, 1.6], [-5, 0.8], [5, 1], [14, 1.6], [9, 4.4], [-2, 5.2], [-10, 4.4]]))]), ...estribos(x, y, m, 23), ...puente(x, y, m)]; }, matas, matas, nevado, matas],
  },
};
export default imanDeRuta({ order: 18, id: 'col-ruta-ichu', name: 'puente de ichu', datos: { km: '158 km', tramo: 'Cusco a Q’eswachaka', fecha: 'jun 2027', numero: 'N.º 12' }, paisaje });
