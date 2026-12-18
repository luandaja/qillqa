// Los túneles de «Viaje a tu medida»: en la roca, de piedra y de concreto. Si el camino va de costado, lo atraviesa de lado a lado; si baja,
// entra por una boca de frente y reaparece detrás del cerro.
import type { Layer } from '../../../botones/model';
import { mix } from '../../../botones/color';
import { cerca, claro, lejos, tierra } from '../_coleccion';
import type { Pt } from '../_trazos';
import type { Via } from '../../vias';
import { PIEDRA, caja, capa, linea } from './_biomas';
import type { En } from './_orilla';
import { CRUCE } from './_pista';

const DE_COSTADO: readonly Via[] = ['izq-der', 'izq-aba', 'izq-arr'], DE_FRENTE: readonly Via[] = ['arr-aba', 'arr-der'];
/** Por dónde hay túnel. De abajo a la derecha no: el camino apenas corta la esquina. */
export const CON_TUNEL: readonly Via[] = [...DE_COSTADO, ...DE_FRENTE];
/** Dónde va el cerro: su centro, la mitad de su largo, el borde de atrás (T) y el de adelante (B) del camino, y su cima. */
interface Sitio { c: number; w: number; a: number; T: number; B: number; cima: number; foto: boolean }
const sitio = ({ via, a, foto }: En): Sitio | undefined => {
  const recta = via === 'izq-der';
  if (!DE_COSTADO.includes(via)) return undefined;
  return { c: recta ? 0 : -9.4, w: recta ? 14 : 9.4, a, T: CRUCE - a, B: CRUCE + a, cima: foto ? CRUCE - a - 8.6 : -4, foto };
};
const en = (make: (q: Sitio) => Layer[]) => (e: En): Layer[] => { const q = sitio(e); return q ? make(q) : []; };

/* ---------- el cerro ---------- */

const PERFIL: readonly Pt[] = [[-1.16, 0], [-1.17, 0.2], [-1.08, 0.32], [-1.03, 0.6], [-0.88, 0.7], [-0.76, 0.91], [-0.52, 1], [-0.3, 0.93], [-0.02, 0.97], [0.16, 0.86], [0.36, 0.91], [0.55, 0.75], [0.7, 0.7], [0.82, 0.46], [1, 0.36], [1.12, 0.16], [1.16, 0]];
const CARAS: readonly (readonly Pt[])[] = [
  [[-1.16, 0], [-1.17, 0.2], [-1.08, 0.32], [-1.03, 0.6], [-0.88, 0.7], [-0.76, 0.91], [-0.52, 1], [-0.66, 0.8], [-0.72, 0.62], [-0.86, 0.52], [-0.9, 0.24], [-1.02, 0.1], [-1.04, 0]],
  [[-0.3, 0.93], [-0.02, 0.97], [0.16, 0.86], [0.06, 0.8], [-0.08, 0.85], [-0.2, 0.82]],
  [[0.36, 0.91], [0.55, 0.75], [0.7, 0.7], [0.82, 0.46], [1, 0.36], [1.12, 0.16], [1, 0.22], [0.86, 0.3], [0.74, 0.44], [0.66, 0.58], [0.5, 0.64]],
];
const puesta = ({ c, w, T, cima }: Sitio) => ([u, v]: Pt): Pt => [c + u * w, T + (cima - T) * v];
/** Una capa de roca que ondula, de `x0` a `x1`. */
const veta = (x0: number, x1: number, y: number, g: number): Pt[] => { const o = [0, -0.5, -0.1, 0.9, 1.5, 0.9, 1.1], p = o.map((d, i): Pt => [x0 + ((x1 - x0) * i) / 6, y + d]); return [...p, ...p.map(([x, v], i): Pt => [x, v + g * (i % 6 ? 1 : 0.5)]).reverse()]; };
/** La boquilla del túnel, de costado: el tubo de concreto que asoma del cerro y baja hacia afuera, con su aro en la punta. */
const boquillas = ({ c, w, T, B }: Sitio, alto: number, sale = 3.4): Layer[] => {
  const dos = (p: readonly Pt[]) => [-1, 1].map((s) => p.map(([u, y]): Pt => [c + s * (w + u), y]));
  return [
    capa('Sombra en el camino', tierra, dos([[sale, T], [sale + 2.6, T], [sale + 1.4, B], [sale, B]]), { opacity: 0.5 }),
    capa('Boquillas', PIEDRA, dos([[-0.6, T - alto - 0.5], [1.2, T - alto - 0.3], [sale, T - alto + 1], [sale, B + 0.7], [-0.6, B + 0.7]])),
    capa('Luz de las boquillas', claro, dos([[-0.6, T - alto - 0.5], [1.2, T - alto - 0.3], [sale, T - alto + 1], [sale, T - alto + 2.6], [1, T - alto + 1.4], [-0.6, T - alto + 1.2]]), { opacity: 0.75 }),
    capa('Aros del túnel', claro, dos([[sale - 0.5, T - alto + 0.2], [sale + 0.8, T - alto + 0.7], [sale + 0.8, B + 1], [sale - 0.5, B + 1]])),
  ];
};
/** Una boca picada a mano en la roca: `r` es la mitad de su ancho. */
const picada = (x: number, r: number, y0: number, y1: number): Pt[] => { const h = y1 - y0; return [[x - r, y1], [x - r * 1.04, y0 + h * 0.6], [x - r * 0.9, y0 + h * 0.28], [x - r * 0.56, y0 + h * 0.06], [x - r * 0.1, y0], [x + r * 0.42, y0 + h * 0.04], [x + r * 0.84, y0 + h * 0.2], [x + r * 1.02, y0 + h * 0.5], [x + r * 0.96, y1]]; };

