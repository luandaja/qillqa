import { shape } from '../../../botones/templates/kit';
import { cerca, claro, lejos, tierra } from '../_coleccion';
import { COLIBRI } from '../lugares/_colibri';
import { capa, hitos, linea, mirador, type Pt } from './_biomas';
import { imanDeRuta, type Adorno, type Paisaje } from './_paisaje';

// la pampa de Nazca: el cerro del Astronauta, el Cerro Blanco, el mirador y las líneas que cruza la Panamericana
const t = (...p: Pt[]) => linea(0.42, ...p);
const aro = (x: number, y: number, r: number, k = 20): Pt[] => linea(0.42, ...Array.from({ length: k + 1 }, (_, i): Pt => [x + r * Math.cos((i / k) * 2 * Math.PI), y + r * Math.sin((i / k) * 2 * Math.PI)]));
const colibri: Adorno = (x, y, k) => {
  const a = -0.5, q = COLIBRI.map(([u, v]): Pt => { const m = (u - 432) * 0.041 * k, n = (v - 270) * 0.041 * k; return [x + m * Math.cos(a) - n * Math.sin(a), y - 3 + m * Math.sin(a) + n * Math.cos(a)]; });
  return [capa('Colibrí', claro, [linea(0.36, ...q, q[0])])];
};
const espiral: Adorno = (x, y, k) => [capa('Espiral', claro, [linea(0.36, ...Array.from({ length: 70 }, (_, i): Pt => { const g = i * 0.27, r = (0.4 + i * 0.05) * k; return [x + r * Math.cos(g), y - 3.4 * k + r * Math.sin(g)]; }))])];
export const paisaje: Paisaje = {
  km: { x: 7.6, y: -12.8, size: 8, maxW: 26 },
  fondo: () => [
    capa('Cerro Blanco', claro, 'M-6 -1C0 -2 5 -5.4 9.4 -7C11 -7.4 12.4 -6.6 14 -5.4C18 -3 21 -1.6 25 -1V2H-6Z'),
    capa('Sombra del Cerro Blanco', lejos, 'M9.4 -7C11 -7.4 12.4 -6.6 14 -5.4C18 -3 21 -1.6 25 -1V2H12C13 -0.6 9.6 -2.6 10.8 -4.6C11.2 -5.6 9.8 -6 9.4 -7Z', { opacity: 0.6 }),
    capa('Cerros', cerca, [[[-3, -1], [0, -2.6], [2, -2], [5, -3.2], [7, -1.8], [10, -2.4], [13, -1.2], [17, -2.6], [20, -1.8], [22, -2.2], [25, -1], [25, 1], [-3, 1]]], { opacity: 0.75 }),
    shape('rect', 64, { name: 'Campo', h: 34, y: 16, fill: lejos }),
    capa('Cerro del Astronauta', cerca, [[[-32, -1], [-25, -1], [-23.2, -4.4], [-21, -7], [-18.6, -10.4], [-15.4, -11.8], [-12.2, -10.8], [-9.6, -7.4], [-6.4, -4.2], [-3, -2], [0.6, -0.4], [4, 0.4], [-6, 2.6], [-32, 2.8]]]),
    capa('Astronauta', claro, [aro(-15.4, -8.7, 1.35), aro(-15.95, -8.8, 0.26, 10), aro(-14.85, -8.8, 0.26, 10), t([-16.2, -7.5], [-16.9, -6.6], [-19, -7], [-19.4, -8.8]), t([-19, -5.9], [-17, -5.4], [-17.1, -3], [-16.7, 0.2], [-18, 0.4]), t([-14.6, -7.5], [-13.9, -6.6], [-11.8, -5.2], [-11.7, -3.2]), t([-12.8, -3.6], [-13.8, -5], [-13.7, -3], [-14.1, 0.2], [-12.8, 0.4]), t([-15.9, 0.3], [-15.4, -2.6], [-14.9, 0.3])]),
    capa('Líneas', claro, [[[2, -0.2], [26, 2.2], [26, 2.6], [1, 0.1]], [[26, -0.3], [-4, 3], [-5, 3.4], [26, 0]], [[10, -0.9], [2, 4.4], [4.6, 4.4], [11, -0.9]]], { opacity: 0.85 }),
    ...mirador(19, 3.8, 0.94),
  ],
  frente: () => [capa('Líneas de adelante', claro, [[[-32, 16.4], [8, 14.2], [10, 14.2], [-32, 17]], [[-14, 14.2], [32, 16.6], [32, 17.2], [-17, 14.2]]], { opacity: 0.8 }), ...hitos([-19, -6.6, 13.6], 17.2, claro, tierra)],
  plano: {
    suelo: cerca, tinta: claro,
    relieve: () => [capa('Rectas', lejos, [[[-32, -9], [32, 15], [32, 17], [-32, -8]], [[-32, 14], [-2, -32], [0.6, -32], [-32, 16.4]], [[-32, 5], [32, -3], [32, -2.4], [-32, 5.6]], [[18, -32], [32, 6], [32, 10], [16, -32]]], { opacity: 0.5 })],
    adornos: [colibri, () => [], espiral, mirador, () => []],
  },
};
export default imanDeRuta({ order: 16, id: 'col-ruta-nazca', name: 'pampa de Nazca', datos: { km: '440 km', tramo: 'Lima a Nazca', fecha: 'mar 2027', numero: 'N.º 10' }, paisaje });
