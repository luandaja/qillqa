// Señor de Huanca, gastronomía: el chicharrón con mote de la feria del santuario (septiembre). Se sirve como en Cusco: carne de chancho y
// papa doradas en su manteca, mote de maíz blanco, cebolla y hierbabuena. Puesto como bodegón de altar: fuente de plata con pie,
// mantel rojo brocateado con su puntilla y guirnalda de flores arriba.
import { bg, type Template } from '../../../botones/templates/kit';
import { azar, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { OLEO as O, brocado, caja, cinta, curva, filete, fimbria, hilo, linea, mancha, mueve, nombre, orla, ovalo, petalo } from './_brocado';

// trozos como salen de la paila (fotos «Chicharrón Cusco», Commons, 2011): rotos a mano, ninguno igual, tostados por fuera y con la carne
// deshilachada. Cada forma: el bulto, la cara de carne, la tira de piel dorada y las hebras. La última es una costilla corta, con su hueso cortado.
type Forma = { bulto: Nodo[]; cara: Nodo[]; piel: Nodo[]; hebras: Nodo[][] };
const FORMAS: Forma[] = [
  { bulto: [[-4.2, -1.2, 1], [-3.4, -2.6], [-2, -2.7, 1], [-0.9, -3.6], [1.2, -3], [2.2, -3.5, 1], [3.8, -2.7], [4.5, -0.9, 1], [3.8, 0.3], [4.4, 1.8, 1], [2.8, 2.5], [1.5, 2.3, 1], [0.6, 3.1], [-1.4, 3.2, 1], [-2.2, 2.4], [-3.6, 2.3, 1], [-3.7, 0.6]], cara: [[-3.5, -0.6, 1], [-1.8, -1.2], [-0.4, -0.8, 1], [1.4, -1.5], [3.4, -1.1, 1], [2.9, 0.2], [3.4, 1.3, 1], [1.6, 1.4], [0.4, 2.2, 1], [-1.4, 1.5], [-3, 1.6, 1], [-2.6, 0.5]],
    piel: [[-4, -1.3, 1], [-3.2, -2.5], [-2, -2.6, 1], [-0.9, -3.4], [1.2, -2.8], [2.2, -3.3, 1], [3.6, -2.5], [4.2, -1.5, 1], [2.6, -1.9], [1.2, -1.8], [-0.4, -2.3], [-2, -1.6]], hebras: [[[-2.8, 0], [-1.2, -0.4], [0.6, 0], [2.4, -0.6]], [[-2, 0.9], [-0.4, 0.6], [1, 1]], [[1.2, 0.5], [2.6, 0.5]]] },
  { bulto: [[-5, -0.4, 1], [-4.2, -1.9], [-2.6, -1.8, 1], [-1.6, -2.7], [0.6, -2.2, 1], [2.2, -2.8], [3.9, -2, 1], [5, -0.5], [4.3, 0.7, 1], [4.4, 1.9], [2.4, 1.8, 1], [1, 2.7], [-1.2, 2.2, 1], [-2.6, 2.7], [-4.3, 1.9, 1]], cara: [[-4, -0.3, 1], [-2.8, -1.1], [-1.2, -0.9, 1], [0.4, -1.4], [2.2, -1.1], [3.6, -0.8, 1], [3.2, 0.4], [1.4, 0.5, 1], [0, 1.1], [-2, 0.6], [-3.6, 0.9, 1]],
    piel: [[-4.2, 1.7, 1], [-2.6, 1.6], [-1.2, 1.3, 1], [0.8, 1.6], [2.4, 1, 1], [4.2, 1], [4.2, 1.9], [2.4, 1.8, 1], [1, 2.6], [-1.2, 2.2, 1], [-2.6, 2.6]], hebras: [[[-3.2, 0.1], [-1.4, -0.2], [0.4, 0.2]], [[-0.8, -0.8], [1.2, -0.6], [2.9, -0.2]]] },
  { bulto: [[-2.9, -0.6, 1], [-2.2, -2.2], [-0.7, -2.1, 1], [0.4, -2.9], [2.2, -2.4, 1], [3, -0.8], [2.3, 0.4, 1], [2.9, 1.7], [1.3, 2.5, 1], [0, 2.1], [-1.3, 2.8], [-2.6, 1.5, 1]], cara: [[-2.1, -0.5, 1], [-1, -1.3], [0.6, -1.2, 1], [1.3, -0.4], [0.9, 0.8, 1], [-0.4, 0.9], [-1.4, 1.4], [-2, 0.6]],
    piel: [[0.9, -2.5, 1], [2.1, -2.3, 1], [2.9, -0.8], [2.2, 0.4, 1], [2.8, 1.6], [1.6, 2.2, 1], [1.5, 0.6], [2, -0.8]], hebras: [[[-1.6, 0], [-0.4, -0.5], [0.8, -0.3]]] },
  { bulto: [[-4.6, -1.2, 1], [-3.2, -2.4], [-1.4, -2, 1], [0.4, -2.7], [2.4, -2.3], [3.5, -1.7, 1], [3.2, 0.2], [3.6, 1.6, 1], [1.8, 2.1], [0.2, 1.7, 1], [-1.6, 2.5], [-3.8, 1.9, 1], [-3.9, 0.4]], cara: [[-3.7, -0.8, 1], [-2, -1.4], [0.2, -1.1, 1], [2.6, -1.1], [2.5, 0.8, 1], [0.6, 0.7], [-1.4, 1.3], [-3, 1.1, 1]],
    piel: [[-4.4, -1.2, 1], [-3.1, -2.3], [-1.4, -1.9, 1], [0.4, -2.6], [2.4, -2.2], [3.2, -1.6, 1], [0.6, -1.7], [-1.6, -1.4], [-3.2, -1.5]], hebras: [[[-3, -0.2], [-1.2, -0.5], [0.8, -0.2], [2, -0.4]], [[-2.4, 0.6], [-0.8, 0.3]]] }];
const HUESO: Nodo[] = [[2.4, -1], [4.3, -1.05], [4.9, -0.6], [4.9, 0.5], [4.4, 0.95], [2.4, 0.8]];
type Trozo = [x: number, y: number, g: number, s: number, forma: number];
const trozos = (k: string, l: readonly Trozo[]) => { const por = (q: 'bulto' | 'cara' | 'piel') => l.map(([x, y, g, s, t]) => mueve(curva(FORMAS[t][q], 3), x, y, g, s));
  return [...filete(`${k}, tostado`, '#6b2d12', O.pardo, 0.35, por('bulto')), ...mancha(`${k}, carne`, '#a95a26', por('cara')), ...mancha(`${k}, piel dorada`, O.oro, por('piel')), ...hilo(`${k}, hebras`, '#6b2d12', 0.26, l.flatMap(([x, y, g, s, t]) => FORMAS[t].hebras.map((h) => mueve(linea(h, 3), x, y, g, s))))]; };
const ATRAS: Trozo[] = [[-7.6, -7.6, -18, 1.05, 1], [0.2, -11, 6, 1.1, 0], [7, -8, 24, 1.15, 2]], DELANTE: Trozo[] = [[-10.2, -3.4, 12, 1.05, 2], [-3.8, -5, -8, 1.12, 0], [3.6, -4.2, 8, 1.08, 1], [10, -4, 6, 1.12, 3]];
// mote: grano ancho de maíz blanco, reventado en la punta
const MOTE: Nodo[] = [[0, 1.45], [-0.75, 0.95], [-1.3, -0.1], [-1.15, -1], [-0.4, -1.35], [0, -1.1, 1], [0.45, -1.4], [1.2, -0.95], [1.3, 0], [0.75, 0.95]];
const r = azar(12), G: [number, number, number, number][] = [
  ...Array.from({ length: 13 }, (_, i): [number, number, number, number] => { const t = -1 + (i * 2) / 12; return [t * 15.2, 1.1 + 1.9 * Math.sqrt(1 - t * t * 0.9) + r(-0.3, 0.3), r(-50, 50), r(0.95, 1.12)]; }),
  ...Array.from({ length: 10 }, (_, i): [number, number, number, number] => { const t = -1 + (i * 2) / 9; return [t * 13.4, -0.6 + 1.3 * Math.sqrt(1 - t * t) + r(-0.3, 0.3), r(-60, 60), r(0.9, 1.05)]; })];
const SUELTOS: [number, number, number, number][] = [[-18.2, 12, 60, 1], [-15.2, 12.9, -20, 1.05], [17.4, 12.5, 100, 1], [-12.2, 11.6, 140, 0.95]];
const granos = (l: typeof G, f: readonly Nodo[]) => l.map(([x, y, g, s]) => mueve(curva(f, 3), x, y, g, s));
const COSTILLA = DELANTE[3], enHueso = (f: readonly Pt[]) => [mueve(f, COSTILLA[0], COSTILLA[1], COSTILLA[2], COSTILLA[3])];
// papa amarilla entera, dorada en la misma manteca: larga, desigual, con sus manchas tostadas
const PAPAS: [number, number, number][] = [[12, -6.8, 46], [-11.8, -6.4, -40]];
const TOSTADO = PAPAS.flatMap(([x, y, g]) => ([[-2.6, -0.8, 0.5], [-0.8, -1.7, 0.42], [1.2, -1.2, 0.55], [2.9, -0.4, 0.4], [-1.4, 0.5, 0.38], [0.6, 0.3, 0.34]] as const).map(([a, b, c]) => mueve(ovalo(a, b, c * 1.3, c * 0.8, 8), x, y, g)));
const papa = (a: number, b: number, dx = 0, dy = 0) => PAPAS.map(([x, y, g]) => mueve(curva([[-a, 0.2], [-a * 0.6, -b * 0.9], [a * 0.3, -b], [a, -0.3], [a * 0.75, b * 0.8], [-a * 0.2, b]].map(([u, v]): Nodo => [u + dx, v + dy])), x, y, g));
const FUENTE = curva([[-18.4, 2.2, 1], [-16, 5.2], [-10, 7.6], [-3.4, 8.6], [-1.6, 9.8], [-1.8, 11.2], [-5.6, 12.6], [-6.2, 13.6, 1], [6.2, 13.6, 1], [5.6, 12.6], [1.8, 11.2], [1.6, 9.8], [3.4, 8.6], [10, 7.6], [16, 5.2], [18.4, 2.2, 1]], 4);
const CEBOLLA = [[-3.4, -8.2, 14], [0.4, -7.6, -24], [5.4, -7, 30], [-6.6, -5.4, -20], [-0.6, -6.2, 160]];
const menta: [Pt, Pt, number, number?][] = [[[4.2, -14.2], [0.6, -18.2], 2.3, 0.4], [[4.2, -14.2], [4, -19.8], 2.3, -0.3], [[4.2, -14.2], [7.8, -18.4], 2.3, -0.4], [[4.2, -14.2], [9, -15], 2, 0.4], [[4.2, -14.2], [0.2, -14.6], 1.8, -0.3]];

export default { order: 13, id: 'lug-huanca-chicharron', name: 'Señor de Huanca, chicharrón con mote', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: O.pardo }), layers: [
    ...mancha('Fondo, claro del pincel', '#3a2118', [curva([[-20, -12], [-8, -22], [10, -21], [21, -10], [20, 4], [0, 10], [-20, 4]], 5)]),
    ...mancha('Mantel', O.bermellon, [caja(-28, 9.6, 56, 19)]), ...mancha('Mantel, caída', O.granate, [caja(-28, 14.6, 56, 14)]), ...brocado('Mantel', caja(-28, 14.8, 56, 13.4), { paso: 4.6, w: 0.17, color: O.bronce, dy: 3, tapa: [caja(-15.5, 16.4, 31, 6.6)] }), ...fimbria('Canto del mantel', [[[-28, 14.6], [28, 14.6]]], 0.9, [1], false),
    ...mancha('Sombra de la fuente', O.granate, [ovalo(0.8, 13.3, 9.4, 1, 20)]),
    // fuente de plata repujada
    ...mancha('Fuente, plata', '#a9b2b4', [FUENTE, ovalo(0, 2, 18.6, 3.9, 30)]), ...mancha('Fuente, plata en sombra', '#59656b', [curva([[6, 8.2], [14, 5.9], [18, 2.6, 1], [12, 5.2], [2, 6.4]], 4), caja(-0.2, 9, 1.8, 2.4), curva([[1, 12.4], [5.4, 12.8], [6, 13.6, 1], [0, 13.6, 1]], 3), ovalo(0, 1.9, 16.9, 3, 30)]),
    ...mancha('Fuente, gallones', '#e6eae4', [...Array.from({ length: 9 }, (_, i) => { const t = (i - 4) / 4.4; return petalo([t * 15.6, 5.3 + 0.9 * (1 - t * t)], [t * 8, 8 + 0.3 * (1 - t * t)], 0.75, 0, 0.35); }), petalo([-5, 12.9], [2, 12.5], 0.5)]),
    ...hilo('Fuente, filo', '#e6eae4', 0.4, [Array.from({ length: 25 }, (_, i): Pt => [18.5 * Math.cos((i * Math.PI) / 24), 2 + 3.8 * Math.sin((i * Math.PI) / 24)])]),
    ...filete('Papas doradas', '#e3b24a', O.bronce, 0.5, papa(4.6, 2.5)), ...mancha('Papas, tostado', '#a8681f', TOSTADO),
    ...trozos('Trozos de atrás', ATRAS), ...filete('Costilla, hueso', O.piedra, O.pardo, 0.35, enHueso(curva(HUESO, 3))), ...mancha('Costilla, corte del hueso', O.siena, enHueso(ovalo(4.45, -0.05, 0.24, 0.56, 8))), ...trozos('Trozos', DELANTE),
    ...filete('Cebolla', O.marfil, '#a8466a', 0.2, CEBOLLA.map(([x, y, g]) => mueve(cinta([[-2.3, 0.7], [-1.2, -0.7], [0.6, -0.9], [2.2, 0.5]], (t) => 0.2 + 0.28 * Math.sin(Math.PI * t), 0.4), x, y, g))),
    ...filete('Mote de atrás', O.marfil, O.hueso, 0.28, granos(G.slice(13), MOTE)), ...filete('Mote', O.marfil, O.hueso, 0.28, granos([...G.slice(0, 13), ...SUELTOS], MOTE)), ...hilo('Mote, ojo del grano', O.luz, 0.75, [...G, ...SUELTOS].map(([x, y], i): Pt[] => { const a = i * 1.9; return [[x - Math.cos(a) * 0.3, y + 0.1 - Math.sin(a) * 0.3], [x + Math.cos(a) * 0.35, y + 0.1 + Math.sin(a) * 0.35]]; })),
    ...orla('Guirnalda', [-1, 1].flatMap((s) => [{ x: s * 17.4, y: -12.6, r: 2.7, tipo: 'rosa' as const, g: s * 15 }, { x: s * 13.4, y: -17, r: 2.6, tipo: 'azucena' as const, g: s * 20 }, { x: s * 8.2, y: -18.8, r: 2.2, tipo: 'rosa' as const, g: s * 40 }, { x: s * 18.6, y: -7, r: 2, tipo: 'aciano' as const }]),
      [-1, 1].flatMap((s): [Pt, Pt, number, number?][] => [[[s * 18, -9.8], [s * 15.2, -8.6], 1.5, s * 0.4], [[s * 18.6, -5.4], [s * 18, -1.6], 1.6, s * -0.3], [[s * 18.2, -5.2], [s * 15.4, -3.4], 1.4, s * 0.3], [[s * 15.6, -14.6], [s * 13.2, -12.4], 1.6, s * -0.3], [[s * 10.6, -17.6], [s * 9.2, -14.8], 1.6, s * -0.3], [[s * 6.6, -19], [s * 3, -19.8], 1.6, s * 0.4]]).concat(menta.map(([a, b, w, c]) => [[a[0] * 0.8 - 0.8, a[1] * 0.8 - 1.4], [b[0] * 0.8 - 0.8, b[1] * 0.8 - 1.4], w * 0.85, c])), [-1, 1].map((s) => cinta([[s * 18.6, -4.6], [s * 18, -10], [s * 15.8, -15.2], [s * 11.6, -18.4], [s * 6, -19.2]], () => 0.6, 1.4))),
    ...nombre('HUANCA', 0, 17.5, 4.2, { sep: 2.2 }), ...pie('Chicharrón con mote', O.luz, { corre: -1.6 }),
  ] }) } satisfies Template;
