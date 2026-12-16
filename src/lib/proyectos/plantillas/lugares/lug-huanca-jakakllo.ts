// Señor de Huanca, fauna: el jak'akllo o pito (Colaptes rupicola puna), el carpintero que no vive en árboles sino en las peñas. En los
// Andes cuentan que lleva en el pico la hoja de una yerba que ablanda la piedra para abrir su nido (S. Froemming, J. Ethnobiol.
// Ethnomed., 2006): por eso va con su hojita, parado en la roca. El plumaje barreado se pinta como brocateado: el oro hace la barra.
import { bg, type Template } from '../../../botones/templates/kit';
import { azar, type Nodo, type Pt } from './_dibujo';
import { pasos } from './_bordado';
import { pie } from './_pie';
import { OLEO as O, brocado, caja, curva, dentro, filete, hilo, linea, mancha, mueve, nombre, orla, ovalo, petalo } from './_brocado';

// de perfil, mirando a la izquierda
const CUERPO: Nodo[] = [[-9.6, -13.4], [-6.6, -15.2], [-3.2, -13.6], [-1.4, -10.2], [2, -7.8], [7, -4.2], [10.6, 0], [12.4, 3.6, 1], [8.4, 5.4], [3, 5.6], [-3.4, 3.8], [-8, -0.6], [-9.6, -5.4], [-9.2, -9], [-10.6, -11.4]];
const GORRO: Nodo[] = [[-11, -12.7, 1], [-9.4, -14.4], [-6.6, -15.6], [-3.4, -14.2], [-2, -11.6], [-1.9, -10.4, 1], [-3.8, -11.8], [-5.6, -12.9], [-8, -12.8]];
const ALA: Nodo[] = [[-3.4, -8.6, 1], [0.6, -8.2], [5, -5.6], [9.6, -1.4], [14.4, 4.4], [17, 8.4, 1], [11.6, 6], [6, 4], [0.4, 1.2], [-3.2, -3.2]];
const COLA: Nodo[] = [[10.4, 1.6, 1], [15, 6], [20.4, 12.6, 1], [18.4, 13.2], [17.6, 13, 1], [12.6, 8.6], [8, 5, 1]];
const r = azar(77), ala = curva(ALA, 6), cuerpo = curva(CUERPO, 6);
// barras del lomo: ondas que cruzan el ala, cortadas en su borde
const eje = pasos(linea([[-3.6, -7], [3, -3.4], [9, 1.6], [16.4, 8]], 6), 1.35);
const barras = eje.flatMap(({ x, y, nx, ny }, j): Pt[][] => { const l: Pt[][] = [[]]; for (let t = -6; t <= 6; t += 0.4) { const o = 0.36 * Math.sin(t * 2.4 + j * 1.9) + 0.05 * t * t * 0.4, p: Pt = [x + nx * t + ny * o, y + ny * t - nx * o]; if (dentro(p, ala)) l[l.length - 1].push(p); else if (l[l.length - 1].length) l.push([]); } return l.filter((q) => q.length > 2); });
const PECHO = Array.from({ length: 400 }, (): Pt => [r(-10, 2), r(-9, 4)]).reduce<Pt[]>((a, p) => a.length < 34 && dentro(p, cuerpo) && !dentro(p, ala) && dentro([p[0] - 0.6, p[1]], cuerpo) && p[1] < 2.2 - p[0] * 0.1 && !a.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1.35) ? [...a, p] : a, []);
// la peña, como en los paisajes de la pintura cusqueña: peñascos redondos en tres manchas (sombra, medio, luz), con matas, musgo y flores
const BOLOS: [x: number, y: number, a: number, b: number, giro: number][] = [[-24, 15.4, 7, 7.2, 0], [23.4, 18.2, 7.4, 6, 8], [-13.4, 16, 7.6, 7, -4], [13.4, 17.4, 8, 5.8, 10], [0.2, 15.6, 9.2, 7.5, 3]];
const BOLO: Nodo[] = [[-1, 0.4], [-0.96, -0.3], [-0.66, -0.82], [-0.16, -0.98], [0.34, -0.94], [0.74, -0.66], [0.98, -0.1], [1, 0.6], [0.5, 1], [-0.6, 1]];
const bolo = (f: readonly Nodo[]) => BOLOS.map(([x, y, a, b, g]) => mueve(curva(f.map(([u, v, e]): Nodo => (e ? [u * a, v * b, 1] : [u * a, v * b])), 4), x, y, g));
const MUSGO: Nodo[] = [[0.06, -0.97], [0.36, -0.94], [0.74, -0.66], [0.94, -0.22], [0.8, -0.16], [0.66, -0.4], [0.5, -0.42], [0.36, -0.66], [0.16, -0.74]];
// matas de ichu al pie: hojas finas que salen juntas
const MATAS: [Pt, Pt, number, number?][] = [[-18.6, 15.4], [-7.2, 15.6], [8, 16], [18.6, 16.4], [-25, 16]].flatMap(([x, y]) => [-2, -1, 0, 1, 2].map((i): [Pt, Pt, number, number?] => [[x + i * 0.35, y], [x + i * 1.35, y - 5 + Math.abs(i) * 1.1], 0.95, i * 0.22]));
const pata = (x: number, y: number, pie: number): Pt[][] => [[[x, y], [x - 0.6, pie - 0.6]], linea([[x - 0.6, pie - 0.8], [x - 2.2, pie - 0.5], [x - 3.1, pie + 0.4]], 3), linea([[x - 0.6, pie - 0.8], [x - 1.4, pie], [x - 1.6, pie + 0.9]], 3), linea([[x - 0.6, pie - 0.8], [x + 0.9, pie - 0.3], [x + 1.8, pie + 0.5]], 3)];

