import { shape } from '../../../botones/templates/kit';
import { cerca, claro, lejos, tierra } from '../_coleccion';
import { AGUA, capa, follaje, ichu, linea, lomas, matas, MONTE, nevado, PIEDRA, puesto, suave, tolas, VERDE, type Pt } from './_biomas';
import { imanDeRuta, type Adorno, type Paisaje } from './_paisaje';

// Checacupe: el puente colonial de piedra, con sus arcos y tajamares, y la pista que pasa por delante
const arco = (c: number, r: number, alto: number, pie: number): Pt[] => Array.from({ length: 25 }, (_, i): Pt => { const a = Math.PI * (1 - i / 24); return [c + r * Math.cos(a), pie - alto * Math.sin(a)]; });
const lomo = (x: number) => -5.2 + 4.2 * (Math.abs(x) / 21) ** 1.5;
const OJOS = [[0, 5.6, 6.2], [-12.4, 3, 3.1], [12.4, 3, 3.1]] as const;
const puente: Adorno = (x, y, k) => {
  const p = puesto(x, y - 3.4 * k, k), borde = Array.from({ length: 29 }, (_, i): Pt => [-21 + i * 1.5, lomo(-21 + i * 1.5)]), baja = (d: number) => borde.map(([u, v]): Pt => [u, v + d]);
  return [
    capa('Puente de piedra', PIEDRA, [p([...borde, [21, 4.2], [-21, 4.2]])]),
    capa('Ojos del puente', tierra, OJOS.map(([c, r, h]) => p([...arco(c, r, h, 3.4), [c + r, 4.4], [c - r, 4.4]]))),
    capa('Agua bajo los ojos', AGUA, OJOS.map(([c, r]) => p([[c - r, 2.6], [c, 2.2], [c + r, 2.6], [c + r, 4.6], [c - r, 4.6]]))),
    capa('Dovelas', claro, OJOS.map(([c, r, h]) => p([...arco(c, r + 1, h + 1, 3.4), ...arco(c, r, h, 3.4).reverse()]))),
    capa('Juntas', cerca, [
      p([...baja(1.1), ...baja(1.4).reverse()]),
      ...OJOS.flatMap(([c, r, h]) => [0.2, 0.35, 0.5, 0.65, 0.8].map((t) => { const a = Math.PI * t; return linea(0.22 * k, ...p([[c + r * Math.cos(a), 3.4 - h * Math.sin(a)], [c + (r + 1) * Math.cos(a), 3.4 - (h + 1) * Math.sin(a)]])); })),
      ...([[-18.6, 0.8, 2.4], [-17, 2.4, 1.6], [-8.4, -0.6, 2], [-9, 1, 1.6], [7, -0.8, 2], [7.6, 0.8, 1.6], [16.6, 1, 2.2], [17.6, 2.4, 1.6], [-5.4, -2.9, 2], [3.6, -3.1, 2]] as const).map(([u, v, w]) => linea(0.26 * k, ...p([[u, v], [u + w, v]]))),
    ], { opacity: 0.75 }),
    capa('Tajamares', PIEDRA, [-7.7, 7.7].map((c) => p([[c - 1.5, 4.4], [c - 1.5, 1], [c, -0.4], [c + 1.5, 1], [c + 1.5, 4.4]]))), capa('Sombra de los tajamares', cerca, [-7.7, 7.7].map((c) => p([[c, 4.4], [c, -0.4], [c + 1.5, 1], [c + 1.5, 4.4]])), { opacity: 0.45 }),
  ];
};
export const paisaje: Paisaje = {
  km: { y: -12.8, size: 8 },
  fondo: () => [
    capa('Cerros', cerca, [[[-32, -1], [-25, -1], [-21, -4.6], [-18, -6], [-14.6, -8], [-11, -6.4], [-7, -7.4], [-2, -6], [4, -7.8], [9, -6.6], [13.6, -8.4], [18, -5.4], [21.6, -3.4], [25, -1], [32, -1], [32, 4], [-32, 4]]]),
    capa('Luz en los cerros', lejos, [[[-14.6, -8], [-11, -6.4], [-7, -7.4], [-9, -4], [-13, -4.6], [-16, -2], [-20, -2.4], [-17, -4.6]], [[13.6, -8.4], [18, -5.4], [21.6, -3.4], [17, -2.6], [14.6, -5], [10, -4.4]]], { opacity: 0.5 }),
    shape('rect', 64, { name: 'Campo', h: 33, y: 16.6, fill: lejos }),
    capa('Río', AGUA, 'M-18 2.4H18V6H-18Z'),
    ...puente(0, 4, 1),
    capa('Sauces', MONTE, follaje(-21.4, 1.8, 3.4, 2.3, 5) + follaje(21.6, 2, 3, 2.1, 7)), capa('Luz en los sauces', VERDE, follaje(-21.4, 1.8, 3.4, 2.3, 15, true) + follaje(21.6, 2, 3, 2.1, 17, true)),
  ],
  frente: () => [capa('Pasto de adelante', cerca, [...ichu(-20, 18, 4.2, 21, 17), ...ichu(-14.6, 18, 2.8, 23), ...ichu(6, 18, 2.8, 27), ...ichu(19.6, 18, 4, 29, 17)])],
  esquina: () => [capa('Orilla', lejos, [suave([[-36, 5], [-20, 4.6], [-9, 5.4], [0, 4.8], [10, 5.4], [22, 4.6], [36, 5], [36, 9], [-36, 9]])]), capa('Pasto de adelante', cerca, [...ichu(-20, 18, 4.2, 21, 17), ...ichu(19.6, 18, 4, 29, 17)])],
  plano: {
    relieve: () => lomas(),
    adornos: [(x, y, k) => [capa('Río', AGUA, [suave([[x - 14 * k, y + 0.6 * k], [x - 6 * k, y - 1.4 * k], [x + 6 * k, y - 1.2 * k], [x + 13 * k, y + 1 * k], [x + 4 * k, y + 2.4 * k], [x - 7 * k, y + 2.2 * k]])]), ...puente(x, y + 0.8 * k, 0.62 * k)], tolas, matas, nevado, matas],
  },
};
export default imanDeRuta({ order: 17, id: 'col-ruta-piedra', name: 'puente de piedra', datos: { km: '138 km', tramo: 'Cusco a Sicuani', fecha: 'jun 2027', numero: 'N.º 11' }, paisaje });
