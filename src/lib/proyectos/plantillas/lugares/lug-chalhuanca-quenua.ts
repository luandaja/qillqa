// Chalhuanca, flora: la queñua (Polylepis), el árbol de altura de Aymaraes. Tronco torcido y rojizo, con la corteza que se pela en láminas
// claras, y hojas de tres hojuelas: aquí cada hoja son tres yemas de dedo.
import { bg, type Template } from '../../../botones/templates/kit';
import { PARED, pared, TAKU, type Dedada } from './_taku';
import { azar, type Nodo } from './_dibujo';
import { pie } from './_pie';

const { granate, rojo, naranja, blanco, verde, musgo } = TAKU;

export default { order: 2, id: 'lug-chalhuanca-quenua', name: 'Chalhuanca, la queñua', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const p = pared(PARED.ocre, 41), r = azar(6);
    p.fondo([[-14, 4, 14, 9, 1], [17, -4, 13, 10, 1]], [[18, -29, 18, 2], [21, -29, 26, 1.4]], [[[-30, 14.2], [-14, 13.4], [4, 14.4], [30, 13.2]]]);
    const T: Nodo[] = [[-5.4, 13, 1], [-2.6, 10.4], [-3.6, 6.4], [-1.4, 2.6], [-4.4, -1], [-9.4, -4], [-13.4, -8.4], [-12.4, -9.4], [-8.4, -6.4], [-3.4, -4], [-1.6, -8], [-2.4, -13.6], [-0.8, -13.8], [0.8, -8.4], [0.4, -3.4], [2.4, -1.4], [7, -4], [11, -8.8], [12.6, -8.2], [9.4, -2.6], [4.4, 1.4], [2.2, 5.2], [3.4, 9.6], [6.8, 13, 1], [2.2, 11.6], [0.2, 13.2], [-2, 11.8]];
    p.mancha('Tronco', rojo, [T], 0.14);
    p.dedadas('Corteza', granate, [[[[0.6, 11.6], [0.6, 6.4], [2, 2], [5.6, -0.8], [9.6, -5.4]], 1, 0.6], [[[-1.6, 10.6], [-1.8, 6.4], [0, 2], [-1, -3], [-0.4, -9]], 0.8, 0.6]]);
    p.dedadas('Láminas sueltas', naranja, [[[[-3.4, 9], [-3.8, 6.6], [-2.4, 3.8]], 1, 0.9], [[[-3.4, -0.4], [-6.6, -3], [-9.8, -5]], 0.9, 0.9], [[[3.4, 8.4], [2.8, 6], [3.8, 3]], 0.8, 0.9]]).dedadas('Láminas claras', blanco, [[[[-0.4, 9], [-0.6, 6.4], [0.6, 4]], 0.55, 0.7], [[[4, 0.4], [6.6, -1.8]], 0.55, 0.7], [[[0, -3.6], [-0.6, -7.2]], 0.5, 0.7]]);
    // ramas finas y hojas de tres hojuelas
    p.dedadas('Ramas', rojo, [[[[-11, -6.4], [-14.4, -5], [-17.4, -3.4]], 1, 0.5], [[[9.8, -4], [13.4, -3.6], [17, -2.6]], 1, 0.5], [[[-12.6, -8.8], [-15, -11]], 0.9, 0.5], [[[11.8, -8.6], [14.4, -11]], 0.9, 0.5], [[[-1.4, -11], [-5, -14.4]], 0.8, 0.5], [[[-0.6, -11], [3.4, -15]], 0.8, 0.5]]);
    const hojas: Dedada[][] = [[], []], hoja = (x: number, y: number, g: number, s: number, k: number) => { for (const d of [-1, 0, 1]) { const a = g + d, l = s * (d ? 1 : 1.2), u = Math.cos(a), v = Math.sin(a); hojas[k].push([[[x + u * 0.55, y + v * 0.55], [x + u * l, y + v * l]], s * 0.46, 0.3]); } };
    const centros: [number, number, number, number][] = [[-12.8, -11.8, 6.8, 4.3], [-0.6, -16.2, 7.4, 4], [13.6, -12, 7, 4.4], [-16.6, -4, 4.4, 2.8], [16.6, -3.4, 4.4, 2.8]];
    for (const [x, y, rx, ry] of centros) { const anillos: [number, number][] = rx > 6 ? [[10, 0.86], [5, 0.42]] : [[6, 0.8], [2, 0.25]]; anillos.forEach(([k, q], j) => { for (let i = 0; i < k; i++) { const a = (i / k) * 6.2832 + r(-0.15, 0.15) + j * 0.4; hoja(x + Math.cos(a) * rx * q, y + Math.sin(a) * ry * q, Math.atan2(Math.sin(a) * ry, Math.cos(a) * rx), r(1.9, 2.3), (i + j) % 2); } }); }
    p.dedadas('Hojas en sombra', musgo, hojas[0], 0.05).dedadas('Hojas', verde, hojas[1], 0.05);
    p.nombre(15.9, granate);
    return { bg: bg({ a: p.piedra }), layers: [...p.capas(), ...pie('Queñua', granate, { corre: 1.5 })] };
  } } satisfies Template;
