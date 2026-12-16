// Puno, turismo: la balsa de totora de los uros. Cada rollo de totora es un haz de hilo tendido de proa a popa, y cada amarre,
// un cordoncillo. El balsero va con su pértiga; las olas son los roleos de plata de la pechera de la diablada.
import { bg, type Template } from '../../../botones/templates/kit';
import { contorno, type Nodo } from './_dibujo';
import { HILO as H, TELA, cierra, cordoncillo, giro, hebras, hileras, huso, onda, puntos, raso, roleo, rotulo, tendido, terciopelo } from './_bordado';
import { pie } from './_pie';

const BORDA: Nodo[] = [[-20.6, -10], [-18.6, -4], [-14, -0.4], [-7, 1.3], [0, 1.7], [7, 1.3], [14, -0.4], [18.6, -4], [20.6, -10]];
const QUILLA: Nodo[] = [[-20.6, -10], [-21.6, -3.4], [-18, 4], [-9.4, 8], [0, 8.8], [9.4, 8], [18, 4], [21.6, -3.4], [20.6, -10]];
const ROLLO: Nodo[] = [[-19.6, -7.4], [-17.2, -4.2], [-12.8, -1.7], [-6.6, -0.6], [0, -0.4], [6.6, -0.6], [12.8, -1.7], [17.2, -4.2], [19.6, -7.4]];
const FONDO: Nodo[] = [[-19.6, -7.4], [-18, -2.8], [-13.4, 0.2], [-6.8, 1.6], [0, 2], [6.8, 1.6], [13.4, 0.2], [18, -2.8], [19.6, -7.4]];
const curvas = [ROLLO, BORDA, QUILLA].map((c) => contorno(c, true, 6));
const amarre = (i: number): Nodo[] => { const [o, p, q] = curvas.map((c) => c[i]), d = (i - 24) * 0.035; return [[o[0], o[1] - 0.2], [p[0] + d, p[1]], [(p[0] + q[0]) / 2 + d * 2, (p[1] + q[1]) / 2], [q[0], q[1]]]; };
const CERRO: Nodo[] = [[-28, -6], [-22, -8.4], [-15, -11.6], [-9, -9.4], [-3, -10.8], [5, -8.6], [12, -11.4], [20, -9], [28, -10.6]], ORILLA: Nodo[] = CERRO.map(([x]) => [x, -3.6]);
// el balsero, de perfil hacia la proa: la frente, la nariz curva, los labios y el mentón salen del borde de la cara
const FRENTE: Nodo[] = [[1.2, -11.2], [-0.6, -7.6], [-2.4, 0.4]], ESPALDA: Nodo[] = [[5.4, -11.2], [7.6, -7.6], [9, 0.4]];
const PERFIL: Nodo[] = [[0.7, -17.2], [0.4, -15.9], [-0.1, -15.1], [-1.2, -13.8, 1], [-0.5, -13.2], [0.3, -13.1, 1], [-0.1, -12.6], [0.4, -12.2, 1], [0.1, -11.7], [0.4, -10.8], [1.5, -10.3]], NUCA: Nodo[] = [[6, -17.2], [6, -15.9], [5.9, -15.1], [5.8, -13.8], [5.6, -13.2], [5.4, -13.1], [5.2, -12.6], [4.9, -12.2], [4.6, -11.7], [4.2, -10.8], [3.6, -10.3]];
const CHULLO: Nodo[][] = [[[-0.2, -16.8], [3, -17.5], [6.6, -16.4]], [[0.9, -19.1], [3.2, -19.7], [6, -18.9]]], OREJERA: Nodo[] = [[3.5, -16.8, 1], [3.7, -14.4], [4.9, -11.6, 1], [6.3, -13.8], [6.7, -16.4, 1]];
const POMULO = Array.from({ length: 5 }, (_, i): [number, number][] => [[1.5 + i * 0.36, -13.9 - Math.sin(i * 0.8) * 0.25], [1.35 + i * 0.36, -12.7 + Math.sin(i * 0.8) * 0.2]]);
// la pértiga y los puños: cuatro dedos que la cruzan
const PALO: [number, number][] = [[-3.2, -21.6], [-10.9, 10.2]], palo = (y: number) => -3.2 - ((y + 21.6) / 31.8) * 7.7, PUNOS = [-9.6, -4.8];
const dedos = PUNOS.flatMap((y) => [-0.96, -0.32, 0.32, 0.96].map((d): [number, number][] => [[palo(y + d) + 1.1, y + d + 0.12], [palo(y + d) - 0.85, y + d]]));

