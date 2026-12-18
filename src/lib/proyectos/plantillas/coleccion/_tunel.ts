// Los túneles de «Viaje a tu medida»: en la roca, de piedra y de concreto. Si el camino va de costado, lo atraviesa de lado a lado; si baja,
// entra por una boca de frente y reaparece detrás del cerro. El cerro es del lugar: su roca, lo que lo cubre y lo que crece en él salen de
// `ROCAS`. Qué túneles se miraron, en docs/v2/biomas.md.
import type { Layer } from '../../../botones/model';
import { mix } from '../../../botones/color';
import { cerca, claro, lejos, tierra } from '../_coleccion';
import { n as n2, type Pt } from '../_trazos';
import type { Via } from '../../vias';
import { BARRO, BRUMA, LUZ, MONTE, PAJA, PIEDRA, SELVA, VERDE, algarrobo, caja, capa, helecho, ichu, linea, palmeras, perfil as alturas } from './_biomas';
import { GUALDA, LANA, TOTORA, aguaje, amancaes, candelabro, cantuta, ceibo, cetico, heliconia, maguey, mangle, melon, molle, puya, quenual, retama } from './_flora';
import type { En } from './_orilla';
import { CRUCE } from './_pista';

const DE_COSTADO: readonly Via[] = ['izq-der', 'izq-aba', 'izq-arr'], DE_FRENTE: readonly Via[] = ['arr-aba', 'arr-der'];
/** Por dónde hay túnel. De abajo a la derecha no: el camino apenas corta la esquina. */
export const CON_TUNEL: readonly Via[] = [...DE_COSTADO, ...DE_FRENTE];
/** El cerro de cada lugar: su roca, del lado de la sombra y del sol, lo que lo cubre por arriba y lo que crece en sus dos hombros. */
interface Roca { base: string; luz: string; manto?: readonly ['nieve' | 'guano' | 'pasto' | 'copas', color: string, luz?: string]; hombros?: readonly [Planta, Planta]; /** El aro del portal, si no es de concreto a la vista. */ aro?: string }
type Planta = (x: number, y: number) => Layer[];
/** Las copas sobresalen: el cerro baja lo que ellas suben. */
const baja = (r: Roca) => (r.manto?.[0] === 'copas' ? 1.9 : r.manto?.[0] === 'pasto' ? 0.7 : 0);
/** Dónde va el cerro: su centro, la mitad de su largo, el borde de atrás (T) y el de adelante (B) del camino, y su cima. */
interface Sitio { roca: Roca; c: number; w: number; a: number; T: number; B: number; cima: number; foto: boolean }
const sitio = ({ via, a, foto }: En, roca: Roca): Sitio | undefined => {
  const recta = via === 'izq-der';
  if (!DE_COSTADO.includes(via)) return undefined;
  return { roca, c: recta ? 0 : -9.4, w: recta ? 14 : 9.4, a, T: CRUCE - a, B: CRUCE + a, cima: (foto ? CRUCE - a - 8.6 : -4) + baja(roca), foto };
};
const en = (make: (q: Sitio) => Layer[]) => (e: En, roca: Roca): Layer[] => { const q = sitio(e, roca); return q ? make(q) : []; };

/* ---------- el cerro ---------- */