const HUECO = mix(tierra, cerca, 0.28);

/* ---------- las maneras ---------- */

/** Cada hueco: dónde va y la mitad de su ancho, en partes del cerro, y cuánto más bajo es que el más alto. */
type Huecos = readonly (readonly [x: number, r: number, baja: number])[];
/** La roca picada a mano, como en el Cañón del Pato, y el camino que se asoma por los huecos. */
const picado = (largo: Huecos, corto: Huecos) => en((q) => {
  const { c, w, T, B } = q, m = w * 1.2, y0 = T - (q.foto ? 3.2 : 4.6), y1 = B + 0.4;
  const v = (w > 12 ? largo : corto).map(([x, r, d]) => [x * w, r * w, d] as const), hueco = v.map(([x, r, d]) => picada(c + x, r, y0 + d, y1)), jamba = v.map(([x, r, d]) => picada(c + x - 0.8, r, y0 + d - 0.5, y1));
  return [
    capa('Túnel por dentro', HUECO, v.map(([x, r, d]) => caja(c + x - r * 1.1, y0 + d - 0.2, r * 2.2, T - y0 - d + 0.2))),
    capa('Cerro del túnel', cerca, [[...PERFIL.map(puesta(q)), [c + m - 0.8, T + 2], [c + m, B], [c + m + 1, B + 2], [c + m + 1.8, 27], [c - m - 2, 27], [c - m - 1, B + 2.4], [c - m, B], [c - m + 0.7, T + 2]], ...hueco], { holes: true }),
    capa('Luz del cerro', lejos, CARAS.map((f) => f.map(puesta(q))), { opacity: 0.85 }), capa('Canto de las ventanas', lejos, hueco.map((h, i) => [...jamba[i].slice(0, 7), ...[...h].slice(0, 7).reverse()])),
    capa('Vetas', lejos, [...(q.foto ? [] : [veta(c - w * 0.8, c + w * 0.8, y0 - 3.4, 0.8)]), veta(c - m, c + m, B + 2, 0.8)], { opacity: 0.6 }),
  ];
});

const ventanas = picado([[-0.69, 0.22, 0.7], [-0.01, 0.29, 0], [0.69, 0.21, 1]], [[-0.48, 0.32, 0.6], [0.42, 0.33, 0]]);
/** De costado: el cerro tapa el camino y en cada punta asoma la boquilla del túnel. */
const perfil = en((q) => {
  const { c, w, T, B } = q, m = w * 1.1;
  return [
    ...boquillas({ ...q, w: m }, q.foto ? 3 : 4), capa('Cerro del túnel', cerca, [[...PERFIL.map(puesta(q)), [c + w * 1.1, T + 3], [c + w * 1.13, B], [c + w * 1.2, B + 2], [c + w * 1.24, 27], [c - w * 1.26, 27], [c - w * 1.2, B + 2], [c - w * 1.12, B], [c - w * 1.12, T + 3]]]), capa('Luz del cerro', lejos, CARAS.map((f) => f.map(puesta(q))), { opacity: 0.85 }), capa('Vetas', lejos, [...(q.foto ? [] : [veta(c - w * 0.7, c + w * 0.72, T - 7, 0.9)]), veta(c - w * 0.84, c + w * 0.84, T - 2, 0.9), veta(c - w * 0.94, c + w * 0.94, T + 2.4, 1), veta(c - w * 0.94, c + w * 0.96, B, 1)], { opacity: 0.6 }),
    capa('Grietas', tierra, [[[c - 3.6, T - 1], [c - 2.9, T + 2], [c - 3.7, T + 5], [c - 3, T + 9], [c - 2.4, T + 5], [c - 1.9, T + 2]], [[c + w * 0.4, T - 4], [c + w * 0.46, T - 1], [c + w * 0.4, T + 2], [c + w * 0.52, T - 1]]], { opacity: 0.6 }),
  ];
});

