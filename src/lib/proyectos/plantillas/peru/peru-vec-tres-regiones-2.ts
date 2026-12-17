import { azar, boton, cada, curva, gota, hoja, linea, n, ov, pincelada, pon, text, type Layer, type Nodo } from '../_taller/_b';
// el país en corte a la altura del Cusco: un solo perfil que sale del fondo del mar, cruza el desierto, trepa a la puna y baja a la selva
const PERFIL: Nodo[] = [[-40, 23], [-33, 21.6], [-28, 17.6], [-24, 11], [-20.6, 5.4], [-18, 4], [-15.6, 3.6], [-13.4, 1.4], [-11.6, 0.6], [-10, -3.4], [-8.4, -6], [-6, -7], [-3.8, -6.6], [-2, -9.8], [-0.2, -11.4], [2.4, -18, 1], [4.2, -13.8], [5.4, -12.4], [7.2, -15.4, 1], [8.6, -11.4], [10.2, -9.2], [12, -8.8], [13.4, -5.8], [14.4, -1.6], [16.2, 1.6], [18.6, 3.4], [21.4, 4.2], [26, 4.6], [40, 4.4]];
const bajo = (p: Nodo[]): Nodo[] => [...p.map(([a, b], i): Nodo => i === 0 || i === p.length - 1 || p[i][2] ? [a, b, 1] : [a, b]), [40, 40, 1], [-40, 40, 1]];
// cada capa sigue el perfil, cada vez más aplanada
const capa = (d: number, f: number): Nodo[] => PERFIL.filter((_, i) => i % 2 === 0).map(([x, y]) => [x, 8 + d + (y - 8) * f + Math.sin(x * 0.55 + d) * 0.5]);
let r = azar(77);
const hoj = (x: number, y: number, l: number, as: number[], w: number) => as.map((a) => { const q = (a * Math.PI) / 180; return hoja([x, y], [x + Math.cos(q) * l, y + Math.sin(q) * l + l * 0.36], w, Math.cos(q) > 0 ? -0.28 : 0.28); }).join('');
const palma = (x: number, y: number, h: number, g: number) => pincelada([[x, y + 0.6, 0.85], [x + g * 0.4, y - h * 0.5, 0.65], [x + g, y - h, 0.5]]) + hoj(x + g, y - h, 4, [-172, -142, -108, -74, -42, -8], 1.2);
const copa = (x: number, y: number, w: number, h: number, piso: number) => curva([...cada(11, (i): Nodo => { const a = Math.PI * (1 + i / 10), q = i % 2 ? 1.04 : 0.84; return [x + Math.cos(a) * w * q, y + Math.sin(a) * h * q]; }), [x + w * 0.2, y + h * 0.4], [x + 0.35, piso, 1], [x - 0.35, piso, 1], [x - w * 0.2, y + h * 0.4]]);
const ichu = (x: number, y: number) => [-0.8, 0, 0.8].map((d) => gota([x + d * 1.5, y - 2 + Math.abs(d) * 0.5], [x + d * 0.3, y + 0.5], 0.5)).join('');
const dato = (t: string, k: number, maxW: number, x: number, y: number, color = '#fbeccb') => text(t, { name: 'Altura ' + k, font: 'JetBrains Mono', weight: 700, size: 3.4, color, x, y, maxW });
export default { order: 40, id: 'peru-vec-tres-regiones-2', name: 'El Perú de perfil', style: 'Ilustrado', occasion: 'Fiestas Patrias', fits: ['square', 'round', 'round37'],
  make: (s: any) => (r = azar(77), boton(s, '#f3c98c', () => [
    pon('Cielo bajo', '#f8deb2', curva([[-40, -8, 1], [-24, -10], [-6, -5], [14, -12], [40, -9, 1], [40, 20, 1], [-40, 20, 1]])),
    pon('Cordillera de atrás', '#dda070', curva([[-12, 8, 1], [-9.6, -6], [-6.6, -11], [-4, -9.6], [4, -10], [10.4, -14], [13, -11], [15, -7.4], [17.4, -4], [20, 0], [24, 2.4], [30, 4, 1], [30, 10, 1]])),
    pon('Mar', '#1d6c8a', curva([[-40, 3.6, 1], [-36, 3], [-32.4, 4.2], [-29, 3.2], [-25.4, 4.2], [-22.2, 3.4], [-19, 4, 1], [-14, 30, 1], [-40, 30, 1]])), pon('Mar hondo', '#14506e', curva([[-40, 11, 1], [-33, 11.8], [-26, 10.8], [-18, 12, 1], [-18, 30, 1], [-40, 30, 1]])), linea('Espuma', '#d9f0e4', 0.7, 'M-40 3.6C-38.6 3.1 -37.2 2.9 -36 3C-34.6 3.2 -33.6 4.2 -32.4 4.2C-31 4.2 -30.2 3.1 -29 3.2C-27.6 3.4 -26.6 4.2 -25.4 4.2C-24.2 4.2 -23.2 3.4 -22.2 3.4C-21 3.4 -20 3.8 -19 4'),
    pon('Anchovetas', '#bfe0e0', [[-25.4, 8], [-22.8, 9.2], [-25.8, 10.6]].map(([x, y]) => hoja([x - 1.3, y], [x + 0.9, y], 0.8) + `M${n(x + 0.7)} ${n(y)}l0.9 -0.5v1Z`)),
    pon('Palmeras', '#14532f', [palma(18.4, 4, 10.6, -0.8), palma(24.6, 5, 11.6, 0.8)]), pon('Monte, atrás', '#2f8046', [copa(16.4, 0.6, 2.6, 3, 3), copa(21.6, -0.4, 3.6, 4.4, 5), copa(28, 0, 4, 4.6, 6)]), pon('Monte', '#1d5f36', [copa(18.6, 3, 2.4, 2.4, 5), copa(24.8, 3, 3.2, 3.2, 6), copa(30, 3.4, 3, 3, 6)]),
    pon('Tierra', '#b5532c', curva(bajo(PERFIL))),
    pon('Arena', '#ebb866', curva([[-40, 23, 1], [-33, 21.6], [-28, 17.6], [-24, 11], [-20.6, 5.4], [-18, 4], [-15.6, 3.6], [-13.4, 1.4], [-11.6, 0.6], [-10.4, -2.4, 1], [-9.6, 3], [-10.6, 8.4], [-15, 11.2], [-19, 13], [-22, 17.6], [-27, 22.6], [-40, 27.6, 1]])),
    pon('Nieve', '#fffaf0', curva([[2.4, -18, 1], [4.2, -13.8], [5.4, -12.4], [7.2, -15.4, 1], [8.6, -11.4], [9, -10.6, 1], [7.6, -11.6], [6.6, -9.8], [5.4, -11], [4, -8.8], [2.8, -11], [1.4, -9], [0.2, -10.6], [-0.4, -11.2, 1]])),
    pon('Arcilla', '#93401f', curva(bajo(capa(5, 0.72)))), pon('Roca', '#6c2c1a', curva(bajo(capa(10.6, 0.5)))), pon('Suelo hondo', '#431a15', curva(bajo(capa(16.6, 0.34)))),
    pon('Piedras', '#d08a55', cada(22, (i) => { const x = r(-12, 26), y = r(0, 1) * 7 + (i % 3 ? 17.6 : 7) + Math.abs(x - 4) * 0.05, k = r(0.7, 1.3); return curva([[x - 0.8 * k, y], [x, y - 0.5 * k], [x + 0.9 * k, y + 0.1], [x, y + 0.5 * k]]); })),
    pon('Ichu', '#f3d986', [ichu(-7.6, -6.2), ichu(-5, -6.8), ichu(10.8, -9), ichu(12.6, -7.6)]), pon('Cactus', '#3f7a4a', [pincelada([[-13.4, 2, 1.1], [-13.4, -1.4, 1.2], [-13.4, -4.2, 1]]), pincelada([[-13.4, -0.6, 0.7], [-15.4, -1, 0.8], [-15.4, -3, 0.7]])]),
    pon('Puntos', '#cf2230', [ov(-18.4, 4.1, 1.05), ov(2.4, -18, 1.05), ov(19.6, 4, 1.05)], { stroke: 0.55, strokeColor: '#fffaf0' }),
    dato('0 m', 1, 9, -16.7, 7.2, '#5f2519'), dato('6384 m', 2, 12.6, 11.4, -19.4, '#5f2519'), dato('200 m', 3, 10.6, 18.6, 8.6),
  ] as Layer[])) };
