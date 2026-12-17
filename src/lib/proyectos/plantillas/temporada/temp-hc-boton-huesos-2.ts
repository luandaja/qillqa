import { arco, boton, cada, caja, curva, linea, n, ov, pon, type Layer, type Nodo } from '../_taller/_b';
import { RASGUEO, mano } from '../_taller/_todos-mano';
// la guitarra llena el botón; la mano cae sobre la boca y rasguea. La frase sigue el canto de la caja
const K = 0.225, m = mano(RASGUEO, { x: -5.2, y: -15.6, k: K, g: -14, aire: 0.3 });
const roseta = cada(40, (i) => { const a = (i / 40) * 6.2832, q = (r: number, d: number) => `${n(5 + Math.cos(a + d) * r)} ${n(1 + Math.sin(a + d) * r)}`; return `M${q(11.6, 0)}L${q(12.6, 0.05)}L${q(13.6, 0)}L${q(12.6, -0.05)}Z`; });
const veta = (x: number, y: number, l: number) => `M${n(x)} ${n(y)}C${n(x + l * 0.3)} ${n(y - 0.5)} ${n(x + l * 0.6)} ${n(y + 0.4)} ${n(x + l)} ${n(y)}`;
export default { order: 20, id: 'temp-hc-boton-huesos-2', name: 'Criollo hasta los huesos (guitarra)', style: 'Ilustrado', occasion: 'Halloween y Canción Criolla',
  make: (s: any) => boton(s, '#1a0f12', () => [
    pon('Canto de la caja', '#7a2f12', ov(0, -7, 29.4)), pon('Tapa de madera', '#e07a26', ov(0, -7.6, 28.4)), pon('Filete', '#fbeecb', ov(0, -7.6, 27.2) + ov(0, -7.6, 26.5), { holes: true }),
    linea('Vetas', '#c9641b', 0.35, [veta(-26, -17, 14), veta(-24, -10.4, 10), veta(-27, 6.6, 12), veta(-20, 11.6, 12), veta(14, -20, 13), veta(18, 10.4, 8), veta(-12, -25, 14), veta(-27, -3.6, 9), veta(-8, 15.6, 9)]),
    pon('Roseta', '#5a1f12', ov(5, 1, 14.4) + ov(5, 1, 10.8), { holes: true }), pon('Roseta, taracea', '#fbeecb', roseta), pon('Boca', '#1a0f12', ov(5, 1, 10.6)),
    pon('Puente', '#5a1f12', caja(-24.4, -6.6, 3.9, 15.8)), pon('Cejuela del puente', '#fbeecb', caja(-21.7, -5.4, 0.8, 13.4)),
    linea('Cuerdas, sombra', '#5a1f12', 0.5, cada(6, (i) => `M-21.2 ${n(-4.6 + i * 2.3 + 0.8)}H40`), { opacity: 0.33 }), linea('Cuerdas', '#f2cf86', 0.42, cada(6, (i) => `M-21.3 ${n(-4.6 + i * 2.3)}H40`)),
    pon('Sombra de la mano', '#2a0f0a', mano(RASGUEO, { x: -4.2, y: -14.2, k: K, g: -14, aire: 0.1 }).d, { opacity: 0.4 }),
    pon('Mano de hueso', '#fbeecb', m.d), pon('Mano, sombra', '#d9b981', m.sombra),
    arco('criollo hasta los huesos', 25.7, 'abajo', { name: 'Frase', font: 'DM Serif Display', size: 5, color: '#fbeecb', spacing: 0.12, maxW: 58 }),
  ] as Layer[]) };
