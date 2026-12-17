import { arco, curva, linea, ov, pincelada, pon, text, type Nodo } from '../_taller/_b';
// lechón al horno, entero y de perfil, con los cortes marcados; las líneas y los rasgos se calan
const N = '#1d1714', R = '#b3202a';
const CUERPO: Nodo[] = [[-108, 4], [-104, -22], [-86, -42], [-52, -52], [-10, -52], [30, -55], [56, -56], [74, -50], [92, -38], [102, -24], [113, -17], [121, -15, 1], [124, -4], [122, 6, 1], [112, 9], [98, 14], [84, 22], [74, 29], [84, 34], [104, 38], [116, 42], [121, 50, 1], [117, 58, 1], [92, 57], [62, 55], [40, 50], [14, 49], [-18, 49], [-24, 50], [-10, 52], [0, 54], [4, 59, 1], [0, 66, 1], [-40, 66], [-72, 64], [-98, 50], [-107, 28]];
const corte = (p: [number, number, number][]) => pincelada(p);
export default { order: 14, id: 'san-polo-lechon-2', name: 'Primero el lechón (después la dieta)', style: 'Tipográfico', occasion: 'Todos los Santos', product: 'polo', zone: 'frente', base: '#d9c7a3', tech: 'impreso',
  make: () => ({ layers: [
    ...[pon('Lechón', N, [curva(CUERPO),
      // cortes: pierna, costillar, brazuelo, cabeza
      corte([[-40, -47, 2.6], [-28, -20, 3], [-34, 10, 3], [-52, 34, 3], [-62, 58, 2]]), corte([[34, -50, 2.6], [26, -24, 3], [26, 6, 3], [34, 42, 2.4]]), corte([[62, -50, 2.4], [56, -28, 3], [60, -6, 3], [72, 20, 2.4]]),
      corte([[-14, -28, 2], [-19, -8, 2.6], [-16, 16, 2.6], [-8, 32, 1.6]]), corte([[-1, -30, 2], [-5, -8, 2.6], [-2, 16, 2.6], [5, 32, 1.6]]), corte([[12, -30, 2], [9, -8, 2.6], [11, 14, 2.6], [17, 30, 1.6]]),
      // oreja, ojo cerrado, hocico y boca
      corte([[70, -42, 2], [64, -26, 2.8], [70, -10, 2.8], [80, -18, 2.4], [84, -34, 1.6]]), corte([[90, -20, 1.4], [95, -16, 2.6], [101, -18, 1.4]]), corte([[112, -12, 1.6], [111, -4, 2.4], [113, 4, 1.6]]), corte([[112, 6, 2], [102, 5, 2.6], [92, 9, 1.4]]), ov(118, -8, 1.5, 2), ov(118.6, 0, 1.5, 2),
      corte([[-20, 59, 2], [-6, 59, 2.4], [3, 59.5, 1.4]]), corte([[96, 48, 1.8], [108, 49, 2.4], [120, 51, 1.4]])], { holes: true }),
    pon('Cola', N, pincelada([[-103, -18, 9], [-114, -30, 7], [-112, -46, 6.4], [-100, -48, 6], [-99, -60, 5], [-110, -68, 3], [-118, -66, 1.2]]))].map((l) => ({ ...l, w: l.w * 0.95, h: l.h * 0.95, x: -1 })),
    text('primero', { name: 'Frase', font: 'Shrikhand', size: 47, color: R, x: 14, y: -88, rot: -4, maxW: 190 }),
    text('después la dieta', { name: 'Remate', font: 'Shrikhand', size: 28, color: R, x: 0, y: 96, rot: -4, maxW: 230 }),
  ] }) };
