// Señor de Huanca, turismo: el santuario al pie del Pachatusan, puesto como en los cuadros de altar cusqueños: cortinas abiertas, velas y
// flores a los lados. El lugar de la imagen lo ocupa el santuario.
// Mirado en foto (trexperienceperu.com, 2026, y Commons, 2019): templo de piedra gris parda; tres arcos, tres ventanas en arco, óculo, torre
// central de dos cuerpos con dos arcos por cara, baranda blanca, cúpula roja. Detrás, el cerro es una mole ancha y seguida: cresta de
// peña oscura, pajonal que sube por las quebradas y, abajo, el bosque de eucaliptos.
import { bg, type Template } from '../../../botones/templates/kit';
import type { Pt } from './_dibujo';
import { pie } from './_pie';
import { OLEO as O, brocado, caja, cartela, corta, curva, fimbria, hilo, mancha, nombre, orla, ovalo, petalo } from './_brocado';

const arco = (x: number, y: number, w: number, h: number): Pt[] => [[x - w / 2, y], [x - w / 2, y - h + w / 2], ...Array.from({ length: 13 }, (_, i): Pt => [x - (w / 2) * Math.cos((i * Math.PI) / 12), y - h + w / 2 - (w / 2) * Math.sin((i * Math.PI) / 12)]), [x + w / 2, y]];
const B = 10.9; // piso
// el Pachatusan, de lado a lado: la cresta de peña, el pajonal que trepa por las quebradas y los eucaliptos al pie
const CRESTA: Pt[] = [[-24, -5], [-21, -8], [-19.2, -8.6], [-17.4, -11.2], [-15.8, -11.6], [-14.2, -14], [-12.8, -14.2], [-11.2, -16.2], [-9.4, -15.4], [-8, -16], [-6.2, -13.8], [-4, -13], [-1.6, -11.6], [1.4, -11.2], [4, -12.2], [6.2, -11.8], [8, -13.4], [9.8, -13], [11.6, -14.6], [13, -13.6], [14.8, -13.4], [16.6, -11], [18.6, -10.4], [20.6, -8], [24, -6.6]];
const CERRO: Pt[] = [...CRESTA, [28, 12], [-28, 12]];
const PAJONAL = curva([[-28, -1, 1], [-21.4, -3.8], [-18.2, -7], [-16.6, -5], [-13.6, -8.8], [-11.8, -7.8], [-9.6, -11.4], [-7.8, -7.4], [-5, -8.6], [-1, -6.6], [3, -7.4], [6.2, -9.8], [8.4, -6.8], [11.4, -8.4], [13.4, -10.2], [15, -5.8], [18.2, -6.8], [21, -4], [28, -2, 1], [28, 12, 1], [-28, 12, 1]], 4);
// quebradas en sombra y lomos con luz: bajan en diagonal desde la cresta, como se ve en la foto
const QUEBRADA: [Pt, Pt, number, number][] = [[[-11, -15.8], [-8.4, -9.4], 2.4, 0.5], [[-14, -13.8], [-12, -8.6], 1.7, 0.4], [[-17.2, -10.9], [-15.6, -6.6], 1.5, 0.3], [[-7.8, -15.6], [-4.4, -9.6], 1.9, 0.4], [[8.2, -13], [9.4, -8], 1.6, -0.3], [[11.8, -14.2], [12.4, -10], 1.7, -0.4], [[15, -13], [17, -7.8], 2, 0.4], [[4.2, -11.8], [5, -9.8], 1.2, 0.2], [[19, -10], [20.6, -5.4], 1.4, 0.3]];
const LOMA: [Pt, Pt, number, number][] = [[[-12, -14.6], [-11, -9.8], 1, 0.2], [[-15.6, -11], [-14.6, -7.6], 0.8, 0.2], [[-9, -15], [-7.4, -10.6], 0.8, 0.2], [[10.6, -13], [11, -9], 0.9, 0.1], [[13.8, -13], [14.8, -9], 0.9, 0.2], [[7, -11.6], [7.2, -9.4], 0.7, 0]];
const PASTO: [Pt, Pt, number, number][] = [[[-22, -1], [-12, -5.6], 2.6, -0.8], [[-12, -3.4], [-5.6, -6.4], 1.7, -0.4], [[6, -5], [13, -5.2], 1.8, -0.6], [[14, -2.2], [23, -2.8], 2.2, -0.6]];
// eucaliptos: copas altas y angostas, apretadas
const ARBOL = [-20.6, -18.8, -17.2, -15.4, -13.7, -11.8, -10, -8.2, -6.4, -4.8, 4.8, 6.6, 8.2, 10, 11.7, 13.4, 15.2, 17, 18.9, 20.7].map((x, i): [number, number] => [x, -3.9 - [0.2, 1.3, 0.5, 1.8, 0.9, 0.1, 1.5, 0.7][i % 8]]);
const CUERPO = [caja(-13, B - 10.9, 26, 10.9), caja(-4, B - 20.4, 8, 10)];
const ARCOS = [...[-8.2, 8.2].map((x) => arco(x, B, 6.2, 5.8)), arco(0, B, 6.2, 6), ...[-8.2, 8.2].map((x) => arco(x, B - 7, 2.9, 3.4)), arco(0, B - 6.7, 3.5, 4.1)];
const velas: [number, number][] = [[-20.2, 5.2], [-18, 2.4], [-15.9, 4.4], [15.9, 3.8], [18, 2], [20.2, 5]];
// nubes en bolas apretadas, como en los rompimientos de gloria
const NUBE = (x: number, y: number, k: number): Pt[][] => [[-5, 0.6, 2], [-2.4, -0.5, 2.5], [0.8, 0, 2.2], [3.4, 0.8, 1.8], [5.6, 1.5, 1.2], [-7, 1.5, 1.2]].map(([a, b, r]) => ovalo(x + a * k, y + b, r * Math.abs(k), r * 0.82, 12));
const cortina = (s: number): Pt[] => curva(([[4, -28, 1], [5, -24], [10, -21.6], [15.6, -17.6], [18.8, -11], [19.8, -4], [19.4, 0.6], [23, 1.6], [28, 1.4, 1], [28, -28, 1]] as const).map(([x, y, e]) => e ? [x * s, y, 1] : [x * s, y]), 5);
const filo = (s: number) => ([[4, -28], [5, -24], [10, -21.6], [15.6, -17.6], [18.8, -11], [19.8, -4], [19.4, 0.6]] as const).map(([x, y]): Pt => [x * s, y]);
const pliegue = (s: number, f: number, w: number): Pt[] => petalo([s * (9 + f * 14), -28], [s * (20.4 + f * 5), 0.4], w, s * (-6 + f * 3.4), 0.6);

