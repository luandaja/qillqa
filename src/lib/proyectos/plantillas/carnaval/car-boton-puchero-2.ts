import { arco, azar, boton, curva, hoja, linea, lleva, ov, pincelada, type Layer, type Nodo } from '../_taller/_b';
import { pon } from '../_taller/_verano-ligero';
// el puchero de carnaval en su olla, visto desde arriba: col entera, durazno, camote, papa y carne con su hueso
const C = { barro: '#b5532b', barro2: '#8a3a1c', barro3: '#d77a49', caldo: '#e2a23f', caldo2: '#f0c068', col: '#7fb04a', col2: '#a9cc7a', col3: '#3e7a34', nervio: '#e6efc0', dur: '#f29a3e', dur2: '#e2603a', dur3: '#f0c068', cam: '#e8782c', cam2: '#8c2f52', cam3: '#f79a55', carne: '#8a3a1c', carne2: '#b46a4a', grasa: '#f0d9b8', hueso: '#fff6e0', papa: '#f3dc9a', papa2: '#d9b765' };
const COLX = -8.6, COLY = -7.4;
// cada hoja nace en el tronco y se abre hacia afuera: limbo rizado, nervio y tres pares de venas
const penca = (a: number, L: number, w: number, k: number) => { const t = (a * Math.PI) / 180, c = Math.cos(t), z = Math.sin(t), q = azar(k), p = (u: number, v: number): [number, number] => [COLX + c * u - z * v, COLY + z * u + c * v];
  const lado = (m: number): Nodo[] => [[0.2, 0.5], [0.4, 0.86], [0.55, 0.8], [0.68, 1], [0.8, 0.82], [0.92, 0.72]].map(([u, v]): Nodo => p(L * u * q(0.97, 1.03), m * w * v * q(0.95, 1.05)));
  return { limbo: curva([[...p(0, 0), 1], ...lado(-1), p(L * 0.95, -w * 0.3), p(L * 1.04, 0), p(L * 0.95, w * 0.32), ...lado(1).reverse()]), nervio: [pincelada([[...p(1, 0), w * 0.24], [...p(L * 0.5, 0.2), w * 0.15], [...p(L * 0.9, 0), 0.2]]), ...(L > 14.5 ? [0.62, 0.76] : [0.46, 0.68]).flatMap((f) => [1, -1].map((m) => pincelada([[...p(L * f, 0), w * 0.08], [...p(L * (f + 0.12), m * w * 0.34 * (1.3 - f * 0.5)), w * 0.06], [...p(L * (f + 0.2), m * w * 0.62 * (1.25 - f * 0.5)), 0.12]])))] }; };