export default { order: 15, id: 'lug-puno-balsa', name: 'Puno, la balsa de totora', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: TELA.noche }), layers: [
    ...terciopelo('#26265e', 5, 50),
    ...tendido('Cerros', cierra(CERRO, ORILLA, 3), hileras(CERRO, ORILLA, 7, 2), ['#3a1650', '#7a3a9c', ''], 0.72),
    ...hebras('Lago', H.azul, 0.6, [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8].map((y, i) => onda(y, i * 0.6))),
    ...tendido('Haz de abajo', cierra(BORDA, QUILLA), hileras(BORDA, QUILLA, 9, 3), [H.bronce, H.oro, H.luz], 0.62, 1.6),
    ...tendido('Haz de la borda', cierra(ROLLO, FONDO), hileras(ROLLO, FONDO, 4, 3), [H.bronce, '#f9cf5c', '#fff3c4'], 0.52, 1.6),
    ...cordoncillo('Amarres', [6, 13, 20, 28, 35, 42].map((i) => contorno(amarre(i), true, 3)), 0.5, ['#4b0b26', H.rojo, H.fucsia]),
    ...tendido('Poncho', cierra(FRENTE, ESPALDA), hileras(FRENTE, ESPALDA, 11, 3), ['#6b0d2a', H.rojo, H.naranja], 0.66, 0.9),
    ...tendido('Cara', cierra(PERFIL, NUCA, 2), hileras(PERFIL, NUCA, 8, 2), ['#8a4a26', '#cf8350', ''], 0.56), ...hebras('Pómulo', '#e8935f', 0.34, POMULO), ...hebras('Ojo, ceja y boca', '#3a1420', 0.36, [[[1.1, -14.7], [1.9, -14.8]], [[0.8, -15.7], [2.2, -15.8]], [[0.5, -12.2], [1.4, -12.1]]]),
    ...tendido('Chullo', cierra([[-0.2, -16.6], [0.8, -19.2], [3.6, -21.8]], [[6.6, -16.2], [6.1, -19.2], [5.2, -21.8]]), [contorno(CHULLO[1], true, 3)], [H.fucsia, H.lima, ''], 1),
    ...tendido('Orejera', contorno(OREJERA), [contorno(OREJERA, true, 4)], [H.fucsia, H.lima, ''], 0.5),
    ...hebras('Vuelta, pompón y borla', H.oro, 1.1, [contorno(CHULLO[0], true, 3), giro(4.5, -22.3, 0.35, 6), [[4.9, -11.2], [4.9, -9.6]]]),
    ...cordoncillo('Pértiga', [PALO], 0.8, ['#5a3210', '#c98a3a', H.luz]),
    ...hebras('Muñecas', '#b56c3d', 1.9, PUNOS.map((y): [number, number][] => [[palo(y) + 2.6, y + 0.1], [palo(y) + 1.2, y]])),
    ...raso('Mangas', [{ eje: [[4.6, -9.4], [0.6, -8.8], [palo(-9.6) + 2, -9.5]], w: huso(2.8, 0.2, 0.2) }, { eje: [[4, -6.4], [-0.6, -4.6], [palo(-4.8) + 2, -4.8]], w: huso(2.8, 0.2, 0.2) }], ['#0d5b64', H.turquesa, '#a9f0f2'], 4, 0.46),
    ...hebras('Dedos, filo', '#6b3416', 0.92, dedos), ...hebras('Dedos', '#e09a66', 0.5, dedos),
    ...raso('Olas', [-22.6, -13.4, -4.2, 5, 14.2, 23.4].map((x, i) => roleo(x, 9.6 + (i % 2) * 0.5, 2.5, -1.3, 0, [[x + 9.4, 12.6], [x + 5.8, 12.2], [x + 3.2, 10.8]], 2)), ['#5b6884', H.plata, '#ffffff'], 3, 0.66),
    ...hebras('Orilla', H.turquesa, 0.6, [onda(14.2, 1, 0.35), onda(15.3, 1.6, 0.35)]),
    ...puntos('Lentejuelas sueltas', H.plata, 0.9, [[-15.4, -14.6], [-9.4, -16.8], [10.6, -20.6], [13.4, -15.8], [18.4, -18.2], [21.4, -14.2]]),
    ...rotulo('PUNO', -11.6, 17.6, 4.2, 6.6, H.rojo, 1.35),
    ...pie('Balsa de totora', H.luz),
  ] }) } satisfies Template;