export default { order: 13, id: 'lug-huanca-santuario', name: 'Señor de Huanca, el santuario', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: O.pardo }), layers: [
    ...mancha('Cielo', O.cielo, [caja(-28, -28, 56, 30)]), ...mancha('Nubes', O.marfil, [...NUBE(-7.6, -19.4, 0.72), ...NUBE(8.6, -18.2, 0.6)]),
    ...mancha('Pachatusan, peña', '#75624f', [CERRO]), ...mancha('Pachatusan, quebradas', '#4a3b31', QUEBRADA.map(([a, b, w, c]) => petalo(a, b, w, c, 0.4))), ...mancha('Pachatusan, lomos con luz', O.hueso, LOMA.map(([a, b, w, c]) => petalo(a, b, w, c, 0.4))),
    ...mancha('Pajonal', '#7c8443', [PAJONAL]), ...mancha('Pajonal, sol', '#a3a052', PASTO.map(([a, b, w, c]) => petalo(a, b, w, c, 0.5))),
    ...hilo('Cresta, perfil de oro', O.oro, 0.28, [CRESTA]),
    ...mancha('Eucaliptos', '#2d4632', [caja(-28, 0.4, 56, 11), ...ARBOL.map(([x, y]) => curva([[x - 1.2, 3], [x - 1.35, y + 2.8], [x - 0.8, y + 0.7], [x + 0.2, y], [x + 1.1, y + 1], [x + 1.3, y + 3.2], [x + 1.1, 3]], 3))]), ...hilo('Eucaliptos, luz', '#5d7a45', 0.34, ARBOL.map(([x, y]): Pt[] => [[x - 0.6, y + 1.3], [x - 0.75, y + 2.8]])),
    ...mancha('Frontal del altar', O.granate, [caja(-28, B, 56, 19)]), ...brocado('Frontal', caja(-25.4, B + 1.4, 50.8, 14.4), { paso: 6, w: 0.22, color: O.bronce, dy: 2, tapa: [caja(-19.6, 15.9, 39.2, 5.4)] }),
    // el santuario
    ...mancha('Santuario, piedra', '#cbbda6', CUERPO),
    ...mancha('Santuario, pilares', '#ab9b85', [
      ...[-13, -4.6, 3, 11.4].map((x) => caja(x, B - 10.9, 1.6, 10.9)), ...[-4, 2.8].map((x) => caja(x, B - 20.4, 1.2, 9.6)), caja(-0.5, B - 18.9, 1, 6.2), caja(-13, B - 6.2, 26, 0.5)]),
    ...mancha('Santuario, cornisas y arcos', '#84745f', [...ARCOS, caja(-13.6, B - 11.3, 27.2, 0.55), caja(-4.6, B - 13.4, 9.2, 0.55), caja(-4.4, B - 16.8, 8.8, 0.5), caja(-4.6, B - 20.7, 9.2, 0.6)]),
    ...mancha('Baranda y pináculos', O.marfil, [...[-1, 1].flatMap((s) => [caja(s > 0 ? 4.4 : -13, B - 12.5, 8.6, 0.3), ...Array.from({ length: 9 }, (_, i) => caja(s * (4.8 + i * 0.97) - 0.2, B - 12.4, 0.4, 1.1))]), ...[-4, 4, -2.2, 2.2].map((x, i): Pt[] => [[x - 0.4, B - 20.6], [x - 0.25, B - (i > 1 ? 21.2 : 21.8)], [x, B - (i > 1 ? 21.9 : 22.9)], [x + 0.25, B - (i > 1 ? 21.2 : 21.8)], [x + 0.4, B - 20.6]])]),
    ...mancha('Vanos', O.pardo, [arco(-8.2, B, 5, 5.2), arco(0, B, 5, 5.4), arco(8.2, B, 5, 5.2), ...[-1.75, 1.75].flatMap((x) => [arco(x, B - 13.6, 1.7, 2.7), arco(x, B - 17.1, 1.7, 2.8)])]),
    ...mancha('Puertas', O.siena, [arco(-7.6, B, 2, 3), arco(0.5, B, 2, 3.2), arco(8.8, B, 2, 3)]),
    ...mancha('Ventanas', O.bermellon, [arco(-8.2, B - 7.2, 2, 2.7), arco(0, B - 6.9, 2.5, 3.4), arco(8.2, B - 7.2, 2, 2.7), ovalo(0, B - 12.1, 0.62, 0.62, 10), curva([[-2, B - 20.7, 1], [-1.7, B - 21.9], [0, B - 22.7], [1.7, B - 21.9], [2, B - 20.7, 1]])]),
    ...hilo('Rejas', O.luz, 0.16, [-8.2, 0, 8.2].flatMap((x): Pt[][] => [[[x, B - 7.2], [x, B - (x ? 9.9 : 10.3)]], [[x - 1, B - 8.5], [x + 1, B - 8.5]]])),
    ...hilo('Juntas del sillar', '#ab9b85', 0.16, [1.2, 2.4, 3.6, 7.3, 8.5, 9.7].flatMap((v): Pt[][] => [[[-11.4, B - v], [-4.6, B - v]], [[4.6, B - v], [11.4, B - v]]]).flatMap((l) => corta([Array.from({ length: 35 }, (_, i): Pt => [l[0][0] + i * 0.2, l[0][1]])], caja(-13, -28, 26, 56), [-8.2, 8.2].flatMap((x) => [arco(x, B + 0.1, 6.4, 5.9), arco(x, B - 6.9, 3.1, 3.6)])))),
    ...hilo('Perfiles de oro', O.oro, 0.2, [[[-13.6, B - 11.3], [13.6, B - 11.3]], [[-13, B - 6.2], [13, B - 6.2]], [[-4.6, B - 13.4], [4.6, B - 13.4]], [[-4.4, B - 16.8], [4.4, B - 16.8]], [[-4.6, B - 20.7], [4.6, B - 20.7]]]),
    // cortinas con su galón
    ...mancha('Cortinas', O.bermellon, [cortina(-1), cortina(1)]), ...mancha('Cortinas, pliegues', O.granate, [-1, 1].flatMap((s) => [pliegue(s, 0.05, 1.8), pliegue(s, 0.42, 2), pliegue(s, 0.8, 2)])),
    ...brocado('Cortinas', [cortina(-1), cortina(1)], { paso: 5, w: 0.2, dy: -1 }), ...fimbria('Galón', [filo(-1), filo(1), [[-25.4, B + 0.5], [25.4, B + 0.5]]], 0.85, [-1, 1, 1], false),
    // velas y flores al pie
    ...mancha('Velas y cruz', O.marfil, [...velas.map(([x, y]) => caja(x - 0.6, y, 1.2, B + 0.3 - y)), caja(-0.22, B - 25.4, 0.44, 3), caja(-0.95, B - 24.7, 1.9, 0.44)]), ...mancha('Llamas y campanas', O.oro, [...[-1.75, 1.75].flatMap((x) => [B - 14, B - 17.6].map((y): Pt[] => [[x - 0.6, y], [x - 0.35, y - 1], [x, y - 1.35], [x + 0.35, y - 1], [x + 0.6, y]])), ...velas.map(([x, y]) => petalo([x, y + 0.1], [x + 0.1, y - 2.7], 1.3, 0.1, 0.36))]), ...mancha('Corazón de la llama', O.marfil, velas.map(([x, y]) => petalo([x, y - 0.1], [x, y - 1.5], 0.55, 0, 0.4))),
    ...orla('Flores', [{ x: -20.6, y: 12.1, r: 2.3, tipo: 'rosa' }, { x: -16.2, y: 12.5, r: 2, tipo: 'azucena', g: 20 }, { x: -12.7, y: 12.8, r: 1.6, tipo: 'rosa', g: 40 }, { x: 20.6, y: 12.1, r: 2.3, tipo: 'rosa', g: 30 }, { x: 16.2, y: 12.5, r: 2, tipo: 'azucena' }, { x: 12.7, y: 12.8, r: 1.6, tipo: 'rosa', g: 10 }],
      [-1, 1].flatMap((s): [Pt, Pt, number, number?][] => [[[s * 18.4, 12.7], [s * 18.6, 8.7], 1.6, s * 0.3], [[s * 14.6, 12.7], [s * 13.6, 9.3], 1.5, s * -0.3], [[s * 11.8, 13.1], [s * 8.6, 12.3], 1.4, s * 0.3], [[s * 22, 11.7], [s * 23.4, 8.5], 1.4, s * 0.3]])),
    ...cartela(0, 18.6, 39, 5), ...nombre('SEÑOR DE HUANCA', 0, 17.3, 2.6, { corrida: false }),
    ...pie('Santuario en Cusco', O.luz, { cantonera: O.granate, filo: O.oro, corre: -2 }),
  ] }) } satisfies Template;
