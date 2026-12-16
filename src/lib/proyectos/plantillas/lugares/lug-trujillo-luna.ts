// Trujillo, turismo: Huaca de la Luna. El rombo moche con el rostro de la divinidad de cejas prominentes, en relieve pintado: campo rojo,
// filete blanco, banda negra con dieciséis cabezas escalonadas (una en cada punta y tres por lado) y rizos negros alrededor de la cara.
import { bg, type Template } from '../../../botones/templates/kit';
import { capa, masa, poly, trazo, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { aligera, barro, cuadros, gasto, linea, MURAL as M, placa, reflejo, ronda, rotulo } from './_friso';

const CY = -3, R = 1.16;
const rombo = (k: number, x = 0, y = CY): Pt[] => [[x, y - k], [x + k * R, y], [x, y + k], [x - k * R, y]];
const aro = (k: number, j: number, x = 0, y = CY) => poly(rombo(k, x, y)) + poly([...rombo(j, x, y)].reverse());
const adentro = (x: number, y: number) => Math.abs(x) / R + Math.abs(y - CY);

// la cabeza almenada, en cuadros de adobe, con sus dos ojos; de ella salen dos cuellos que se quiebran por el filo de la banda
const CABEZA = ['#.#.#.#', '#######', '#######', '.#####.'], C = 0.52;
const FUERA = 18.4, DENTRO = 12.8;
// recorrido de la banda en el cuarto de arriba a la derecha: x de cada cabeza y su centro
const cabezas: Pt[] = [0, 1, 2, 3].map((i): Pt => { const x = i * 5.02; return [x, CY - (16 - x / R) - (i ? 0 : 0.25)]; });
const filo = (x: number) => CY - (DENTRO + 0.62 - x / R);
const CUELLOS: Nodo[][] = [
  ...cabezas.map(([x, y]): Nodo[] => [[x + 0.62, y + 0.6, 1], [x + 0.62, filo(x + 0.62), 1], [x + 2.5, filo(x + 2.5), 1], [x + 2.5, CY - (FUERA - 1 - (x + 2.5) / R), 1]]).slice(0, 3),
  ...cabezas.slice(1).map(([x, y]): Nodo[] => [[x - 0.62, y + 0.6, 1], [x - 0.62, filo(x - 0.62), 1]])];
const PUNTA: Pt = [16.1 * R, CY];
const cuartos = <T,>(f: (s: 1 | -1, t: 1 | -1) => T[]) => ([1, -1] as const).flatMap((s) => ([1, -1] as const).flatMap((t) => f(s, t)));
const gira = (x: number, y: number, s: number, t: number): Pt => [x * s, CY + (y - CY) * t];
const puestos: [number, number, number][] = [...cuartos((s, t) => cabezas.slice(1).map(([x, y]): [number, number, number] => [...gira(x, y, s, t), t] as [number, number, number])), [...gira(...cabezas[0], 1, 1), 1], [...gira(...cabezas[0], 1, -1), -1], [PUNTA[0], PUNTA[1], 1], [-PUNTA[0], PUNTA[1], 1]];
const cabeza = (x: number, y: number, t: number, c = C) => cuadros(t > 0 ? CABEZA : [...CABEZA].reverse(), x - 3.5 * c, y - 2 * c, c);
// la esquina de arriba a la izquierda queda libre: ahí dice qué es
const esquinas: Pt[] = [[18.9, -18.3], [-18.9, 12.3], [18.9, 12.3]];
const lejos = (x: number) => CY - (27.6 - x / R);
const CUELLOS_LEJOS: Nodo[][] = [[[19.8, -17, 1], [19.8, lejos(19.8), 1], [22.6, lejos(22.6), 1], [22.6, -17.6, 1]], [[18, -17, 1], [18, lejos(18), 1], [15.2, lejos(15.2), 1], [15.2, -21.6, 1]], [[12.4, lejos(12.4), 1], [12.4, -24.6, 1]], [[25.4, lejos(25.4), 1], [25.4, -14, 1]]];

const ojos: [number, number, number][] = [...puestos.map(([x, y, t]) => [x, y, t, 1]), ...esquinas.map(([x, y], i) => [x, y, i < 1 ? 1 : -1, 1.4])].flatMap(([x, y, t, g]) => [-1, 1].map((s): [number, number, number] => [x + s * 0.88 * g, y + 0.06 * t * g, 0.5 * g]));

const en = (pts: readonly Nodo[], s = 0.96): Nodo[] => pts.map(([x, y, e]): Nodo => e ? [x * s, CY + 0.1 + y * s, 1] : [x * s, CY + 0.1 + y * s]);
const doble = (pts: readonly Nodo[]) => [barro(en(pts), 3, 0.03), barro(en(reflejo(pts)), 4, 0.03)];
const CARA: Nodo[] = [[0, -4.6, 1], [1.8, -6], [4.2, -6], [6, -4], [6.4, -1], [6.1, 2.2], [5.6, 4.8], [3.4, 6.2], [0, 6.5], [-3.4, 6.2], [-5.6, 4.8], [-6.1, 2.2], [-6.4, -1], [-6, -4], [-4.2, -6], [-1.8, -6]];
const CEJA: Nodo[] = [[0.5, -3.2, 1], [1.8, -5.1], [4, -5.3], [5.7, -3.6], [6, -1.9, 1], [4.6, -3.7], [2.6, -4.2], [1.1, -2.6, 1]];
const OJO: Nodo[] = [[0.9, -2.7, 1], [2.2, -3.9], [4, -3.7], [5.7, -1.5, 1], [4, -0.9], [2, -1.3]];
const POMULO: Nodo[] = [[1.9, -0.6, 1], [3.8, -0.2], [5.8, -0.8, 1], [5.6, 1.4], [5, 2.6, 1], [3.6, 1.7], [2.2, 1.4, 1]];
const NARIZ: Nodo[] = [[-0.7, -2.6, 1], [0.7, -2.6, 1], [1, -0.4], [2.1, 1], [1.7, 1.9], [0, 1.8], [-1.7, 1.9], [-2.1, 1], [-1, -0.4]];
const BIGOTE: Nodo[] = [[0, 1.5], [2.4, 1.5], [4.4, 2.5], [5.8, 4.6, 1], [4.2, 3.5], [0, 3, 1], [-4.2, 3.5], [-5.8, 4.6, 1], [-4.4, 2.5], [-2.4, 1.5]];
const BOCA: Nodo[] = [[-3.6, 3, 1], [0, 2.7], [3.6, 3, 1], [5, 4.6], [4.4, 6], [2.2, 5.6], [0, 5.5], [-2.2, 5.6], [-4.4, 6], [-5, 4.6]];
const DIENTES: [number, number, number, number][] = [[-2.2, 2.95, 1, 0.85], [-1.05, 2.9, 1, 0.9], [0.1, 2.9, 1, 0.9], [1.25, 2.95, 1, 0.85], [-1.6, 4.75, 1, 0.65], [-0.5, 4.7, 1, 0.65], [0.6, 4.75, 1, 0.65]];
const COLMILLO: Nodo[][] = [[[2.4, 3, 1], [3.5, 3.1, 1], [3.1, 5.4, 1]], [[3.6, 5.8, 1], [4.6, 5.6, 1], [4, 3.6, 1]]];
/** Rizo: sale de la cabeza y se enrosca. */
const rizo = (x: number, y: number, a: number, s: number, g: 1 | -1): Nodo[] => { const c = Math.cos(a), q = Math.sin(a);
  return ([[-0.6, 0], [0.9, -0.1], [2.1, 0.5], [2.4, 1.6], [1.6, 2.3], [0.8, 1.8], [1.2, 1.15]] as Nodo[]).map(([u, v]): Nodo => [x + (u * c - v * g * q) * s, y + (u * q + v * g * c) * s]); };
const RIZOS: [number, number, number, number, 1 | -1][] = [[1.9, -6, -1.75, 0.98, 1], [4.5, -5.7, -0.95, 0.95, 1], [6.1, -3.4, -0.3, 0.95, 1], [6.4, 3.1, 0, 0.8, -1], [4.6, 5.6, 0.95, 0.75, -1], [1.9, 6.2, 1.75, 0.95, -1]];

export default { order: 9, id: 'lug-trujillo-luna', name: 'Trujillo, Huaca de la Luna', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: M.rojo }), layers: [...aligera([
    capa('Rojo gastado', '#973220', ...[[-20, -16, 5], [17, -19, 6], [21, 7, 5], [-19, 9, 6]].map(([x, y, r], i) => poly(barro([[x - r, y], [x - r * 0.3, y - r * 0.5], [x + r, y - r * 0.2], [x + r * 0.5, y + r * 0.5], [x - r * 0.4, y + r * 0.4]], i + 5, 0.2)))),
    // los rombos vecinos asoman en las esquinas
    capa('Rombos vecinos', M.negro, ...cuartos((s, t) => [poly([[s * 60, CY], [s * 60, CY + t * 60], [0, CY + t * 60], [0, CY + t * 25.6], [s * 25.6 * R, CY]] as Pt[])])),
    trazo('Filete vecino', M.blanco, 1.2, ...cuartos((s, t) => [linea([[s * 25.8 * R, CY, 1], [0, CY + t * 25.8, 1]])])),
    // el rombo
    capa('Sombra del rombo', M.hondo, poly(rombo(19.6, 0.5, CY + 0.6))), capa('Filete blanco', M.blanco, poly(rombo(19.4))), capa('Banda negra', M.negro, poly(rombo(FUERA))),
    trazo('Cuellos quebrados', M.ocre, 0.56, ...cuartos((s, t) => CUELLOS.map((l) => linea(l.map(([x, y, e]): Nodo => { const [a, b] = gira(x, y, s, t); return e ? [a, b, 1] : [a, b]; }))))),
    trazo('Cuellos vecinos', M.ocre, 0.8, ...cuartos((s, t) => s < 0 && t > 0 ? [] : CUELLOS_LEJOS.map((l) => linea(l.map(([x, y]): Nodo => [...gira(x, y, s, t), 1] as Nodo))))),
    ...placa('Cabezas almenadas', [...puestos.flatMap(([x, y, t]) => cabeza(x, y, t)), ...esquinas.flatMap(([x, y], i) => cabeza(x, y, i < 1 ? 1 : -1, 0.72))], 0.2, { cara: M.ocre, luz: M.ocre, canto: '#9c6a18', sombra: '#120c0b' }),
    capa('Ojos de las cabezas', M.rojo, ...ojos.map(([x, y, r]) => poly(ronda(x, y, r, r, 9)))), capa('Ojos de las cabezas, blanco', M.blanco, ...ojos.map(([x, y, r]) => poly(ronda(x, y, r * 0.48, r * 0.48, 7)))),
    capa('Filete rojo', M.rojo, aro(DENTRO, 11.9)), capa('Campo blanco', M.blanco, poly(rombo(11.9))),
    // la cara
    trazo('Rizos', M.negro, 0.82, ...RIZOS.flatMap(([x, y, a, s, g]) => { const p = rizo(x, y, a, s, g); return [linea(en(p)), linea(en(p.map(([u, v]): Nodo => [-u, v])))]; })),
    ...placa('Orejas', [-1, 1].flatMap((s) => [[7.1, -0.9], [7.2, 1.5]].map(([x, y]) => barro(en(ronda(s * x, y, 1.25, 1.2, 10)), 8, 0.03))), 0.3, { cara: M.rojo, luz: M.rojo, canto: M.hondo, sombra: M.negro }),
    capa('Orejas, centro', M.blanco, ...[-1, 1].flatMap((s) => [[7.1, -0.9], [7.2, 1.5]].map(([x, y]) => poly(ronda(s * x * 0.96, CY + 0.1 + y * 0.96, 0.5, 0.5, 9))))),
    ...placa('Cara', [barro(en(CARA), 2, 0.04)], 0.45, { cara: M.rojo, luz: '#c65a3c', canto: M.hondo, sombra: M.negro }),
    capa('Pómulos', M.ocre, masa(...doble(POMULO))), capa('Cejas', M.negro, masa(...doble(CEJA))),
    capa('Cuencas', M.negro, masa(...doble(OJO.map(([x, y, e]): Nodo => { const a = 3.3 + (x - 3.3) * 1.12, b = -2.45 + (y + 2.45) * 1.28; return e ? [a, b, 1] : [a, b]; })))), capa('Ojos', M.blanco, masa(...doble(OJO))),
    capa('Iris', M.gris, masa(...[-1, 1].map((s) => ronda(s * 3.05, CY - 2.4, 1.15, 1.15)))), capa('Pupilas', M.negro, masa(...[-1, 1].map((s) => ronda(s * 3.05, CY - 2.4, 0.68, 0.68)))),
    capa('Bigote', M.gris, poly(barro(en(BIGOTE), 6, 0.03))), capa('Labio', M.blanco, poly(barro(en(BOCA.map(([x, y, e]): Nodo => e ? [x * 1.06, 4.2 + (y - 4.2) * 1.2, 1] : [x * 1.06, 4.2 + (y - 4.2) * 1.2])), 7, 0.03))), capa('Boca', '#c9452e', poly(barro(en(BOCA), 7, 0.03))),
    capa('Dientes', M.blanco, ...DIENTES.map(([x, y, w, h]) => poly(barro(en([[x, y, 1], [x + w, y, 1], [x + w, y + h, 1], [x, y + h, 1]]), 9, 0.04))), masa(...COLMILLO.flatMap(doble))),
    ...placa('Nariz', [barro(en(NARIZ), 5, 0.03)], 0.28, { cara: M.rojo, luz: '#c65a3c', canto: M.hondo, sombra: M.hondo }), capa('Fosas', M.negro, ...[-1, 1].map((s) => poly(ronda(s * 1.05, CY + 1.45, 0.5, 0.34, 9)))),
    // la base
    capa('Base, filete', M.blanco, poly([[-28, 17.5], [28, 17.5], [28, 28], [-28, 28]])), capa('Base', M.negro, poly([[-28, 18.4], [28, 18.4], [28, 28], [-28, 28]])),
    ...rotulo('TRUJILLO', 19.6, 0.6, { cara: M.ocre, luz: '#f3c65c', canto: '#9c6a18', sombra: '#120c0b' }, 0.35),
    gasto('Barro a la vista', M.adobe, 21, 60, (x, y) => adentro(x, y) > 10 && Math.abs(x) < 25 && !(x < -9 && y < -9), 0.34),
  ]), ...pie('Huaca de la Luna', M.blanco, { entra: 2.7, corre: 1.2 })] }) } satisfies Template;
