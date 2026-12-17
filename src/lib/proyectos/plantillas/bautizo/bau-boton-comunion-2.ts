import { azar, boton, cada, curva, hoja, linea, ov, text, type Nodo } from '../_taller/_b';
import { pon } from '../_taller/_verano-ligero';
// pan de horno serrano cortado en cruz, sobre el mantel granate; las uvas entran por el canto
const X = 4, Y = -6.8, P = { costra: '#b9692a', oscuro: '#8c4a1a', claro: '#d9953f', alto: '#ecb861', miga: '#f6dba4', harina: '#fff6e2', man: '#7a1330', man2: '#5f0d24', man3: '#94244a' };
let q = azar(17);
type V = [number, number];
const disco = (R: number, s: number, dx = 0, dy = 0) => { const r = azar(s); return curva(cada(16, (i): Nodo => { const a = (i / 16) * Math.PI * 2, k = R * r(0.97, 1.025); return [X + dx + Math.cos(a) * k, Y + dy + Math.sin(a) * k * 0.97]; })); };
// cada corte se abre al hornear: ancho al medio, filo levantado
const boca = (g: number, L: number, w: number, s: number): string => { const t = (g * Math.PI) / 180, c = Math.cos(t), z = Math.sin(t), r = azar(s), p = (u: number, v: number): V => [X + c * u - z * v, Y + z * u + c * v], us = [-0.72, -0.42, -0.14, 0.14, 0.42, 0.72]; return curva([[...p(-L, 0), 1], ...us.map((u): Nodo => p(u * L, -w * Math.sqrt(1 - u * u) * r(0.84, 1.14))), [...p(L, 0), 1], ...us.slice().reverse().map((u): Nodo => p(u * L, w * Math.sqrt(1 - u * u) * r(0.84, 1.14)))]); };
const UV: [number, number, number][] = [[-29, 6.4, 4.2], [-22.6, 10.4, 4.5], [-28.6, 15.4, 4.6], [-19.6, 18.6, 4.5], [-26.4, 23.6, 4.6], [-15.4, 25.4, 4.4], [-21.6, 29.6, 4.6]];
const cuadro = cada(13, (i) => -36 + i * 6);
export default { order: 2, id: 'bau-boton-comunion-2', name: 'Pan y uvas', style: 'Ilustrado', occasion: 'Bautizo y comunión',
  make: (s: any) => (q = azar(17), boton(s, P.man, () => [
    // mantel adamascado: rombos del mismo granate
    pon('Mantel, tejido', P.man3, cuadro.flatMap((x, i) => cuadro.map((y, j) => (i + j) % 2 ? '' : `M${x} ${y - 2.3}L${x + 2.3} ${y}L${x} ${y + 2.3}L${x - 2.3} ${y}Z`))),
    linea('Mantel, doblez', P.man2, 0.8, 'M-36 13.4C-14 14.8 10 12.6 36 14.2'), linea('Mantel, doblez, luz', P.man3, 0.5, 'M-36 14.1C-14 15.5 10 13.3 36 14.9'),
    pon('Pan, sombra', P.man2, disco(20.6, 3, 1.4, 2.4)), pon('Pan, canto', P.oscuro, disco(20.6, 3)), pon('Pan, costra', P.costra, disco(19.4, 3, -0.4, -0.5)), pon('Pan, dorado', P.claro, disco(16.4, 9, -0.8, -1)), pon('Pan, lomo', P.alto, disco(12, 21, -1.6, -2)),
    pon('Harina', P.harina, [...cada(52, () => { const a = q(0, 6.28), d = Math.sqrt(q(0.02, 1)) * 17.6; return ov(X + Math.cos(a) * d, Y + Math.sin(a) * d, q(0.2, 0.62), q(0.2, 0.5)); })]),
    pon('Corte, filo tostado', P.oscuro, [boca(-10, 17.4, 4, 5), boca(79, 17, 3.9, 8)]), pon('Corte, labio', P.claro, [boca(-10, 16.6, 3.3, 5), boca(79, 16.2, 3.2, 8)]), pon('Corte, miga', P.miga, [boca(-10, 15.4, 2.5, 5), boca(79, 15, 2.4, 8)]),
    pon('Miga, ojitos', '#d8ac62', cada(22, (i) => { const g = ((i % 2 ? -10 : 79) * Math.PI) / 180, u = q(-12, 12), v = q(-1.3, 1.3); return ov(X + Math.cos(g) * u - Math.sin(g) * v, Y + Math.sin(g) * u + Math.cos(g) * v, q(0.25, 0.6), q(0.2, 0.4)); })),
    pon('Uvas, sombra', P.man2, UV.map(([x, y, k]) => ov(x + 1, y + 1.5, k * 1.04))),
    pon('Parra', '#4c7a3a', [hoja([-25, 3], [-15, 5.4], 4.4, -0.6), hoja([-25, 3], [-18.6, -3], 3.6, 0.4)]), linea('Parra, nervios', '#9cbf6b', 0.35, ['M-24.6 3.1L-16.4 5', 'M-24.6 2.6L-19.4 -2.2']), linea('Escobajo', '#6f5a2c', 1, 'M-33 2C-28 1 -25 4 -24.4 8C-23.6 13 -24 18 -21 24'),
    ...([['Uvas', '#3a1c52', 1, 0, 0], ['Uvas, cuerpo', '#59307a', 0.82, -0.5, -0.5], ['Uvas, pruina', '#8a62ad', 0.42, -1.3, -1.4], ['Uvas, brillo', '#e6d6f2', 0.13, -1.8, -2]] as const).map(([k, c, f, dx, dy]) => pon(k, c, UV.map(([x, y, w]) => ov(x + dx, y + dy, w * f, w * f * 1.04)))),
    text('Ximena', { name: 'Nombre', font: 'Pacifico', size: 8, color: '#f6dba4', outline: 0.5, outlineColor: P.man2, x: 4.4, y: 20.6, rot: -3, maxW: 27 }), linea('Pespunte', '#f6dba4', 0.5, 'M-6 26.1C2 26.4 9 25.6 14.6 24.6', { dash: 1.3 }),
  ] as any)) };
