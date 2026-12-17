import { azar, boton, cada, curva, hoja, n, ov, pincelada, pon, text, type Nodo } from '../../../proyectos/plantillas/_taller/_b';
const PERA: Nodo[] = [[-2, -27.5], [6.4, -25.4], [12.4, -18], [18, -9], [23.4, 1.4], [24.4, 12], [19, 21.6], [9, 26.6], [-3, 27.2], [-15, 23.6], [-22.6, 15.2], [-24.2, 3.6], [-20.6, -7.4], [-14.6, -16], [-9.4, -24]];
const k = (f: number, dx = 0, dy = 0) => curva(PERA.map(([x, y]): Nodo => [x * f + dx, y * f + dy]));
let r = azar(5);
export default { order: 3, id: 'emojis-que-palta', name: 'Qué palta', style: 'Kawaii', occasion: 'Memes',
  make: (s: any) => (r = azar(5), boton(s, '#1c2415', () => [
    pon('Cáscara, granos', '#33401f', cada(90, () => { const a = r(0, 6.283), d = r(27, 40); return ov(Math.cos(a) * d, Math.sin(a) * d, r(0.25, 0.7), r(0.2, 0.5)); })),
    pon('Cáscara', '#2a3518', k(1.085)), pon('Borde verde', '#6f9a35', k(1.03)), pon('Pulpa, verde claro', '#b8cf57', k(0.975)), pon('Pulpa', '#e8e07f', k(0.895, 0, 0.4)), pon('Pulpa, centro', '#f5eba2', k(0.74, 0.8, 1.4)),
    pon('Hebras', '#d9cf66', [[-30, 18.5, 3], [-8, 20, 2], [16, 19, -2], [150, 17.5, 2], [178, 18.4, -2], [205, 17, 2]].map(([g, d, c]) => { const a = (g * Math.PI) / 180 - 1.5708, R = 11; return hoja([4.6 + Math.cos(a) * R, 7.4 + Math.sin(a) * R], [4.6 + Math.cos(a) * d, 7.4 + Math.sin(a) * d], 0.35, c * 0.15); })),
    pon('Hueco de la pepa', '#c9b84f', curva([[4.6, -6.6], [14, -3.6], [18.4, 5.6], [16.4, 16], [8, 21.4], [-2.4, 20], [-8.4, 12], [-7.6, 1.6], [-2.4, -5]])),
    pon('Pepa, sombra', '#4a2412', curva([[5, -5], [13.4, -2.4], [17.2, 6], [15.2, 15.4], [7.8, 20], [-1.8, 18.6], [-7, 11.4], [-6.2, 2.2], [-1.6, -3.6]])), pon('Pepa', '#7c3f1d', curva([[4.2, -4.4], [12, -2], [15.4, 5.6], [13.4, 13.8], [6.8, 17.6], [-1.6, 16.2], [-6.2, 10], [-5.4, 2], [-1.4, -3.2]])),
    pon('Pepa, luz', '#a8602e', curva([[-3.6, 2.4], [-1, -1.2], [3.4, -2.8], [7.4, -2.4], [3.4, -1], [-0.2, 1.6], [-2.8, 5.4], [-4, 7]])), pon('Pepa, vetas', '#5c2c14', [pincelada([[10.6, 0.4, 0.15], [12.6, 5.4, 0.5], [11, 12.4, 0.15]]), pincelada([[8.4, 14.6, 0.15], [4, 15.6, 0.45], [0, 14.6, 0.15]])]),
    text('qué palta', { name: 'Frase', font: 'Bricolage Grotesque Variable', weight: 700, size: 4.5, color: '#fbeccb', x: 4.8, y: 7.2, maxW: 17 }),
  ])) };
