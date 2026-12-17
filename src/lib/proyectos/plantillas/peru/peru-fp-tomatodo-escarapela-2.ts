import { cada, n, ov, pon, text, type Pt } from '../_taller/_b';
import { cola, recorte } from '../_taller/_patria-escarapela';
// la escarapela prendida arriba y las dos colas de la cinta cayendo por el vaso, una más larga que la otra
const R = '#c3242f', W = '#f8f8f6', CY = -19.4, L = [[-0.5, -0.17], [0.17, 0.5]] as const;
const COLAS: [Pt, Pt, Pt, Pt][] = [[[-9, CY + 27], [-13, 18], [-5, 26], [-13.5, 44]], [[9, CY + 27], [14, 20], [3, 32], [12.4, 48]]];
export default { order: 14, id: 'peru-fp-tomatodo-escarapela-2', name: 'Escarapela con colas', style: 'Ilustrado', occasion: 'Fiestas Patrias', product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({ layers: [
    pon('Colas, lista blanca', W, COLAS.map((q) => cola(q, 18, [[-0.2, 0.2]]))), pon('Colas, listas rojas', R, COLAS.map((q) => cola(q, 18, L))),
    pon('Cinta blanca', W, ov(0, CY, 26)),
    pon('Cinta roja', R, recorte({ r0: 25.4, r1: 35.4, k: 28, semilla: 11 }, 0.32, 0, CY, 0.16, (a) => a > 142 && a < 218), { holes: true }),
    pon('Pliegues de la cinta blanca', R, cada(24, (i) => { const a = (i / 24) * 6.2832, q = (r: number, d: number) => `${n(Math.sin(a + d) * r)} ${n(CY - Math.cos(a + d) * r)}`; return `M${q(18.2, 0)}L${q(25.6, -0.05)}L${q(25.6, 0.03)}Z`; })),
    pon('Centro', R, ov(0, CY, 17.4)),
    text('Ximena', { name: 'Nombre', font: 'DM Serif Display', size: 11, color: W, y: CY - 0.2, maxW: 30.5 }),
  ] }) };
