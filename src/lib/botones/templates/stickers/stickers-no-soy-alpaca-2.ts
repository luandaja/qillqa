import { azar, boton, curva, girar, hoja, linea, ov, pincelada, pon, text, type Layer, type Nodo } from '../../../proyectos/plantillas/_taller/_b';
// llama de perfil, con la lana a buril: cada mechón es un corte que entra fino, engorda y sale fino
const CR = '#f6ead2', T = '#4a2a1c', M = '#c99a63';
const atras = (y: number) => -8.6 - Math.max(0, y + 8) * 0.13 - Math.sin(Math.max(0, y + 10) * 0.16) * 1.2, frente = (y: number) => 2.4 + Math.max(0, y - 6) * 0.1;
const lana = () => { const r = azar(31), out: string[] = []; for (let y = -8; y < 31; y += 2.15) { const a = atras(y), b = frente(y) + (y < 4 ? -1.6 : 0); for (let x = a + 1.1; x < b - 1.9; x += 2.05) { const X = x + r(-0.4, 0.4) + (Math.round(y / 2.15) % 2 ? 1 : 0), Y = y + r(-0.4, 0.4), l = r(2, 3.2), t = (X - a) / (b - a); out.push(hoja([X, Y], [X + (t - 0.62) * 1.7, Y + l], r(0.28, 0.5), (t - 0.5) * 0.5, 0.55)); } } return out; };
const borde = (): Nodo[] => { const p: Nodo[] = []; for (let y = 32, i = 0; y > -11; y -= 3.1, i++) { p.push([atras(y) - 0.2, y, 1], [atras(y - 1.2) - 1.1, y - 1.4]); } return p; };
export default { order: 7, style: 'Andino', occasion: 'Día del Cusco', id: 'stickers-no-soy-alpaca-2', name: 'No soy alpaca (perfil)',
  make: (s: any) => boton(s, '#2c6a5d', () => [
    ...girar([
      pon('Oreja de atrás', M, curva([[-4.6, -13.4, 1], [-6, -18.6], [-4.6, -24], [-1.2, -27, 1], [-1.8, -22], [-0.6, -16, 1]])),
      pon('Cuello', CR, curva([...borde(), [-7.4, -12.4], [-3, -15.4], [3, -14, 1], [4, 2, 1], [2.6, 6], [3.2, 14], [4.4, 22], [6.4, 32, 1]])),
      pon('Cabeza', CR, curva([[-6, -10], [-3.4, -14.4], [1.4, -15.6], [5.4, -13.8], [9, -10.6], [13.4, -8.4], [17.4, -6.4], [19.2, -3.8], [18.6, -1.4], [17.2, -0.4], [17.4, 1], [15.4, 2.6], [11, 3], [6.6, 4], [3, 6.4], [-3, 4]])),
      pon('Lana a buril', T, lana()), pon('Oreja', CR, curva([[-3.6, -13, 1], [-3.8, -18.4], [-1.4, -23.6], [3.2, -26.6, 1], [2.2, -21.4], [2.8, -17.4], [1.8, -13.4, 1]])), pon('Oreja por dentro', M, curva([[-1.8, -14, 1], [-1.8, -18.4], [-0.2, -22.4], [1.8, -24.2], [1, -20.4], [1.2, -17], [0.4, -14, 1]])),
      // flequillo, cara y hocico
      pon('Flequillo', CR, [hoja([-2.6, -15], [6.6, -11.4], 2.6, -1.2), hoja([-1, -16], [8, -13], 2.2, -1), hoja([-3, -13.6], [4.4, -8.6], 2.4, -0.6)]), pon('Flequillo a buril', T, [hoja([-1.4, -15.4], [6.2, -12.6], 0.42, -1), hoja([-1.4, -14], [5.6, -10.8], 0.42, -0.8), hoja([-2, -12.6], [3.6, -8.8], 0.42, -0.5), hoja([0.8, -16.2], [7.4, -13.8], 0.36, -0.8)]),
      pon('Cara a buril', T, [hoja([3.6, 3], [9.6, 1.6], 0.4, 0.6), hoja([2.6, 0.8], [7, 0.2], 0.4, 0.5), hoja([9.6, -8.6], [14, -6.6], 0.34, -0.2), hoja([10, -6.4], [14, -5], 0.34, -0.2), hoja([1.4, -1.6], [5, -1.8], 0.36, 0.4), hoja([0.8, 3], [3.6, 4.4], 0.4, 0.4)]),
      pon('Ojo y hocico', T, [curva([[5.2, -6.8, 1], [6.8, -8.8], [9.4, -8, 1], [9, -5.8], [6.8, -5.2]]), pincelada([[4, -6.6, 0.3], [6.4, -9.4, 0.8], [9.6, -8.6, 0.7], [11, -9.2, 0.15]]), pincelada([[8.8, -9, 0.4], [10.8, -10.6, 0.1]]), pincelada([[7.4, -9.4, 0.4], [8.8, -11.2, 0.1]]), pincelada([[17, -4.8, 0.3], [16, -3.6, 0.9], [16.6, -2.8, 0.2]]), pincelada([[18, -0.9, 0.5], [15.4, -0.9, 0.6], [12, 0.2, 0.5], [10.4, -0.6, 0.15]])]), pon('Brillo del ojo', CR, ov(7.8, -7.4, 0.5)),
      // etiqueta de la oreja
      ...girar([pon('Etiqueta', '#f0b52e', 'M-1.6 0L1.6 0L5.6 3V9.4H-5.6V3Z' + ov(0, 1.8, 0.8), { holes: true }), linea('Hilo', '#f0b52e', 0.5, 'M0 1.6C-0.6 0 0 -1 0.6 -2'), text('llama', { name: 'Etiqueta, texto', font: 'DM Serif Display', size: 3.9, color: T, y: 6, maxW: 9.6 })], 16, -6.2, -17.4),
    ], 0, -3.4, 2.4),
    text('no soy\nalpaca', { name: 'Frase', font: 'DM Serif Display', size: 5.6, color: CR, x: 12.9, y: 12.4, maxW: 21 }),
  ] as Layer[]) };
