import { cada, curva, ov, pincelada, pon, text, type Nodo } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// la «o» es un qantu de frente: cinco lóbulos que se montan, con la garganta calada
const V = '#1f8a4c', R = '#c3242f', S = 30, X = -46.4;
const x0 = 22.3, y0 = 1.2, k = 0.86;
const lob = (g: number) => { const a = (g * Math.PI) / 180, q = (u: number, v: number): [number, number] => [x0 + (Math.cos(a) * u - Math.sin(a) * v) * k, y0 + (Math.sin(a) * u + Math.cos(a) * v) * k]; const P = (p: Nodo[]) => curva(p.map(([u, v, e]): Nodo => e ? [...q(u, v), 1] : q(u, v))); return P([[3.4, -1.7, 1], [6.6, -4], [10, -4.9], [11.9, -2.6], [11.2, 0, 1], [11.9, 2.6], [10, 4.9], [6.6, 4], [3.4, 1.7, 1]]); };
export default { order: 4, id: 'pri-gorro-en-flor-2', name: 'En flor (qantu)', style: 'Tipográfico', occasion: 'Primavera', product: 'gorro', zone: 'frente', base: '#f4f2ec',
  make: () => ({ layers: justas([ text('en fl', { name: 'Frase, comienzo', font: 'DM Serif Display', size: S, color: V, x: X + (1.923 * S) / 2, y: 0, maxW: 60 }), text('r', { name: 'Frase, final', font: 'DM Serif Display', size: S, color: V, x: 33.4 + (0.441 * S) / 2, y: 0, maxW: 15 }),
    pon('Qantu de frente', R, [...cada(5, (i) => lob(-90 + i * 72))]), pon('Estambres', R, [...cada(5, (i) => { const a = ((-54 + i * 72) * Math.PI) / 180; return ov(x0 + Math.cos(a) * 1.5, y0 + Math.sin(a) * 1.5, 0.75); })]) ]) }) };
