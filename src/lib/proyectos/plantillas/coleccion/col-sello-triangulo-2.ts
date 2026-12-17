import { cada, curva, lleva, linea, n, ov, pincelada, pon, text, type Nodo } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { cerca, claro } from '../_coleccion';
// la ola entera es la silueta: sube en una sola curva, rompe arriba y cae hueca
const OLA: Nodo[] = [[-29, 22.6, 1], [-22, 15.6], [-15.4, 5.4], [-9.4, -5], [-2, -12.4], [6.6, -15.4], [14.6, -13.6], [20, -8.4], [21.6, -2.6, 1], [17, -6.4], [12, -6.6], [9, -2.4], [9.6, 4.4], [14.4, 12], [21.6, 18.6], [29, 22.6, 1]];
const b = (p: Nodo[]) => curva(lleva(p, -5.4, -16, 1, -33)), bl = (p: Nodo[]) => curva(lleva(p, -5.4, -16, 1, -33), true);
export default { order: 18, id: 'col-sello-triangulo-2', name: 'Sello de viaje: ola', style: 'Colección', occasion: 'Viajes', product: 'sticker', zone: 'contorno', base: claro, edge: 1.5,
  make: () => ({ layers: justas([
    pon('Ola', cerca, curva(OLA)),
    linea('Agua que sube', claro, 0.42, [[[-17.4, 11.8], [-11.4, 1.8], [-4, -7.2], [5.4, -11.8], [12.6, -10.9]], [[-11.2, 11.8], [-5.4, 1.6], [0.4, -5], [6.2, -8.8]], [[-5.4, 11.8], [0, 2.6], [3.4, -2.6], [6.4, -5.6]], [[0.2, 11.8], [3.4, 5.4], [6, -0.8]], [[5.6, 11.8], [7.2, 8.4], [7.6, 5.4]]].map((p) => curva(p as unknown as Nodo[], true))),
    pon('Espuma', claro, [...cada(9, (i) => { const t = i / 8, x = 11.6 + t * 8.6, y = -11.6 + t * t * 7.6; return ov(x, y, 0.95 - t * 0.35, 0.8 - t * 0.25); })]), pon('Gotas', cerca, [ov(23.6, -5.6, 0.8), ov(24.6, -1.4, 0.55), ov(20.6, -12.8, 0.7), ov(24, -9.6, 0.45)]),
    // caballito de totora bajando por la cresta, con su pescador de rodillas
    pon('Caballito', cerca, b([[-13.4, -1, 1], [-10, 1.6], [-2, 2.3], [5, 1.4], [10.4, -2.6], [14.4, -8, 1], [12.4, -3.4], [8.6, 2.2], [3, 5.2], [-4, 6], [-11, 4.6], [-13.8, 2.4, 1]]), { stroke: 0.5, strokeColor: claro }), linea('Caballito, amarras', claro, 0.45, [[-10.6, 2, -10.8, 4.4], [-7, 2.3, -7.2, 5.4], [-3.4, 2.5, -3.4, 5.8], [0.2, 2.3, 0.6, 5.5], [3.6, 1.9, 4.6, 4.4], [6.8, 0.4, 8.2, 2.6]].map(([x, y, u, v]) => bl([[x, y], [u, v]]))),
    pon('Pescador', cerca, [b([[-5.2, 1.8, 1], [-4.6, -1], [-2.6, -2.2], [-2.8, -6.4], [-1, -8.6], [1.4, -7.8], [2, -4.4], [1.4, -1.6], [3, 1.2, 1]]), b([[-0.6, -9.4], [-0.6, -11.6], [1.2, -12.4], [2.8, -11], [2.4, -9.2], [1, -8.6]]), pincelada(lleva([[1, -7], [4.4, -5.6], [7, -7.4]], -5.4, -16, 1, -33).map(([x, y], i) => [x, y, 1.3 - i * 0.2] as const))]), linea('Remo', cerca, 0.7, bl([[1.8, -12.6], [10, -2.8]])),
    text('HUANCHACO', { name: 'Lugar', font: 'Anton', size: 5.8, spacing: 0.7, color: claro, x: -0.4, y: 15.9, maxW: 34 }), text('N.º 3', { name: 'Número', font: 'Space Grotesk Variable', weight: 700, size: 3.1, color: claro, x: -9.6, y: 20.4, maxW: 10 }), text('20.01.27', { name: 'Fecha', font: 'Space Grotesk Variable', weight: 700, size: 3.1, color: claro, x: 6, y: 20.4, maxW: 18 }),
  ]) }) };
