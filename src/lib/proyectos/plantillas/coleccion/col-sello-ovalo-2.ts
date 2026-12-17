import { arco, cada, curva, lleva, linea, n, ov, pincelada, pon, text, type Nodo } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { cerca, claro } from '../_coleccion';
const Q = 0.84, SANS = 'Space Grotesk Variable', E = 28, F = 20;
const BX = 11.6, B = (p: Nodo[]) => curva(p.map((q) => [q[0] + BX, ...q.slice(1)] as unknown as Nodo));
const elipse = (a: number, b: number) => ov(0, 0, a, b);
// cabeza de puma en cada punta, como las balsas que pasean por los Uros
const puma = (s: 1 | -1) => { const t = (p: Nodo[]) => curva(lleva(p, s * 17.6, -7.4, 1, s * -4, s)); return { masa: t([[-2.2, 2.4, 1], [-2.3, -0.6], [-1.7, -2.6, 1], [-1.5, -4.2, 1], [-0.3, -3.3, 1], [0.7, -3.4, 1], [1.5, -4, 1], [1.8, -2.5, 1], [3.6, -1.5], [4.1, -0.4, 1], [3.2, 0], [3.8, 0.7, 1], [2.2, 1.2], [1.4, 2.6, 1]]), cara: [ov(s * (17.6 + 1.2), -9.1, 0.36), t([[3.9, -0.35, 1], [2, -0.2], [1, 0.5, 1], [2.2, 0.25]])] }; };
const PU = [puma(1), puma(-1)];
// balsa de totora grabada a una tinta: dos puntas levantadas, amarras y vela del mismo junco
const CASCO: Nodo[] = ([[-21.8, -7.4, 1], [-19.4, -3.6], [-15.6, -0.6], [-9, 1], [0, 1.4], [9, 1], [15.6, -0.6], [19.4, -3.6], [21.8, -7.4, 1], [21.4, -2], [18.6, 3.6], [12.6, 7.4], [0, 8.8], [-12.6, 7.4], [-18.6, 3.6], [-21.4, -2]] as Nodo[]).map((p) => [p[0] * Q, ...p.slice(1)] as unknown as Nodo);
export default { order: 15, id: 'col-sello-ovalo-2', name: 'Sello de viaje: balsa', style: 'Colección', occasion: 'Viajes', product: 'sticker', zone: 'contorno', base: claro, edge: 1.5,
  make: () => ({ layers: justas([
    pon('Papel', claro, elipse(E, F)), linea('Borde', cerca, 1.1, elipse(E - 1, F - 1)), linea('Filete', cerca, 0.35, elipse(E - 2.3, F - 2.3)),
    // vela de totora: esteras cosidas
    pon('Vela', cerca, curva([[-6.4, -14.4, 1], [4.4, -15, 1], [6.8, -2.2, 1], [-5, -1.6, 1]])), linea('Vela, cañas', claro, 0.32, cada(8, (i) => `M${n(-5.6 + i * 1.36)} -14.2L${n(-4 + i * 1.42)} -2`)), linea('Vela, costuras', claro, 0.5, ['M-6.2 -11L5 -11.6', 'M-5.8 -7.6L5.6 -8.2', 'M-5.4 -4.4L6.2 -5']), linea('Palos', cerca, 0.6, ['M-8 -15L0 1.4', 'M6.6 -15.6L0.4 1.4', 'M-7.6 -14.5L6.4 -15.2']),
    // el que empuja con la pértiga
    pon('Balsero', cerca, [B([[-2, -9, 1], [-1.2, -9.5], [-1, -11], [1, -11], [1.2, -9.5], [2.2, -9, 1], [0, -8.8]]), ov(BX, -8.4, 1.05, 1.2), B([[-1.6, -6.8, 1], [0, -7.4], [1.8, -6.6, 1], [2.6, -2.2, 1], [2, 1.4, 1], [0.6, 1.4, 1], [0.2, -1.2], [-0.4, 1.4, 1], [-1.8, 1.4, 1], [-2, -3]]), pincelada([[BX - 1.2, -6, 1], [BX - 3, -5.2, 0.9], [BX - 3.9, -6.6, 0.8]])]), linea('Pértiga', cerca, 0.45, 'M7 -12L9.6 9.6'),
    pon('Casco', cerca, curva(CASCO)), linea('Casco, juncos', claro, 0.3, [curva(([[-20.6, -4.6], [-17.6, 0.4], [-9, 2.8], [0, 3.2], [9, 2.8], [17.6, 0.4], [20.6, -4.6]] as Nodo[]).map(([x, y]): Nodo => [x * Q, y]), true), curva(([[-18.6, 2.6], [-12.4, 6.2], [0, 7.6], [12.4, 6.2], [18.6, 2.6]] as Nodo[]).map(([x, y]): Nodo => [x * Q, y]), true)]),
    linea('Casco, amarras', claro, 0.55, [-19.6, -17.4, -15, -12.4, 12.4, 15, 17.4, 19.6].map((x) => { const a = Math.abs(x), top = a > 19 ? -4.2 : a > 17 ? -2 : a > 14 ? -0.4 : 0.6, bot = a > 19 ? 2 : a > 17 ? 4.4 : a > 14 ? 6.2 : 7.4; return `M${n(x * Q)} ${top}L${n(x * Q * 0.965)} ${bot}`; })),
    pon('Pumas', cerca, PU.map((p) => p.masa)), pon('Pumas, cara', claro, PU.flatMap((p) => p.cara)),
    linea('Agua', cerca, 0.45, ['M-20 7.6C-18 7 -16 8.2 -13.6 7.8', 'M13.6 7.9C16 7.3 17.6 8.4 20 7.6', 'M-17 10.2C-14.4 9.6 -11.6 10.8 -8.6 10.4', 'M8.6 10.5C11.6 9.8 14.4 11 17 10.1']),
    text('PUNO', { name: 'Lugar', font: 'Anton', size: 5.4, spacing: 1.4, color: claro, y: 5, maxW: 21 }),
    arco('Lago Titicaca', 38, 'abajo', { name: 'Dato', font: SANS, weight: 700, size: 3, color: cerca, spacing: 0.1, maxW: 26 }, 15.1 - 38),
    text('14.07.26', { name: 'Fecha', font: SANS, weight: 700, size: 3, color: cerca, y: 11.3, maxW: 16 }), text('N.º 1', { name: 'Número', font: SANS, weight: 700, size: 3, color: cerca, x: -11.8, y: -12, maxW: 10 }),
  ]) }) };
