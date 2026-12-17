import { azar, boton, caja, curva, linea, lleva, n, ov, pincelada, pon, redonda, text, type Layer, type Nodo } from '../_taller/_b';
import { ASOMADO as A, pose } from '../_taller/_mascotas-perro';
// la azotea a medio hacer: ladrillo sin tarrajear, fierros esperando el segundo piso, ropa tendida y los dueños de casa
const L = { x: -6.6, y: -0.2, k: 0.72 }, q = (p: Nodo[], x = 0, y = 0, k = 1) => curva(lleva(p, x, y, k));
const ladrillos = () => { const r = azar(11), t: string[][] = [[], [], []]; for (let f = 0; f < 8; f++) for (let i = -5; i < 6; i++) t[Math.floor(r() * 2.99)].push(redonda(i * 8.6 + (f % 2) * 4.3 - 1 + r(-0.15, 0.15), 3.4 + f * 3.9 + r(-0.1, 0.1), 7.7, 3, 0.35)); return t; };
const varilla = (x: number, y: number, dx: number, h: number) => pincelada([[x, y, 0.75], [x + dx * 0.3, y - h * 0.5, 0.75], [x + dx, y - h, 0.75]]);
export default { order: 41, id: 'fam-vec-casa-mascotas-2', name: 'Aquí mandan ellos', style: 'Ilustrado', occasion: 'Mascotas',
  make: (s: any) => boton(s, '#8cc9dc', () => { const [a, b, c] = ladrillos(); return [
    pon('Cerro', '#6fb0c4', q([[-40, 4, 1], [-40, -6], [-26, -11], [-14, -8], [0, -14], [14, -19], [28, -13], [40, -15], [40, 4, 1]])),
    pon('Fierros', '#6b3a2a', [varilla(-25.4, 3, -0.6, 19), varilla(-23.2, 3, 0.4, 22), varilla(-20.4, 3, 1.4, 17.6), varilla(-18.6, 3, 1, 21)]), linea('Estribos', '#6b3a2a', 0.5, ['M-26.2 -4L-17.6 -4.4', 'M-26.2 -8.6L-17.4 -9']),
    // el cordel va del fierro a un palo, fuera del botón
    linea('Cordel', '#f7ead0', 0.5, 'M-22.8 -17.6C-8 -13.8 12 -14.4 34 -20.4'),
    pon('Polo tendido', '#f7ead0', q([[3.4, -14.8, 1], [7, -14.9, 1], [8.6, -13.6], [10.4, -15, 1], [14, -15.4, 1], [17, -11, 1], [14.2, -9.2, 1], [13.4, -10.4, 1], [13.9, -2, 1], [4.6, -1.8, 1], [4.6, -10, 1], [3.6, -8.8, 1], [0.8, -10.6, 1]])),
    pon('Pantalón tendido', '#1d4f86', q([[18.4, -16.2, 1], [26.4, -17.8, 1], [28.4, -2, 1], [24.4, -1.6, 1], [23, -10.4, 1], [22.4, -1.4, 1], [18.2, -1.4, 1]])), pon('Pantalón, basta', '#8fb4d6', q([[18.2, -2.6, 1], [22.5, -2.6, 1], [22.4, -1.4, 1], [18.2, -1.4, 1]])),
    pon('Ganchos', '#e8a33a', [[4.6, -15], [12.6, -15.6], [19.4, -16.7], [25.6, -18]].map(([x, y]) => caja(x - 0.4, y - 0.9, 0.8, 2.2))),
    // el perro
    pon('Perro, atrás', '#8f5526', [pose(A.hombros, L), pose(A.parada, L)]), pon('Perro, cabeza', '#c07a36', pose(A.cabeza, L)), pon('Oreja por dentro', '#5b3216', pose({ n: [[-11.6, -19.6, 1], [-13.4, -26], [-12.6, -32.4, 1], [-7.6, -27], [-5, -22.6, 1]] }, L)), pon('Oreja caída', '#8f5526', pose(A.caida, L)), pon('Lista del hocico', '#f7ead0', pose(A.lista, L)),
    pon('Ojos y nariz', '#22140e', [pose(A.ojoI, L), pose(A.ojoD, L), pose(A.nariz, L), pose({ p: [[0, 3.6, 0.5], [0, 5, 0.6]] }, L)]), pon('Brillo', '#f7ead0', [ov(-6.6 - 5.4 * 0.72, -0.2 - 11.6 * 0.72, 0.36), ov(-6.6 + 6.2 * 0.72, -0.2 - 11.6 * 0.72, 0.36)]),
    // el gato, dormido
    pon('Gato', '#4b4f57', [q([[6.8, 2.4, 1], [6.4, -1], [8.6, -4.6], [13, -6.2], [18, -5.6], [21.4, -2.8], [22, 2.4, 1]]), q([[6, 0], [5.6, -3], [6, -6.4, 1], [8, -4.8], [9.8, -4.8], [12, -6.2, 1], [12.2, -2.8], [11.6, 0.4], [8.8, 1.8]]), pincelada([[20.6, 1, 2], [23, 3, 1.9], [23.2, 6.8, 1.7], [21.8, 9, 1.2]])], { x: 2.4 }), pon('Gato, rayas', '#2b2d33', [pincelada([[14, -6, 0.2], [14.6, -4, 0.8], [14.2, -2.4, 0.2]]), pincelada([[16.8, -5.8, 0.2], [17.6, -3.6, 0.8], [17.2, -2, 0.2]]), pincelada([[19.4, -4.6, 0.2], [20, -2.8, 0.7], [19.6, -1.4, 0.2]]), pincelada([[6.8, -1.4, 0.2], [7.6, -0.9, 0.45], [8.4, -1.4, 0.2]]), pincelada([[9.6, -1.4, 0.2], [10.4, -0.9, 0.45], [11.2, -1.4, 0.2]])], { x: 2.4 }),
    // el muro
    pon('Mezcla', '#b9a48d', [caja(-40, 2.6, 80, 40), caja(-27.4, 0.4, 11, 3)]), pon('Ladrillos', '#c2552f', a), pon('Ladrillos claros', '#d16a3c', b), pon('Ladrillos quemados', '#a8452a', c), pon('Filo del muro', '#d8c6ae', caja(-40, 1.8, 80, 1.2)),
    pon('Patas', '#c07a36', [pose({ n: [[-13, -2], [-8, -3], [-5.6, 0], [-5.8, 5], [-8.6, 6.6], [-12.4, 6], [-13.8, 2]] }, { ...L, x: -10.4 }), pose({ n: [[13, -2], [8, -3], [5.6, 0], [5.8, 5], [8.6, 6.6], [12.4, 6], [13.8, 2]] }, { ...L, x: -2.8 })]), pon('Patas, dedos', '#5b3216', [-18.4, -16.6, 3.6, 5.4].map((x) => pincelada([[x, 2.4, 0.3], [x + 0.1, 4.4, 0.5]]))),
    pon('Pared blanqueada', '#f7ead0', q([[-23.6, 8.2, 1], [-21, 8.6], [-8, 7.8], [4, 8.4], [17, 7.6], [23.8, 8.4, 1], [23.2, 12], [24, 16], [23.4, 20.6, 1], [12, 21.4], [0, 20.8], [-14, 21.6], [-23.2, 20.9, 1], [-22.8, 16]])),
    linea('Pared, juntas', '#e3d3b6', 0.5, ['M-23 11L23.4 10.8', 'M-23 14.9L23.6 14.8', 'M-23 18.8L23.2 18.7', ...[-17.9, -9.3, -0.7, 7.9, 16.5].flatMap((x) => [`M${n(x)} 11v3.9`, `M${n(x + 4.3)} 14.9v3.9`, `M${n(x + 4.3)} 8.2v2.8`])]),
    text('aquí mandan ellos', { name: 'Pintado en la pared', font: 'Permanent Marker', size: 5.6, color: '#1d4f86', y: 14.6, rot: -1, maxW: 42 }),
  ] as Layer[]; }) };
