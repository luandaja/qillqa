// Trujillo, fauna: la ardilla de nuca blanca (Simosciurus nebouxii), la de los algarrobales. Un estudio reciente propone que los famosos
// «anzumitos» de la plaza de Nik An son ella y no nutrias, siempre en parejas de adulto y cría. Se arma como en el muro: lomo y cola son
// una sola franja en C que termina en dedos, el ojo es un aro y los huecos llevan triángulos. Ella le alcanza a la cría una vaina de algarrobo.
import { bg, type Template } from '../../../botones/templates/kit';
import type { Layer } from '../../../botones/model';
import { capa, poly, trazo, type Nodo } from './_dibujo';
import { pie } from './_pie';
import { aligera, barro, BARRO as B, gasto, linea, pano, pared, placa, ronda, rotulo, surcos } from './_friso';

// adulta, mirando a la izquierda: cabeza, cuerpo sentado y la cola que sube por detrás y pasa por encima
const COLA: Nodo[] = [[12.6, 10.6, 1], [18.2, 6.6], [20.4, 0], [19.6, -7.4], [15.4, -13.6], [8.6, -17], [0, -17.6], [-11.4, -17.2, 1], [-11.8, -9.6, 1], [-3, -9.8], [5, -9.4], [10, -6.8], [12.4, -2], [11.8, 3.4], [8.4, 8, 1]];
const CUERPO: Nodo[] = [[-0.6, -1.8, 1], [3.6, -3], [8, -1.6], [11.6, 2.4], [13.6, 7.6], [13.4, 12, 1], [-0.4, 12, 1], [-1.4, 10.8], [0.6, 9.8], [3.2, 9.6, 1], [1, 7.6], [-1.6, 3.6]];
const CABEZA: Nodo[] = [[-7.4, 0.9], [-7.7, -0.6], [-6.4, -2.2], [-4.2, -4], [-1.6, -5], [0.8, -4.9], [2.8, -3.6], [4, -1.4], [3.8, 1.2], [1.8, 2.9], [-1.4, 3.2], [-4.6, 3], [-6.6, 2.2]];
const OREJAS: Nodo[][] = [[[-1.9, -4, 1], [-1.9, -5.8], [-0.7, -7.7, 1], [0.1, -5.9], [0, -4, 1]], [[1, -4, 1], [1.4, -5.6], [3.3, -7.1, 1], [3.4, -5.2], [2.8, -3.2, 1]]];
const BRAZO: Nodo[] = [[2.2, 2.4], [0.8, 4.6], [-2.4, 5.4], [-5.8, 4.8, 1], [-6.2, 6.8, 1], [-2, 7.8], [2.6, 6.8], [4.6, 4.2]];
const VAINA: Nodo[] = [[-4.4, 5, 1], [-6.2, 4], [-7.4, 5], [-9, 4.6], [-10.2, 5.8], [-11.8, 5.8], [-12.8, 7.2, 1], [-11.6, 7.6], [-10, 7.4], [-8.4, 6.8], [-6.8, 6.8], [-5.4, 6.4]];
// la cría, parada, con su propia cola en C
const C_COLA: Nodo[] = [[-17.4, 11.4, 1], [-20.4, 8.6], [-21.2, 4], [-20, -0.4], [-18.6, -3.4], [-16.4, -4.8, 1], [-15.6, -1.9, 1], [-16.9, -0.4], [-17.4, 3], [-17, 6.4], [-15.4, 9, 1]];
const C_CUERPO: Nodo[] = [[-13.6, 3.6], [-11.8, 4.2], [-11, 6.8, 1], [-9.4, 7, 1], [-9.4, 8.2, 1], [-11.2, 8.6], [-11, 10.8, 1], [-9.8, 11, 1], [-9.8, 12, 1], [-17.8, 12, 1], [-18, 9.4], [-16.4, 6]];
const C_CABEZA: Nodo[] = [[-9.2, 3.2], [-9.2, 2], [-10.6, 0.5], [-12.4, -0.2], [-14.2, 0.4], [-15.2, 2.2], [-14.6, 4.2], [-12.4, 4.9], [-10.2, 4.5]];
const C_OREJAS: Nodo[][] = [[[-12.5, 0.6, 1], [-12.6, -1], [-11.6, -2.8, 1], [-11.1, -1], [-11.2, 0.6, 1]], [[-14.6, 1, 1], [-14.7, -0.8], [-13.9, -2.4, 1], [-13.3, -0.8], [-13.3, 0.6, 1]]];

