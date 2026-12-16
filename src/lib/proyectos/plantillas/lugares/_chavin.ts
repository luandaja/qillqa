// Huaraz, la piedra de Chavín. Dibujar como en las losas del templo: la figura queda plana y pulida, el fondo se hunde, y todo se arma con
// cintas de ancho parejo que no se cortan y terminan enroscadas. Reglas vistas en la Estela Raimondi, el Obelisco Tello y las cabezas clavas:
// simetría a los dos lados de un eje; ojo redondo con la pupila pegada arriba; boca de esquinas redondas con colmillos que pisan el labio;
// caras dentro del cuerpo; y figuras que cambian si se da vuelta la piedra. Los colores son los del templo, granito blanco y caliza negra,
// más un mineral por pieza. Se pule, no se raya: nada de achurado.
import type { Layer } from '../../../botones/model';
import { aligera as abrevia } from './_friso';
import { azar, capa, contorno, masa, n, poly, trazo, type Nodo, type Pt } from './_dibujo';

export const PIEDRA = { caliza: '#1c2226', granito: '#f0eade', gris: '#a9b0ab', pizarra: '#4a585f', cinabrio: '#c43a28', rosa: '#e58a6e' };
/** Un mineral por pieza. */
export const MINERAL = { malaquita: '#17604f', malaquitaClara: '#5fa583', crisocola: '#14627c', crisocolaClara: '#5fb0bd', limonita: '#dd9c2c', limonitaClara: '#f2cc70', amatista: '#5b3468', amatistaClara: '#a77fb5' };

export const punto = ([x, y, e]: Nodo, f: (x: number, y: number) => Pt): Nodo => { const [a, b] = f(x, y); return e ? [a, b, 1] : [a, b]; };
export const espejo = (pts: readonly Nodo[]): Nodo[] => pts.map((p) => punto(p, (x, y) => [-x, y]));
export const pon = (pts: readonly Nodo[], x: number, y: number, g = 0, s = 1): Nodo[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return pts.map((p) => punto(p, (u, v) => [x + u * c - v * q, y + u * q + v * c])); };
/** La piedra va pulida: la línea se abrevia menos que en el barro. */
export const aligera = (capas: readonly Layer[]) => abrevia(capas, 0.3);
/** Masa pulida, de contorno curvo. */
export const losa = (pts: readonly Nodo[], fino = 10) => contorno(pts, false, fino);
export const trozo = (pts: readonly Nodo[], fino = 10) => 'M' + contorno(pts, true, fino).map(([x, y]) => `${n(x)} ${n(y)}`).join('L');
export const disco = (x: number, y: number, r: number) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 1 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 1 ${n(-2 * r)} 0Z`;
/** Remate enroscado de una cinta de ancho `w` que llega a (x, y) en dirección `g`; `lado` dice hacia dónde gira. */
export const rosca = (x: number, y: number, g: number, r: number, lado: 1 | -1 = 1): Nodo[] => pon(([[0, 0], [r * 1.1, -r * 0.02], [r * 1.95, r * 0.75], [r * 1.6, r * 1.75], [r * 0.6, r * 1.85], [r * 0.15, r * 1.1], [r * 0.75, r * 0.72]] as Nodo[]).map((p) => punto(p, (u, v) => [u, v * lado])), x, y, g);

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
export const rotulo = (s: string, cx: number, y: number, h: number, w: number, color: string, incision: string, paso?: number): Layer[] => { const d = letras(s, cx, y, h, paso); return [trazo(s, color, w, ...d), trazo(`${s}, incisión`, incision, w * 0.2, ...d)]; };
export { masa, poly, capa, trazo, type Nodo, type Pt };
