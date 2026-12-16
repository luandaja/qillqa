// Puerto Maldonado, turismo: el puente Continental (Guillermo Billinghurst) sobre el Madre de Dios, visto desde la orilla. Colgante, con
// dos torres rojas de patas rectas y cruces en zigzag, apoyadas en pórticos de concreto, y viga de celosía bajo el tablero. Los
// cables son cordón de fibra; el río, filas de fibra parda, porque baja cargado de tierra.
import { bg, type Template } from '../../../botones/templates/kit';
import type { Nodo, Pt } from './_dibujo';
import { pie } from './_pie';
import { abanico, FIBRA as F, franja, letrero, onda, tejedora, type Tinte } from './_tamshi';

export default { order: 27, id: 'lug-maldonado-puente', name: 'Puerto Maldonado, el puente Continental', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const t = tejedora(), monte = (x: number) => 4.6 + 0.07 * (x + 28) + 0.9 * Math.sin(x * 0.55) + 0.6 * Math.sin(x * 1.3), RIO = 9.6;
    const nube = (x: number, y: number) => [[-13, -12, 9, 3.4], [-6, -14.6, 5, 3], [20, -8, 8, 2.4], [-20, -1.6, 8, 1.9], [2, -23, 6, 1.6]].some(([a, b, p, q]) => ((x - a) / p) ** 2 + ((y - b) / q) ** 2 < 1);
    t.pano('Cielo', abanico(46), [-33.6, RIO, 1.55], [-41, 41, 2.55], (_u, _v, x, y): Tinte | null => y > RIO + 0.8 ? null : y > monte(x) ? (Math.sin(x * 2) > 0.2 ? 'verde' : 'monte') : nube(x, y) ? 'cruda' : y > 1.2 ? 'palillo' : 'celeste', { varilla: F.azul, largo: 0.7, gv: 0.8 });
    t.fondo('Río', '#6f4726', `M-28 ${RIO}H28V15H-28Z`); t.pano('Río', onda, [RIO + 0.5, 15.4, 1.2], [-28, 28, 2.4], (_u, _v, x, _y, i, j): Tinte => (Math.abs(x - 11.4) < 3 || Math.abs(x + 17.4) < 1.6) ? 'achiote' : (i * 2 + j) % 7 === 0 ? 'paja' : 'tamshi', { largo: 0.8 });
    const R = F.huito, yt = (x: number) => 6 - ((x + 17) / 28.4) * 3.4, canto = (x: number) => 1 + ((x + 17) / 28.4) * 1.7; // tablero y alto de la viga
    // pórticos de concreto
    for (const x of [9.6, 13.4]) t.cordon('Concreto', 'cruda', F.tamshi, 1.5, [[x, 5.4, 1], [x, 11.6, 1]], 99); t.cordon('Concreto', 'cruda', F.tamshi, 1.5, [[8.4, 6.2, 1], [14.6, 6.2, 1]], 99);
    t.raya('Concreto, lejos', F.cruda, 0.8, 'M-18.2 7V10.6', 'M-16.4 7V10.6');
    // cables y péndolas
    const cable = (p: readonly Nodo[]) => t.cordon('Cables', 'huito', F.celeste, 0.5, p, 1.1);
    const A: Nodo[] = [[-18.2, -2.6, 1], [-12.6, 2.4], [-6, 3.6], [1.4, -2], [9.6, -18.4, 1]], B: Nodo[] = [[-16.4, -2.4, 1], [-10.6, 2.9], [-3.4, 3.4], [5, -3.4], [13.4, -17.6, 1]];
    const ten = (p: readonly Nodo[], x: number) => { for (let i = 1; i < p.length; i++) if (p[i][0] >= x) { const a = p[i - 1], b = p[i], f = (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * f; } return 0; };
    t.raya('Péndolas', R, 0.26, ...[-14.6, -12, -1.6, 1.2, 4, 6.8].map((x) => `M${x} ${ten(A, x) - 0.2}V${yt(x)}`), ...[16.6, 19.8, 23].map((x) => `M${x} ${-17.6 + (x - 13.4) * 0.62}V${yt(x)}`));
    cable(A); cable(B); cable([[-18.2, -2.6, 1], [-24, 4, 1], [-28, 8, 1]]); cable([[9.6, -18.4, 1], [19, -11.6], [28, -7.4, 1]]); cable([[13.4, -17.6, 1], [20, -13.6], [28, -10.4, 1]]);
    // torres: dos patas, travesaños y cruces
    const torre = (a: number, b: number, y0: number, y1: number, w: number, k: number, g: string) => { const X = (s: 0 | 1) => s ? b : a, Yy = (i: number) => y0 + ((y1 - y0) * i) / k;
      for (let i = 0; i < k; i++) t.cordon(`${g}, cruces`, 'naranja', F.achiote, w * 0.5, [[X((i % 2) as 0 | 1), Yy(i) + 0.4, 1], [X(i % 2 ? 0 : 1), Yy(i + 1), 1]], 1.4);
      t.cordon(`${g}, cruces`, 'naranja', F.achiote, w * 0.6, [[a, y0 + 0.5, 1], [b, y0 + 0.5, 1]], 1.4); for (const x of [a, b]) t.cordon(g, 'achiote', F.palillo, w, [[x, y0, 1], [x, y1, 1]], w * 1.1); };
    torre(-18.2, -16.4, -2.6, 6.6, 0.62, 4, 'Torre de allá'); torre(9.6, 13.4, -18.2, 4.8, 1.15, 6, 'Torre de acá');
    // tablero y celosía
    const arriba = (x: number): Pt => [x, yt(x)], abajo = (x: number): Pt => [x, yt(x) + canto(x)], xs: number[] = []; for (let x = -28, p = 1; x < 30; x += p) { xs.push(x); p = 0.9 + ((x + 28) / 56) * 1.5; }
    t.raya('Celosía, orilla', R, 0.85, `M${xs.map((x, i) => (i % 2 ? abajo(x) : arriba(x)).map((v) => v.toFixed(2)).join(' ')).join('L')}`); t.raya('Celosía', F.naranja, 0.46, `M${xs.map((x, i) => (i % 2 ? abajo(x) : arriba(x)).map((v) => v.toFixed(2)).join(' ')).join('L')}`);
    t.cordon('Tablero', 'achiote', F.palillo, 0.76, [[-28, yt(-28), 1], [28, yt(28), 1]], 1.2); t.cordon('Tablero', 'achiote', F.palillo, 0.76, [[-28, yt(-28) + canto(-28), 1], [28, yt(28) + canto(28), 1]], 1.2);
    franja(t, 14.9, 28, '#1f1e38', 'huito');
    letrero(t, 'PUERTO', 16.2, 1.8, 0.8, 0.38, 'cruda', F.tamshi); letrero(t, 'MALDONADO', 19.2, 3, 0.95, 0.64, 'palillo', F.naranja);
    return { bg: bg({ a: '#5d93b8' }), layers: [...t.capas(), ...pie('Puente Continental', F.cruda, { cantonera: '#1f1e38', filo: F.palillo })] };
  } } satisfies Template;