// Al sesgo: el arco se dibuja de frente en (u, h) —u cruza el camino, de atrás (-1) a adelante (1), y h es la altura— y `plano` lo
// acuesta sobre él: las dos bocas miran hacia afuera y un poco hacia nosotros.
const SESGO = 3.4, PASO = 1.12, ARO = 0.3;
const sesgo = en((q) => {
  const { c, a, B, T, foto } = q, w = q.w - 1.4, recto = foto ? 2 : 2.8, alto = foto ? 3.6 : 4.8, fuera = PASO + ARO, techo = T - recto - alto - 1.4;
  const plano = (s: number) => ([u, h]: Pt): Pt => [c + s * (w - SESGO * u), CRUCE + a * u - h];
  const bo = (u0: number, al: number, corre = 0): Pt[] => [[-u0 + corre, 0], ...Array.from({ length: 33 }, (_, i): Pt => { const t = Math.PI * (1 - i / 32); return [corre + u0 * Math.cos(t), recto + al * Math.sin(t)]; }), [u0 + corre, 0]];
  const dos = (p: Pt[]) => [-1, 1].map((s) => p.map(plano(s))), N = w - SESGO * fuera, L = w + SESGO * fuera, y0 = CRUCE - a * fuera, y1 = CRUCE + a * fuera;
  const juntas = [-1, 1].flatMap((s) => Array.from({ length: 8 }, (_, i) => { const t = (Math.PI * (i + 0.5)) / 8, p = plano(s); return linea(0.2, p([PASO * Math.cos(t), recto + alto * Math.sin(t)]), p([fuera * Math.cos(t), recto + (alto + 1.2) * Math.sin(t)])); }));
  const p = (x: number, y: number): Pt => [c + x, y], cima = Math.min(q.cima, techo - 1.4), P = puesta({ ...q, w: L / 1.1, T: y0, cima });
  return [
    capa('Cerro del túnel', cerca, [[...PERFIL.map(P), p(w, y0), p(N, y1), p(N + 1, y1 + 2), p(N + 2.4, 27), p(-N - 2.8, 27), p(-N - 1, y1 + 2), p(-N, y1), p(-w, y0)]]), capa('Luz del cerro', lejos, CARAS.map((f) => f.map(P)), { opacity: 0.85 }),
    capa('Vetas', lejos, [...(foto ? [] : [veta(c - N, c + N, T - 4.6, 0.8)]), veta(c - N, c + N, T, 0.8), veta(c - N, c + N, T + 4, 0.8), veta(c - N - 0.6, c + N + 0.6, B + 2, 0.9)], { opacity: 0.6 }),
    capa('Arcos del túnel', claro, dos(bo(fuera, alto + 1.2))), capa('Juntas de los arcos', cerca, juntas, { opacity: 0.8 }), capa('Pared del túnel', PIEDRA, dos(bo(PASO, alto))), capa('Túnel', tierra, dos(bo(PASO - 0.16, alto - 0.6, 0.16))),
  ];
});

/* ---------- de frente ---------- */

