import { CURVE_K } from '../../../botones/model';
import { cada, caja, curva, gota, hoja, ov, pon, redonda, text, type Nodo } from '../_taller/_b';
import { enCaja } from '../_taller/_area';
// cruz vestida: el sudario colgado de los brazos lleva el apellido
const N = '#161616', R = '#c3242f', B = '#f4f2ec';
const es = (p: Nodo[]) => p.map(([x, y, e]) => (e ? [-x, y, 1] : [-x, y]) as Nodo), dos = (p: Nodo[]) => curva(p) + curva(es(p).reverse());
const sim = (p: Nodo[]) => curva([...p, ...es(p).reverse()]);
// remate de tres lóbulos de los brazos
const CRUZ = curva([[-12, -84, 1], [-12, -142, 1], [-20, -146], [-19, -158], [-8, -160], [0, -171], [8, -160], [19, -158], [20, -146], [12, -142, 1], [12, -84, 1]]) + dos([[70, -117, 1], [112, -117, 1], [115, -125], [126, -124], [128, -113], [139, -105], [128, -97], [126, -86], [115, -85], [112, -93, 1], [70, -93, 1]]);
const TELA = sim([[0, -22], [-30, -32], [-54, -60], [-66, -98, 1], [-68, -121, 1], [-104, -121, 1], [-106, -92, 1], [-104, -60], [-88, -14], [-58, 22], [-26, 38], [0, 42]]);
const CAIDA = dos([[-106, -88, 1], [-110, -40], [-120, 20], [-124, 48, 1], [-112, 42, 1], [-104, 54, 1], [-95, 46, 1], [-86, 56, 1], [-80, 30], [-86, 4], [-96, -24], [-103, -56]]);
export default { order: 5, id: 'cru-polo-mayordomos-2', name: 'Los mayordomos (cargo)', style: 'Tipográfico', occasion: 'Cruz Velacuy', product: 'polo', zone: 'espalda', base: B, tech: 'impreso',
  make: () => ({ layers: [
    // madera
    pon('Cruz', N, [CRUZ, ov(120, -105, 6.4), curva([[-114, -112, 1], [-121, -112], [-126, -105], [-121, -98], [-114, -98, 1], [-118, -105]]), ov(0, -153, 4.6), ...[-132, -118, -104, -90].map((y) => `M0 ${y - 4.4}l4 4.4l-4 4.4l-4 -4.4Z`)], { holes: true }),

    pon('Cruz, pie', N, [caja(-12, 48, 24, 32), `M0 54l4.4 5l-4.4 5l-4.4 -5Z`, `M0 67l3.4 4l-3.4 4l-3.4 -4Z`], { holes: true }), pon('Cruz, tramo', N, [curva([[-12, -80, 1], [12, -80, 1], [12, -28, 1], [0, -26], [-12, -28, 1]]), 'M0 -71l4.4 5l-4.4 5l-4.4 -5Z', 'M0 -51l4.4 5l-4.4 5l-4.4 -5Z'], { holes: true }),
    // sudario: pliegues y bordado calados
    ...enCaja(232, 232, [pon('Sudario', R, [TELA, ...cada(17, (i) => { const g = (i - 8) * 0.125; return ov(Math.sin(g) * 92, -58 + Math.cos(g) * 92, 1.6); }), hoja([-76, -114], [-74, -70], 2.6, -0.1), hoja([76, -114], [74, -70], 2.6, 0.1), hoja([-96, -114], [-92, -62], 2.6, -0.1), hoja([96, -114], [92, -62], 2.6, 0.1), hoja([-86, -112], [-83, -82], 2, -0.1), hoja([86, -112], [83, -82], 2, 0.1)], { holes: true })]),
    pon('Sudario, caídas', R, [CAIDA, hoja([-107, -50], [-112, 34], 2.6, 0.06), hoja([107, -50], [112, 34], 2.6, -0.06), hoja([-101, -34], [-96, 34], 2.6, -0.06), hoja([101, -34], [96, 34], 2.6, 0.06)], { holes: true }),
    text('JACOBO', { name: 'Apellido', font: 'Alfa Slab One', size: 28, color: B, y: 9, curve: -CURVE_K / 80, spacing: 1.5, maxW: 126 }),
    // peana y velas
    pon('Peana', N, [redonda(-46, 82, 92, 9, 1.5), redonda(-70, 93, 140, 10, 1.5)]), pon('Velas', R, [-61, -40, 40, 61].map((x, i) => { const y = i % 3 ? 80 : 91, h = i % 3 ? 22 : 26; return redonda(x - 3.6, y - h, 7.2, h, 1.4); })), pon('Llamas', N, [-61, -40, 40, 61].map((x, i) => { const y = (i % 3 ? 58 : 65) - 3; return gota([x, y], [x, y - 13], 6.4); })),
    text('la del ponche', { name: 'Cargo', font: 'Instrument Serif', size: 42, color: N, y: 134, maxW: 250 }),
  ] }) };
