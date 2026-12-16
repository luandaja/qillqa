// Machu Picchu: la pintura de los queros, los vasos de madera de la chicha. La figura se rebaja en la madera y el hueco se llena
// con una pasta de color; entre hueco y hueco queda un filo de madera sin tocar, y ese filo ES el contorno. Reglas:
//   · cada color es una pieza suelta, plana, de borde cortado; nunca se tocan dos sin su filo de madera en medio;
//   · el campo vacío no existe: entre figura y figura van rombos, gotas y florcitas;
//   · perfil para los animales, ojo redondo con su aro; las flores, de una sola especie, erguidas sobre la línea de abajo;
//   · la pasta se cuartea y salta: mellas chicas por donde asoma la madera.
// Cómo se reparte (E. Mulvany, Chungara 36-2, 2004): paneles horizontales, paneles verticales o una sola superficie; el panel del
// medio, de cuadritos (tocapus), que nadie ha descifrado: los de acá son geometría propia y no dicen nada.
import type { Layer } from '../../../botones/model';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';
import { acolchado, hebras } from './_bordado';

export const MADERA = '#2a1710';
export const PASTA = { rojo: '#d2472a', guinda: '#8e2a24', ocre: '#a4683a', amarillo: '#e6b04a', crema: '#f0e0b6', verde: '#7f9662', turquesa: '#3f938f', negro: '#120906' } as const;
export type Color = keyof typeof PASTA;

/** Piezas incrustadas de un mismo color, cada una con su filo de madera alrededor. */
export const pasta = (nombre: string, color: Color, formas: readonly (readonly Pt[])[], filo = 0.42): Layer[] =>
  acolchado(nombre, PASTA[color], formas).map((l) => ({ ...l, stroke: filo, strokeColor: MADERA }) as Layer);
export const incision = (nombre: string, color: Color | null, w: number, lineas: readonly (readonly Pt[])[]) => hebras(nombre, color ? PASTA[color] : MADERA, w, lineas);

export const caja = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const rombo = (x: number, y: number, a: number, b = a): Pt[] => [[x, y - b], [x + a, y], [x, y + b], [x - a, y]];
export const disco = (x: number, y: number, r: number, k = 16, ry = r): Pt[] => Array.from({ length: k }, (_, i): Pt => [x + Math.cos((i / k) * 6.2832) * r, y + Math.sin((i / k) * 6.2832) * ry]);
export const curva = (...n: Nodo[]): Pt[] => contorno(n, false, 4);
export const mueve = (f: readonly Pt[], x: number, y: number, g = 0, s = 1, espejo = false): Pt[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return f.map(([u, v]): Pt => { const U = espejo ? -u : u; return [x + U * c - v * q, y + U * q + v * c]; }); };

/** Veta de la madera. */
export const veta = (semilla: number): Layer[] => { const r = azar(semilla); return hebras('Veta de la madera', '#3a2217', 0.22, Array.from({ length: 34 }, () => { const x = r(-30, 20), y = r(-28, 28), l = r(6, 20); return [[x, y], [x + l * 0.5, y + r(-0.4, 0.4)], [x + l, y + r(-0.3, 0.3)]] as Pt[]; })); };

/** Mellas y cuarteado de la pasta: pedacitos que saltaron. */
export const mellas = (semilla: number, k = 110, libre: readonly (readonly Pt[])[] = []): Layer[] => { const r = azar(semilla);
  return acolchado('Mellas de la pasta', MADERA, Array.from({ length: k }, () => { const x = r(-26, 26), y = r(-26, 26), s = r(0.08, 0.24), t = r(0, 6), f = [0, 1.5, 2.7, 4.4].map((u): Pt => [x + Math.cos(t + u) * s * r(0.6, 1.7), y + Math.sin(t + u) * s]); return libre.some((z) => lejos([x, y], z) < 0.3) ? [] : [f]; }).flat()); };

const lejos = ([x, y]: Pt, f: readonly Pt[]) => { let d = 99, dentro = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [u, v] = f[j], L = (u - a) ** 2 + (v - b) ** 2 || 1, t = Math.max(0, Math.min(1, ((x - a) * (u - a) + (y - b) * (v - b)) / L));
  d = Math.min(d, Math.hypot(x - a - t * (u - a), y - b - t * (v - b))); if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) dentro = !dentro; } return dentro ? -1 : d; };