/** El cerro que el camino cruza bajando: dónde pisa la boca, la mitad de su ancho, su alto y la cima. */
interface Frente { x: number; y: number; r: number; alto: number; cima: number; foto: boolean }
const frente = ({ via, a, foto }: En): Frente | undefined => {
  if (!DE_FRENTE.includes(via)) return undefined;
  const r = a + 0.9, alto = r * 0.9 + 2, y = foto && via === 'arr-aba' ? 11 : 7.6;
  return { x: CRUCE, y, r, alto, cima: foto ? y - alto - 3.4 : -3.6, foto };
};
const LADERA: readonly Pt[] = [[-11.4, 0], [-10.6, 0.3], [-9.2, 0.44], [-8.6, 0.7], [-6.8, 0.8], [-5.2, 1], [-2.6, 0.93], [0.2, 1.02], [2.4, 0.9], [4.6, 0.97], [6.4, 0.8], [8.6, 0.72], [16, 0.6], [16, 0]];
const LADERA_LUZ: readonly (readonly Pt[])[] = [
  [[-11.4, 0], [-10.6, 0.3], [-9.2, 0.44], [-8.6, 0.7], [-6.8, 0.8], [-5.2, 1], [-6, 0.74], [-7.4, 0.62], [-7.8, 0.36], [-9.4, 0.2], [-9.8, 0]], [[-2.6, 0.93], [0.2, 1.02], [2.4, 0.9], [1.2, 0.86], [-0.2, 0.9], [-1.6, 0.86]], [[4.6, 0.97], [6.4, 0.8], [8.6, 0.72], [7.6, 0.6], [6, 0.66], [5, 0.78]],
];
const boveda = ({ x, y, r, alto }: Frente, g = 0): Pt[] => [[x - r - g, y], ...Array.from({ length: 33 }, (_, i): Pt => { const t = Math.PI * (1 - i / 32); return [x + (r + g) * Math.cos(t), y - 2 - (alto - 2 + g) * Math.sin(t)]; }), [x + r + g, y]];
const bajando = (boca: (q: Frente) => Layer[]) => (e: En): Layer[] => {
  const q = frente(e);
  if (!q) return [];
  const p = ([u, v]: Pt): Pt => [q.x + u, q.y + (q.cima - q.y) * v];
  return [capa('Cerro del túnel', cerca, [LADERA.map(p)]), capa('Luz del cerro', lejos, LADERA_LUZ.map((f) => f.map(p)), { opacity: 0.85 }), ...boca(q)];
};
/** Con foto, la falda del cerro llega hasta el suelo: si no, quedaría en el aire. */
const falda = (e: En): Layer[] => { const q = e.foto ? frente(e) : undefined; return q ? [capa('Falda del cerro', lejos, [[[q.x - 11.4, q.y + e.a - 2], [32, q.y + e.a - 2], [32, 22], [-2, 22], [1, 16.6], [3.4, 13.4]]])] : []; };

const enRoca = bajando((q) => {
  const { x, y, r, alto } = q, h = picada(x, r, y - alto, y), j = picada(x - 0.9, r, y - alto - 0.6, y);
  return [capa('Túnel', HUECO, [h]), capa('Canto de la boca', lejos, [[...j.slice(0, 7), ...h.slice(0, 7).reverse()]])];
});
const dePiedra = bajando((q) => {
  const { x, y, r, alto } = q, g = 1.5, n = 9;
  const juntas = [...Array.from({ length: n }, (_, i) => { const t = (Math.PI * (i + 0.5)) / n; return linea(0.22, [x + r * Math.cos(t), y - 2 - (alto - 2) * Math.sin(t)], [x + (r + g) * Math.cos(t), y - 2 - (alto - 2 + g) * Math.sin(t)]); }), ...[-1, 1].map((s) => linea(0.22, [x + s * r, y - 1], [x + s * (r + g), y - 1]))];
  return [capa('Arco del túnel', claro, [boveda(q, g)]), capa('Juntas del arco', cerca, juntas, { opacity: 0.8 }), capa('Pared del túnel', PIEDRA, [boveda(q)]), capa('Túnel', tierra, [boveda({ ...q, r: r - 0.6, alto: alto - 0.8 })])];
});
const deConcreto = bajando((q) => {
  const { x, y, r, alto } = q, t = y - alto - 1.7, ala = (s: number): Pt[] => [[x + s * (r + 1.2), t + 0.8], [x + s * (r + 4.6), y - 2], [x + s * (r + 4.6), y], [x + s * (r + 1.2), y]];
  return [capa('Aletas del portal', PIEDRA, [ala(-1), ala(1)]), capa('Portal', claro, [[[x - r - 1.5, y], [x - r - 1.5, t], [x + r + 1.5, t], [x + r + 1.5, y]]]), capa('Cornisa del portal', PIEDRA, [caja(x - r - 2, t - 0.5, 2 * r + 4, 0.9)]), capa('Túnel', tierra, [boveda({ ...q, r: r - 0.1 })])];
});

const tunel = (costado: (e: En) => Layer[], deFrente: (e: En) => Layer[]) => ({ encima: (e: En) => [...costado(e), ...deFrente(e)], borde: (_: number, e: En) => falda(e) });
export const TUNELES = { roca: tunel(ventanas, enRoca), piedra: tunel(sesgo, dePiedra), concreto: tunel(perfil, deConcreto) };
