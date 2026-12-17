import { azar, boton, cada, curva, gota, hoja, linea, lleva, n, ov, pincelada, pon, text, type Layer, type Nodo, type Pt } from '../_taller/_b';
import { ligero } from '../lugares/_retablo';
// el botón es el pan: la wawa fajada, con su carita de yeso, masa trenzada y grageas
const M = { masa: '#d98d34', luz: '#f3bd63', tostado: '#a95a1b', hondo: '#743610' }, r = azar(23);
/** Masa trenzada a lo largo de una línea: lomos que se montan uno sobre otro. */
const trenza = (nombre: string, p: (t: number) => Pt, k: number, w: number): Layer[] => { const L = cada(k, (i) => { const t = (i + 0.5) / k, [x, y] = p(t), [a, b] = p(t + 0.004), g = Math.atan2(b - y, a - x), s = i % 2 ? 1 : -1, q = (u: number, v: number): Nodo => [x + u * Math.cos(g) - v * s * Math.sin(g), y + u * Math.sin(g) + v * s * Math.cos(g)]; return { q }; });
  const lomo = (m: number) => L.filter((_, i) => i % 2 === m).map(({ q }) => curva([q(-w * 0.62, -w * 0.5), q(-w * 0.1, -w * 0.62), q(w * 0.5, -w * 0.1), q(w * 0.78, w * 0.4), q(w * 0.2, w * 0.56), q(-w * 0.5, w * 0.1)]));
  return [pon(nombre + ', cabo de abajo', '#c97d2a', lomo(0), { stroke: 0.4, strokeColor: M.hondo }), pon(nombre, M.masa, lomo(1), { stroke: 0.4, strokeColor: M.hondo }), pon(nombre + ', brillo', M.luz, L.map(({ q }) => { const [a, b] = q(-w * 0.34, -w * 0.3), [c, d] = q(w * 0.42, w * 0.2); return hoja([a, b], [c, d], w * 0.24, 0.1); }))]; };
const recta = (a: Pt, b: Pt, c = 0) => (t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 4 * c * t * (1 - t)], aro = (R: number, cx: number, cy: number) => (t: number): Pt => [cx + Math.cos(t * 6.2832) * R, cy + Math.sin(t * 6.2832) * R];
const CY = -10.6, gragea = ['#e8488a', '#fff7e6', '#3f86c9', '#f7d23e', '#4fa65a'];
const sitio: Pt[] = []; for (let i = 0; i < 2600 && sitio.length < 74; i++) { const x = r(-32, 32), y = r(-30, 31), d = Math.hypot(x, y - CY); if (d < 15 || (Math.abs(x) < 20.5 && y > 11.2 && y < 23.4) || Math.abs(Math.abs(x) * 0.36 - y + 5.4) < 0 || sitio.some(([a, b]) => Math.hypot(a - x, b - y) < 2.7)) continue; const faja = [-1, 1].some((s) => { const t = Math.max(0, Math.min(1, ((x * s + 24) * 48 + (y - 0.6) * 9) / (48 * 48 + 81))); return Math.hypot(x * s + 24 - 48 * t, y - 0.6 - 9 * t) < 3; }); if (faja) continue; sitio.push([x, y]); }
export default { order: 13, id: 'san-boton-wawa-2', name: 'La wawa', style: 'Tipográfico', occasion: 'Todos los Santos',
  make: (s: any) => boton(s, M.masa, () => [
    pon('Pan, orilla tostada', M.tostado, 'M-40 -40H40V40H-40Z' + ov(0, 0, 25.4, 25.4), { holes: true }), pon('Pan, dorado', '#c67a28', ov(0, 0, 27, 27) + ov(0, 1, 22.6, 22.6), { holes: true }),
    pon('Pan, lustre', '#e6a247', [curva([[-20, 8], [-12, 5.4], [-4, 8.6], [-9, 11], [-17, 11.6]]), curva([[8, 7.6], [17, 5.8], [21.6, 9], [16, 11], [10, 10.4]])]),
    pon('Grageas, sombra', M.tostado, sitio.map(([x, y]) => ligero(ov(x + 0.15, y + 0.32, 0.72)))), ...gragea.map((c, i) => pon('Grageas ' + (i + 1), c, sitio.filter((_, j) => j % 5 === i).map(([x, y]) => ov(x, y, 0.68)))),
    ...trenza('Faja de un lado', recta([-25, -0.6], [25, 10.4]), 17, 3.7), ...trenza('Faja del otro lado', recta([25, -0.6], [-25, 10.4]), 17, 3.7),
    pon('Cabeza, sombra', M.hondo, ov(0, CY + 0.9, 14.2)), pon('Cabeza', M.masa, ov(0, CY, 13.6)), ...trenza('Trenza de la cabeza', aro(11.9, 0, CY), 23, 3.9),
    // careta de yeso pintada
    pon('Careta, sombra', M.hondo, ov(0, CY + 0.5, 9.9)), pon('Careta de yeso', '#fdf6e8', curva([[0, CY - 9.6], [6.6, CY - 7], [9.3, CY - 0.4], [7.2, CY + 6.4], [0, CY + 9.3], [-7.2, CY + 6.4], [-9.3, CY - 0.4], [-6.6, CY - 7]])), pon('Careta, vuelta', '#e6d8c0', curva([[7.6, CY - 5.4], [9.3, CY - 0.4], [7.2, CY + 6.4], [0, CY + 9.3], [-5.6, CY + 7.8], [0.6, CY + 7.8], [6, CY + 4.8], [8, CY - 0.2]])),
    pon('Pelo pintado', '#2b1712', curva([[-6.9, CY - 5.6], [-3.6, CY - 9], [0, CY - 9.6], [3.6, CY - 9], [6.9, CY - 5.6], [4.2, CY - 5.9], [2.4, CY - 7.2, 1], [1.4, CY - 5.2], [0, CY - 4.4, 1], [-1, CY - 5.6], [-2.2, CY - 7, 1], [-4.2, CY - 5.6]])),
    pon('Mejillas', '#f08a9a', [ov(-5.1, CY + 2.4, 1.8, 1.5), ov(5.1, CY + 2.4, 1.8, 1.5)]), pon('Ojos', '#2b1712', [ov(-3.2, CY - 0.6, 0.95, 1.15), ov(3.2, CY - 0.6, 0.95, 1.15), pincelada([[-5, CY - 2.9, 0.15], [-3.4, CY - 3.7, 0.5], [-1.8, CY - 3.1, 0.15]]), pincelada([[5, CY - 2.9, 0.15], [3.4, CY - 3.7, 0.5], [1.8, CY - 3.1, 0.15]])]), pon('Brillo de los ojos', '#ffffff', [ov(-2.9, CY - 1, 0.32), ov(3.5, CY - 1, 0.32)]),
    linea('Nariz', '#c9a98a', 0.42, `M-0.5 ${n(CY + 1.7)}Q0.1 ${n(CY + 2.5)} 0.7 ${n(CY + 1.6)}`), pon('Boca', '#d42a38', [curva([[-1.7, CY + 4.4], [-0.7, CY + 3.9], [0, CY + 4.2], [0.7, CY + 3.9], [1.7, CY + 4.4], [0, CY + 5.5]])]),
    text('Ximena', { name: 'Nombre', font: 'Pacifico', size: 10.4, color: '#fff9ec', y: 18.2, maxW: 36, shadowX: 0.35, shadowY: 0.6, shadowBlur: 0, shadowColor: M.hondo }),
  ] as Layer[]) };
