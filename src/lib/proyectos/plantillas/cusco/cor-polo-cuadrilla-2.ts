import { curva, gota, hoja, ov, pincelada, pon, redonda, text } from '../_taller/_b';
import { enCaja } from '../_taller/_area';
import { AUREOLAS, ESPALDA, NINO, SANTO, VARA } from '../_taller/_cusco-cuadrilla';
// San Cristóbal con su palmera y el Niño al hombro, en su anda; abajo, la cuadrilla de espaldas, con un brazo en la vara
const A = '#f3d23b', C = '#f8f3e4', F = '#1f3b6e';
const PALMA = [[-168, 30, 9], [-140, 34, 8], [-112, 33, 7], [-84, 30, 6], [-56, 32, 7], [-28, 27, 8], [-2, 24, 9], [22, 24, 9], [-192, 22, 8]].map(([g, l, c]) => { const a = (g * Math.PI) / 180, x = Math.cos(a), y = Math.sin(a), q = x < 0 ? -1 : 1; return hoja([-50 + x * 3, -124 + y * 3], [-50 + x * l, -124 + y * l * 0.72 + c], 6.2, -q * 0.28); });
const X = [-115, -70, -25, 20, 65, 110];
const pelo = (x: number, y: number) => curva([[x - 11.4, y + 5], [x - 13.4, y - 2, 1], [x - 14.8, y - 8], [x - 14.6, y - 13, 1], [x - 12, y - 12.6], [x - 11.6, y - 18.4, 1], [x - 7.6, y - 16.8], [x - 5, y - 22.4, 1], [x - 1.4, y - 19], [x + 3, y - 23, 1], [x + 5, y - 18.4], [x + 10, y - 19.8, 1], [x + 10.6, y - 14.6], [x + 14.8, y - 13.6, 1], [x + 14.4, y - 8], [x + 13.4, y - 2, 1], [x + 11.4, y + 5], [x + 7.6, y + 11, 1], [x + 3.6, y + 9.4], [x, y + 12.4, 1], [x - 3.6, y + 9.4], [x - 7.6, y + 11, 1]]), orejas = (x: number, y: number) => ov(x - 14.6, y + 0.6, 2.5, 4.2) + ov(x + 14.6, y + 0.6, 2.5, 4.2);
const gorra = (x: number, y: number) => curva([[x - 14, y - 2, 1], [x - 13.4, y - 12], [x - 7, y - 19.6], [x, y - 21.4], [x + 7, y - 19.6], [x + 13.4, y - 12], [x + 14, y - 2, 1]]) + curva([[x - 6, y - 3.6, 1], [x - 5, y - 8.6], [x, y - 10.8], [x + 5, y - 8.6], [x + 6, y - 3.6, 1]]) + curva([[x - 12.4, y + 0.8, 1], [x + 12.4, y + 0.8, 1], [x + 10, y + 10], [x, y + 13.2], [x - 10, y + 10]]);
const chullo = (x: number, y: number) => ov(x, y - 23.2, 2.9, 2.6) + curva([[x - 14.4, y - 1, 1], [x - 12.6, y - 12], [x - 6, y - 19], [x, y - 22], [x + 6, y - 19], [x + 12.6, y - 12], [x + 14.4, y - 1, 1]]) + [-9, -3, 3, 9].map((d) => `M${x + d} ${y - 11}l2.4 3.4l-2.4 3.4l-2.4 -3.4Z`).join('') + curva([[x - 14.6, y + 1.2, 1], [x + 14.6, y + 1.2, 1], [x + 15.4, y + 10], [x + 13.4, y + 16, 1], [x + 9.4, y + 10], [x, y + 12], [x - 9.4, y + 10], [x - 13.4, y + 16, 1], [x - 15.4, y + 10]]);
const sombrero = (x: number, y: number) => curva([[x - 11, y - 9.6, 1], [x - 10.4, y - 18], [x - 5, y - 22.4], [x, y - 20.6], [x + 5, y - 22.4], [x + 10.4, y - 18], [x + 11, y - 9.6, 1]]) + curva([[x - 16.6, y - 5.2], [x - 10, y - 7.4], [x + 10, y - 7.4], [x + 16.6, y - 5.2], [x + 12, y - 1.6], [x, y - 0.6], [x - 12, y - 1.6]]) + curva([[x - 12, y + 1.4, 1], [x, y + 2.2, 1], [x + 12, y + 1.4, 1], [x + 9.6, y + 10], [x, y + 13.2], [x - 9.6, y + 10]]);
const Y = 46, quien = [(x: number) => gorra(x, Y - 1) + orejas(x, Y + 2), (x: number) => pelo(x, Y + 2) + orejas(x, Y + 1), (x: number) => sombrero(x, Y + 1), (x: number) => chullo(x, Y + 2.6), (x: number) => pelo(x, Y + 1) + orejas(x, Y), (x: number) => gorra(x, Y) + orejas(x, Y + 3)];
export default { order: 9, id: 'cor-polo-cuadrilla-2', name: 'La cuadrilla (cargadores)', style: 'Tipográfico', occasion: 'Corpus Christi', product: 'polo', zone: 'espalda', base: F, tech: 'impreso',
  make: () => ({ layers: [
    pon('Palmera', A, [...PALMA, pincelada([[-50, -122, 5], [-48, -86, 6], [-44, -50, 7], [-42, -23, 8]])]),
    pon('Palmera, cogollo', A, ov(-50, -124, 5.6)),
    pon('San Cristóbal', A, SANTO, { holes: true }), pon('Niño', C, NINO, { holes: true }), pon('Aureolas', A, AUREOLAS, { holes: true }),
    // anda: tres cuerpos con espejos, flores y cirios
    pon('Anda', A, [curva([[-52, -20, 1], [52, -20, 1], [56, -10], [60, -6, 1], [-60, -6, 1], [-56, -10]]), curva([[-84, -3, 1], [84, -3, 1], [88, 6], [94, 11, 1], [-94, 11, 1], [-88, 6]]), ...[-36, -18, 0, 18, 36].map((x) => `M${x} -17.4l5 4.4l-5 4.4l-5 -4.4Z`), ...[-72, -48, -24, 0, 24, 48, 72].map((x) => ov(x, 4, 7.4, 4.2)), ...[-60, -36, -12, 12, 36, 60].map((x) => ov(x, 4, 1.8))].join(''), { holes: true }),
    pon('Cirios', C, [-78, -66, 66, 78].flatMap((x, i) => { const h = i === 1 || i === 2 ? 34 : 24; return [redonda(x - 2.6, -5 - h, 5.2, h, 1.2), gota([x, -8 - h], [x, -19 - h], 5.4)]; })),
    pon('Varas del anda', A, VARA, { holes: true }),
    pon('Cuadrilla, cabezas', C, X.map((x, i) => quien[i](x)), { holes: true }),
    ...enCaja(54, 238, X.map((x, i) => pon(`Cargador ${i + 1}`, C, ESPALDA, { holes: true, x }))),
    // la faja de abajo repite la vara y cierra el bulto
    ...enCaja(280, 312, [pon('Faja', A, redonda(-140, 120.4, 280, 35, 3.4))]), text('CARGADORES', { name: 'Frase', font: 'Anton', size: 28, color: F, y: 141, spacing: 8, maxW: 262 }),
  ].map((l) => ({ ...l, y: l.y + 1 })) }) };
