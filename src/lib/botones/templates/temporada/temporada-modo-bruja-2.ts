import { ligero } from '../../../proyectos/plantillas/lugares/_retablo';
import { azar, boton, cada, curva, lleva, pincelada, pon, text, type Layer, type Nodo } from '../../../proyectos/plantillas/_taller/_b';
// llegó y colgó el sombrero en la escoba: dos objetos, un fondo plano
let r = azar(44);
const G = 28, X = 3, Y = -5, va = (p: Nodo[]) => curva(lleva(p, X, Y, 1, G));
const gira = (p: [number, number, number][]) => pincelada(p.map(([x, y, w]) => { const [[a, b]] = lleva([[x, y]], X, Y, 1, G); return [a, b, w] as const; }));
// el eje de la escoba baja desde el sombrero; la paja se abre y sale del botón
const paja = (k: number, w0: number, w1: number, l0: number, l1: number, g: number) => cada(k, () => { const t = r(-1, 1), v0 = t * w0, v1 = t * w1, u = r(l0, l1); return ligero(gira([[v0, 15.6, g * 0.8], [(v0 + v1) / 2 * 1.14, (15.6 + u) / 2, g], [v1, u, 0.14]])); });
const MAZO: Nodo[] = [[-3, 15, 1], [-6, 20], [-8.6, 27], [-9.8, 35], [-10.4, 46, 1], [10.4, 46, 1], [9.6, 35], [8.4, 27], [5.8, 20], [3, 15, 1]];
export default { order: 7, id: 'temporada-modo-bruja-2', name: 'Modo bruja', style: 'Fiesta', occasion: 'Halloween',
  make: (s: any) => (r = azar(44), boton(s, '#7446ab', () => [
    pon('Palo', '#c98a45', va([[-1.7, -4, 1], [1.7, -4, 1], [1.5, 6], [1.8, 16, 1], [-1.8, 16, 1], [-1.5, 6]])), pon('Palo, sombra', '#8a5424', va([[0.5, -4, 1], [1.7, -4, 1], [1.5, 6], [1.8, 16, 1], [0.7, 16, 1], [0.4, 6]])),
    pon('Mazo de paja', '#cf8a1f', va(MAZO)), pon('Paja en sombra', '#8f5512', paja(16, 2.5, 8.6, 27, 44, 0.8)), pon('Paja', '#f0b93a', paja(24, 2.6, 9, 32, 46, 0.95)), pon('Paja con luz', '#ffe08a', paja(11, 2.3, 8, 28, 44, 0.65)),
    pon('Amarre de pita', '#fff0cc', [[16, 3.4], [18.2, 4.4], [20.4, 5.5]].map(([y, h]) => gira([[-h, y - 0.4, 1], [0, y + 0.4, 1.2], [h, y - 0.4, 1]]))),
    // sombrero: ala ancha vista un poco desde abajo, copa con un quiebre y la punta vencida
    pon('Sombrero, revés del ala', '#3a2159', va([[-18.4, -1], [-9, 2.6], [0, 3.8], [9, 2.8], [18.4, -0.6], [9, -4], [-9, -4]])),
    pon('Sombrero', '#170d22', va([[-18.8, -0.8, 1], [-12.6, -3.6], [-7.8, -5.8, 1], [-6.2, -11], [-4.4, -15.6], [-2.4, -19.4], [1, -21.6], [5.6, -21.4, 1], [3.4, -18.8], [3.6, -16, 1], [5.4, -11], [7.6, -5.6, 1], [12.8, -3.4], [18.8, -0.6, 1], [9, 0.8], [0, 1.3], [-9, 0.7]])),
    pon('Cinta', '#f0b93a', va([[-7.5, -6.6, 1], [0, -4.8], [7.2, -6.4, 1], [6.4, -9, 1], [0, -7.6], [-6.8, -9.2, 1]])),
    text('modo', { name: 'Línea 1', font: 'DM Serif Display', size: 7.9, color: '#fff0cc', x: 11.5, y: 9.6, maxW: 20.4 }), text('bruja', { name: 'Línea 2', font: 'DM Serif Display', size: 7.9, color: '#fff0cc', x: 10.9, y: 16, maxW: 19.4 }),
  ] as Layer[])) };