/** Llena el campo con rombos, gotas y florcitas donde quepan, sin rozar nada de lo `ocupado`. */
export const campo = (semilla: number, [x0, y0, x1, y1]: readonly [number, number, number, number], ocupado: readonly (readonly Pt[])[], colores: readonly Color[], k = 60, aire = 0.55): Layer[] => {
  const r = azar(semilla), puestos: [number, number, number][] = [], d = new Map<Color, Pt[][]>(), centros: Pt[][] = [], poner = (c: Color, f: Pt[]) => d.set(c, [...(d.get(c) ?? []), f]);
  for (let i = 0; i < 5000 && puestos.length < k; i++) { const s = puestos.length < k * 0.3 ? 1.5 : puestos.length < k * 0.6 ? 1.05 : 0.6, p: Pt = [r(x0 + s, x1 - s), r(y0 + s, y1 - s)];
    if (puestos.some(([x, y, t]) => Math.hypot(x - p[0], y - p[1]) < s + t + aire) || ocupado.some((f) => lejos(p, f) < s + aire)) continue;
    const c = colores[Math.floor(r(0, colores.length - 0.01))]; puestos.push([...p, s]);
    if (s > 1.2) { if (r() < 0.5) { for (let j = 0; j < 4; j++) poner(c, mueve(rombo(0, 0, 0.55, 0.62), p[0] + Math.cos(j * 1.5708 + 0.4) * 0.92, p[1] + Math.sin(j * 1.5708 + 0.4) * 0.92, j * 90 + 110)); } else { poner(c, rombo(...p, s * 0.95, s * 0.8)); centros.push(rombo(...p, 0.45, 0.4)); } }
    else if (s > 0.8) poner(c, mueve([[0, -1.1], [0.62, 0.1], [0.3, 0.85], [-0.3, 0.85], [-0.62, 0.1]], ...p, r(-60, 60)));
    else poner(c, disco(...p, 0.5, 7)); }
  return [...[...d].flatMap(([c, f]) => pasta(`Campo, ${c}`, c, f, 0)), ...(centros.length ? pasta('Campo, ojo de rombo', 'negro', centros, 0) : [])];
};

/** Cuadritos de tocapu: geometría propia en la manera de los de los queros. Devuelve las piezas por color. */
export const tocapus = (nombre: string, celdas: readonly (readonly [x: number, y: number, tipo: number])[], s: number): Layer[] => {
  const d = new Map<Color, Pt[][]>(), P = (c: Color, ...f: Pt[][]) => d.set(c, [...(d.get(c) ?? []), ...f]);
  for (const [x, y, t] of celdas) { const q = (...p: Pt[]): Pt[] => p.map(([a, b]): Pt => [x + a * s, y + b * s]);
    if (t === 0) { P('rojo', q([0, 0], [1, 0], [0.5, 0.5]), q([0, 1], [1, 1], [0.5, 0.5])); P('amarillo', q([0, 0], [0.5, 0.5], [0, 1])); P('verde', q([1, 0], [1, 1], [0.5, 0.5])); }
    if (t === 1) { P('crema', q([0, 0], [0.25, 0], [0.25, 0.25], [0.5, 0.25], [0.5, 0.5], [0.75, 0.5], [0.75, 0.75], [1, 0.75], [1, 1], [0, 1])); P('rojo', q([0.25, 0], [1, 0], [1, 0.75], [0.75, 0.75], [0.75, 0.5], [0.5, 0.5], [0.5, 0.25], [0.25, 0.25])); }
    if (t === 2) { P('turquesa', q([0, 0], [1, 0], [1, 1], [0, 1])); P('crema', q([0.5, 0.1], [0.9, 0.5], [0.5, 0.9], [0.1, 0.5])); P('rojo', q([0.5, 0.34], [0.66, 0.5], [0.5, 0.66], [0.34, 0.5])); }
    if (t === 3) { P('amarillo', q([0, 0], [1, 0], [1, 1], [0, 1])); P('guinda', q([0.2, 0.2], [0.8, 0.2], [0.8, 0.8], [0.2, 0.8])); P('crema', q([0.4, 0.4], [0.6, 0.4], [0.6, 0.6], [0.4, 0.6])); }
    if (t === 4) { P('rojo', q([0, 0], [1, 0], [1, 1], [0, 1])); P('negro', q([0.08, 0.08], [0.32, 0.08], [0.92, 0.68], [0.92, 0.92], [0.68, 0.92], [0.08, 0.32]), q([0.92, 0.08], [0.92, 0.32], [0.32, 0.92], [0.08, 0.92], [0.08, 0.68], [0.68, 0.08])); P('amarillo', q([0.5, 0.3], [0.7, 0.5], [0.5, 0.7], [0.3, 0.5])); }
    if (t === 5) { for (let i = 0; i < 9; i++) P((['verde', 'crema'] as const)[i % 2], q([(i % 3) / 3, Math.floor(i / 3) / 3], [(i % 3 + 1) / 3, Math.floor(i / 3) / 3], [(i % 3 + 1) / 3, (Math.floor(i / 3) + 1) / 3], [(i % 3) / 3, (Math.floor(i / 3) + 1) / 3])); } }
  const orden: Color[] = ['turquesa', 'verde', 'amarillo', 'rojo', 'guinda', 'negro', 'crema']; // el crema y el negro van encima
  const capas = orden.flatMap((c) => d.has(c) ? pasta(`${nombre}, ${c}`, c, d.get(c)!, 0.3) : []), arriba = celdas.filter((c) => c[2] === 2).map(([x, y]) => rombo(x + s / 2, y + s / 2, 0.16 * s)), medio = celdas.filter((c) => c[2] === 4).map(([x, y]) => rombo(x + s / 2, y + s / 2, 0.2 * s));
  return [...capas, ...(arriba.length ? pasta(`${nombre}, corazón rojo`, 'rojo', arriba, 0.2) : []), ...(medio.length ? pasta(`${nombre}, corazón amarillo`, 'amarillo', medio, 0.2) : [])];
};

