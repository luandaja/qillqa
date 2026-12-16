// Huaraz, la piedra de Chavín. Dibujar como en las losas del templo: la figura queda plana y pulida, el fondo se hunde, y todo se arma con
// cintas de ancho parejo que no se cortan y terminan enroscadas. Reglas vistas en la Estela Raimondi, el Obelisco Tello y las cabezas clavas:
// simetría a los dos lados de un eje; ojo redondo con la pupila pegada arriba; boca de esquinas redondas con colmillos que pisan el labio;
// caras dentro del cuerpo; y figuras que cambian si se da vuelta la piedra. Los colores son los del templo, granito blanco y caliza negra,
// más dos minerales de fondo, que se turnan: crisocola azul y limonita amarilla. Se pule, no se raya: nada de achurado.
import type { Layer } from '../../../botones/model';
import { bg, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { aligera as abrevia } from './_friso';
import { azar, capa, contorno, masa, n, poly, trazo, type Nodo, type Pt } from './_dibujo';
import { alrededor, contornoFoto, foto, frase, type Pieza } from './_marco';

export const PIEDRA = { caliza: '#1c2226', granito: '#f0eade', gris: '#a9b0ab', pizarra: '#4a585f', cinabrio: '#c43a28', rosa: '#e58a6e' };
export const MINERAL = { malaquita: '#17604f', malaquitaClara: '#5fa583', crisocola: '#14627c', crisocolaClara: '#5fb0bd', limonita: '#dd9c2c', limonitaClara: '#f2cc70', amatista: '#5b3468', amatistaClara: '#a77fb5' };

export const punto = ([x, y, e]: Nodo, f: (x: number, y: number) => Pt): Nodo => { const [a, b] = f(x, y); return e ? [a, b, 1] : [a, b]; };
export const espejo = (pts: readonly Nodo[]): Nodo[] => pts.map((p) => punto(p, (x, y) => [-x, y]));
export const pon = (pts: readonly Nodo[], x: number, y: number, g = 0, s = 1): Nodo[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return pts.map((p) => punto(p, (u, v) => [x + u * c - v * q, y + u * q + v * c])); };
/** La piedra va pulida: la línea se abrevia menos que en el barro. */
export const aligera = (capas: readonly Layer[], holgura = 0.3) => abrevia(capas, holgura);
/** Masa pulida, de contorno curvo. */
export const losa = (pts: readonly Nodo[], fino = 10) => contorno(pts, false, fino);
export const trozo = (pts: readonly Nodo[], fino = 10) => 'M' + contorno(pts, true, fino).map(([x, y]) => `${n(x)} ${n(y)}`).join('L');
export const disco = (x: number, y: number, r: number) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 1 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 1 ${n(-2 * r)} 0Z`;

/** Pupila excéntrica: medio disco colgado del borde de arriba (o hacia `g`). */
export const pupila = (x: number, y: number, r: number, g = 0): string => poly(contorno(pon([[-r * 0.62, -r * 0.62, 1], [0, -r * 0.92], [r * 0.62, -r * 0.62, 1], [r * 0.42, r * 0.1], [0, r * 0.32], [-r * 0.42, r * 0.1]], x, y, g), false, 7));
/** Diente o colmillo: cuña curva de la base (ancho `w`) a la punta, `l` de largo hacia abajo. */
export const colmillo = (x: number, y: number, w: number, l: number, comba = 0): Pt[] => contorno([[x - w / 2, y, 1], [x + w / 2, y, 1], [x + w * 0.34 + comba * 0.5, y + l * 0.55], [x + comba, y + l, 1], [x - w * 0.36 + comba * 0.4, y + l * 0.5]], false, 3);

/** Picado de la piedra: puntitos del martillo, apenas más claros u oscuros que el fondo. */
export const picado = (nombre: string, color: string, semilla: number, k: number, dentro: (x: number, y: number) => boolean = () => true, t = 0.16): Layer => { const r = azar(semilla), d: string[] = [];
  for (let i = 0; d.length < k && i < k * 30; i++) { const x = r(-27, 27), y = r(-27, 27); if (!dentro(x, y)) continue; const s = r(0.06, t); d.push(poly([[x - s, y], [x, y - s * 0.8], [x + s, y + s * 0.2], [x + s * 0.1, y + s * 0.9]])); }
  return capa(nombre, color, ...d); };

// el nombre, en cinta con su incisión al medio; el cuadro de cada letra mide 0.86 × 1
const L: Record<string, Nodo[][]> = {
  H: [[[0, 0, 1], [0, 1, 1]], [[0.8, 0, 1], [0.8, 1, 1]], [[0, 0.52, 1], [0.8, 0.52, 1]]], U: [[[0, 0, 1], [0, 0.72], [0.14, 0.96], [0.4, 1], [0.66, 0.96], [0.8, 0.72], [0.8, 0, 1]]],
  A: [[[0, 1, 1], [0, 0.28], [0.14, 0.04], [0.4, 0], [0.66, 0.04], [0.8, 0.28], [0.8, 1, 1]], [[0, 0.62, 1], [0.8, 0.62, 1]]],
  R: [[[0, 1, 1], [0, 0, 1], [0.5, 0], [0.78, 0.1], [0.8, 0.3], [0.76, 0.48], [0.5, 0.56], [0, 0.56, 1]], [[0.42, 0.56, 1], [0.8, 1, 1]]], Z: [[[0, 0, 1], [0.8, 0, 1], [0, 1, 1], [0.8, 1, 1]]],
};
export const letras = (s: string, cx: number, y: number, h: number, paso = h * 1.24) => { const x0 = cx - ((s.length - 1) * paso + 0.8 * h) / 2; return [...s].map((c, i) => L[c].map((t) => trozo(t.map((p) => punto(p, (a, b) => [x0 + i * paso + a * h, y + b * h])), 9)).join('')); };
/** Encoge y corre un dibujo ya hecho, con sus líneas. */
export const talla = (capas: readonly Layer[], k: number, y: number): Layer[] => capas.map((l) => l.type === 'shape' ? { ...l, w: l.w * k, h: l.h * k, stroke: l.stroke * k, y: l.y * k + y } : l);
/** Masa con su filo, en una sola capa. */
const bulto = (name: string, fill: string, filo: string, w: number, ...d: string[]): Layer => ({ ...capa(name, fill, ...d), stroke: w, strokeColor: filo } as Layer);
/** El campo picado de una pieza. */
export const campo = (m: 'azul' | 'amarillo'): Layer[] => [picado('Picado claro', m === 'azul' ? '#2a7f96' : '#e9b04a', 3, 46), picado('Picado oscuro', m === 'azul' ? '#0f4d63' : '#bf8320', 9, 40)];

const lados = [-25, 25], dobla = (f: readonly Nodo[]): Nodo[][] => [[...f], espejo(f)], enLados = (f: readonly Nodo[], y: number) => lados.map((x) => pon(f, x, y));
/** Lo que se repite igual en las piezas de Huaraz para que encajen en cuadrícula: en cada costado, media cara de felino. Es la regla del
 *  propio Chavín, dos perfiles que al juntarse hacen una cara de frente: la otra mitad está en la pieza vecina. Abajo, la caliza con
 *  una quijada de dientes y el nombre a la misma altura; arriba y abajo, serpientes que pasan de una pieza a la otra. */
export const union = (): Layer[] => {
  const Y = 5, medio: Nodo[] = [[0, -6.1], [2.4, -6.2], [3.8, -5.6], [4.2, -4], [4.15, -0.4], [4.3, 3], [3.9, 5.5], [2.4, 6.2], [0, 6.3]], cara = enLados([...medio, ...espejo(medio.slice(1, -1)).reverse()], Y).map((f) => poly(losa(f, 5)));
  const cejas = dobla([[0.55, -0.9], [0.6, -3.4], [1.9, -4.6], [3.2, -4.1], [3.4, -2.9], [2.9, -2.6]]).flatMap((f) => enLados(f, Y)).map((f) => trozo(f, 5)), boca = enLados([[-3.3, 1.9], [0, 1.7], [3.3, 1.9], [3.4, 4.9], [0, 5.1], [-3.4, 4.9]], Y).map((f) => poly(losa(f, 5)));
  const ojos = lados.flatMap((x) => [-2.1, 2.1].map((a): Pt => [x + a, Y - 1.8]));
  const dientes = lados.flatMap((x) => [...[-1.25, 0, 1.25].flatMap((a) => [2.2, 3.65].map((b) => poly([[x + a - 0.45, Y + b], [x + a + 0.45, Y + b], [x + a + 0.45, Y + b + 1.05], [x + a - 0.45, Y + b + 1.05]]))), ...[-1, 1].map((m) => poly(colmillo(x + m * 2.5, Y + 2, 1.2, 4, -m * 0.2)))]);
  const viboras = lados.flatMap((y) => [-4.8, 0, 4.8].map((x): Pt => [x, y])), franja = Array.from({ length: 13 }, (_, i) => ({ x: -30 + i * 5, m: i % 2 ? -1 : 1 })), u = (x: number, m: number, a: number, h: number): Nodo[] => [[x - a, 19 - m * 2.6, 1], [x - a, 19 + m * (h - a), 1], [x - a * 0.6, 19 + m * h], [x + a * 0.6, 19 + m * h], [x + a, 19 + m * (h - a), 1], [x + a, 19 - m * 2.6, 1]];
  const muela = (x: number): Pt[] => [[x - 1, 13.1], [x + 1, 13.1], [x + 1, 14.2], [x + 0.6, 14.6], [x - 0.6, 14.6], [x - 1, 14.2]], quijada = Array.from({ length: 24 }, (_, i) => ({ x: -28.75 + i * 2.5, i })).map(({ x, i }) => poly(i % 4 ? muela(x) : colmillo(x, 12.9, 1.6, 2.2, 0.15)));
  return [
    trazo('Cara de unión, filo', PIEDRA.granito, 1.9, ...cara), bulto('Cara de unión', '#c3c8bf', PIEDRA.caliza, 0.8, ...cara),
    trazo('Cara de unión, cejas', PIEDRA.caliza, 0.46, ...cejas), bulto('Cara de unión, boca', PIEDRA.cinabrio, PIEDRA.caliza, 0.5, ...boca), capa('Cara de unión, nariz', PIEDRA.caliza, ...lados.flatMap((x) => [-0.62, 0.62].map((a) => disco(x + a, Y + 0.6, 0.34)))),
    bulto('Cara de unión, ojos y dientes', PIEDRA.granito, PIEDRA.caliza, 0.26, ...ojos.map(([x, y]) => disco(x, y, 1.4)), ...dientes), capa('Cara de unión, pupilas', PIEDRA.caliza, ...ojos.map(([x, y]) => pupila(x, y, 1.3))),
    capa('Zócalo', PIEDRA.caliza, 'M-29 12.4H29V29H-29Z'), capa('Zócalo, labio', PIEDRA.cinabrio, 'M-29 12.4H29V15.1H-29Z'),
    capa('Zócalo, dientes', PIEDRA.granito, ...quijada),
    trazo('Zócalo, filo', PIEDRA.granito, 0.7, 'M-29 12.4H29'),
    bulto('Serpientes de unión', PIEDRA.cinabrio, PIEDRA.granito, 0.55, ...viboras.map(([x, y]) => poly(losa(pon([[-0.6, -2.7], [0.6, -2.7], [0.95, -1], [1.5, 0.6], [1.4, 2], [0.7, 2.7], [-0.7, 2.7], [-1.4, 2], [-1.5, 0.6], [-0.95, -1]], x, y), 4)))),
    trazo('Serpientes de unión, bandas', PIEDRA.granito, 0.36, ...viboras.flatMap(([x, y]) => [-1.5, -0.6].map((b) => `M${n(x - 0.8)} ${n(y + b)}H${n(x + 0.8)}`))),
    capa('Serpientes de unión, ojos', PIEDRA.granito, ...viboras.flatMap(([x, y]) => [-0.6, 0.6].map((a) => disco(x + a, y + 1.25, 0.4)))),
    trazo(NOMBRE, PIEDRA.granito, 1.45, ...letras('HUARAZ', 0, 16.6, 4, 5.7)), trazo(`${NOMBRE}, incisión`, PIEDRA.caliza, 0.3, ...letras('HUARAZ', 0, 16.6, 4, 5.7)),
    // en su lugar, plumas en U que se trenzan, una hacia arriba y otra hacia abajo
    ...[trazo(FRANJA, PIEDRA.granito, 0.8, ...franja.map(({ x, m }) => trozo(u(x, m, 1.75, 2.6), 5))), trazo(`${FRANJA}, por dentro`, PIEDRA.cinabrio, 1, ...franja.map(({ x, m }) => trozo([[x, 19 - m * 2.5, 1], [x, 19 + m * 0.9, 1]])))].map((l) => ({ ...l, hidden: true })),
  ];
};
/** La foto con marco: la boca de Chavín, labio y colmillos hacia afuera. */
export const conFoto = (p: Pieza): Made => {
  const linea = (k: number) => contornoFoto(p, k).map((t) => 'M' + t.map(([x, y]) => `${n(x)} ${n(y)}`).join('L'));
  return { bg: bg({ a: PIEDRA.caliza }), layers: [...aligera([
    trazo('Marco, labio', PIEDRA.cinabrio, 0.9, ...linea(1.55)),
    capa('Marco, colmillos', PIEDRA.granito, ...alrededor(p, 3.3).filter(({ y, g }) => g !== 90 || y < -2.6).map(({ x, y, g, esquina }) => poly(losa(pon([[-0.85, 0.8, 1], [0.85, 0.8, 1], [0.45, -0.3], [0.1, -1.35, 1], [-0.5, -0.2]], x, y, esquina ? (x > 0 ? 45 : -45) : g === 90 ? (x > 0 ? 90 : -90) : 0), 3)))),
    ...union(), trazo('Marco, filo', PIEDRA.granito, 0.75, ...linea(0.3))]), foto(p), ...frase(p, PIEDRA.granito, PIEDRA.caliza)] };
};
/** Solo el título: dos renglones de cinta pulida, con su incisión al medio. */
export const titulo = (): Made => {
  const d = [...letras('HUA', 0, -16, 10, 12.7), ...letras('RAZ', 0, -0.9, 10, 12.7)];
  return { bg: bg({ a: MINERAL.crisocola }), layers: aligera([...campo('azul'), trazo(`${TITULO}, filo`, PIEDRA.caliza, 4.4, ...d), trazo(TITULO, PIEDRA.granito, 3.2, ...d), trazo(`${TITULO}, incisión`, PIEDRA.cinabrio, 0.75, ...d), ...conTitulo(union())]) };
};
export { masa, poly, capa, trazo, type Nodo, type Pt };
