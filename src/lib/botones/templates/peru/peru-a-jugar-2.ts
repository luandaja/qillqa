import { azar, boton, cada, curva, lleva, linea, ov, pincelada, pon, text, type Nodo } from '../../../proyectos/plantillas/_taller/_b';
import { gotita, salpicon } from '../../../proyectos/plantillas/_taller/_verano-agua';
// balde volcado arriba, el chorro baja a sangre y la frase baja con él
const AG = '#1c7fd0', CL = '#6cc6ef', ES = '#ffffff', R = '#d8262c', RO = '#9c1420', RL = '#f2625c';
const B = (p: Nodo[]) => lleva(p, -9, -14.6, 1, 38);
let r = azar(14);

export default { order: 7, style: 'Ilustrado', occasion: 'Carnaval', id: 'peru-a-jugar-2', name: '¡A jugar!',
  make: (s: any) => (r = azar(14), boton(s, '#f6c62b', () => [
    pon('Talco', '#fffaf0', [salpicon(20, -20, 3.4, [[-170, 6, 1.6], [-130, 7.4, 2], [-92, 5.4, 1.6], [-50, 8, 2.2], [-10, 6, 1.6], [34, 7.6, 2], [80, 5.6, 1.5], [128, 7, 1.8]], 5), ...cada(26, () => { const a = r(-2.6, 0.9), d = r(7, 17); return ov(20 + Math.cos(a) * d * 0.9, -20 + Math.sin(a + 1.6) * d * 0.8, r(0.25, 0.8)); }), ...cada(12, () => ov(r(-28, -19), r(-6, 2), r(0.25, 0.6)))]),
    // el agua
    pon('Agua', AG, [curva([[-3, -17.4], [7, -16.8], [17, -11], [25, -3], [36, 3, 1], [36, 36, 1], [-36, 36, 1], [-36, 17, 1], [-28.6, 15.6], [-25.6, 8], [-25, -1], [-20.6, -5.4], [-15.4, -5.6]]), gotita(12, -20.4, 1.3, -60), gotita(26.4, -8.6, 1.2, -30), gotita(-27.4, 4.6, 1.1, 150), gotita(-24.6, -5.6, 0.8, 170)]),
    pon('Agua clara', CL, [pincelada([[-6, -12, 0.4], [4, -11.6, 2.6], [14, -5.6, 3.6], [22, 2.6, 3], [32, 8.4, 0.6]]), pincelada([[-26, 24.6, 0.4], [-16, 20.4, 3.4], [-5, 22, 4.2], [4, 25.6, 3.6], [16, 24.6, 3.6], [32, 18, 0.8]]), pincelada([[-14, 30, 0.4], [0, 29, 2.4], [14, 30, 0.6]])]),
    linea('Espuma', ES, 0.9, ['M-1 -15.2C8 -15 15.6 -10.4 21.6 -4', 'M24.4 -1.2C25.6 -0.2 26.6 0.6 28 1.2', 'M-23.4 0C-23.6 5 -24.4 9.6 -26.6 13.4']),
    // balde de plástico, boca hacia el chorro
    pon('Asa', '#f6f1e6', pincelada(B([[0.6, -10.4], [-5, -16.6], [-13, -17.4], [-17, -12.4]]).map(([x, y], i) => [x, y, [0.9, 1.1, 1.1, 0.9][i]] as [number, number, number]))),
    pon('Balde', R, curva(B([[1.4, -11.4, 1], [-21, -8.4, 1], [-22.8, -4], [-23.2, 0], [-22.8, 4], [-21, 8.4, 1], [1.4, 11.4, 1]]))),
    pon('Balde, sombra', RO, curva(B([[1.4, 11.4, 1], [-21, 8.4, 1], [-22.6, 4.6, 1], [-12, 5.4], [1.6, 6, 1]]))), pon('Balde, luz', RL, curva(B([[-1.6, -9, 1], [-18.6, -6.6, 1], [-18.8, -4.4, 1], [-1.6, -6, 1]]))),
    linea('Balde, nervios', RO, 0.7, [[-5, 10.4], [-15.4, 9]].map(([u, h]) => { const p = B([[u, -h], [u - 1.4, -h * 0.5], [u - 1.8, 0], [u - 1.4, h * 0.5], [u, h]]); return curva(p, true); })),
    pon('Boca', RL, curva(B([[0.4, -12.4], [3, -9], [4.2, 0], [3, 9], [0.4, 12.4], [-2, 9], [-2.8, 0], [-2, -9]]))), pon('Boca, hondo', RO, curva(B([[0.5, -10.8], [2.3, -8], [3.2, 0], [2.3, 8], [0.5, 10.8], [-1.2, 8], [-1.8, 0], [-1.2, -8]]))),
    pon('Agua en la boca', AG, curva(B([[0.8, -9.8], [6, -9], [10, -2], [9, 7], [3, 10.6], [0.6, 10], [0, 6], [1.6, 0], [0, -6]]))), pon('Agua en la boca, luz', CL, pincelada(B([[2, -7], [3.6, -2], [3.4, 4], [2, 8]]).map(([x, y], i) => [x, y, [0.3, 1.6, 1.6, 0.3][i]] as [number, number, number]))),
    text('¡a jugar!', { name: 'Frase', font: 'Titan One', size: 15, color: '#ffffff', x: -0.8, y: 10, rot: 12, maxW: 46 }),
  ])) };
