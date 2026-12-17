import { bg } from '../kit';
import { n, pon } from '../../../proyectos/plantillas/_taller/_b';
// ch'aska de faja: ocho rombos en cuadrícula de hilo. Cada hilera termina en punta, como el hilo que sube y baja en el telar.
const M = 7, H = 1.72, N = 15, LADO = H * 1.0;
const en = (x: number, y: number): '' | 'a' | 'b' | 'c' => { const X = Math.abs(x), Y = Math.abs(y), v = Y > X, u = v ? X : Y, w = (v ? Y : X) - u; if (u <= 0 || u > M || w <= 0 || w > M) return ''; const borde = Math.min(u, M - u, w, M - w), par = v === (x * y > 0); return borde < 2 ? par ? 'a' : 'b' : 'c'; };
const hileras = (c: string) => { let d = ''; for (let j = -N; j < N; j++) { let ini: number | null = null; for (let i = -N; i <= N; i++) { const t = i < N && en(i + 0.5, j + 0.5) === c; if (t && ini === null) ini = i; if (!t && ini !== null) { const x0 = ini * LADO, x1 = i * LADO, y = j * H; d += `M${n(x0 - 0.3)} ${n(y + H / 2)}L${n(x0 + 0.25)} ${n(y - 0.05)}H${n(x1 - 0.25)}L${n(x1 + 0.3)} ${n(y + H / 2)}L${n(x1 - 0.25)} ${n(y + H + 0.05)}H${n(x0 + 0.25)}Z`; ini = null; } } } return d; };
export default { order: 8, id: 'mini-estrella-2', name: 'Ch’aska', style: 'Mini', occasion: 'Logros', fits: ['round37', 'round25'],
  make: () => ({ bg: bg({ a: '#1c3470' }), layers: [ pon('Hilo amarillo', '#f6bd2c', hileras('a')), pon('Hilo blanco', '#fbf2dc', hileras('b')) ] }) };
