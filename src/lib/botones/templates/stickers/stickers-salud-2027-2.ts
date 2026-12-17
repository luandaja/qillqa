import { boton, cada, caja, curva, girar, gota, ov, pincelada, pon, poly, text, type Layer, type Nodo } from '../../../proyectos/plantillas/_taller/_b';
const M = '#2a1710', R = '#d2472a', A = '#e6b04a', C = '#f0e0b6', T = '#3f938f', V = '#7f9662';
// quero: vaso de madera que se abre hacia la boca y se angosta al medio; pintado en franjas con pasta
const medio = (y: number) => 8.2 + 1.6 * ((y + 4) / 14) ** 2 * (y < -4 ? 2.1 : 0.4) * 1.4;
const franja = (a: number, b: number): Nodo[] => [...cada(5, (i): Nodo => { const y = a + ((b - a) * i) / 4; return i % 4 ? [medio(y), y] : [medio(y), y, 1]; }), ...cada(5, (i): Nodo => { const y = b + ((a - b) * i) / 4; return i % 4 ? [-medio(y), y] : [-medio(y), y, 1]; })];
const quero = (p: string, s: 1 | -1): Layer[] => [
  pon(p + ', madera', '#5a3320', curva(franja(-16, 15))), pon(p + ', filo', '#7a4a2e', [ov(0, -16, medio(-16), 2.5), curva(franja(13.6, 15))]), pon(p + ', chicha', '#f3d58a', ov(0, -15.8, medio(-16) - 1.2, 1.7)),
  // arriba, flores de ñukchu; al medio, tocapus; abajo, pareja con su vaso
  pon(p + ', hojas', V, cada(4, (i) => gota([-7.6 + i * 4.8, -7.6], [-5.6 + i * 4.8, -10.8], 1.8, 0.4))), pon(p + ', ñukchu', R, cada(4, (i) => gota([-8.4 + i * 5.2, -8], [-8 + i * 5.2, -12.4], 2.6, 0.5 * s))), pon(p + ', ñukchu, boca', A, cada(4, (i) => ov(-8.4 + i * 5.2, -8, 0.6))),
  pon(p + ', banda', C, curva(franja(-6, 1.4))),
  ...cada(3, (i) => { const x = -5.2 + i * 5.2, f = [R, T, A][(i + (s > 0 ? 0 : 1)) % 3]; return pon(`${p}, tocapu ${i + 1}`, f, caja(x - 2.3, -5.1, 4.6, 5.6)); }),
  pon(p + ', tocapus, signos', M, [-5.2, 0, 5.2].map((x, i) => [poly([[x, -4.4], [x + 1.7, -2.3], [x, -0.2], [x - 1.7, -2.3]]), caja(x - 1.6, -4.4, 1.5, 2) + caja(x + 0.1, -2.2, 1.5, 2), caja(x - 1.6, -4.3, 3.2, 0.8) + caja(x - 1.6, -2.7, 3.2, 0.8) + caja(x - 1.6, -1.1, 3.2, 0.8)][(i + (s > 0 ? 0 : 2)) % 3])),
  // figura de pasta con uncu y tocado
  pon(p + ', cara y manos', '#a4683a', [ov(0, 4.6, 1.4, 1.5), ov(-3.6, 7.2, 0.7), ov(3.6, 7.2, 0.7), caja(-1.5, 10.8, 0.9, 1.6), caja(0.6, 10.8, 0.9, 1.6)]), pon(p + ', uncu', s > 0 ? R : T, 'M-2.2 6H2.2L4 7L3.3 8.2L2.2 7.7V11.2H-2.2V7.7L-3.3 8.2L-4 7Z'), pon(p + ', uncu, damero', C, [-2.2, -0.75, 0.7].map((x, i) => caja(x, i % 2 ? 9.6 : 8.6, 1.45, 1))), pon(p + ', tocado', A, 'M-1.7 4.1L-2 2.2L-0.8 3L0 1.8L0.8 3L2 2.2L1.7 4.1Z'),
  pon(p + ', flores del campo', A, [-6, 6].flatMap((x) => [0, 1, 2, 3].map((k) => ov(x + Math.cos(k * 1.571) * 0.85, 8 + Math.sin(k * 1.571) * 0.85, 0.62)))), pon(p + ', ojos de las flores', R, [-6, 6].map((x) => ov(x, 8, 0.5))),
];
export default { id: 'stickers-salud-2027-2', name: 'Salud en quero', style: 'Artesanía', occasion: 'Año Nuevo',
  make: (s: any) => boton(s, '#1a0d09', () => [
    pon('Chicha que salta', '#f3d58a', [pincelada([[-3, -13.6, 2.4], [-2.4, -18, 2.6], [1.4, -20.6, 2], [5, -19, 0.6]]), pincelada([[2.4, -13.4, 2.2], [0, -17.4, 1.8], [-5, -20, 1.6], [-9, -18.6, 0.5]]), ov(0.2, -24, 1.2), ov(7, -21.6, 0.9), ov(-11, -21, 0.8), ov(4.4, -24.8, 0.6), ov(-4.6, -23.4, 0.7)]),
    ...girar(quero('Quero izquierdo', 1), 13, -11, 0.4), ...girar(quero('Quero derecho', -1), -13, 11, 0.4),
    text('2027', { name: 'Año', font: 'Alfa Slab One', size: 7.4, color: '#f3d58a', y: 22.6, spacing: 1, maxW: 24 }),
  ] as Layer[]) };
