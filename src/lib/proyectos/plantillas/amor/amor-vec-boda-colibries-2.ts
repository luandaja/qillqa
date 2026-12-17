import { boton, curva, gota, hoja, ov, pincelada, text, type Nodo, type Pt } from '../_taller/_b';
import { talla } from '../lugares/_retablo';
import { pon } from '../_taller/_verano-ligero';
// Dos picaflores de cola larga (Lesbia) en la misma flor de qantu, pintados como puerta de retablo: cada pluma, una pincelada
// oscura y encima su pelo claro. Abajo, entre las colas, las iniciales.
const C = { osc: '#0b4f5e', tur: '#15908f', cla: '#7fd3c6', ros: '#e23d74', ro2: '#a81a50', rcl: '#ffb9cc', cre: '#fbf1dc' };
type B = [number, number, number];
const lados = [1, -1] as const, e = (s: number, p: Nodo[]) => curva(p.map(([x, y, k]): Nodo => k ? [x * s, y, 1] : [x * s, y])), pin = (s: number, p: B[]) => pincelada(p.map(([x, y, w]): B => [x * s, y, w])), go = (s: number, a: Pt, b: Pt, w: number, c = 0) => gota([a[0] * s, a[1]], [b[0] * s, b[1]], w, c * s);
const PLUMAS: [Pt, Pt][] = [[[-26.8, -6.4], [-17.6, 2.4]], [[-27, -11.4], [-17, 1.4]], [[-25, -15.8], [-16.4, 0.6]], [[-21.8, -18.4], [-15.6, 0.2]], [[-18, -18], [-14.8, 0.2]], [[-14.8, -14.8], [-14, 0.6]]];
const COLA: B[][] = [[[-20.2, 9.4, 2.2], [-22.6, 15, 2.1], [-21.6, 19.6, 2.4], [-18, 23.4, 3], [-14.6, 25.2, 0.4]], [[-19, 10, 2], [-19.6, 15, 1.8], [-18, 18.6, 2.1], [-15.8, 20.2, 2.4], [-13.8, 19.8, 0.4]]];
const mas = (p: B[], k: number): B[] => p.slice(0, -1).map(([x, y, w]): B => [x, y, w * k]);
export default { order: 41, id: 'amor-vec-boda-colibries-2', name: 'Boda de picaflores', style: 'Ilustrado', occasion: 'Boda',
  make: (s: any) => boton(s, C.cre, () => [...talla([
    // rama de arriba, con dos botones de flor
    pon('Rama', C.osc, [pincelada([[-36, -17.6, 0.9], [-20, -24.6, 1.1], [-9, -26.4, 1.2], [0, -25.8, 1.2], [9, -26.4, 1.2], [20, -24.6, 1.1], [36, -17.6, 0.9]]), ...lados.flatMap((z) => [pin(z, [[-8.6, -26.2, 0.8], [-8.4, -24, 0.7], [-8.8, -22.4, 0.7]]), go(z, [-15.6, -30.4], [-12, -25.8], 2.8, 0.3), go(z, [-6, -31.4], [-4.4, -26.2], 2.6, 0.2), go(z, [-22.6, -28.6], [-18.6, -25], 2.6, 0.3)])]),
    pon('Botones de flor', C.ro2, lados.flatMap((z) => [e(z, [[-8.8, -23.4, 1], [-10.2, -20.6], [-9.9, -16.4], [-8.8, -14.4, 1], [-7.6, -16.4], [-7.4, -20.6]])])), pon('Botones de flor, luz', C.ros, lados.map((z) => e(z, [[-8.8, -22.4, 1], [-9.5, -19.6], [-9.1, -16.4], [-8.5, -19.4]]))),
    // qantu
    pon('Qantu', C.ro2, [curva([[-1.7, -25.4, 1], [-2.2, -20], [-2.8, -14.6], [-4.4, -11.2], [-7.6, -9.4, 1], [-5, -8.4], [-4.6, -6, 1], [-2.6, -7.6], [0, -4.8, 1], [2.6, -7.6], [4.6, -6, 1], [5, -8.4], [7.6, -9.4, 1], [4.4, -11.2], [2.8, -14.6], [2.2, -20], [1.7, -25.4, 1]])]),
    pon('Qantu, color', C.ros, [pincelada([[0, -24.4, 1.4], [0, -18, 2.8], [0, -12.6, 3.4], [0, -6.4, 0.3]]), ...lados.flatMap((z) => [pin(z, [[-1.2, -22, 0.4], [-1.9, -15.4, 1], [-3.4, -11.2, 1.3], [-6.4, -9.5, 0.2]]), pin(z, [[-1.6, -13, 0.4], [-2.8, -10, 1.2], [-4.2, -7, 0.2]])])]),
    pon('Qantu, pelos de luz', C.rcl, [pincelada([[-0.5, -23.4, 0.2], [-0.7, -18, 0.7], [-0.5, -13, 0.2]]), pincelada([[0.6, -20, 0.15], [0.8, -15, 0.5], [0.6, -11, 0.15]]), ...lados.map((z) => pin(z, [[-2.4, -13.4, 0.15], [-3.4, -11, 0.5], [-5.4, -9.8, 0.15]]))]), pon('Cáliz', C.osc, curva([[-2.4, -22.6, 1], [-1.6, -25.4], [0, -26.4], [1.6, -25.4], [2.4, -22.6, 1], [1.1, -23.8], [0, -22, 1], [-1.1, -23.8]])),
    // picos cruzados dentro de la flor
    pon('Picos', C.osc, [pin(1, [[-9.4, 0, 1.2], [-4.4, -4.4, 0.8], [2.2, -9.2, 0.2]]), pin(-1, [[-9.4, 0, 1.2], [-4.4, -4.4, 0.8], [2.2, -9.2, 0.2]])]),
    // plumas del ala
    pon('Alas, plumas', C.osc, lados.flatMap((z) => PLUMAS.map(([a, b]) => go(z, b, a, 3.6, -0.6)))), pon('Alas, color', C.tur, lados.flatMap((z) => PLUMAS.map(([a, b]) => go(z, [b[0] + (a[0] - b[0]) * 0.2, b[1] + (a[1] - b[1]) * 0.2], [b[0] + (a[0] - b[0]) * 0.93, b[1] + (a[1] - b[1]) * 0.93], 2, -0.5)))),
    pon('Alas, pelos', C.cla, lados.flatMap((z) => PLUMAS.map(([a, b]) => go(z, [b[0] + (a[0] - b[0]) * 0.94, b[1] + (a[1] - b[1]) * 0.94], [b[0] + (a[0] - b[0]) * 0.62, b[1] + (a[1] - b[1]) * 0.62], 0.8, 0.3)))),
    // cola
    pon('Colas', C.osc, lados.flatMap((z) => COLA.map((p) => pin(z, p)))), pon('Colas, color', C.tur, lados.flatMap((z) => COLA.map((p) => pin(z, mas(p, 0.55))))), pon('Colas, pelos', C.cla, lados.flatMap((z) => [pin(z, [[-21.8, 19.8, 0.15], [-19, 22.7, 0.8], [-16.2, 24.4, 0.15]]), pin(z, [[-17.8, 18.2, 0.15], [-16.4, 19.5, 0.7], [-14.6, 19.9, 0.15]])])),
    // cuerpo
    pon('Cuerpos', C.osc, lados.map((z) => e(z, [[-8.6, 0.6], [-9.2, -2], [-11.8, -3], [-14.2, -1.8], [-16.4, 1.6], [-19.8, 6], [-21.2, 11.4, 1], [-18, 11], [-13.6, 9.6], [-10.4, 6], [-9, 3]]))),
    pon('Cuerpos, lomo', C.tur, lados.map((z) => e(z, [[-10.4, -1.8], [-12, -2.4], [-13.8, -1.4], [-16, 2.2], [-19.2, 6.6], [-20, 10], [-16.6, 7.4], [-13.4, 3], [-11.4, 0.2]]))), pon('Cuerpos, pelos', C.cla, lados.flatMap((z) => [pin(z, [[-13, -1.4, 0.15], [-15, 1.8, 0.7], [-17, 4.6, 0.15]]), pin(z, [[-15.2, 4, 0.15], [-17, 6.4, 0.6], [-18.6, 8.6, 0.15]]), pin(z, [[-11, -1.8, 0.1], [-12, -1.9, 0.5], [-12.9, -1, 0.1]])])),
    pon('Gorguera', C.ros, lados.map((z) => e(z, [[-8.9, 0.9, 1], [-10.6, 1.4], [-12.4, 4], [-13.2, 7.2, 1], [-10.8, 6], [-9.2, 3.4]]))), pon('Gorguera, luz', C.rcl, lados.flatMap((z) => [pin(z, [[-9.6, 1.8, 0.15], [-10.6, 3.4, 0.6], [-11.8, 5.4, 0.15]])])),
    pon('Ojos', C.cre, lados.map((z) => ov(-11 * z, -0.5, 0.85))), pon('Ojos, pupila', '#0a2a33', lados.map((z) => ov(-10.9 * z, -0.5, 0.55))),
  ], 0.93, 0.3),
    // iniciales: tres textos que se cambian; si la letra es ancha (M, W) se ajusta a su sitio
    text('E', { name: 'Inicial 1', font: 'DM Serif Display', size: 14.8, color: C.osc, x: -7.2, y: 16.8, maxW: 10.6 }), text('&', { name: 'Unión', font: 'DM Serif Display', size: 8.6, color: C.ros, x: 0.3, y: 18.2, maxW: 7 }), text('Y', { name: 'Inicial 2', font: 'DM Serif Display', size: 14.8, color: C.osc, x: 7.4, y: 16.8, maxW: 10.6 }),
  ]) };
