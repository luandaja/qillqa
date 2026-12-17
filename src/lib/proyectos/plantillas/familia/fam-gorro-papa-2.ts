import { curva, ov, pon, text, type Nodo } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// galones de rango hechos con lo de la casa: cada V invertida es una herramienta doblada en la punta
const A = '#1f2b4d', G = 0.36, c = Math.cos(G), s = Math.sin(G);
const brazo = (y: number, d: 1 | -1) => (p: Nodo[]) => curva(p.map(([u, v, e]): Nodo => { const X = d * (u * c - v * s), Y = y + u * s + v * c; return e ? [X, Y, 1] : [X, Y]; }));
const aqui = (y: number, d: 1 | -1, u: number, v: number, r: number) => ov(d * (u * c - v * s), y + u * s + v * c, r);
const asta = (y: number, L: number, g: number) => { const x = (u: number, v: number) => u * c - v * s, Y = (u: number, v: number) => y + u * s + v * c, k = g / c; return `M0 ${y}L${x(L, 0)} ${Y(L, 0)}L${x(L, g)} ${Y(L, g)}L0 ${y + k}L${-x(L, g)} ${Y(L, g)}L${-x(L, 0)} ${Y(L, 0)}Z`; };
const y1 = -26.6, y2 = -14.8, y3 = -3.4;
const LLAVE: Nodo[] = [[20, 0.2, 1], [24, -1.6], [28.6, -2.2], [33, -1.2, 1], [32.8, 0.9, 1], [28.8, 0.8, 1], [27.8, 2.2], [28.8, 3.6, 1], [32.8, 3.5, 1], [33, 5.6, 1], [28.6, 6.6], [24, 6], [20, 4.2, 1]];
export default { order: 10, id: 'fam-gorro-papa-2', name: 'Rango: papá (herramientas)', style: 'Gráfico', occasion: 'Día del Padre', product: 'gorro', zone: 'frente', base: '#c9b48a',
  make: () => ({ layers: justas([
    pon('Cucharón', A, [asta(y1, 23, 3.2), brazo(y1, 1)([[22, -0.6, 1], [37.4, -0.6, 1], [36.4, 3.2], [32.6, 6], [27, 6], [23, 3.4]]), brazo(y1, -1)([[21, 0, 1], [23, 0, 1], [23, 3.2, 1], [21, 3.2, 1]])]), pon('Cucharón, mango', A, [brazo(y1, -1)([[22, 0, 1], [28, -1.4], [33.4, -0.6], [34.6, 1.6], [33.4, 3.8], [28, 4.6], [22, 3.2, 1]]), aqui(y1, -1, 31, 1.6, 1.3)], { holes: true }),
    pon('Llave', A, [asta(y2, 23, 4.4), brazo(y2, 1)(LLAVE), brazo(y2, -1)(LLAVE)]),
    pon('Plancha, cable y enchufe', A, [asta(y3, 24, 2.6), brazo(y3, 1)([[22, 0.4, 1], [25, -2.6, 1], [30, -2.6, 1], [30, 5.2, 1], [25, 5.2, 1], [22, 2.4, 1]]), brazo(y3, 1)([[29.6, -1.6, 1], [34.4, -1.6, 1], [34.4, 0, 1], [29.6, 0, 1]]), brazo(y3, 1)([[29.6, 2.6, 1], [34.4, 2.6, 1], [34.4, 4.2, 1], [29.6, 4.2, 1]])]),
    pon('Plancha', A, [brazo(y3, -1)([[20.4, 7.4, 1], [20.4, 2], [21.4, -1.8], [24.4, -2.9], [31, -2.9], [33.2, -1.8], [35.6, 1.6], [40.6, 7.4, 1]]), brazo(y3, -1)([[23.2, 1.6, 1], [24, -0.7, 1], [30.6, -0.7, 1], [32, 1.6, 1]]), brazo(y3, -1)([[22.4, 4.2, 1], [35.8, 4.2, 1], [36.6, 5.5, 1], [22.4, 5.5, 1]])], { holes: true }),
    text('15 años', { name: 'Años de servicio', font: 'Alfa Slab One', size: 11.6, color: A, x: 6.6, y: 19.6, maxW: 60 }) ]) }) };
