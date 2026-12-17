import { arco, azar, boton, cada, caja, curva, lleva, ov, pon, linea, type Layer, type Nodo } from '../_taller/_b';
import { anillo, gajo, tela, varillas } from '../_taller/_navidad-sombrilla';
// el 25 desde arriba: Papá Noel boca abajo, remangado, bajo la sombrilla
const X = 0, Y = -8.8, R = 18.6, r = azar(31), arena = cada(120, () => ov(r(-34, 34), r(-34, 34), r(0.12, 0.34)));
// la planta del pie, con el talón bajo la basta y el dedo gordo hacia adentro
const planta: Nodo[] = [[-1.5, -4.4], [0, -5.4], [1.5, -4.4], [1.7, -2.6], [1.8, 0], [2.2, 2.2], [1.7, 3.9], [0.2, 4.3], [-1.6, 4.2], [-2.4, 2.6], [-1.3, 0], [-1.6, -2.4]];
const DEDOS = [[-1.65, 5.35, 0.92, 1.15], [-0.3, 5.75, 0.6, 0.85], [0.66, 5.5, 0.54, 0.75], [1.45, 5, 0.5, 0.66], [2.1, 4.3, 0.46, 0.58]];
const pie = (x: number, m: number, g: number) => { const q = (p: Nodo[]) => curva(lleva(p, x, 20.2, 1.08, g, m)), o = (a: number, b: number, c: number, d: number) => { const [[u, v]] = lleva([[a, b]], x, 20.2, 1.08, g, m); return ov(u, v, c * 1.08, d * 1.08); }; return { piel: [q(planta), ...DEDOS.map(([a, b, c, d]) => o(a, b, c, d))], luz: [q([[-2, 2.4], [0.2, 1.7], [1.9, 2.3], [1.4, 3.5], [0, 3.8], [-1.5, 3.7]]), o(0, -3.2, 1.05, 1.2)] }; };
const A = pie(-5, -1, 6), B = pie(5, 1, -6);
export default { order: 49, id: 'nav-lima-boton-sombrilla', name: 'Navidad con bloqueador', style: 'Ilustrado', occasion: 'Navidad',
  make: (s: any) => boton(s, '#efcf8f', () => [
    pon('Arena', '#e2bb74', arena),
    pon('Toalla, sombra', '#c99c55', caja(-10.6, -4, 23.4, 44)), pon('Toalla', '#8fd0cb', caja(-12, -4, 23.4, 44)), pon('Toalla, franjas', '#146a70', [caja(-12, 24.8, 23.4, 1.6), caja(-12, 27, 23.4, 0.6)]),
    pon('Pies', '#b5764a', [...A.piel, ...B.piel]), pon('Pies, planta', '#c98a5e', [...A.luz, ...B.luz]),
    pon('Pantalón', '#c81f26', [curva([[-8.6, 0, 1], [-1, 0, 1], [-1.6, 13, 1], [-8.4, 13, 1]]), curva([[1, 0, 1], [8.6, 0, 1], [8.6, 12.8, 1], [1.8, 12.8, 1]])]), pon('Basta blanca', '#ffffff', [curva([[-9, 12], [-5, 11.6], [-1.2, 12], [-0.9, 13.4], [-1.4, 14.8], [-5, 14.6], [-8.8, 14.9], [-9.3, 13.4]]), curva([[1.2, 11.8], [5, 11.4], [9, 11.8], [9.3, 13.2], [8.9, 14.7], [5, 14.4], [1.4, 14.7], [1, 13.2]])]),
    pon('Sombra', '#7a4d1f', tela(X + 4.4, Y + 1.6, R, 8, 0, 22.5), { opacity: 0.47 }),
    pon('Sombrilla', '#fff6e2', tela(X, Y, R, 8, 0, 22.5)), pon('Sombrilla, gajos', '#f5a81c', [0, 2, 4, 6].map((i) => gajo(X, Y, R, 8, 0, i, 22.5))), pon('Sombrilla, lado en sombra', '#c46000', [1, 2, 3, 4].map((i) => gajo(X, Y, R, 8, 0, i, 22.5)), { opacity: 0.2 }),
    linea('Costuras', '#b5700e', 0.3, varillas(X, Y, R, 8, 22.5)), pon('Faja', '#146a70', anillo(X, Y, 9.4, 16.1), { holes: true }), pon('Perilla', '#146a70', ov(X, Y, 1.7)), pon('Perilla, luz', '#ffffff', ov(X - 0.5, Y - 0.5, 0.5)),
    arco('Navidad con bloqueador', 12.8, 'arriba', { name: 'Frase', font: 'Bricolage Grotesque Variable', weight: 800, size: 4.4, color: '#ffffff', maxW: 47 }, Y), arco('Lima', 12.8, 'abajo', { name: 'Lugar', font: 'Bricolage Grotesque Variable', weight: 800, size: 5, color: '#ffe14a', maxW: 26 }, Y),
  ] as Layer[]) };