const PERFIL: readonly Pt[] = [[-1.16, 0], [-1.17, 0.2], [-1.08, 0.32], [-1.03, 0.6], [-0.88, 0.7], [-0.76, 0.91], [-0.52, 1], [-0.3, 0.93], [-0.02, 0.97], [0.16, 0.86], [0.36, 0.91], [0.55, 0.75], [0.7, 0.7], [0.82, 0.46], [1, 0.36], [1.12, 0.16], [1.16, 0]];
const CARAS: readonly (readonly Pt[])[] = [
  [[-1.16, 0], [-1.17, 0.2], [-1.08, 0.32], [-1.03, 0.6], [-0.88, 0.7], [-0.76, 0.91], [-0.52, 1], [-0.66, 0.8], [-0.72, 0.62], [-0.86, 0.52], [-0.9, 0.24], [-1.02, 0.1], [-1.04, 0]],
  [[-0.3, 0.93], [-0.02, 0.97], [0.16, 0.86], [0.06, 0.8], [-0.08, 0.85], [-0.2, 0.82]],
  [[0.36, 0.91], [0.55, 0.75], [0.7, 0.7], [0.82, 0.46], [1, 0.36], [1.12, 0.16], [1, 0.22], [0.86, 0.3], [0.74, 0.44], [0.66, 0.58], [0.5, 0.64]],
];
const puesta = ({ c, w, T, cima }: Sitio) => ([u, v]: Pt): Pt => [c + u * w, T + (cima - T) * v];
/** Lo que cubre el cerro, siguiendo su cresta. */
const manto = ({ manto: m }: Roca, cresta: readonly Pt[]): Layer[] => {
  if (!m) return [];
  const [tipo, color, luz = color] = m, [x0, x1] = [cresta[0][0], cresta.at(-1)![0]], y = alturas(cresta), n = Math.round((x1 - x0) / (tipo === 'copas' ? 2.1 : 1.15)), x = (i: number) => x0 + ((x1 - x0) * i) / n, todos = Array.from({ length: n + 1 }, (_, i) => i);
  if (tipo === 'copas') {
    // en arcos, que pesan poco: un lomo por copa, arriba y abajo
    const lomos = (p: readonly Pt[]) => p.slice(1).map(([u, v], i) => { const r = n2(Math.hypot(u - p[i][0], v - p[i][1]) * 0.56); return `A${r} ${r} 0 0 1 ${n2(u)} ${n2(v)}`; }).join(''), alto = (i: number) => [0.5, -0.3, 0.2, -0.5, 0.4][i % 5];
    const arriba = todos.map((i): Pt => [x(i), y(x(i)) - 0.6 + alto(i)]), abajo = todos.map((i): Pt => [x(i), y(x(i)) + 1.5 + alto(i + 2) * 1.6]).reverse();
    return [capa('Monte del cerro', color, `M${n2(arriba[0][0])} ${n2(arriba[0][1])}${lomos([...arriba, ...abajo, arriba[0]])}Z`), capa('Luz del monte', luz, todos.slice(1, -1).map((i) => { const u = x(i) + alto(i), v = y(u) - 0.5 + alto(i + 1), r = 0.6 + (i % 3) * 0.16; return `M${n2(u - r)} ${n2(v)}${lomos([[u - r, v], [u, v - r * 0.5], [u + r, v], [u, v + r * 0.4], [u - r, v]])}Z`; }).join(''))];
  }
  // la nieve chorrea por las grietas; el pasto y el guano apenas caen
  const cae = (i: number) => (tipo === 'nieve' ? [1.3, 3.3, 1.7, 2.3, 4.1, 1.5, 2.9][i % 7] : tipo === 'guano' ? [0.3, 1.2, 0.2, 0.2, 0.9, 0.2][i % 6] : [0.9, 1.7, 1.2, 1.9, 1][i % 5]) * Math.min(1, 0.35 + Math.min(i, n - i) * 0.3);
  const capaDe = capa({ nieve: 'Nieve del cerro', guano: 'Guano del cerro', pasto: 'Pasto del cerro' }[tipo], color, [[...cresta, ...todos.reverse().map((i): Pt => [x(i), y(x(i)) + cae(i)])]]);
  return tipo !== 'pasto' ? [capaDe] : [capa('Matas del cerro', luz, Array.from({ length: Math.round((x1 - x0) / 4) }, (_, i) => { const u = x0 + 1.6 + i * 4; return ichu(u, y(u) + 0.7, 1.7, 61 + i, 7); }).flat()), capaDe];
};
/** El cerro entero, menos sus bocas: la roca, el sol, lo que lo cubre y sus plantas. */
const cerro = (q: { roca: Roca }, silueta: Pt[][], caras: Pt[][], cresta: readonly Pt[], izq: Pt, der: Pt): Layer[] => [
  ...(q.roca.hombros?.[0](...izq) ?? []), ...(q.roca.hombros?.[1](...der) ?? []),
  capa('Cerro del túnel', q.roca.base, silueta, { holes: true }), capa('Luz del cerro', q.roca.luz, caras, { opacity: 0.85 }), ...manto(q.roca, cresta),
];
const CRESTA = PERFIL.slice(2, -2), IZQ: Pt = [-0.98, 0.56], DER: Pt = [0.93, 0.34];
const delCerro = (q: { roca: Roca }, P: (p: Pt) => Pt, resto: Pt[][]): Layer[] => cerro(q, [[...PERFIL.map(P), ...resto[0]], ...resto.slice(1)], CARAS.map((f) => f.map(P)), CRESTA.map(P), P(IZQ), P(DER));
/** Una capa de roca que ondula, de `x0` a `x1`. */
const veta = (x0: number, x1: number, y: number, g: number): Pt[] => { const o = [0, -0.5, -0.1, 0.9, 1.5, 0.9, 1.1], p = o.map((d, i): Pt => [x0 + ((x1 - x0) * i) / 6, y + d]); return [...p, ...p.map(([x, v], i): Pt => [x, v + g * (i % 6 ? 1 : 0.5)]).reverse()]; };
/** La boquilla del túnel, de costado: el tubo de concreto que asoma del cerro y baja hacia afuera, con su aro en la punta. */
const boquillas = ({ roca, c, w, T, B }: Sitio, alto: number, sale = 3.4): Layer[] => {
  const dos = (p: readonly Pt[]) => [-1, 1].map((s) => p.map(([u, y]): Pt => [c + s * (w + u), y]));
  return [
    capa('Sombra en el camino', tierra, dos([[sale, T], [sale + 2.6, T], [sale + 1.4, B], [sale, B]]), { opacity: 0.5 }),
    capa('Boquillas', PIEDRA, dos([[-0.6, T - alto - 0.5], [1.2, T - alto - 0.3], [sale, T - alto + 1], [sale, B + 0.7], [-0.6, B + 0.7]])),
    capa('Luz de las boquillas', claro, dos([[-0.6, T - alto - 0.5], [1.2, T - alto - 0.3], [sale, T - alto + 1], [sale, T - alto + 2.6], [1, T - alto + 1.4], [-0.6, T - alto + 1.2]]), { opacity: 0.75 }),
    capa('Aros del túnel', roca.aro ?? claro, dos([[sale - 0.5, T - alto + 0.2], [sale + 0.8, T - alto + 0.7], [sale + 0.8, B + 1], [sale - 0.5, B + 1]])),
  ];
};
/** Una boca picada a mano en la roca: `r` es la mitad de su ancho. */
const picada = (x: number, r: number, y0: number, y1: number): Pt[] => { const h = y1 - y0; return [[x - r, y1], [x - r * 1.04, y0 + h * 0.6], [x - r * 0.9, y0 + h * 0.28], [x - r * 0.56, y0 + h * 0.06], [x - r * 0.1, y0], [x + r * 0.42, y0 + h * 0.04], [x + r * 0.84, y0 + h * 0.2], [x + r * 1.02, y0 + h * 0.5], [x + r * 0.96, y1]]; };

