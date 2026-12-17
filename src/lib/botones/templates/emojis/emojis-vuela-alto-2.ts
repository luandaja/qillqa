import { arco, boton, cada, curva, hoja, lleva, ov, pincelada, pon, type Layer, type Nodo } from '../../../proyectos/plantillas/_taller/_b';
// cóndor de frente: negro y blanco sobre ocre. Cresta, cabeza pelada, collar, la franja blanca del ala y siete dedos en cada punta
const N = '#17110f', B = '#fbf4e4', O = '#d9932f';
const dos = (f: (m: 1 | -1) => string) => f(1) + f(-1);
const pluma = (l: number, w: number): Nodo[] => [[-w * 0.3, -2, 1], [w * 0.3, -2, 1], [w * 0.52, l * 0.45], [w * 0.4, l * 0.86], [0, l], [-w * 0.4, l * 0.86], [-w * 0.52, l * 0.45]];
// muñeca, giro, largo, ancho: del dedo de más afuera hacia el cuerpo
const DEDOS = [[20.6, -13.4, -128, 8.4, 2.1], [21.2, -11.6, -112, 9.4, 2.3], [21.2, -9.6, -96, 10.4, 2.5], [20.6, -7.4, -80, 11.2, 2.6], [19.4, -5.4, -64, 12, 2.7], [17.8, -3.8, -49, 12.6, 2.8], [15.8, -2.6, -36, 12.8, 2.9]] as const;
const SEC = [[13.6, -2, -26, 12.4, 3.1], [11.2, -1.4, -19, 12, 3.1], [8.8, -0.8, -12, 11.4, 3.1], [6.4, 0, -6, 10.6, 3]] as const;
export default { order: 12, id: 'emojis-vuela-alto-2', name: 'Vuela alto (cóndor)', style: 'Andino', occasion: 'Día del Cusco',
  make: (s: any) => boton(s, O, () => [
    ...[
    pon('Cola', N, [-26, -13, 0, 13, 26].map((g) => curva(lleva(pluma(13, 4.6), g * 0.09, 8, 1, -g)))),
    pon('Dedos', N, dos((m) => DEDOS.map(([x, y, g, l, w]) => curva(lleva(pluma(l, w), x * m, y, 1, g * m, m))).join(''))),
    pon('Secundarias', N, dos((m) => SEC.map(([x, y, g, l, w]) => curva(lleva(pluma(l, w), x * m, y, 1, g * m, m))).join(''))),
    pon('Franja blanca del ala', B, dos((m) => SEC.map(([x, y, g, l, w]) => curva(lleva([[-w * 0.34, -1, 1], [w * 0.34, -1, 1], [w * 0.42, l * 0.4], [w * 0.28, l * 0.74], [0, l * 0.82, 1], [-w * 0.28, l * 0.74], [-w * 0.42, l * 0.4]], x * m, y, 1, g * m, m))).join(''))),
    pon('Alas', N, dos((m) => curva(([[0, -6], [5, -10.4], [10.6, -13.6], [16, -15.2], [20.6, -14.8], [22.8, -12], [22, -8], [18.4, -4.4], [13.4, -1.4], [7.6, 0.4], [3, 4], [0, 6]] as Nodo[]).map(([x, y]): Nodo => [x * m, y])))),
    pon('Coberteras', B, dos((m) => [[19, -9.6], [16.2, -7.6], [13.2, -5.8], [10.2, -4.4], [7.4, -3.2]].map(([x, y], i) => pincelada([[x * m, y, 0.2], [(x - 0.6) * m, y + 1.6 - i * 0.04, 0.55], [(x - 2) * m, y + 2.6, 0.15]])).join('') + [[18.6, -12.4], [15.4, -11.2], [12.2, -9.6], [9, -7.6]].map(([x, y]) => pincelada([[x * m, y, 0.15], [(x - 1) * m, y + 1.2, 0.45], [(x - 2.4) * m, y + 1.6, 0.12]])).join(''))),
    pon('Cuerpo', N, curva([[-5.6, -6], [0, -8.4], [5.6, -6], [6.6, 1], [5, 8], [2.4, 12.4], [0, 13.6], [-2.4, 12.4], [-5, 8], [-6.6, 1]])), pon('Pecho a buril', B, [[-2.6, -0.6], [0, 0.2], [2.6, -0.6], [-1.4, 3.2], [1.4, 3.2], [0, 6.2]].map(([x, y]) => hoja([x, y], [x, y + 2], 0.45))),
    pon('Patas', '#8d7f74', dos((m) => [pincelada([[2.4 * m, 10.6, 2.2], [2.6 * m, 13.6, 1.3], [2.6 * m, 15.6, 1.1]]), ...[-1.4, 0, 1.4].map((d) => pincelada([[2.6 * m, 15.2, 0.9], [(2.6 + d * 0.8) * m, 16.8, 0.8], [(2.6 + d) * m, 18, 0.25]]))].join(''))),
    pon('Collar', B, [curva([[-6.2, -7.6], [-5, -10.4], [0, -11.6], [5, -10.4], [6.2, -7.6], [4, -5], [0, -4.2], [-4, -5]]), ...cada(9, (i) => { const g = (i - 4) * 0.36; return hoja([Math.sin(g) * 4.4, -7.4 + Math.cos(g) * 1.8], [Math.sin(g) * 7, -7.2 + Math.cos(g) * 4.2], 1.3); })]), pon('Collar a buril', N, cada(7, (i) => { const g = (i - 3) * 0.4; return hoja([Math.sin(g) * 3.6, -8 + Math.cos(g) * 1.4], [Math.sin(g) * 5.4, -7.4 + Math.cos(g) * 3], 0.28); })),
    // cabeza pelada, de perfil
    pon('Cabeza', '#a4523f', curva([[-3, -8.6], [-3.2, -12], [-2.8, -15.6], [-0.6, -18], [2.4, -18.2], [4.4, -16.8], [5.2, -14.8], [4, -13.4], [2.6, -12], [2.8, -8.6], [0, -7.6]])), pon('Cresta', N, curva([[-1.4, -17, 1], [-0.8, -19.8], [1.4, -21], [3.8, -20.2], [5.2, -18], [5, -16.2, 1], [3, -17.4], [0.6, -17.6]])), pon('Pico', '#efe2c4', curva([[4, -16.8, 1], [6.8, -16.8], [8.8, -15.4], [8.8, -12.6, 1], [7.4, -13.8], [4.6, -13.8, 1]])),
    pon('Ojo y pliegues', N, [ov(2.6, -15.4, 0.55), pincelada([[5, -15.2, 0.15], [6.6, -15.3, 0.35], [7.6, -14.8, 0.1]]), pincelada([[-2.4, -13.4, 0.15], [-0.4, -12.6, 0.4], [1.8, -12.8, 0.15]]), pincelada([[-2.6, -11.2, 0.15], [-0.4, -10.4, 0.4], [1.8, -10.8, 0.15]])]),
    ].map((l) => ({ ...l, x: l.x * 0.9, y: l.y * 0.9 - 0.8, w: (l as any).w * 0.9, h: (l as any).h * 0.9 }) as Layer),
    arco('vuela alto', 24.4, 'abajo', { name: 'Frase', font: 'DM Serif Display', size: 5.2, color: N, spacing: 0.5, maxW: 42 }),
  ] as Layer[]) };
