import { boton, cada, text, type Layer, type Pt } from '../_taller/_b';
import { lienzo, ligero } from '../lugares/_retablo';
import { capullo, clavel, hojas, nucchu, qantu, retama } from '../_taller/_madre-flores';
const p = (g: number, r: number): Pt => [Math.cos((g * Math.PI) / 180) * r, Math.sin((g * Math.PI) / 180) * r];
// tonos casi iguales de flores distintas, en un solo color: se cambian de una vez
const IGUAL: Record<string, string> = { '#5a2a3c': '#6b2346', '#8c1239': '#a01040', '#e0242f': '#d9243f' };
export default { order: 40, id: 'amor-vec-corona-mama-2', name: 'Corona de flores del valle', style: 'Ilustrado', occasion: 'Día de la Madre',
  make: (s: any) => boton(s, '#1b2a63', () => { const l = lienzo(), V = '#3f8a4a', VL = '#a6cf63', B = '#1f5c44', BL = '#5fae6e';
    const h = (g: number, r: number, gg: number, L: number): [number, number, number, number] => [...p(g, r), gg, L];
    // la guirnalda se arma de abajo a la izquierda hacia arriba, y se va soltando a la derecha
    hojas(l, [h(88, 23, 10, 8), h(104, 22, 60, 8), h(118, 23, 130, 8), h(140, 24, 170, 8), h(172, 25, 200, 7), h(196, 18, -10, 8), h(222, 18, 30, 7), h(238, 24, 250, 7), h(64, 23, 20, 7), h(236, 17, 30, 7)], B, BL, 'Hojas oscuras');
    hojas(l, [h(98, 20, -40, 7), h(146, 20, 30, 7), h(184, 17, 30, 7), h(214, 20, -60, 7), h(244, 20, -10, 6), ], V, VL);
    nucchu(l, cada(9, (i) => p(268 + i * 8.6, 22.6 - i * 0.12)), 0.92); retama(l, cada(9, (i) => p(84 - i * 7.6, 22.4)), 0.86);
   
    capullo(l, ...p(141, 24), -70, 0.95); qantu(l, ...p(216, 26), -62, 0.9); qantu(l, ...p(198, 29), -74, 0.86);
    clavel(l, ...p(112, 21.6), 6.1, 10); clavel(l, ...p(163, 22.4), 6.6, 40, ['#8c1239', '#e8394f', '#ffc2b8'], 'Clavel rojo'); clavel(l, ...p(250, 22), 6, 80); clavel(l, ...p(226, 24.2), 3.9, 0, ['#c9a86a', '#fdf3df', '#f2669b'], 'Clavelina');
    return [...l.capas().map((q): Layer => (q.type === 'shape' ? { ...q, fill: IGUAL[q.fill] ?? q.fill, strokeColor: IGUAL[q.strokeColor] ?? q.strokeColor } : q)).map((q): Layer => (q.type === 'shape' && q.name.endsWith('pelos') && q.drawing ? { ...q, drawing: { ...q.drawing, d: ligero(q.drawing.d, 5) } } : q)), text('mamá', { name: 'Palabra', font: 'Fraunces Variable', weight: 900, size: 13, color: '#fdf3df', x: 8, y: 0.6, spacing: -0.4, maxW: 31 })] as Layer[]; }) };
