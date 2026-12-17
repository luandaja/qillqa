import { azar, boton, cada, curva, hoja, linea, ov, pon, text, type Layer, type Nodo } from '../../../proyectos/plantillas/_taller/_b';
// huevo de chacra sobre paja: la cáscara se abre en zigzag y por la abertura asoma la fecha probable de parto
let r = azar(19);
const RUEDO = (a: number, k = 1, dx = 0, dy = 0): Nodo => [Math.sin(a) * 24.6 * k * (1 - 0.15 * Math.cos(a)) + dx, 1.5 - Math.cos(a) * 28 * k + dy], HUEVO = cada(20, (i) => RUEDO(i * Math.PI / 10));
const paja = (k: number, R0: number, R1: number) => cada(k, () => { const a = r(0, 6.28), q = r(R0, R1), g = a + Math.PI / 2 + r(-0.55, 0.55), L = r(8, 15), x = Math.cos(a) * q, y = Math.sin(a) * q; return hoja([x - Math.cos(g) * L, y - Math.sin(g) * L], [x + Math.cos(g) * L, y + Math.sin(g) * L], r(0.7, 1.25), r(-2, 2), 0.5); });
const K: Nodo[] = [[-23.6, 1.6], [-20.4, -3.6], [-17.2, -5.8], [-14, -3.6], [-9.8, -7.8], [-5.6, -4.8], [-0.4, -8.4], [4.2, -4.6], [8.8, -7.6], [12.6, -3.8], [16.8, -6.4], [20, -2.8], [23.8, 1.4], [20.6, 5.6], [17, 9.2], [13, 6.6], [9, 10.4], [4.2, 7.4], [-0.6, 11], [-5.2, 7.6], [-9.4, 10.6], [-13.6, 6.8], [-17.6, 9.2], [-20.6, 5.4]].map(([x, y]): Nodo => [x, y, 1]);
const T = '#4a2e17';
export default { order: 12, id: 'stickers-ya-sale-2', name: 'Fecha en la cáscara', style: 'Ilustrado', occasion: 'Baby shower',
  make: (s: any) => (r = azar(19), boton(s, '#8a5a1e', () => [ pon('Paja, fondo', '#b57a28', paja(40, 24, 40)), pon('Paja', '#d9a23c', paja(50, 24, 40)), pon('Paja, luz', '#f1cb6c', paja(40, 25, 41)),
    pon('Sombra del huevo', '#5f3a12', curva(cada(20, (i) => RUEDO(i * Math.PI / 10, 1.03, 0.9, 1.3)))), pon('Huevo', '#fbf1e0', curva(HUEVO)),
    pon('Huevo, lado en sombra', '#eedcc2', curva([...cada(9, (i): Nodo => { const [x, y] = RUEDO(1.3 + i * 0.33); return i % 8 ? [x, y] : [x, y, 1]; }), ...cada(9, (i) => RUEDO(1.3 + (8 - i) * 0.33, 0.89, -1.4, -2.2))])), pon('Huevo, luz', '#fffaf1', curva([[-17, -9], [-13, -17], [-6.4, -22], [-9, -17], [-13.8, -10.6], [-16.4, -5]])),
    pon('Pecas', '#dcbf98', cada(26, () => { const a = r(0, 6.28), q = Math.sqrt(r(0.05, 0.9)); return ov(Math.cos(a) * q * 21, Math.sin(a) * q * 21, r(0.14, 0.34)); })),
    pon('Cáscara, canto', '#ffffff', curva(K), { stroke: 1.1, strokeColor: '#ffffff' }), pon('Abertura', T, curva(K)),
    linea('Rajaduras', T, 0.42, ['M-9.8 -7.8L-11 -11.4L-9 -13.6', 'M8.8 -7.6L10.4 -11L9.2 -13.4L11 -16', 'M9 10.4L8 14L10.2 16.4', 'M-9.4 10.6L-11 13.8L-9.6 16.2']),
    text('12.06', { name: 'Fecha', font: 'Alfa Slab One', size: 11.6, color: '#f8c94a', y: 1.6, maxW: 33 }) ] as Layer[])) };
