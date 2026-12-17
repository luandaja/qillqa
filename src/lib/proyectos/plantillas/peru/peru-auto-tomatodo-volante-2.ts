import { cada, curva, linea, lleva, n, ov, pon, text, type Nodo, type Pt } from '../_taller/_b';
import { enCaja } from '../_taller/_area';
import { cola, recorte } from '../_taller/_patria-escarapela';
// el tablero de cualquier taxi cusqueño: espejo, rosario y escarapela, que en la curva se van los dos para el mismo lado
const P = '#b9bcc1', R = '#c3242f', G = 10, BAJA = -31.4;
const ESPEJO: Nodo[] = [[-36, -42.8], [-33.4, -51.4], [-20, -52.8], [0, -53.2], [20, -52.8], [33.4, -51.4], [36, -42.8], [32.8, -33.6], [18, -32.2], [0, -31.8], [-18, -32.2], [-32.8, -33.6]];
const VIDRIO = (k: number): Nodo[] => ESPEJO.map(([x, y]) => [x * (1 - k / 36), -42.4 + (y + 42.4) * (1 - k / 10.4)]);
const gira = (x: number) => (u: number, v: number): Pt => { const [[a, b]] = lleva([[u, v]], x, BAJA, 1, G); return [a, b]; };
const X0 = -8, q = gira(X0), e = gira(26);
const lado = (s: number) => cada(8, (i): Pt => { const t = 0.13 + (i * 0.8) / 7; return q(s * 12.4 * Math.sin(Math.PI * t ** 1.3), 1.5 + 46 * t); });
const [M0, M1] = q(0, 51.6), [E0, E1] = e(0, 32);
const cinta = (g: number, l: number): [Pt, Pt, Pt, Pt] => [e(g * 4.6, 42), e(g * 7.6, 52), e(g * 3 - 1, 58), e(g * 8 - 1, l)];
const listas = (k: readonly (readonly [number, number])[]) => [cola(cinta(-1, 76), 10.4, k), cola(cinta(1, 83), 10.4, k)];
export default { order: 22, id: 'peru-auto-tomatodo-volante-2', name: 'Al volante (retrovisor)', style: 'Gráfico', occasion: 'Para el auto', product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({ layers: enCaja(74, 108, [
    pon('Espejo', P, curva(ESPEJO) + curva(VIDRIO(2.4)) + curva(VIDRIO(3.6)), { holes: true }),
    text('Don Mario', { name: 'Nombre', font: 'Pacifico', size: 11.4, color: '#c3242f', x: 0, y: -41.8, maxW: 52 }),
    linea('Cordón', P, 1.5, [`M${e(0, -1).map(n).join(' ')}L${e(0, 18).map(n).join(' ')}`]),
    pon('Cuentas', P, [q(0, 2.2), ...lado(1), ...lado(-1)].map(([x, y]) => ov(x, y, 2.25))), pon('Medalla', R, ov(M0, M1, 3.6, 4)),
    pon('Cruz', R, curva(lleva([[-2.1, 57.4, 1], [2.1, 57.4, 1], [2.1, 63, 1], [7.4, 63, 1], [7.4, 67.2, 1], [2.1, 67.2, 1], [2.1, 81, 1], [-2.1, 81, 1], [-2.1, 67.2, 1], [-7.4, 67.2, 1], [-7.4, 63, 1], [-2.1, 63, 1]], X0, BAJA, 1, G))),
    pon('Escarapela, colas', R, listas([[-0.5, -0.17], [0.17, 0.5]])), pon('Escarapela, colas, lista', P, listas([[-0.17, 0.17]])),
    pon('Escarapela, cinta blanca', P, ov(E0, E1, 11)), pon('Escarapela, cinta roja', R, recorte({ r0: 10.2, r1: 15.8, k: 18, semilla: 11 }, 0.32, E0, E1, 0.2, (a) => a > 130 && a < 235), { holes: true }), pon('Escarapela, centro', R, ov(E0, E1, 6)),
  ]) }) };