const hondo = (r: Roca) => mix(tierra, r.base, 0.24);

/* ---------- las maneras ---------- */

/** Cada hueco: dónde va y la mitad de su ancho, en partes del cerro, y cuánto más bajo es que el más alto. */
type Huecos = readonly (readonly [x: number, r: number, baja: number])[];
/** La roca picada a mano, como en el Cañón del Pato, y el camino que se asoma por los huecos. */
const picado = (largo: Huecos, corto: Huecos) => en((q) => {
  const { c, w, T, B } = q, m = w * 1.2, y0 = T - (q.foto ? 3.2 : 4.6), y1 = B + 0.4;
  const v = (w > 12 ? largo : corto).map(([x, r, d]) => [x * w, r * w, d] as const), hueco = v.map(([x, r, d]) => picada(c + x, r, y0 + d, y1)), jamba = v.map(([x, r, d]) => picada(c + x - 0.8, r, y0 + d - 0.5, y1));
  return [
    capa('Túnel por dentro', hondo(q.roca), v.map(([x, r, d]) => caja(c + x - r * 1.1, y0 + d - 0.2, r * 2.2, T - y0 - d + 0.2))),
    ...delCerro(q, puesta(q), [[[c + m - 0.8, T + 2], [c + m, B], [c + m + 1, B + 2], [c + m + 1.8, 34], [c - m - 2, 34], [c - m - 1, B + 2.4], [c - m, B], [c - m + 0.7, T + 2]], ...hueco]),
    capa('Canto de las ventanas', q.roca.luz, hueco.map((h, i) => [...jamba[i].slice(0, 7), ...[...h].slice(0, 7).reverse()])),
    capa('Vetas', q.roca.luz, [...(q.foto ? [] : [veta(c - w * 0.8, c + w * 0.8, y0 - 3.4, 0.8)]), veta(c - m, c + m, B + 2, 0.8)], { opacity: 0.6 }),
  ];
});