// esquina sin brocado, para que el letrero la rodee sobre fondo liso
const ESQUINA: Pt[] = [[-26, -26], [-9, -26], [-9, -18.6], [-15.5, -20.2], [-20.2, -15.5], [-20.2, -11], [-26, -11]];

export default { order: 13, id: 'lug-huanca-jakakllo', name: "Señor de Huanca, el jak'akllo", style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: O.bermellon }), layers: [
    ...brocado('Damasco rojo', caja(-28, -28, 56, 46), { paso: 7, w: 0.26, color: '#df7a2e', dx: 2, dy: -2, hueco: ESQUINA }),
    ...filete('Peñascos', '#6b4a35', O.oro, 0.3, bolo(BOLO)), ...mancha('Peñascos, medio', '#94714f', bolo([[-0.9, 0.3], [-0.86, -0.3], [-0.6, -0.74], [-0.14, -0.88], [0.26, -0.82], [0.5, -0.46], [0.46, 0.1], [0.2, 0.6], [-0.4, 0.8]])), ...mancha('Peñascos, luz', O.piedra, bolo([[-0.8, -0.02], [-0.74, -0.4], [-0.48, -0.7], [-0.1, -0.78], [0.04, -0.62], [-0.3, -0.5], [-0.54, -0.22], [-0.62, 0.16]])),
    ...hilo('Peñascos, grietas', O.tierra, 0.3, ([[[0.62, -0.5], [0.5, -0.1], [0.66, 0.3]], [[0.1, -0.3], [0.24, 0.04], [0.12, 0.4]]] as Nodo[][]).flatMap((l) => bolo(l).map((f) => f.slice(0, Math.ceil(f.length / 2))))), ...mancha('Musgo', '#66793f', bolo(MUSGO)),
    ...mancha('Suelo', O.pardo, [curva([[-28, 15.6, 1], [-20, 14.8], [-12, 15.4], [-3, 14.8], [6, 15.4], [14, 15], [28, 16, 1], [28, 28, 1], [-28, 28, 1]], 4)]),
    ...mancha('Cola', O.pardo, [curva(COLA, 5)]), ...hilo('Cola, barras', O.marfil, 0.42, [[12.4, 5.6], [14.2, 7.4], [16, 9.4], [17.8, 11.4]].map(([x, y]): Pt[] => [[x - 1.2, y + 1.2], [x + 0.2, y + 0.3]])),
    ...hilo('Patas, sombra', O.pardo, 1.15, [...pata(-1.6, 3.6, 7.9), ...pata(3.4, 4.6, 8.8)]), ...hilo('Patas', O.piedra, 0.65, [...pata(-1.6, 3.6, 7.9), ...pata(3.4, 4.6, 8.8)]),
    ...mancha('Cuerpo, sombra', O.siena, [cuerpo.map(([x, y]): Pt => [x + 0.15, y + 0.4])]), ...mancha('Cuerpo', '#e9c48d', [cuerpo]), ...mancha('Vientre y cara', O.marfil, [curva([[-6.6, -0.4], [-2.6, 1.8], [3, 4], [9.6, 4], [11.6, 4, 1], [8.4, 5.2], [3, 5.3], [-3.2, 3.5]], 4), curva([[-10.4, -12], [-8, -12.7], [-5.6, -12.3], [-5, -10.4], [-7, -9.2], [-9.4, -9.6]], 4)]),
    ...mancha('Lunares del pecho', O.pardo, PECHO.map(([x, y]) => petalo([x, y - 0.5], [x + 0.15, y + 0.5], 0.72, 0, 0.6))),
    ...mancha('Ala', O.pardo, [ala]), ...hilo('Ala, barras de oro', O.oro, 0.5, barras), ...hilo('Ala, luz de las barras', O.luz, 0.2, barras.map((b) => b.filter((_, i) => i % 5 < 3)).filter((b) => b.length > 1)),
    ...hilo('Ala, plumas', O.bronce, 0.28, [linea([[1.6, 1.6], [7, 3.6], [13, 5.8], [16.4, 8]], 4), linea([[-3.4, -8.6], [0.6, -8.2], [5, -5.6], [9.6, -1.4], [14.4, 4.4], [17, 8.4]], 4)]),
    ...mancha('Gorro gris', '#43545c', [curva(GORRO, 5)]), ...mancha('Gorro, luz', '#7d8f94', [petalo([-9, -13.8], [-4.2, -14], 0.8, -0.5)]),
    ...mancha('Nuca, borde', O.pardo, [petalo([-3.9, -13.8], [-0.2, -6.9], 3.3, -0.7, 0.45)]), ...mancha('Nuca roja', '#e8452c', [petalo([-3.4, -12.8], [-0.8, -7.9], 2, -0.6, 0.45)]),
    ...mancha('Pico', O.pardo, [curva([[-10, -12.8, 1], [-14, -11.6], [-19, -8.8, 1], [-14, -10], [-10.2, -10.8, 1]], 4)]), ...mancha('Pico, luz', O.hueso, [petalo([-10.6, -12.2], [-16.4, -10.4], 0.4, 0.2)]),
    ...mancha('Bigotera', O.pardo, [curva([[-10, -10.9, 1], [-7.8, -11], [-5, -9.8], [-4.2, -8.2, 1], [-6.4, -8.6], [-8.6, -9.6]], 4)]), ...mancha('Bigotera roja', O.bermellon, [petalo([-7.6, -10.2], [-4.8, -8.8], 0.8)]),
    ...filete('Ojo', O.pardo, O.amarillo, 0.45, [ovalo(-7.4, -11.9, 0.72, 0.72, 14)]), ...mancha('Ojo, brillo', O.marfil, [ovalo(-7.65, -12.1, 0.16, 0.16, 6)]),
    ...orla('Yerba que ablanda la piedra', [], [[[-17.6, -9.5], [-21.4, -13.4], 2.4, 0.4], [[-17.6, -9.5], [-22.4, -8.6], 2.4, -0.4], [[-17.6, -9.5], [-19.4, -4.8], 2.2, 0.3]]),
    ...orla('Flores', [{ x: -20.6, y: 12.6, r: 2.2, tipo: 'rosa' }, { x: -16.6, y: 14, r: 1.6, tipo: 'aciano' }, { x: 16.4, y: 14.8, r: 1.6, tipo: 'aciano', g: 20 }, { x: 18.4, y: -15.4, r: 2.8, tipo: 'azucena', g: 10 }, { x: 13.6, y: -18.6, r: 2.4, tipo: 'rosa' }, { x: 21, y: -10, r: 2, tipo: 'rosa', g: 30 }], [...MATAS, [[17, -17], [18.4, -21], 1.8, 0.3], [[12, -17.6], [9, -15.8], 1.8, 0.3], [[20.6, -8.4], [19.6, -4.4], 1.8, 0.3], [[16, -15], [14, -12.4], 1.7, -0.3], [[12.8, -20], [9.4, -21.6], 1.6]]),
    ...nombre('HUANCA', 0, 17.5, 4.2, { sep: 2.2 }), ...pie("Jak'akllo", O.luz),
  ] }) } satisfies Template;
