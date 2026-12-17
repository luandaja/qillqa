import { justas } from '../_taller/_justa';
import { boton, cada, curva, lleva, linea, pincelada, pon, text, type Layer, type Nodo } from '../_taller/_b';
import { ligero } from '../lugares/_retablo';
// Se quedó demasiado en la poza: los pies apoyados en el borde, arrugados como pasa, y al fondo la cara de quien «ya sale».
type T = [number, number, number][];
const pie = (f: (p: Nodo[]) => string, p: Nodo[]) => [1, -1].map((s) => f(lleva(p, 14 * s, 2.2, 1, 9 * s, s)));
const raya = (p: T) => [1, -1].map((s) => { const q = lleva(p.map(([x, y]): Nodo => [x, y]), 14 * s, 2.2, 1, 9 * s, s); return pincelada(p.map(([, , w], i) => [q[i][0], q[i][1], w] as const)); });
const huevo = (x: number, y: number, a: number, b: number): Nodo[] => cada(8, (i) => { const t = (i / 8) * Math.PI * 2; return [x + Math.sin(t) * a, y - Math.cos(t) * b]; });
const DEDOS = [[-4.5, -13.4, 3.1, 4.1], [0.5, -13.9, 1.95, 2.9], [3.8, -12.5, 1.75, 2.6], [6.4, -10.3, 1.6, 2.3], [8.3, -7.4, 1.45, 2]] as const;
const PLANTA: Nodo[] = [[-4, 13.4], [0, 15.6], [4, 13.6], [5.2, 9], [5.4, 3], [7.4, -2], [7.8, -6.4], [4.6, -9.6], [-1, -10.8], [-5.8, -10], [-7.4, -6.2], [-6.2, -1.4], [-2.8, 3], [-3.2, 8.6]];
// arrugas de agua: pliegues largos y parejos que bajan juntos, con un temblor suave
const surco = (x: number, y0: number, y1: number, w: number, f: number, a = 0.28): T => cada(5, (i) => { const t = i / 4; return [x + Math.sin(t * 4.6 + f) * a, y0 + (y1 - y0) * t, Math.max(0.12, w * Math.sin(Math.PI * t) ** 0.5)]; });
const ARRUGAS: T[] = [
  surco(-5.9, -15.4, -11.4, 0.4, 0), surco(-4.5, -16.2, -10.8, 0.46, 0.6), surco(-3.1, -15.4, -11.4, 0.4, 1.2), surco(-0.2, -15.4, -12.4, 0.36, 0.4, 0.16), surco(1.1, -15.4, -12.4, 0.36, 1, 0.16), surco(3.2, -13.8, -11.2, 0.34, 0.2, 0.14), surco(4.4, -13.7, -11.2, 0.34, 0.8, 0.14), surco(6.3, -11.6, -9, 0.36, 0.5, 0.14), surco(8.2, -8.6, -6.2, 0.34, 0.5, 0.14),
  ...cada(8, (i) => { const x = -5.6 + i * 1.62; return surco(x, -8.9 + Math.abs(i - 3) * 0.45, -2.2 + (i % 2) * 1.5 - Math.abs(i - 3.5) * 0.2, 0.5, i * 0.5); }),
  ...cada(3, (i) => surco(-0.4 + i * 1.9, 1.6 + (i % 2), 7 - (i % 2), 0.42, i * 0.7)), ...cada(4, (i) => surco(-1.8 + i * 1.6, 9 + Math.abs(i - 1.5) * 0.5, 13.8 - Math.abs(i - 1.5) * 0.5, 0.46, i * 0.6)),
];
const par = (p: T): string[] => [pincelada(p), pincelada(p.map(([x, y, w]) => [-x, y, w] as const))];
export default { order: 2, id: 'ter-boton-pasa-2', name: 'Ya salgo (dedos de pasa)', style: 'Divertido', occasion: 'Aguas termales',
  make: (s: any) => boton(s, '#2b5a66', () => justas([
    pon('Cerro', '#17353c', curva([[-36, -17, 1], [-26, -20.6], [-16, -17.4], [-6, -22], [4, -18.6], [14, -22.6], [25, -17.6], [36, -20, 1], [36, 0, 1], [-36, 0, 1]])),
    pon('Muro de piedra', '#5c6a68', curva([[-36, -13, 1], [-18, -14.2], [0, -13.4], [18, -14.4], [36, -13, 1], [36, -4, 1], [-36, -4, 1]])),
    pon('Agua', '#46b5a8', curva([[-36, -10.4, 1], [-20, -10.8], [0, -10.2], [20, -10.8], [36, -10.4, 1], [36, 36, 1], [-36, 36, 1]])),
    pon('Vapor', '#ffffff', [[-22, -9, 1], [-8, -10.5, -1], [9, -11, 1], [21, -9.4, -1]].map(([x, y, m]) => pincelada([[x - 1 * m, y, 1.2], [x - 2.4 * m, y - 4, 5.4], [x - 0.4 * m, y - 8.4, 6.2], [x + 1.6 * m, y - 12.4, 4.6], [x + 0.6 * m, y - 16, 2.4], [x - 0.8 * m, y - 18.6, 0.4]])), { opacity: 0.36 }),
    pon('Neblina en el agua', '#ffffff', curva([[-36, -9, 1], [-29, -12.6], [-22, -11.6], [-14, -13.6], [-5, -12], [4, -13.4], [13, -12], [21, -13.4], [29, -11.6], [36, -12.4, 1], [36, -8, 1], [22, -7.4], [8, -8.4], [-8, -7.6], [-22, -8.2]]), { opacity: 0.4 }),
    pon('Pelo', '#1d1412', curva([[-6.6, -11, 1], [-6.9, -7.6], [-5.9, -5, 1], [5.9, -5, 1], [6.9, -7.6], [6.6, -11, 1]])),
    pon('Cara', '#b9734a', [curva([[-5.2, -11, 1], [-5.7, -7.4], [-5.2, -4], [-3.6, -1.4], [0, -0.2], [3.6, -1.4], [5.2, -4], [5.7, -7.4], [5.2, -11, 1]]), ...[-1, 1].map((s) => curva(huevo(6.3 * s, -6.5, 1.1, 1.6)))]),
    pon('Cara, sonrojo', '#d9835c', [curva(huevo(-3.5, -4.9, 1.3, 0.8)), curva(huevo(3.5, -4.9, 1.3, 0.8))]),
    pon('Cara, rasgos', '#3d1c10', [...par([[-4.2, -7.1, 0.2], [-2.9, -6.4, 0.55], [-1.6, -7.1, 0.2]]), ...par([[-4.3, -8.8, 0.2], [-2.9, -9.5, 0.5], [-1.5, -9, 0.2]]), pincelada([[-2, -3.6, 0.2], [0, -2.8, 0.55], [2, -3.6, 0.2]]), pincelada([[0.3, -6.8, 0.2], [0.9, -5.2, 0.4], [-0.2, -4.8, 0.2]])]),
    pon('Toallita', '#fffaf0', [curva([[-6, -10], [-6.4, -12.4], [-3, -13.2], [3, -13.2], [6.4, -12.3], [6, -10], [0, -10.4]]), curva([[-5.2, -12.6], [-5, -14.9], [0, -15.5], [5, -14.9], [5.2, -12.6], [0, -12.9]])]),
    linea('Toallita, doblez', '#c9bda4', 0.4, curva([[-5.4, -13], [0, -13.5], [5.4, -13]], true)),
    pon('Agua en el mentón', '#46b5a8', curva([[-9, -3, 1], [-5.4, -2.5], [0, -1.4], [5.4, -2.5], [9, -3, 1], [8, 2], [0, 3], [-8, 2]])),
    linea('Ondas', '#c4ebe1', 0.5, [curva([[-7.6, -3.2], [-4, -2.1], [0, -1.6], [4, -2.1], [7.6, -3.2]], true), curva([[-5, 2.2], [0, 3.2], [5, 2.2]], true), curva([[-3.6, 7.4], [0, 8.2], [3.6, 7.4]], true), 'M-28 -6.4h5', 'M24 -4.8h4', 'M-28 5h3', 'M26 7h2.4']),
    pon('Borde de la poza', '#e6d7ba', curva([[-36, 14.6, 1], [-20, 13.8], [0, 14.4], [20, 13.8], [36, 14.6, 1], [36, 36, 1], [-36, 36, 1]])),
    pon('Borde mojado', '#c9b48f', pie(curva, huevo(0, 14.4, 7.4, 2.6))),
    pon('Pies, filo', '#8d4b2c', [...pie(curva, PLANTA.map(([x, y]): Nodo => [x * 1.07 + 0.2, y * 1.03 + 0.1])), ...DEDOS.flatMap(([x, y, a, b]) => pie(curva, huevo(x, y, a + 0.5, b + 0.5)))]),
    pon('Pies', '#d08a5c', pie(curva, PLANTA)), pon('Dedos', '#d08a5c', DEDOS.flatMap(([x, y, a, b]) => pie(curva, huevo(x, y, a, b)))),
    pon('Yemas blanqueadas', '#efbf95', [...DEDOS.flatMap(([x, y, a, b]) => pie(curva, huevo(x, y - 0.1, a * 0.76, b * 0.78))), ...pie(curva, [[-6, -5.8], [-4.6, -9], [0, -9.7], [4.6, -8.6], [6.6, -5.6], [5.8, -2.4], [2, -1.4], [-2.6, -2], [-5.2, -2.6]]), ...pie(curva, huevo(0.6, 11.3, 3.4, 3.2))]),
    pon('Arrugas de los dedos', '#8d4b2c', ARRUGAS.slice(0, 10).flatMap(raya).map((d) => ligero(d))), pon('Arrugas de la planta', '#8d4b2c', ARRUGAS.slice(10).flatMap(raya).map((d) => ligero(d))),
    text('ya salgo', { name: 'Frase', font: 'Shrikhand', size: 7.4, color: '#b5392c', x: 0.6, y: 21.6, maxW: 30 }),
  ] as Layer[])) };
