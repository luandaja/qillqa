import { azar, boton, cada, caja, linea, n, ov, pon, text, type Layer } from '../../../proyectos/plantillas/_taller/_b';
// la tapa del cajón es la cara: triplay, cuatro tornillos y la frase calada, por donde se ve lo oscuro de adentro
let r = azar(8);
const H = '#24100a', L = '#f0b36a';
const veta = (y: number, amp: number, c: number) => { let d = `M-40 ${n(y)}`; for (let x = -40; x < 40; x += 16) d += `C${n(x + 5)} ${n(y + r(-amp, amp) + Math.sin((x + c) / 9) * amp)} ${n(x + 11)} ${n(y + r(-amp, amp) + Math.sin((x + 8 + c) / 9) * amp)} ${n(x + 16)} ${n(y + Math.sin((x + 16 + c) / 9) * amp * 0.5)}`; return d; };
const calada = (t: string, o: any): Layer[] => [text(t, { ...o, color: H, shadowX: 0.45, shadowY: 0.5, shadowBlur: 0, shadowColor: L })];
const TOR: [number, number, number][] = [[-24.4, -7.6, 24], [24.4, -7.6, -50], [-24.4, 8.6, 70], [24.4, 8.6, 8]];
export default { order: 10, id: 'temporada-a-mover-el-cajon-2', name: 'A mover el cajón (de madera)', style: 'Retro', occasion: 'Canción Criolla',
  make: (s: any) => (r = azar(8), boton(s, '#c9772f', () => [
    linea('Vetas anchas', '#b46322', 2.6, cada(9, (i) => veta(-30 + i * 7.4, 1.6, i * 13)), { opacity: 0.2 }), linea('Vetas', '#9c5220', 0.38, cada(26, (i) => veta(-32 + i * 2.6, 0.9, i * 7))), linea('Nudo', '#9c5220', 0.38, [0.9, 1.9, 3].map((k) => ov(13, -21.6, k * 1.9, k * 0.62))), pon('Nudo, centro', '#7a3a16', ov(13, -21.6, 1.1, 0.5)),
    ...calada('A MOVER', { name: 'Primera línea', font: 'Anton', size: 12.2, y: -13.6, maxW: 44 }),
    ...calada('EL', { name: 'Segunda línea', font: 'Anton', size: 7.4, x: -15.9, y: -2.9, maxW: 8 }), pon('Ranuras, canto con luz', L, [caja(-10.2, -6.7, 28.4, 1.6), caja(-10.2, -2.3, 28.4, 1.6)]), pon('Ranuras', H, [caja(-10.6, -7.2, 28.4, 1.6), caja(-10.6, -2.8, 28.4, 1.6)]),
    ...calada('CAJÓN', { name: 'Tercera línea', font: 'Anton', size: 15.6, y: 14, maxW: 44 }),
    pon('Tornillos, sombra', '#6b3313', TOR.map(([x, y]) => ov(x + 0.3, y + 0.5, 2.1))), pon('Tornillos', '#d9d2c4', TOR.map(([x, y]) => ov(x, y, 1.9))), pon('Tornillos, ranura', '#5a5048', TOR.map(([x, y, g]) => { const a = (g * Math.PI) / 180, c = Math.cos(a), s2 = Math.sin(a), q = (u: number, v: number) => `${n(x + u * c - v * s2)} ${n(y + u * s2 + v * c)}`; return `M${q(-1.6, -0.28)}L${q(1.6, -0.28)}L${q(1.6, 0.28)}L${q(-1.6, 0.28)}ZM${q(-0.28, -1.6)}L${q(0.28, -1.6)}L${q(0.28, 1.6)}L${q(-0.28, 1.6)}Z`; })),
  ] as Layer[])) };
