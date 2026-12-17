import { arco, azar, boton, cada, curva, girar, hoja, ov, pincelada, pon, type Layer, type Nodo } from '../_taller/_b';
// el plato servido, visto desde arriba y quemado a fuego como un mate burilado: todo encimado y el cuy entero cruzándolo
const F = '#2c150c', K = { stroke: 0.42, strokeColor: F }, R = '#b8202c', CR = '#f8ecd0';
const C = (l: Layer[], x: number, y: number, g: number, k = 1) => girar(l.map((c) => ({ ...c, x: c.x * k, y: c.y * k, w: (c as any).w * k, h: (c as any).h * k }) as Layer), g, x, y);
// cuy al horno, de costado: lomo largo, hocico romo, oreja chica pegada y patitas tiesas
const CUY = curva([[15.2, -0.6], [14.6, -2.8], [12.4, -4.6], [9.4, -5.7], [6.4, -6], [3.6, -5.8], [-1, -6.7], [-6.6, -7], [-11.6, -5.6], [-14.6, -2.2], [-14.8, 1.6], [-13.4, 4], [-8, 5.5], [-2, 5.7], [3, 5.1], [7.4, 4.1], [11, 3.5], [13.6, 2.6], [15, 1.2]]);
const PATA_A = curva([[2.4, 2.6], [3, 5.2], [5.4, 7], [8.4, 7.7], [10.2, 7.9], [10.6, 6.9], [9, 6.2], [7.2, 5], [6.8, 2.6], [4.6, 1.2]]), PATA_P = curva([[-13, 0.6], [-9.8, -0.4], [-7.2, 1.4], [-7.4, 4.2], [-9.6, 6], [-12.6, 6.8], [-15, 7.8], [-16.6, 7.6], [-16.6, 6.5], [-14.6, 5.4], [-13.6, 3.4]]);
let r = azar(9);
const GRANO: [number, number][] = [[-12.6, 10.4], [-10.4, 11.8], [-13.8, 8.2], [-8.2, 13.2], [-11.2, 13.4], [-9.4, 9.8], [-6.6, 15], [-9, 15.4], [-12, 8.6], [-15.6, 6.4], [-6.4, 12.2], [-4.2, 16.6], [-15, 10.2]];
const alga = (cx: number, cy: number, R0: number, f: number) => curva(cada(34, (i): Nodo => { const a = (i / 34) * 6.2832, q = R0 * (i % 2 ? 0.84 : 1.04) * (1 + Math.sin(a * 3 + f) * 0.12); return [cx + Math.cos(a) * q, cy + Math.sin(a) * q]; })), rizo = (cx: number, cy: number, R0: number) => [0.7, 0.46, 0.22].map((q, j) => pincelada(cada(13, (i) => { const a = i * 0.42 + j * 2.1, u = R0 * (q + (i % 2) * 0.08); return [cx + Math.cos(a) * u, cy + Math.sin(a) * u, i % 12 ? 0.42 : 0.15] as [number, number, number]; })));
export default { order: 8, id: 'cor-boton-chiriuchu-2', name: 'Vine por el chiriuchu (plato)', style: 'Tipográfico', occasion: 'Corpus Christi',
  make: (s: any) => (r = azar(9), boton(s, R, () => [
    pon('Plato', '#e9c27c', ov(0, 0, 21.4), { stroke: 0.6, strokeColor: F }), pon('Plato, fondo', '#f3d79c', ov(0, 0, 19.6)), pon('Sombra del montón', '#c98f48', curva([[-17.4, -6], [-12, -14.6], [-2, -18], [9, -16.4], [17, -8.6], [18.2, 2], [14.6, 11.6], [6, 17.6], [-5, 18.2], [-14, 12.6], [-18.2, 4]])),
    // cama de cochayuyo
    pon('Cochayuyo', '#2f5238', [alga(-9.6, -9.4, 7.6, 1), alga(14, 5, 4.6, 2)], K), pon('Cochayuyo, buril', '#93b071', rizo(-10.4, -10.2, 6.8)),
    // torreja
    pon('Torreja', '#e0a437', curva([[0.6, 8], [3.4, 3.4], [9.6, 1.6], [15, 4.4], [16.4, 9.8], [13, 14.8], [7, 17.2], [2, 14.4]]), K), pon('Torreja, hierbas', '#4f7a3b', [[9.6, 14.4, 30], [13.4, 11.8, -40], [6.2, 14.6, 10], [14, 8.6, 60], [10.8, 11.2, -10], [11, 8.4, 50]].map(([x, y, g]) => { const a = (g * Math.PI) / 180; return hoja([x - Math.cos(a), y - Math.sin(a)], [x + Math.cos(a), y + Math.sin(a)], 0.8); })), pon('Torreja, tostado', '#a8641f', [[8, 12.8], [12.2, 13.8], [13, 10.2], [8.6, 9.6]].map(([x, y]) => ov(x, y, 0.55, 0.38))),
    // queso fresco, recostado
    ...C([pon('Queso, canto', '#d9c38f', 'M-4.4 -1.2L4.2 -2.2L4.6 0.8L-4 2.6Z', K), pon('Queso', '#fdf6df', 'M-4.4 -1.2L-2.8 -4.6L3.2 -5.2L4.2 -2.2Z', K), pon('Queso, ojos', '#b79a5c', [ov(-1.4, -3.4, 0.45, 0.3), ov(1.4, -3.6, 0.5, 0.3), ov(0, 0.3, 0.45, 0.35), ov(-2.4, 0.9, 0.35, 0.3), ov(2.6, -0.5, 0.35)])], 13, -3.6, 24, 1.25),
    // gallina: pierna con su hueso
    ...C([pon('Hueso', CR, curva([[-0.9, 4, 1], [-0.8, 7.6], [-2, 8.6], [-1, 9.9], [0, 9.2], [1, 9.9], [2, 8.6], [0.8, 7.6], [0.9, 4, 1]]), K), pon('Gallina', '#eec07c', curva([[-1.4, 5.4], [-3.4, 2.6], [-4.8, -1.4], [-3.8, -5.2], [0, -6.6], [3.8, -5.2], [4.8, -1.4], [3.4, 2.6], [1.4, 5.4]]), K), pon('Gallina, buril', '#9c5a24', [hoja([-2.8, -3.6], [-1.6, 2.4], 0.5, 0.3), hoja([-0.6, -4.8], [-0.2, 1.4], 0.4, 0.2), hoja([3, -3.4], [2, 2], 0.5, -0.3), ov(1.2, -3.4, 0.28), ov(1.5, -1, 0.28), ov(0.8, 1, 0.28)])], 3.4, -10.6, -112, 1.2),
    // rocoto
    ...C([pon('Rocoto', '#d8232f', curva([[0, -3], [2.2, -4], [4.4, -2.4], [4.2, 0.6], [2.2, 2.8], [-0.2, 3.4], [-2.6, 2.4], [-4, 0], [-3.4, -2.6], [-1.6, -3.8]]), K), pon('Rocoto, brillo', '#ff9a86', hoja([-2.4, -2], [-2, 1.4], 0.8, -0.3)), pon('Rocoto, cabito', '#4f7a3b', [pincelada([[0, -2.8, 1.5], [-0.2, -4, 0.9], [0.8, -5.2, 0.7]]), curva([[-1.6, -2.8, 1], [0, -1.8], [1.8, -2.6, 1], [0.2, -3.6]])], { stroke: 0.3, strokeColor: F })], -3.6, -11.6, -14, 1.12),
    // cancha amontonada
    ...[0, 1].map((m) => pon(`Cancha ${m + 1}`, ['#e3a932', '#f6d364'][m], GRANO.filter((_, i) => i % 2 === m).map(([x, y]) => { const a = r(0, 6.28); return hoja([x - Math.cos(a) * 1.5, y - Math.sin(a) * 1.5], [x + Math.cos(a) * 1.5, y + Math.sin(a) * 1.5], 2.3, 0, 0.6); }), { stroke: 0.3, strokeColor: F })),
    // huevera y chorizos, por delante
    pon('Huevera, atrás', '#e8862a', [[2.4, 11.6], [5.4, 12.6], [8, 11.6]].map(([x, y]) => ov(x, y, 1.65)), K), pon('Huevera', '#f0962f', [[1, 14], [4, 14.9], [7, 14.2]].map(([x, y]) => ov(x, y, 1.7)), K), pon('Huevera, brillo', '#ffd08a', [[0.4, 13.4], [3.4, 14.3], [6.4, 13.6], [2, 11.1], [7.6, 11]].map(([x, y]) => ov(x, y, 0.42))),
    pon('Chorizos', '#a83320', [pincelada([[-13.6, 4.8, 1.4], [-12, 7.4, 4], [-8.4, 9.6, 4.4], [-5, 10.2, 3.8], [-3.6, 10, 1.3]]), pincelada([[-3.4, 10, 1.3], [-1.4, 11.4, 3.8], [0.4, 14.4, 4.2], [0.2, 17, 3.4], [-0.6, 18, 1.3]])], K), pon('Chorizos, buril', '#f0a06a', [[-11.4, 6.4, -8.6, 8.2], [-7.6, 8.6, -5.2, 9], [-0.6, 11.4, 0.8, 13.6]].map(([a, b, c, d]) => hoja([a, b], [c, d], 0.6, 0.2))),
    // el cuy, encima de todo
    ...C([
      pon('Cuy, patas de atrás', '#8a4517', [curva([[7, 2], [8.6, 4.6], [11.2, 5.4], [12.8, 5], [12.6, 4], [10.6, 2.6], [9.6, 1]]), curva([[-9, 4], [-10.4, 6.6], [-12, 8.2], [-11.4, 9], [-9.6, 8.4], [-7.4, 6.2], [-6.4, 4]])], K),
      pon('Cuy', '#c8752c', CUY, K), pon('Cuy, tostado', '#94491a', [curva([[-14.2, -2], [-11.4, -5.1], [-6.6, -6.5], [-1, -6.2], [3.4, -5.4], [0, -4.4], [-5, -4.6], [-10, -3.2]]), curva([[15, -0.8], [14.3, -2.6], [12.2, -4.2], [11.6, -2.6], [12.8, -0.6]])]), pon('Cuy, dorado', '#f0b45c', [hoja([-3.6, 3.6], [2.4, 3.2], 1.5, 0.2), hoja([7.4, 1.8], [11.8, 1.4], 1.2, 0.2), ...[-4.6, -2, 0.6].map((x) => hoja([x, -2.8], [x - 1.4, 1.6], 0.8, 0.25))]),
      pon('Cuy, patas', '#c8752c', [PATA_A, PATA_P], K), pon('Cuy, patas doradas', '#f0b45c', [hoja([-11.4, 1.6], [-8.8, 3.8], 0.9, -0.3), hoja([4.2, 3.4], [6.6, 5.8], 0.8, 0.2)]),
      pon('Cuy, oreja', '#94491a', curva([[6.8, -4.4], [5.2, -5], [3.2, -4.3], [2.6, -2.8], [4, -1.7], [6, -2.2]]), K), pon('Cuy, dientes', CR, 'M13.8 1.6L14.8 1.3L14.5 3.6L13.6 3.5Z', { stroke: 0.25, strokeColor: F }),
      pon('Cuy, buril', F, [pincelada([[9, -2.8, 0.2], [10, -2.2, 0.6], [11.2, -2.6, 0.2]]), pincelada([[14.8, 0.9, 0.4], [13, 1.3, 0.5], [11.4, 0.8, 0.15]]), ov(14.4, -1.2, 0.32), ...[[10.2, 7, 11.6, 6.9], [10.1, 7.6, 11.5, 8], [9.6, 7.8, 10.6, 8.7], [-16.9, 6.7, -18, 6.4], [-16.9, 7.5, -17.9, 8]].map(([a, b, c, d]) => pincelada([[a, b, 0.55], [c, d, 0.15]])), ...[-9.4, -7.2].map((x) => hoja([x, -4.2], [x - 1, -1.8], 0.4, 0.2))]),
    ], 0.6, -1.2, -13, 1.08),
    arco('vine por el chiriuchu', 25.2, 'arriba', { name: 'Frase', font: 'DM Serif Display', size: 5.4, color: CR, spacing: 0.5, maxW: 66 }),
  ] as Layer[])) };