const dedos = (a: readonly (readonly [number, number])[]): Nodo[] => a.map(([x, y]): Nodo => [x, y]);
export default { order: 9, id: 'lug-trujillo-ardilla', name: 'Trujillo, la ardilla del algarrobal', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: B.pared }), layers: [...aligera([
    ...pared(11),
    // olas: líneas horizontales en relieve sobre el paño
    ...surcos('Líneas de ola', 0.42, [-23.4, -21.9, -20.4].map((y) => [[-29, y, 1], [29, y, 1]] as Nodo[])),
    ...pano('Paño', -30, -18.9, 60, 32.6, '#a4692f'),
    ...placa('Triángulos', [[[-18.6, -17], [-13.4, -17], [-16, -11.2]], [[18.8, -17], [23.6, -17], [23.6, -9.6]], [[18.4, 12.2], [23.8, 12.2], [23.8, 4.2]]].map((t, i) => barro(t.map(([x, y]): Nodo => [x, y, 1]), i + 2)), 0.6, { cara: B.medio, canto: B.hondo }),
    ...placa('Colas', [barro(COLA, 1), barro(C_COLA, 2)], 1),
    ...surcos('Dedos de la cola', 0.62, [dedos([[-11.6, -15.2], [-2, -15.6], [7.4, -14.6], [13, -11.2]]), dedos([[-11.7, -13.3], [-2, -13.6], [6.4, -12.8], [11.6, -10]]), dedos([[-11.8, -11.4], [-2.4, -11.6], [5.4, -11]]), dedos([[-16.1, -3.8], [-18, -2.2], [-19.1, 0.6]]), dedos([[-15.8, -2.8], [-17.2, -1.4], [-18, 0.8]])]),
    ...placa('Cuerpos', [barro(CUERPO, 3), barro(C_CUERPO, 4)], 0.8), ...placa('Orejas', [...OREJAS, ...C_OREJAS].map((o, i) => barro(o, 20 + i, 0.03)), 0.5, { cara: B.negro, luz: B.negro, canto: B.hondo }), ...placa('Cabezas', [barro(CABEZA, 5), barro(C_CABEZA, 6)], 0.7),
    capa('Nuca blanca', B.blanco, poly(barro([[1.4, -4.8, 1], [2.9, -3.5], [4, -1.4], [3.8, 1.2], [2.2, 2.7, 1], [2, 0.4], [1.9, -2]], 7, 0.03)), poly(barro([[-13.9, 0.3, 1], [-15.2, 2.2], [-14.6, 4.2, 1], [-13.9, 3.2], [-13.8, 1.6]], 8, 0.02))),
    ...placa('Vaina de algarrobo', [barro(VAINA, 9, 0.03)], 0.5, { cara: B.ocre, luz: '#f6cd72', canto: B.hondo }), ...placa('Brazo', [barro(BRAZO, 10)], 0.6),
    ...surcos('Muslo y manos', 0.5, [[[4, 9.4], [4.4, 6], [7.6, 4.2], [10.6, 5.6]], [[-5.9, 5.9], [-4.6, 5.9]], [[1.2, 11.9, 1], [1.2, 11, 1]], [[2.8, 11.9, 1], [2.8, 11, 1]], [[-16.4, 11], [-15.6, 8.8], [-13.6, 8.6]]]),
    trazo('Bocas y bigotes pintados', B.negro, 0.36, ...([[[-6.9, 1.5], [-5.8, 1.9], [-4.6, 1.6]], [[-9.4, 3.5], [-10.2, 3.8], [-11, 3.6]], [[-5.4, 0.3], [-2.6, -0.2]], [[-5.3, 0.9], [-2.4, 1]], [[-5.2, 1.5], [-2.6, 2.1]], [[-10.6, 2.5], [-12.2, 2.4]], [[-10.6, 3], [-12.2, 3.3]]] as Nodo[][]).map((l) => linea(l))),
    { ...capa('Ojo', B.blanco, poly(ronda(-3.5, -1.5, 1.32, 1.32, 20)), poly(ronda(-11.9, 1.5, 0.88, 0.88, 18))), stroke: 0.5, strokeColor: B.hondo } as Layer,
    capa('Pupila y nariz', B.negro, poly(ronda(-3.7, -1.5, 0.64)), poly(ronda(-12, 1.5, 0.4)), poly(ronda(-7.3, 0.2, 0.5, 0.42)), poly(ronda(-9.2, 2.5, 0.36, 0.3))),
    ...rotulo('TRUJILLO', 17.2, 0.72, {}, 0.7),
    gasto('Desgaste', B.medio, 5, 80, (_, y) => y < 13, 0.3),
  ]), ...pie('Ardilla del algarrobal', B.sal, { cantonera: B.hondo, filo: B.sal })] }) } satisfies Template;
