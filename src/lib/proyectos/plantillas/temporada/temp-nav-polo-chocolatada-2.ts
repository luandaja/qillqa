import { cada, curva, hoja, lleva, ov, pincelada, pon, text, type Nodo } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { CASCO, CORTE } from '../_taller/_navidad-paneton';
// el jarro lleno con el panetón remojándose, en dos tintas: la miga y la loza son la tela del polo
const R = '#b3202a', M = '#4b2114', B = '#f4f2ec', X = -14, Y = -22;
const pan = (p: readonly Nodo[]) => curva(lleva(p, 18, -76, 4.5, 13)), borde = (a: number, b: number, w: number) => pincelada(cada(25, (i) => { const t = ((a + ((b - a) * i) / 24) * Math.PI) / 180; return [X + Math.cos(t) * 87, Y + Math.sin(t) * 29, w] as const; }));
const MIGA: Nodo[] = [[-8.6, 13, 1], [-9, 4], [-8.8, -11.4, 1], [-3, -12.4], [3.6, -11.1], [8.6, -7.4], [10.2, -3.4], [9.2, -0.9], [7.4, 0.6, 1], [7.2, 13, 1]];
const pasa = (u: number, v: number, g: number) => pan(lleva([[-1.7, 0], [-1, -1.1], [0.5, -1.2], [1.7, -0.5], [1.7, 0.5], [0.6, 1.2], [-1, 1]], u, v, 1, g)), dado = (u: number, v: number, g: number) => pan(lleva([[-1.4, -1.2, 1], [1.4, -1.4, 1], [1.5, 1.1, 1], [-1.2, 1.3, 1]], u, v, 1, g));
export default { order: 3, id: 'temp-nav-polo-chocolatada-2', name: 'Chocolatada en familia', style: 'Retro', occasion: 'Navidad', product: 'polo', tech: 'impreso', zone: 'frente', base: B,
  make: () => ({ layers: justas([
    pon('Asa', R, pincelada([[66, 14, 16], [94, 8, 17], [110, 28, 18], [102, 64, 18], [80, 86, 17], [52, 94, 16]])),
    pon('Borde del jarro', R, borde(-34, 242, 9)),
    pon('Panetón, corteza', M, pan([...CASCO.slice(0, 7), [12.6, 9, 1], [7.4, 11, 1], [-9.6, 8, 1]]) + pan(MIGA.map(([a, b, e]) => (e ? [a, Math.min(b, 10), 1] : [a, b]) as Nodo)), { holes: true }),
    pon('Pasas', M, [pasa(-5.2, -7.6, 20), pasa(5.4, -4, 40), pasa(2.2, 1.4, 70), pasa(-6, 4.6, 10)]), pon('Frutas', R, [dado(1, -8, -20), dado(-2.2, -2.6, 10), dado(-6.4, -1.4, 30), dado(-1.6, 5, 24), dado(5, 4, 5)]),
    pon('Chocolate', M, curva([[-92, -20], [-74, -36], [-50, -42], [-38, -46], [-26, -38], [-12, -32], [2, -38], [16, -27], [30, -33], [42, -22], [56, -28], [64, -19], [44, -6], [-14, 1], [-74, -6]])),
    pon('Jarro', R, curva([[-102, -8, 1], [-98, 46], [-90, 114, 1], [-74, 130], [-14, 138], [46, 130], [62, 114, 1], [70, 46], [74, -8, 1], [50, 14], [-14, 23], [-78, 14]])),
    pon('Vapor', M, [pincelada([[-76, -60, 1.4], [-88, -80, 8], [-66, -102, 10], [-82, -126, 7], [-72, -144, 1.4]]), pincelada([[-46, -62, 1.4], [-54, -76, 7], [-38, -92, 8], [-48, -110, 1.4]])]),
    text('Familia', { name: 'Familia', font: 'Shrikhand', size: 31, color: B, x: X, y: 50, maxW: 134 }), text('Jacobo', { name: 'Apellido', font: 'Shrikhand', size: 47, color: B, x: X, y: 92, maxW: 140 }),
  ]) }) };
