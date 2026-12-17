import { cada, girar, caja, curva, lleva, ov, pincelada, pon, text, type Nodo } from '../_taller/_b';
// la puerta de la casa: un par por cada uno y el plato del perro, sobre el felpudo
const W = '#f8f8f6', K = 0.93, Y = 5, en = (x: number, f: Nodo[]) => curva(lleva(f, x, Y, K)), cj = (x: number, a: number, b: number, w: number, h: number) => caja(x + a * K, Y + b * K, w * K, h * K), tira = (x: number, p: [number, number, number][]) => pincelada(p.map(([a, b, w]) => [x + a * K, Y + b * K, w * K] as const));
const BOTIN: Nodo[] = [[0, 0, 1], [0, -8, 1], [1.4, -14], [0.4, -38, 1], [8, -40], [17.4, -38, 1], [18, -24], [23, -18], [31, -15], [35.6, -10], [36, 0, 1]];
const TACO: Nodo[] = [[0, -29, 1], [3.4, -30], [8, -21], [15, -12], [22, -8.6], [30, -7.4], [34.6, -3], [33.6, 0, 1], [23, 0], [15, -4], [8, -13], [5.8, -13.4, 1], [4, 0, 1], [1, 0, 1], [0.4, -16]];
const ZAPA: Nodo[] = [[0, 0, 1], [0, -8], [1.6, -19], [5.6, -22.4, 1], [10, -18.6], [15.4, -20.6, 1], [21.4, -13.6], [30, -10.6], [34.8, -6.4], [35, 0, 1]];
export default { order: 19, id: 'peru-auto-esquina-familia-2', name: 'La puerta de la casa', style: 'Ilustrado', occasion: 'Para el auto', product: 'auto', zone: 'esquina', base: '#25282d',
  make: () => { const a = -74, b = -37.6, c = -5, d = 29.4, e = 51; return { layers: girar([
    pon('Botín', W, [en(a, BOTIN), cj(a, 2.6, -7.6, 30.6, 2.8), ...[-33, -27.4, -21.8].map((y) => tira(a, [[11, y + 1.4, 2.6], [17, y - 0.6, 2.6]])).map((p) => p)], { holes: true }),
    pon('Taco', W, en(b, TACO)), pon('Zapatilla', W, [en(c, ZAPA), cj(c, 2.6, -6.4, 29.6, 2.8), tira(c, [[9, -8, 2.6], [13, -14.4, 2.6]]), tira(c, [[14.4, -8, 2.6], [17.6, -13, 2.6]])], { holes: true }),
    pon('Ojotitas', W, [cj(d, 0, -4, 21, 4), tira(d, [[2.4, -3, 2.8], [6.4, -9, 2.8], [10.6, -11.4, 2.8]]), tira(d, [[9.6, -3, 2.8], [9.8, -8, 2.8], [10.6, -11.4, 2.8], [16, -12.6, 2.6], [19.4, -9, 2.6], [19.4, -3, 2.6]])]),
    pon('Plato del perro', W, [en(e, [[0, 0, 1], [2.6, -8.6, 1], [22.6, -8.6, 1], [25.2, 0, 1]]), en(e, [[4, -10.8, 1], [6.6, -14.4], [10, -14], [12.6, -16.6], [16.4, -14.6], [19, -14.4], [21.2, -10.8, 1]])]),
    pon('Felpudo', W, [curva([[-70, 10, 1], [70, 10, 1], [74, 58, 1], [-74, 58, 1]]), ...cada(19, (i) => { const x = -71 + i * 7.9; return caja(x - 1.5, 61, 3, 7); })]),
    text('Jacobo', { name: 'Apellido', font: 'Fraunces Variable', weight: 900, size: 39, color: '#2763b3', y: 31, maxW: 132 }) ], 0, 0, -17) }; } };