const ventanas = picado([[-0.69, 0.22, 0.7], [-0.01, 0.29, 0], [0.69, 0.21, 1]], [[-0.48, 0.32, 0.6], [0.42, 0.33, 0]]);
/** De costado: el cerro tapa el camino y en cada punta asoma la boquilla del túnel. */
const perfil = en((q) => {
  const { c, w, T, B } = q, m = w * 1.1;
  return [
    ...boquillas({ ...q, w: m }, q.foto ? 3 : 4), ...delCerro(q, puesta(q), [[[c + w * 1.1, T + 3], [c + w * 1.13, B], [c + w * 1.2, B + 2], [c + w * 1.24, 34], [c - w * 1.26, 34], [c - w * 1.2, B + 2], [c - w * 1.12, B], [c - w * 1.12, T + 3]]]), capa('Vetas', q.roca.luz, [...(q.foto ? [] : [veta(c - w * 0.7, c + w * 0.72, T - 7, 0.9)]), veta(c - w * 0.84, c + w * 0.84, T - 2, 0.9), veta(c - w * 0.94, c + w * 0.94, T + 2.4, 1), veta(c - w * 0.94, c + w * 0.96, B, 1)], { opacity: 0.6 }),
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
  const p = (x: number, y: number): Pt => [c + x, y], cima = Math.min(q.cima, techo - 1.4 + baja(q.roca) / 2), P = puesta({ ...q, w: L / 1.1, T: y0, cima });
  return [
    ...delCerro(q, P, [[p(w, y0), p(N, y1), p(N + 1, y1 + 2), p(N + 2.4, 34), p(-N - 2.8, 34), p(-N - 1, y1 + 2), p(-N, y1), p(-w, y0)]]),
    capa('Vetas', q.roca.luz, [...(foto ? [] : [veta(c - N, c + N, T - 4.6, 0.8)]), veta(c - N, c + N, T, 0.8), veta(c - N, c + N, T + 4, 0.8), veta(c - N - 0.6, c + N + 0.6, B + 2, 0.9)], { opacity: 0.6 }),
    capa('Arcos del túnel', claro, dos(bo(fuera, alto + 1.2))), capa('Juntas de los arcos', q.roca.base, juntas, { opacity: 0.8 }), capa('Pared del túnel', PIEDRA, dos(bo(PASO, alto))), capa('Túnel', tierra, dos(bo(PASO - 0.16, alto - 0.6, 0.16))),
  ];
});

/* ---------- de frente ---------- */

/** El cerro que el camino cruza bajando: dónde pisa la boca, la mitad de su ancho, su alto y la cima. */
interface Frente { roca: Roca; x: number; y: number; r: number; alto: number; cima: number; foto: boolean }
const frente = ({ via, a, foto }: En, roca: Roca): Frente | undefined => {
  if (!DE_FRENTE.includes(via)) return undefined;
  const r = a + 0.9, alto = r * 0.9 + 2, y = via === 'arr-aba' ? 11 : 7.6;
  return { roca, x: CRUCE, y, r, alto, cima: Math.max(-3.8, y - alto - (foto ? 3.4 : 4.8)) + baja(roca) / 2, foto };
};
const LADERA: readonly Pt[] = [[-11.4, 0], [-10.6, 0.3], [-9.2, 0.44], [-8.6, 0.7], [-6.8, 0.8], [-5.2, 1], [-2.6, 0.93], [0.2, 1.02], [2.4, 0.9], [4.6, 0.97], [6.4, 0.8], [8.6, 0.72], [16, 0.6], [16, 0]];
const LADERA_LUZ: readonly (readonly Pt[])[] = [
  [[-11.4, 0], [-10.6, 0.3], [-9.2, 0.44], [-8.6, 0.7], [-6.8, 0.8], [-5.2, 1], [-6, 0.74], [-7.4, 0.62], [-7.8, 0.36], [-9.4, 0.2], [-9.8, 0]], [[-2.6, 0.93], [0.2, 1.02], [2.4, 0.9], [1.2, 0.86], [-0.2, 0.9], [-1.6, 0.86]], [[4.6, 0.97], [6.4, 0.8], [8.6, 0.72], [7.6, 0.6], [6, 0.66], [5, 0.78]],
];
const boveda = ({ x, y, r, alto }: Frente, g = 0): Pt[] => [[x - r - g, y], ...Array.from({ length: 33 }, (_, i): Pt => { const t = Math.PI * (1 - i / 32); return [x + (r + g) * Math.cos(t), y - 2 - (alto - 2 + g) * Math.sin(t)]; }), [x + r + g, y]];
const bajando = (boca: (q: Frente) => Layer[]) => (e: En, roca: Roca): Layer[] => {
  const q = frente(e, roca);
  if (!q) return [];
  const p = ([u, v]: Pt): Pt => [q.x + u, q.y + (q.cima - q.y) * v];
  return [...cerro(q, [LADERA.map(p)], LADERA_LUZ.map((f) => f.map(p)), LADERA.slice(2, -1).map(p), p([-9, 0.5]), p([8, 0.7])), ...boca(q)];
};
/** La falda del cerro llega hasta el suelo, y es del mismo color: si no, quedaría en el aire. */
const falda = (e: En, roca: Roca, suelo: string): Layer[] => { const q = frente(e, roca); return q ? [capa('Falda del cerro', suelo, [[[q.x - 11.4, q.y + e.a - 2.1], [32, q.y + e.a - 2.1], [32, 24], [-2, 24], [1, 16.6], [3.4, 13.4]]])] : []; };

const enRoca = bajando((q) => {
  const { x, y, r, alto } = q, h = picada(x, r, y - alto, y), j = picada(x - 0.9, r, y - alto - 0.6, y);
  return [capa('Túnel', hondo(q.roca), [h]), capa('Canto de la boca', q.roca.luz, [[...j.slice(0, 7), ...h.slice(0, 7).reverse()]])];
});
const dePiedra = bajando((q) => {
  const { x, y, r, alto } = q, g = 1.5, n = 9;
  const juntas = [...Array.from({ length: n }, (_, i) => { const t = (Math.PI * (i + 0.5)) / n; return linea(0.22, [x + r * Math.cos(t), y - 2 - (alto - 2) * Math.sin(t)], [x + (r + g) * Math.cos(t), y - 2 - (alto - 2 + g) * Math.sin(t)]); }), ...[-1, 1].map((s) => linea(0.22, [x + s * r, y - 1], [x + s * (r + g), y - 1]))];
  return [capa('Arco del túnel', claro, [boveda(q, g)]), capa('Juntas del arco', q.roca.base, juntas, { opacity: 0.8 }), capa('Pared del túnel', PIEDRA, [boveda(q)]), capa('Túnel', tierra, [boveda({ ...q, r: r - 0.6, alto: alto - 0.8 })])];
});
const deConcreto = bajando((q) => {
  const { x, y, r, alto } = q, t = y - alto - 1.7, ala = (s: number): Pt[] => [[x + s * (r + 1.2), t + 0.8], [x + s * (r + 4.6), y - 2], [x + s * (r + 4.6), y], [x + s * (r + 1.2), y]];
  return [capa('Aletas del portal', PIEDRA, [ala(-1), ala(1)]), capa('Portal', claro, [[[x - r - 1.5, y], [x - r - 1.5, t], [x + r + 1.5, t], [x + r + 1.5, y]]]), capa('Cornisa del portal', PIEDRA, [caja(x - r - 2, t - 0.5, 2 * r + 4, 0.9)]), ...(q.roca.aro ? [capa('Aro del portal', q.roca.aro, [boveda({ ...q, r: r - 0.1 }, 0.8)])] : []), capa('Túnel', tierra, [boveda({ ...q, r: r - 0.1 })])];
});

type Trozo = (e: En, roca: Roca) => Layer[];
const tunel = (costado: Trozo, deFrente: Trozo) => ({ encima: (e: En, roca: Roca) => [...costado(e, roca), ...deFrente(e, roca)], falda });
export const TUNELES: Record<string, ReturnType<typeof tunel> | undefined> = { roca: tunel(ventanas, enRoca), piedra: tunel(sesgo, dePiedra), concreto: tunel(perfil, deConcreto) };

/* ---------- el cerro de cada lugar ---------- */

const GRIS = mix(PIEDRA, tierra, 0.42), OSCURA = mix(BRUMA, tierra, 0.62), PARDA = mix(BARRO, tierra, 0.18), MUSGO = mix(SELVA, BARRO, 0.28), ROJIZA: Roca = { base: cerca, luz: lejos };
const ALGARROBOS: Roca = { base: BARRO, luz: PAJA, hombros: [(x, y) => algarrobo(x, y + 0.6, 0.42), (x, y) => algarrobo(x, y + 0.6, 0.34, -1)] };
const NUBOSO: Roca = { base: MUSGO, luz: MONTE, manto: ['copas', SELVA, VERDE], hombros: [(x, y) => helecho(x, y + 0.6, 0.5), (x, y) => helecho(x, y + 0.6, 0.4)] };
const PUNA: Roca = { base: GRIS, luz: PIEDRA, manto: ['pasto', PAJA, BARRO], hombros: [(x, y) => puya(x, y + 0.6, 0.42), () => []] };
/** Por paisaje. El que no está (los puentes) no lleva túnel: ahí el camino ya es otra cosa. */
export const ROCAS: Record<string, Roca | undefined> = {
  costa: { base: PARDA, luz: PAJA },
  lomas: { base: GRIS, luz: PIEDRA, manto: ['pasto', LUZ, MONTE], hombros: [(x, y) => amancaes(x, y + 0.8, 0.5), (x, y) => amancaes(x, y + 0.8, 0.42, 9)] },
  cactus: { base: PARDA, luz: PIEDRA, hombros: [(x, y) => candelabro(x, y + 0.6, 0.46), (x, y) => melon(x, y + 0.5, 0.55)] },
  seco: { ...ALGARROBOS, hombros: [(x, y) => ceibo(x, y + 0.6, 0.44), (x, y) => algarrobo(x, y + 0.6, 0.34, -1)] },
  manglar: { base: PARDA, luz: BARRO, manto: ['copas', MONTE, VERDE], hombros: [(x, y) => mangle(x, y + 0.6, 0.4), () => []] },
  andenes: { base: GRIS, luz: PIEDRA, manto: ['pasto', LUZ, MONTE], hombros: [(x, y) => maguey(x, y + 0.6, 0.44), (x, y) => cantuta(x, y + 0.6, 0.5)] },
  valle: { base: PARDA, luz: PAJA, manto: ['pasto', VERDE, MONTE], hombros: [(x, y) => molle(x, y + 0.6, 0.42), (x, y) => retama(x, y + 0.6, 0.6)] },
  quenual: { base: GRIS, luz: PIEDRA, manto: ['pasto', MONTE, VERDE], hombros: [(x, y) => quenual(x, y + 0.6, 0.46), (x, y) => quenual(x, y + 0.6, 0.36, -1)] },
  puna: PUNA, altiplano: PUNA,
  laguna: { base: OSCURA, luz: BRUMA, manto: ['pasto', VERDE, BARRO] },
  nevado: { base: OSCURA, luz: BRUMA, manto: ['nieve', claro], aro: GUALDA }, abra: { base: OSCURA, luz: BRUMA, manto: ['nieve', claro], aro: GUALDA },
  totoral: { base: PARDA, luz: PAJA, manto: ['pasto', TOTORA, MONTE] },
  nubes: NUBOSO, catarata: NUBOSO,
  selva: { base: MUSGO, luz: BARRO, manto: ['copas', MONTE, LUZ], hombros: [(x, y) => cetico(x, y + 0.6, 0.44), (x, y) => heliconia(x, y + 0.6, 0.5)] },
  aguajal: { base: MUSGO, luz: BARRO, manto: ['copas', SELVA, VERDE], hombros: [(x, y) => aguaje(x, y + 0.6, 0.42), (x, y) => aguaje(x, y + 0.6, 0.34, 17)] },
  canon: ROJIZA, volcan: { ...ROJIZA, hombros: [(x, y) => candelabro(x, y + 0.6, 0.44), () => []] }, nazca: ROJIZA, algarrobos: ALGARROBOS,
  oasis: { base: PARDA, luz: PAJA, hombros: [(x, y) => palmeras(x, y + 0.6, 0.5), () => []] }, paracas: { base: cerca, luz: PAJA, manto: ['guano', LANA] },
};
