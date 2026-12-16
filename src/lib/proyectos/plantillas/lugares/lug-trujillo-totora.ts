// Trujillo, flora: la totora (Schoenoplectus californicus). Se sembraba en los «wachaques», las chacras hundidas de Chan Chan, y hoy en los
// balsares de Huanchaco; con ella se atan los caballitos. Tallos sin hojas, de ancho parejo como los surcos del muro, con su manojo de
// espiguillas cerca de la punta; al lado, un caballito parado a secar sobre una grada, con su caja y sus amarres. Olas en voluta abajo, red de rombos arriba.
import { bg, type Template } from '../../../botones/templates/kit';
import { capa, poly, trazo, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { aligera, barro, BARRO as B, gasto, linea, pano, pared, placa, rotulo, surcos } from './_friso';

/** Tallo sin hojas: franja de ancho parejo que termina en punta. Va de la base (x) a la punta (X, y). */
const tallo = (x: number, X: number, y: number, w = 0.56): Nodo[] => { const m = x + (X - x) * 0.36, h = (y + 11) / 2; return [[x - w, 11, 1], [m - w, h], [X - w * 0.7, y + 3], [X + (X - x) * 0.05, y, 1], [X + w * 0.8, y + 3], [m + w, h], [x + w, 11, 1]]; };
const TALLOS: [number, number, number, 0 | 1][] = [[-19.6, -21.8, -6.6, 0], [-17.4, -18.2, -11.8, 1], [-15.2, -16.4, -8, 0], [-12.6, -13.6, -15.8, 1], [-10, -10.6, -10.4, 0], [-7.6, -7.9, -16.6, 1], [-5.2, -5.2, -11.6, 0], [-2.8, -2.2, -15.2, 1], [-0.5, 0.5, -8.4, 0], [1.6, 3.2, -12.4, 1], [3.8, 5.6, -5.6, 0]];
/** Espiguillas: tres borlas de puntas secas, colgadas a un solo lado, cerca de la punta del tallo. */
const punta = (x: number, y: number, a: number, l: number): Pt[] => { const c = Math.cos(a), s = Math.sin(a); return ([[0, 0], [l * 0.35, -l * 0.2], [l, 0], [l * 0.4, l * 0.2]] as Pt[]).map(([u, v]): Pt => [x + u * c - v * s, y + u * s + v * c]); };
const borlas = TALLOS.filter((t) => t[3]).flatMap(([x, X, y, lado]) => { const a: Pt = [X - (X - x) * 0.03, y + 3.4]; return ([[0.8, -0.5], [1.7, 1], [0.5, 2.5]] as Pt[]).map(([u, v]): [Pt, Pt, number] => [a, [a[0] + lado * u, a[1] + v], Math.atan2(v + 0.9, lado * u)]); });

/** Ola en voluta, como en los frisos: una sola pieza que se repite. */
const ola = (x: number, y: number, s: number): Nodo[] => ([[-3.2, 3, 1], [-2.4, 0.4], [-0.6, -1.9], [1.6, -2.1], [2.9, -0.8], [2.6, 0.7], [1.4, 0.9, 1], [1.5, -0.2], [0.7, -0.6], [0.1, 0.4], [0.7, 1.9], [2.2, 2.4], [3.2, 3, 1]] as Nodo[]).map(([u, v, e]): Nodo => e ? [x + u * s, y + v * s, 1] : [x + u * s, y + v * s]);
// el caballito, parado: popa ancha abajo, proa larga que se dobla arriba, la caja abierta en el tercio de abajo
const BOTE: Nodo[] = [[9, 11.4, 1], [8.4, 4], [8.7, -1.6], [10.2, -7.4], [12.4, -12.4], [16.4, -16.6, 1], [15, -11.6], [14.8, -6.4], [15.9, -1], [16.3, 4], [15.8, 11.4, 1]];
const red = (): Pt[][] => [0, 1, 2].flatMap((j) => Array.from({ length: 15 }, (_, i): Pt[] => { const x = (i - 7) * 4.4 + (j % 2 ? 2.2 : 0), y = -26 + j * 2.6; return [[x, y - 1.75], [x + 1.3, y], [x, y + 1.75], [x - 1.3, y]]; })).filter((r) => Math.abs(r[0][0]) < 29);

export default { order: 9, id: 'lug-trujillo-totora', name: 'Trujillo, la totora de Huanchaco', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: B.medio }), layers: [...aligera([
    ...pared(29, '#d9a762', '#c38d4a'),
    // la red de rombos, calada, en la faja de arriba
    capa('Red, canto de luz', B.sal, ...red().map((r) => poly(r.map(([x, y]): Pt => [x + 0.28, y + 0.3])))), capa('Red de rombos', B.hondo, ...red().map((r) => poly(r))), capa('Red, fondo', B.canto, ...red().map((r) => poly([[r[0][0] + 0.1, r[0][1] + 1.1], [r[1][0] - 0.15, r[1][1]], r[2], [r[3][0] + 0.75, r[3][1]]] as Pt[]))),
    ...pano('Paño', -30, -18.4, 60, 34, '#9c6229'),
    ...placa('Tallos', TALLOS.map(([x, X, y], i) => barro(tallo(x, X, y), i + 1, 0.02, 4)), 0.55),
    trazo('Pedúnculos', B.claro, 0.34, ...borlas.map(([a, b]) => linea([[...a, 1], [...b, 1]]))),
    ...['sombra', 'punta'].map((k, i) => capa(`Espiguillas, ${k}`, i ? B.ocre : B.hondo, ...borlas.flatMap(([, [x, y], g]) => [-0.75, -0.25, 0.25, 0.75].map((d) => poly(punta(x + (i ? 0 : 0.35), y + (i ? 0 : 0.42), g + d, 2.1 - Math.abs(d) * 0.5)))))),
    ...placa('Olas de atrás', [-25.4, -18.4, -11.4, -4.4, 2.6].map((x, i) => barro(ola(x, 9, 1.1), i + 40, 0.02, 4)), 0.5, { cara: B.medio, luz: B.claro }),
    ...placa('Caballito', [barro(BOTE, 60, 0.03)], 1, { cara: B.ocre, luz: '#f6cd72' }),
    ...surcos('Juncos', 0.34, [[[12.4, 2], [12.2, -4], [13, -9.6], [15.6, -15.2]], [[10.4, 1.6], [10.3, -3], [11.6, -8.4]], [[14.4, 1.6], [14, -4], [14, -8.4]], [[10.6, 9.8], [10.4, 6.6]], [[14.2, 9.8], [14.4, 6.6]], [[12.4, 9.8], [12.4, 6.6]]]),
    ...placa('Caja', [barro([[10, 2.6, 1], [14.8, 2.6, 1], [14.5, 5.6], [13.6, 6.8], [11.2, 6.8], [10.3, 5.6]], 61, 0.03)], 0.2, { cara: B.hondo, luz: B.hondo, canto: B.claro, sombra: B.claro }),
    trazo('Amarres', B.blanco, 0.6, ...([[8.6, 9, 16.1, 9], [8.5, 1.4, 16.1, 1.4], [8.6, -2, 15.7, -2], [9.4, -5.2, 15, -5.2], [10.4, -8, 14.8, -8], [11.6, -10.8, 14.9, -10.6], [13, -13.2, 15.4, -12.8]] as const).map(([x, y, u, v]) => linea([[x, y, 1], [(x + u) / 2, (y + v) / 2 + 0.35], [u, v, 1]]))),
    ...placa('Olas', [-21.9, -14.9, -7.9, -0.9].map((x, i) => barro(ola(x, 12.4, 1.1), i + 50, 0.02, 4)), 0.8),
    ...placa('Grada', [barro([[6.4, 11, 1], [30, 11, 1], [30, 16, 1], [3.2, 16, 1], [3.2, 13.4, 1], [6.4, 13.4, 1]], 80, 0.03)], 0.8),
    capa('Zócalo', B.pared, poly([[-28, 15.7], [28, 15.7], [28, 28], [-28, 28]])), capa('Zócalo, filo', B.sal, poly([[-28, 15.6], [28, 15.6], [28, 16], [-28, 16]])),
    ...rotulo('TRUJILLO', 18, 0.7, {}, 0.7),
    gasto('Desgaste', B.medio, 8, 36, (_, y) => y > 1 && y < 15, 0.26),
  ]), ...pie('Totora de Huanchaco', B.sal, { cantonera: B.hondo, filo: B.sal, corre: 1.6 })] }) } satisfies Template;