/** Filo del vaso: ondas amarillas con su raya. `alReves` para el borde de abajo. */
export const festones = (y: number, lado = 1): Layer[] => pasta('Ondas del borde', 'amarillo', Array.from({ length: 20 }, (_, i): Pt[] => { const x = -28.5 + i * 3; return [[x, y], [x + 3, y], [x + 2.6, y + lado * 1.1], [x + 1.5, y + lado * 1.6], [x + 0.4, y + lado * 1.1]]; }), 0.3);

/** Letras cortadas a cuchillo, en un cuadro de 5 × 7. */
const L: Record<string, Pt[][]> = {
  M: [[[0, 7], [0, 0], [1.4, 0], [2.6, 2.8], [3.8, 0], [5.2, 0], [5.2, 7], [3.8, 7], [3.8, 3.1], [3, 5], [2.2, 5], [1.4, 3.1], [1.4, 7]]], A: [[[0, 7], [1.7, 0], [3.3, 0], [5, 7], [3.55, 7], [3.2, 5.5], [1.8, 5.5], [1.45, 7]], [[2.1, 4.3], [2.9, 4.3], [2.5, 2.2]]],
  C: [[[4.8, 2.3], [3.4, 2.3], [3, 1.45], [2, 1.45], [1.45, 2.2], [1.45, 4.8], [2, 5.55], [3, 5.55], [3.4, 4.7], [4.8, 4.7], [4.8, 5.6], [3.6, 7], [1.3, 7], [0, 5.6], [0, 1.4], [1.3, 0], [3.6, 0], [4.8, 1.4]]], H: [[[0, 0], [1.45, 0], [1.45, 2.7], [3.45, 2.7], [3.45, 0], [4.9, 0], [4.9, 7], [3.45, 7], [3.45, 4.2], [1.45, 4.2], [1.45, 7], [0, 7]]],
  U: [[[0, 0], [1.45, 0], [1.45, 4.8], [2, 5.55], [2.9, 5.55], [3.45, 4.8], [3.45, 0], [4.9, 0], [4.9, 5.5], [3.6, 7], [1.3, 7], [0, 5.5]]], P: [[[0, 0], [3.6, 0], [4.9, 1.3], [4.9, 3.2], [3.6, 4.6], [1.45, 4.6], [1.45, 7], [0, 7]], [[1.45, 1.35], [1.45, 3.25], [3, 3.25], [3.5, 2.8], [3.5, 1.8], [3, 1.35]]], I: [[[0, 0], [1.5, 0], [1.5, 7], [0, 7]]],
};
/** El nombre, centrado en `cx`; `h` es el alto de la letra. */
export const letras = (s: string, cx: number, y: number, h: number, color: Color): Layer[] => { const k = h / 7, sep = 1.15, ancho = (c: string) => c === ' ' ? 1.5 : Math.max(...L[c][0].map((p) => p[0])); let x = cx - (([...s].reduce((a, c) => a + ancho(c) + sep, -sep)) * k) / 2;
  return acolchado(s, PASTA[color], [...s].flatMap((c) => { const x0 = x; x += (ancho(c) + sep) * k; return c === ' ' ? [] : L[c].map((f) => f.map(([a, b]): Pt => [x0 + a * k, y + b * k])); })); };

/** Hoja partida por la nervadura: dos láminas, sus venas y el nervio. `onda` riza el borde. */
export const lamina = ([ax, ay]: Pt, [bx, by]: Pt, w: number, onda = 0, gorda = 0.45): { mitades: [Pt[], Pt[]]; venas: Pt[][] } => { const L = Math.hypot(bx - ax, by - ay), cx = (bx - ax) / L, cy = (by - ay) / L, comba = L * 0.06, en = (t: number, v: number): Pt => { const c = v + comba * Math.sin(Math.PI * t); return [ax + cx * L * t - cy * c, ay + cy * L * t + cx * c]; };
  const ancho = (t: number) => (w / 2) * Math.sin(Math.PI * Math.min(1, t ** (Math.log(0.5) / Math.log(gorda)))) ** 0.8 * (1 - 0.35 * t * t) + onda * Math.sin(t * 26) * (t > 0.08 && t < 0.86 ? 1 : 0), T = Array.from({ length: 15 }, (_, i) => i / 14), nervio = T.map((t) => en(t, 0));
  return { mitades: [[...T.map((t) => en(t, ancho(t))), ...[...nervio].reverse()], [...T.map((t) => en(t, -ancho(t))), ...[...nervio].reverse()]], venas: [0.2, 0.36, 0.52, 0.68].flatMap((t) => [1, -1].map((l): Pt[] => [en(t, l * 0.15), en(t + 0.13, l * ancho(t + 0.13) * 0.72)])) }; };
