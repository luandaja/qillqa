// Puerto Maldonado, turismo: el puente Continental (Guillermo Billinghurst) sobre el Madre de Dios, visto desde la orilla. Colgante, con
// dos torres rojas de patas rectas y cruces en zigzag, apoyadas en pórticos de concreto, y viga de celosía bajo el tablero. Los
// cables son cordón de fibra; el río, filas de fibra parda, porque baja cargado de tierra.
import { bg } from '../../../botones/templates/kit';
import type { Nodo, Pt } from './_dibujo';
import { pie } from './_pie';
import { abanico, FIBRA as F, onda, tejedora, union, type Tinte } from './_tamshi';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 27, id: 'lug-maldonado-puente', name: 'Puerto Maldonado, el puente Continental', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const t = tejedora(), monte = (x: number) => -3.4 + 0.05 * (x + 28) + 0.9 * Math.sin(x * 0.55) + 0.6 * Math.sin(x * 1.3), RIO = 1.6;
    const nube = (x: number, y: number) => [[-11, -12.4, 7.5, 2.4], [-5.4, -14.6, 4.6, 2.4], [20, -14.8, 7, 2], [-21, -8.4, 5, 1.2]].some(([a, b, p, q]) => ((x - a) / p) ** 2 + ((y - b) / q) ** 2 < 1);
    t.pano('Cielo', abanico(46), [-33.6, RIO, 1.7], [-41, 41, 2.9], (_u, _v, x, y): Tinte | null => y > RIO + 0.8 ? null : y > monte(x) ? (Math.sin(x * 2) > 0.2 ? 'verde' : 'monte') : nube(x, y) ? 'cruda' : y > -7 ? 'palillo' : 'celeste', { varilla: F.azul, largo: 0.7, gv: 0.8 });
    t.fondo('Río', '#6f4726', `M-28 ${RIO}H28V13H-28Z`); t.pano('Río', onda, [RIO + 0.4, 12.4, 1.2], [-28, 28, 2.4], (_u, _v, x, _y, i, j): Tinte => (Math.abs(x - 8 - Math.sin(i * 2)) < 3.4 - i * 0.22 || (Math.abs(x + 14.6) < 1.6 && i < 4)) ? 'achiote' : (i * 2 + j) % 7 === 0 ? 'paja' : 'tamshi', { largo: 0.8 });
    const R = F.huito, yt = (x: number) => 6 - ((x + 17) / 28.4) * 3.4, canto = (x: number) => Math.max(0.7, 1 + ((x + 17) / 28.4) * 1.7); // tablero y alto de la viga
    t.lleva(0.78, -1, -7.2); // el puente pasa por encima de los cestos de unión
    // pórticos de concreto
    for (const x of [9.6, 13.4]) t.cordon('Concreto', 'cruda', F.tamshi, 1.5, [[x, 5.4, 1], [x, 13.8, 1]], 99); t.cordon('Concreto', 'cruda', F.tamshi, 1.5, [[8.4, 6.2, 1], [14.6, 6.2, 1]], 99);
    t.raya('Concreto, lejos', F.cruda, 0.8, 'M-18.2 7V12.6', 'M-16.4 7V12.6');
    // cables y péndolas
    const cable = (p: readonly Nodo[]) => t.cordon('Cables', 'huito', F.celeste, 0.5, p, 2);
    const A: Nodo[] = [[-18.2, -2.6, 1], [-12.6, 2.4], [-6, 3.6], [1.4, -2], [9.6, -18.4, 1]], B: Nodo[] = [[-16.4, -2.4, 1], [-10.6, 2.9], [-3.4, 3.4], [5, -3.4], [13.4, -17.6, 1]];
    const ten = (p: readonly Nodo[], x: number) => { for (let i = 1; i < p.length; i++) if (p[i][0] >= x) { const a = p[i - 1], b = p[i], f = (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * f; } return 0; };
    t.raya('Péndolas', R, 0.26, ...[-14.6, -12, -1.6, 1.2, 4, 6.8].map((x) => `M${x} ${ten(A, x) - 0.2}V${yt(x)}`), ...[16.6, 19.8, 23, 26.4, 30].map((x) => `M${x} ${x < 20 ? -17.6 + (x - 13.4) * 0.6 : -13.6 + (x - 20) * 0.4}V${yt(x)}`));
    cable(A); cable(B); cable([[-18.2, -2.6, 1], [-24, 4, 1], [-36, 13.4, 1]]); cable([[9.6, -18.4, 1], [19, -11.6], [28, -7.4], [38, -4.6, 1]]); cable([[13.4, -17.6, 1], [20, -13.6], [28, -10.4], [38, -7.8, 1]]);
    // torres: dos patas, travesaños y cruces
    const torre = (a: number, b: number, y0: number, y1: number, w: number, k: number, g: string) => { const X = (s: 0 | 1) => s ? b : a, Yy = (i: number) => y0 + ((y1 - y0) * i) / k;
      for (let i = 0; i < k; i++) t.cordon(`${g}, cruces`, 'naranja', F.achiote, w * 0.5, [[X((i % 2) as 0 | 1), Yy(i) + 0.4, 1], [X(i % 2 ? 0 : 1), Yy(i + 1), 1]], 1.4);
      t.cordon(`${g}, cruces`, 'naranja', F.achiote, w * 0.6, [[a, y0 + 0.5, 1], [b, y0 + 0.5, 1]], 1.4); for (const x of [a, b]) t.cordon(g, 'achiote', F.palillo, w, [[x, y0, 1], [x, y1, 1]], w * 1.1); };
    const lejos = 'M-18.2 -2.8V6.6M-16.4 -2.8V6.6M-18.2 -2.2H-16.4L-18.2 .4L-16.4 3L-18.2 5.6'; t.raya('Torre de allá, orilla', R, 1, lejos); t.raya('Torre de allá', F.achiote, 0.62, lejos); torre(9.6, 13.4, -18.2, 4.8, 1.15, 6, 'Torre de acá');
    // tablero y celosía
    const arriba = (x: number): Pt => [x, yt(x)], abajo = (x: number): Pt => [x, yt(x) + canto(x)], xs: number[] = []; for (let x = -36, p = 1; x < 39; x += p) { xs.push(x); p = 0.9 + ((x + 28) / 56) * 1.5; }
    t.raya('Celosía, orilla', R, 0.85, `M${xs.map((x, i) => (i % 2 ? abajo(x) : arriba(x)).map((v) => v.toFixed(2)).join(' ')).join('L')}`); t.raya('Celosía', F.naranja, 0.46, `M${xs.map((x, i) => (i % 2 ? abajo(x) : arriba(x)).map((v) => v.toFixed(2)).join(' ')).join('L')}`);
    t.cordon('Tablero', 'achiote', F.palillo, 0.76, [[-36, yt(-36), 1], [38, yt(38), 1]], 2.1); t.cordon('Tablero', 'achiote', F.palillo, 0.76, [[-36, yt(-36) + canto(-36), 1], [-22, yt(-22) + canto(-22), 1], [38, yt(38) + canto(38), 1]], 2.1);
    return { bg: bg({ a: '#5d93b8' }), layers: [...t.capas(), ...union(), ...pie('Puente Continental', F.cruda, { cantonera: '#1f1e38', filo: F.palillo })] };
  } });
