// El tanta caballo: el pan que se pide para los chicos el primero de noviembre, como la wawa para las chicas
// (Cuzco Eats, «El reparto del pan wawa y pan caballo en la catedral del Cusco»), de la misma masa dulce de Oropesa y
// con dulces encima (Diario Correo, «Caballo de pan gigante…»). De perfil, en el trote corto del pan: cuatro patas gruesas,
// crin y cola de masa trenzada, una cincha trenzada como la faja de la wawa y grageas. La cabeza lleva su careta de yeso
// pintada, como la wawa. Las fuentes que leímos no confirman que en el Cusco la careta del caballo sea de yeso: es como se
// vende en los mercados de la ciudad y así se dibuja, sin afirmarlo en el texto de la pieza.
import { azar, curva, linea, n, ov, pincelada, pon, type Layer, type Nodo, type Pt } from '../_taller/_b';
import { contorno } from '../lugares/_dibujo';
import { ligero } from '../lugares/_retablo';
import { GRAGEA, M, por, trenza } from './_pan';
import { escala } from '../comida/_plato';

/** El cuerpo de pan, mirando a la izquierda: lomo, anca, la pata de atrás y la de adelante que quedan delante. */
const CUERPO: Nodo[] = [
  [-6, -8.6], [3, -8.4], [11.5, -8], [16.6, -6.4], [19.6, -2.6], [19.4, 2.2], [17.8, 5.4], [17.4, 9.6], [17.6, 12.4, 1], [12.8, 12.4, 1], [13.2, 9.2], [12.4, 7.2],
  [5, 7.4], [-2, 7.4], [-6.4, 7], [-6.8, 9.6], [-6.6, 12.4, 1], [-11.4, 12.4, 1], [-11.2, 9.2], [-11.8, 6.2], [-13.4, 2.6], [-14.2, -2], [-15.6, -7.4], [-16.6, -11.4],
  [-14.4, -16.6], [-10.6, -16.4], [-8.2, -12.6],
];
/** Las dos patas de atrás, más oscuras: quedan del otro lado. */
const PATAS_LEJOS = [
  curva([[7.6, 5.2], [11.6, 5.6], [11.4, 9.4], [11.8, 12.4, 1], [7.2, 12.4, 1], [7.8, 9.2]]),
  curva([[-5.4, 4.8], [-1.4, 5.2], [-1.6, 9.4], [-1.2, 12.4, 1], [-5.8, 12.4, 1], [-5.2, 9.2]]),
];
/** La careta de yeso: cabeza larga de perfil, la frente arriba, el hocico abajo a la izquierda. */
const CARETA: Nodo[] = [[-9.2, -21.4], [-12.6, -22.8], [-16.2, -21.6], [-19.6, -18], [-22.8, -13.8], [-23.6, -11], [-22.2, -9.2], [-19.4, -9.4], [-16.4, -11.2], [-12.8, -13.2], [-9.6, -15], [-8.2, -18]];
const COLA_EJE: Pt[] = [[17.4, -5.4], [21.6, -3.6], [23.2, 1.6], [22.4, 7.4]];
const COLA: Nodo[] = [[17, -7.4], [22.6, -5.4], [25.2, 1.6], [24.2, 9.2], [20.6, 8.6], [21.2, 1.6], [17.6, -2]];
const OREJA = (x: number, k: number) => curva([[x - 1.6 * k, -21.2], [x - 0.9 * k, -24.6], [x, -27.2, 1], [x + 1.1 * k, -24.2], [x + 1.4 * k, -21]]);
const dentro = (p: readonly Pt[], x: number, y: number) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const borde = (p: readonly Pt[], x: number, y: number) => Math.min(...p.map(([a, b]) => Math.hypot(a - x, b - y)));

/** El caballo con su careta, sus trenzas y sus grageas, en mm desde el centro del botón. Dibujado de y = −27 a 12,4;
 *  `k`, `dx` y `dy` lo achican y lo corren (el botón lo usa a 0,82, con las orejas en y = −22). */