const AFUERA = [penca(-160, 17.4, 8.6, 3), penca(-88, 16.4, 8.8, 5), penca(-20, 15.4, 8.4, 7), penca(52, 15.8, 8.4, 9), penca(124, 17, 8.8, 11)], ADENTRO = [penca(-124, 13.4, 7.6, 13), penca(-52, 12.6, 7.4, 15), penca(16, 12, 7, 17), penca(88, 12.8, 7.4, 19), penca(164, 13.2, 7.4, 21)];
const camote = (cual: string, x: number, y: number, k: number, g: number): Layer[] => { const b: Nodo[] = [[-5, 0.4], [-4, -2.8], [-0.6, -4], [3.4, -3], [5, 0], [3.8, 3], [0.2, 4], [-3.6, 3.2]]; return [pon(`Camote ${cual}, sombra`, '#b87425', curva(lleva(b, x + 0.6, y + 1, k * 1.05, g))), pon(`Camote ${cual}, cáscara`, C.cam2, curva(lleva(b, x, y, k * 1.04, g))), pon(`Camote ${cual}`, C.cam, curva(lleva(b, x, y, k * 0.9, g))), pon(`Camote ${cual}, luz`, C.cam3, curva(lleva(b, x - 0.3, y - 0.3, k * 0.58, g)))]; };
const borde = (a: number, b: number) => ov(0, -6, b) + ov(0, -6, a);
export default { order: 6, id: 'car-boton-puchero-2', name: 'Puchero', style: 'Ilustrado', occasion: 'Carnaval',
  make: (s: any) => boton(s, '#5a2413', () => [
    pon('Olla, hondo', C.barro2, ov(0, -6, 28)), pon('Caldo', C.caldo, ov(0.4, -4.6, 27)),
    // carne con su hueso
    pon('Carne, sombra', '#b87425', curva([[-21, 8], [-12, 5], [-2, 7.6], [4, 13.6], [3, 22], [-6, 25.4], [-16, 22], [-22, 15]])),
    pon('Carne', C.carne, curva([[-21.4, 6.6], [-12, 3.4], [-2, 6], [3.6, 12.4], [2.4, 20.6], [-6, 24], [-16, 20.6], [-22.4, 13.6]])),
    pon('Carne, fibra', C.carne2, [[-17, 8.6, -6, 8, 0, 13], [-19, 12.4, -13, 17.6, -6, 20.6], [-14, 11, -5, 11.6, -1.6, 17]].map(([a, b, c, d, e, f]) => pincelada([[a, b, 0.4], [c, d, 1.5], [e, f, 0.3]]))),
    pon('Carne, grasa', C.grasa, curva([[-21.6, 8.6], [-12, 4.6], [-2.6, 6.8], [-2.4, 8.2], [-12, 6.4], [-20.4, 10.6]])),
    pon('Hueso', C.hueso, curva([[-13.6, 13.6], [-11, 10.8], [-7.4, 11.4], [-5.8, 14.4], [-7.6, 17.4], [-11.4, 17.6]])), pon('Hueso, tuétano', '#d99a72', curva([[-11.6, 14], [-10, 12.6], [-8, 13.2], [-7.6, 15], [-9.2, 16.2], [-11.2, 15.8]])),
    ...camote('uno', 6.4, 16.2, 1.02, -10), ...camote('dos', 14.4, 10.6, 0.98, 30),
    // papa
    pon('Papa, sombra', '#b87425', curva([[15.4, -0.2], [20, -2.4], [25, -0.6], [25.6, 4.4], [21, 7.6], [16, 5.6]])), pon('Papa', C.papa, curva([[14.8, -1.2], [19.6, -3.6], [24.6, -1.6], [25, 3.4], [20.4, 6.4], [15.4, 4.4]])), pon('Papa, sombra de abajo', C.papa2, curva([[15.4, 4.4], [20.4, 6.4], [25, 3.4], [24.8, 1.4], [20.4, 4], [15.6, 2.6]])),
    // col entera
    pon('Col, sombra', '#b87425', AFUERA.map((h) => h.limbo), { x: 0.9, y: 1.5 }), pon('Col, hojas de afuera', C.col3, AFUERA.map((h) => h.limbo)), pon('Col, venas de afuera', '#a9cc7a', AFUERA.flatMap((h) => h.nervio)),
    pon('Col, hojas de adentro', C.col, ADENTRO.map((h) => h.limbo)), pon('Col, venas de adentro', '#d9ebad', ADENTRO.flatMap((h) => h.nervio)),
    pon('Col, cogollo, sombra', C.col3, ov(COLX + 0.5, COLY + 0.8, 6.3, 6)), pon('Col, cogollo', C.col2, ov(COLX, COLY, 6.2, 5.9)),
    pon('Col, cogollo, luz', C.nervio, curva([[COLX - 5.2, COLY - 0.4], [COLX - 3.4, COLY - 4.2], [COLX + 0.8, COLY - 5], [COLX + 2.6, COLY - 2.4], [COLX + 0.4, COLY + 1.4], [COLX - 3, COLY + 2.4]])),
    linea('Col, cogollo, pliegues', C.col, 0.5, [`M${COLX + 2.6} ${COLY - 2.4}C${COLX + 3.4} ${COLY + 1.6} ${COLX + 0.6} ${COLY + 4.4} ${COLX - 3} ${COLY + 4.2}`, `M${COLX - 3.2} ${COLY - 3.2}C${COLX - 1.6} ${COLY - 1.6} ${COLX - 1.4} ${COLY + 0.4} ${COLX - 2.4} ${COLY + 2}`, `M${COLX - 0.4} ${COLY - 4.6}C${COLX + 0.4} ${COLY - 2.6} ${COLX + 0.2} ${COLY - 0.6} ${COLX - 0.8} ${COLY + 1}`]),
    // durazno
    pon('Durazno, sombra', '#b87425', ov(12.2, -10, 7.8, 7.6)), pon('Durazno', C.dur, curva([[3.6, -11.6], [6.6, -17.6], [12, -18.2], [17.6, -16.4], [19, -10.6], [16.4, -5], [11, -3.6], [5.6, -5.8]])),
    pon('Durazno, mejilla', C.dur2, curva([[12.4, -18], [17.6, -16.4], [19, -10.6], [16.4, -5], [11.6, -3.6], [14.6, -8], [15, -13.4]])), pon('Durazno, luz', C.dur3, curva([[5.4, -11], [7.6, -15.4], [10.4, -16], [8.6, -13], [7.2, -9.4]])),
    linea('Durazno, surco', '#b8432a', 0.6, 'M12 -18C14.6 -13.4 14.2 -8 11 -3.8'),
    pon('Grasita del caldo', C.caldo2, [[7.4, 9.4, 1], [10, 6.2, 0.7], [11.6, 3, 1], [5, 12, 0.6], [24.6, 10.4, 0.8], [-3, 26.4, 0.9], [22, -8.6, 0.8]].map(([x, y, k]) => ov(x, y, k, k * 0.9))),
    pon('Hierbabuena', '#3e7a34', [hoja([6, 3.4], [11.6, 6.4], 2.2, 0.3), hoja([6.4, 3.2], [8.4, -1.6], 1.9, -0.3), hoja([6, 3.6], [2.6, 7.4], 1.8, 0.2)]),
    // vapor
    pon('Vapor', '#fff6e0', [pincelada([[4, 13, 0.2], [0, 6, 2.4], [5, -1.6, 3.2], [1, -10, 2.4], [4, -17, 0.2]]), pincelada([[21, 9, 0.2], [17.6, 3, 2], [21.6, -4, 2.6], [18.4, -11, 1.8], [20.4, -16, 0.2]])], { opacity: 0.42 }),
    // el borde de barro, delante: ahí va escrito
    pon('Olla, labio', C.barro, borde(26.4, 60), { holes: true }), pon('Olla, labio, luz', C.barro3, borde(26.4, 27.2), { holes: true }),
    arco('puchero', 24.3, 'abajo', { name: 'Plato', font: 'Fraunces Variable', weight: 900, size: 6.8, color: '#fbeccb', spacing: 0.7, maxW: 40 }),
  ]) };
