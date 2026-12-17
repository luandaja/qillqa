import { boton, cada, lleva, text, type Layer, type Nodo, type Pt } from '../_taller/_b';
import { cordoncillo, hebras, puntos } from '../lugares/_bordado';
import { contorno } from '../lugares/_dibujo';
import { bordado, parche } from '../_taller/_cumple-hilo';
// móvil de vara de eucalipto y cuatro figuras bordadas en lana, cada una a su altura
const C = { crema: '#fbefd9', guinda: '#8c1f3d', cafe: ['#6d3519', '#b3622e', '#cf854a'], verde: ['#33604c', '#5f9a7c', '#93c0a3'], rosa: ['#9c1f55', '#e0487f', '#f58aae'], oro: ['#b06e12', '#f0ae2e', '#fbd06a'], azul: ['#17386e', '#2f66b3', '#6a9bd8'], turq: ['#0f5a5c', '#1f948f', '#63c2b4'] } as const;
const L = { x: -17.4, y: 3.4 }, P = { x: -4, y: -4.4 }, S = { x: 8.2, y: 8 }, M = { x: 20.6, y: -2.6 };
const ll = (p: Nodo[], k = 1.12) => lleva(p, L.x, L.y, k), pi = (p: Nodo[], k = 0.92) => lleva(p, P.x, P.y, k, -8), mz = (p: Nodo[], k = 1) => lleva(p, M.x, M.y, k, 0);
const LLAMA: Nodo[] = [[-4.6, -1.2], [-3.4, -2.4], [0.6, -2.2], [1.7, -4.6], [1.6, -7.2], [1.9, -10, 1], [2.9, -8.4], [3.6, -10, 1], [4, -8], [5.6, -7], [5.3, -5.8], [3.7, -5.6], [3.6, -3], [3.5, 0], [3.2, 4.8, 1], [1.8, 4.8, 1], [1.5, 1.4], [-1.9, 1.4], [-2.4, 4.8, 1], [-3.9, 4.8, 1], [-4.2, 1.4]];
const hojaE = (x: number, y: number, g: number, l: number) => parche(lleva([[0, 0, 1], [l * 0.3, -1.15], [l * 0.7, -0.75], [l, 0.5, 1], [l * 0.62, 0.95], [l * 0.28, 0.85]], x, y, 1, g), g + 90);
const rombo = (a: number, r0: number, r1: number, w: number): Nodo[] => { const c = Math.cos(a), s = Math.sin(a), m = (r0 + r1) / 2; return [[S.x + c * r0, S.y + s * r0, 1], [S.x + c * m - s * w, S.y + s * m + c * w, 1], [S.x + c * r1, S.y + s * r1, 1], [S.x + c * m + s * w, S.y + s * m - c * w, 1]]; };
const hilo = (x: number, y0: number, y1: number): Pt[] => contorno([[x - 0.1, y0], [x + 0.35, (y0 * 2 + y1) / 3], [x - 0.3, (y0 + y1 * 2) / 3], [x, y1]], true, 5), vara = (x: number) => -16.6 + 0.6 * Math.sin(x * 0.12);
export default { order: 40, id: 'fiesta-vec-movil-2', name: 'Móvil de lana', style: 'Artesanía', occasion: 'Baby shower',
  make: (s: any) => boton(s, C.crema, () => [
    ...hebras('Lana de la que cuelga', C.guinda, 0.5, [[[-15, vara(-15)], [0.4, -33]], [[15, vara(15)], [-0.4, -33]]]),
    ...hebras('Hilos de las figuras', C.guinda, 0.46, [hilo(L.x + 2, vara(L.x), L.y - 8.6), hilo(P.x - 0.9, vara(P.x), P.y - 2.6), hilo(S.x, vara(S.x), S.y - 7), hilo(M.x, vara(M.x), M.y - 5.4)]),
    ...bordado('Vara de eucalipto', [parche([[-27, -16.6], [-14, -18], [0, -17.4], [14, -16.8], [27, -17.2], [27, -15.8], [14, -15.4], [0, -16], [-14, -16.6], [-27, -15.2]], 4)], C.cafe, 0.4, 3.4),
    ...bordado('Hojas de eucalipto', [hojaE(-23.4, -17.4, -38, 7), hojaE(-18.4, -17.6, -128, 6.4), hojaE(-10.6, -17.8, -52, 7.4), hojaE(10.4, -17, -126, 7.4), hojaE(18.4, -16.8, -50, 6.6), hojaE(23.6, -16.4, -142, 6.6), hojaE(-24.4, -15.4, 60, 5.4), hojaE(25.6, -15.6, 118, 5.4)], C.verde, 0.42),
    // llamita
    ...bordado('Llamita', [parche(ll(LLAMA), 78)], C.cafe), ...bordado('Manta de la llamita', [parche(ll([[-3.2, -2.7, 1], [0.4, -2.6, 1], [0.8, 0.8, 1], [-3.4, 0.8, 1]]), 0)], C.rosa, 0.42, 2), ...hebras('Manta, rayas', '#fbd06a', 0.45, [ll([[-3.3, -0.4], [0.6, -0.4]]).map(([x, y]): Pt => [x, y]), ll([[-3.2, -1.6], [0.5, -1.6]]).map(([x, y]): Pt => [x, y])]), ...puntos('Ojo de la llamita', '#2b1410', 0.75, [[L.x + 3.9, L.y - 7.6]]),
    // picaflor
    ...bordado('Picaflor, cola y cuerpo', [parche(pi([[5.4, -2.6], [4, -4.4], [1.8, -4], [0, -1.8], [-2.4, 1.4], [-5, 4.2], [-8.4, 7.2, 1], [-6.2, 7.2, 1], [-6, 9, 1], [-2.6, 5.6], [0.8, 3.2], [3.4, 0.8], [5, -1.2]]), 128)], C.turq), ...bordado('Picaflor, ala', [parche(pi([[2, -2], [-0.6, -5], [-2, -9.8, 1], [-5.8, -8.8], [-6.2, -5], [-3.6, -1.4], [-0.2, 0.4]]), 62)], C.azul), ...bordado('Picaflor, garganta', [parche(pi([[5, -1.8], [3.2, -2], [1.8, -0.2], [2.6, 1.3], [4.4, -0.2]]), 40)], C.rosa, 0.42, 2),
    ...hebras('Picaflor, pico', '#2b1410', 0.5, [pi([[5.2, -2.8], [8, -3.5], [11, -3.6]]).map(([x, y]): Pt => [x, y])]), ...puntos('Picaflor, ojo', '#2b1410', 0.7, [pi([[3.9, -3]]).map(([x, y]): Pt => [x, y])[0]]),
    // ch'aska de ocho puntas
    ...bordado('Ch’aska', cada(4, (i) => parche(rombo(i * Math.PI / 2 - Math.PI / 2, 0.2, 7.6, 1.9), i * 90)), C.oro, 0.44, 2), ...bordado('Ch’aska, diagonales', cada(4, (i) => parche(rombo(i * Math.PI / 2 - Math.PI / 4, 1, 6.4, 1.5), i * 90 + 45)), C.rosa, 0.44, 2),
    // maíz
    ...bordado('Choclo', [parche(mz([[0, -5.8], [2.6, -3.4], [3.2, 1], [2.4, 5], [0, 7.2], [-2.4, 5], [-3.2, 1], [-2.6, -3.4]]), 0)], [C.oro[0], C.oro[0]], 0.5, 2), ...[-2, -0.7, 0.7, 2].flatMap((x, i) => puntos(`Granos ${i + 1}`, i % 2 ? C.oro[2] : C.oro[1], 1.35, cada(7, (j): Pt => [M.x + x * (1 - Math.abs(j - 2.6) * 0.05), M.y - 3.6 + j * 1.38 + (i % 2 ? 0.55 : 0)]).filter(([, y]) => y < M.y + 5.4 || i === 1 || i === 2))),
    ...bordado('Panca', [parche(mz([[-0.6, 9, 1], [-3.4, 6.4], [-4.8, 1.4], [-4.4, -2.4, 1], [-2.8, 2], [-0.8, 5.6]]), 74), parche(mz([[0.6, 9, 1], [3.4, 6.4], [4.8, 1.4], [4.4, -2.4, 1], [2.8, 2], [0.8, 5.6]]), 106)], C.verde, 0.42),
    text('dulce espera', { name: 'Frase', font: 'Pacifico', size: 6.2, color: C.guinda, y: 21.4, maxW: 33 }),
  ] as Layer[]) };