export const caballo = (k = 1, dx = 0, dy = 0): Layer[] => escala(dibujo(), k, dx, dy);
const dibujo = (): Layer[] => {
  const r = azar(41), sil = contorno(CUERPO), cara = contorno(CARETA);
  // grageas sobre el pan, lejos de la orilla, de la cincha y de la careta
  const sobre: Pt[] = [];
  for (let i = 0; i < 1600 && sobre.length < 26; i++) {
    const x = r(-16, 19), y = r(-9, 6);
    if (!dentro(sil, x, y) || borde(sil, x, y) < 1.6 || Math.abs(x - 3.4 - (y + 8) * 0.12) < 3 || x < -8 || sobre.some(([a, b]) => Math.hypot(a - x, b - y) < 2.4)) continue;
    sobre.push([x, y]);
  }
  return [
    // la cola trenzada, detrás del anca
    ...trenza('Cola', por(COLA_EJE), 8, 3.2),
    pon('Patas de atrás', M.tostado, PATAS_LEJOS, { stroke: 0.4, strokeColor: M.hondo }),
    pon('Pan, sombra', M.hondo, ligero(curva(CUERPO.map(([x, y, e]): Nodo => (e ? [x + 0.5, y + 0.7, 1] : [x + 0.5, y + 0.7]))))),
    pon('Pan', M.masa, ligero(curva(CUERPO)), { stroke: 0.4, strokeColor: M.hondo }),
    pon('Pan, dorado', '#c67a28', [curva([[-12.6, 3], [-8, 6.2], [2, 6.6], [12, 6.2], [17.6, 3.4], [18.4, 5], [13, 7.6], [0, 7.8], [-9, 7.4]]), curva([[17.8, 8.6], [17.6, 12.4, 1], [13.2, 12.4, 1], [13.4, 10.6]]), curva([[-6.8, 9.8], [-6.6, 12.4, 1], [-11.2, 12.4, 1], [-11, 10.4]])]),
    pon('Pan, lustre', '#e6a247', [curva([[-4, -7.2], [4, -7.4], [12, -6.8], [16.4, -4.8], [11, -5.2], [2, -5.6], [-3.4, -5.6]]), curva([[-13.4, -4], [-12.6, -9.4], [-11.4, -7], [-12, -2]])]),
    pon('Cascos', M.hondo, [`M12.9 11.2h4.6v1.2h-4.6Z`, `M-11.3 11.2h4.6v1.2h-4.6Z`, `M7.3 11.2h4.4v1.2h-4.4Z`, `M-5.7 11.2h4.4v1.2h-4.4Z`]),
    // la cincha, trenzada como la faja de la wawa
    ...trenza('Cincha', por([[2.2, -8.6], [3.4, -1], [4.6, 7.2]]), 7, 3.2),
    pon('Grageas, sombra', M.tostado, sobre.map(([x, y]) => ligero(ov(x + 0.15, y + 0.3, 0.66)))),
    ...GRAGEA.map((c, i) => pon(`Grageas del caballo ${i + 1}`, c, sobre.filter((_, j) => j % 5 === i).map(([x, y]) => ov(x, y, 0.62)))),
    // la crin trenzada, del testuz a la cruz
    ...trenza('Crin', por([[-10.6, -20.8], [-9.6, -16.8], [-8, -12.6], [-5.8, -8.8]]), 8, 3),
    // la careta de yeso pintada
    pon('Orejas', '#fdf6e8', [OREJA(-10.4, 1), OREJA(-13.4, 0.9)], { stroke: 0.4, strokeColor: '#c9b597' }),
    pon('Orejas, dentro', '#f08a9a', [curva([[-11.2, -21.6], [-10.6, -24.4], [-10.4, -25.4], [-9.9, -24], [-9.8, -21.6]]), curva([[-14.1, -21.8], [-13.6, -24.2], [-13.4, -25.2], [-12.9, -23.8], [-12.8, -21.8]])]),
    pon('Careta, sombra', M.hondo, ligero(poly2(cara.map(([x, y]) => [x + 0.4, y + 0.6] as const)))),
    pon('Careta de yeso', '#fdf6e8', ligero(poly2(cara))),
    pon('Careta, vuelta', '#e6d8c0', curva([[-22.6, -10.4], [-19.6, -10.2], [-16.2, -12], [-12.6, -14], [-9.4, -15.6], [-8.4, -17.6], [-9.6, -15], [-12.8, -13.2], [-16.4, -11.2], [-19.4, -9.4], [-22.2, -9.2]])),
    pon('Copete pintado', '#2b1712', curva([[-9.4, -21.4], [-11.2, -22.8], [-13.4, -23], [-15.4, -22.2], [-13.4, -21.6], [-12.2, -20.2, 1], [-11.4, -21]])),
    pon('Hocico pintado', '#f2b9a8', curva([[-23.4, -12.6], [-22, -15], [-20.2, -14.6], [-19.6, -12.2], [-20.4, -10], [-22.4, -9.6]])),
    linea('Cabezada pintada', '#d42a38', 0.75, [`M-9.8 -20.2Q-12.6 -16.4 -15 -12.4`, `M-21.2 -15.6Q-19.4 -13 -19.8 -10`, `M-21 -15.4Q-18 -15.8 -15.6 -13`]),
    pon('Ojo', '#2b1712', [ov(-15.2, -17.4, 1.05, 1.2), pincelada([[-16.6, -19.2, 0.1], [-15.2, -19.7, 0.32], [-13.9, -19.2, 0.1]])]),
    pon('Brillo del ojo', '#ffffff', ov(-14.9, -17.8, 0.32)),
    pon('Ollar', '#7a3b2a', ov(-22.1, -13.2, 0.5, 0.75)),
    linea('Boca', '#d42a38', 0.45, `M-22.8 -10.4Q-21.4 -10.9 -20.2 -10.6`),
  ];
};
const poly2 = (p: readonly Pt[]) => `M${p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;
/** La silueta entera (cuerpo y careta por separado), con la misma escala, para dejar libre el fondo alrededor. */
export const SILUETA = (k = 1, dx = 0, dy = 0): Pt[][] => [contorno(CUERPO), contorno(CARETA), contorno(COLA)].map((p) => p.map(([x, y]): Pt => [dx + x * k, dy + y * k]));
export { dentro, borde };
