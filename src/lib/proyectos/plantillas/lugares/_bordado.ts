// Puno: el bordado de los trajes de la Candelaria. Todo va cosido sobre terciopelo oscuro y la figura se arma con hilo:
//   · hilo tendido: hileras largas, una al lado de otra, que siguen la forma; entre hilera e hilera se ve la sombra del relleno;
//   · raso: puntadas cortas que cruzan la tira de lado a lado y le dan bulto (roleos, hojas, letras);
//   · cordoncillo: la soguilla de hilo metálico torcido que cierra cada contorno;
//   · lentejuelas y perlas, una por una, con su huequito y su brillo, y el rosetón en aros de la pechera.
// Visto en fotos de la Diablada Azoguini, la Morenada Laykakota y sus estandartes (Commons). Nada va en cuadrícula ni en franjas.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';

export const TELA = { noche: '#14143f', guinda: '#4b0b26', petroleo: '#06353f', morado: '#2c0f3c' } as const;
export const HILO = { oro: '#eeb02f', luz: '#ffe596', bronce: '#8f5712', plata: '#c9d5e4', perla: '#fff8e8', rojo: '#d91c3c', fucsia: '#f0418f', turquesa: '#1fb5c4', azul: '#2a5bd7', verde: '#1f9a52', lima: '#a9d23c', naranja: '#f57f22' } as const;

/** Las puntadas se escriben en veinteavos de milímetro, con enteros: caben cientos en una capa. */
const U = 20, e = (v: number) => Math.round(v * U), par = (a: number, b: number) => `${a}${b < 0 ? '' : ' '}${b}`;
const pliego = (nombre: string, o: Partial<ShapeLayer>, ds: readonly string[]): Layer[] => {
  const hojas = ['']; for (const d of ds) { if (hojas[hojas.length - 1].length + d.length > 7800) hojas.push(''); hojas[hojas.length - 1] += d; }
  return hojas.filter(Boolean).map((d, i) => drawing(d, [56 * U, 56 * U], { name: i ? `${nombre} ${i + 1}` : nombre, w: 56, h: 56, ...o }));
};
const hebra = (color: string, w: number, dash = 0): Partial<ShapeLayer> => ({ filled: false, stroke: w, strokeColor: color, ...(dash ? { dash } : {}) });
/** Una línea por sus puntos, en escritura corta. */
const linea = (pts: readonly Pt[]) => { let x = e(pts[0][0]), y = e(pts[0][1]), d = `M${par(x, y)}l`, junto = true; for (const p of pts.slice(1)) { const a = e(p[0]), b = e(p[1]); if (a === x && b === y) continue; const s = par(a - x, b - y); d += junto || s[0] === '-' ? s : ` ${s}`; junto = false; x = a; y = b; } return junto ? '' : d; };
export const hebras = (nombre: string, color: string, w: number, lineas: readonly (readonly Pt[])[], dash = 0) => pliego(nombre, hebra(color, w, dash), lineas.map(linea));
export const puntos = (nombre: string, color: string, w: number, pts: readonly Pt[]) => pliego(nombre, hebra(color, w), pts.map(([x, y]) => `M${par(e(x), e(y))}h1`));

/** Relleno acolchado que va debajo del hilo. */
export const acolchado = (nombre: string, color: string, formas: readonly (readonly Pt[])[]) => pliego(nombre, { fill: color }, formas.map((f) => linea(f) + 'z'));

const largo = (c: readonly Pt[]) => c.slice(1).reduce((s, [x, y], i) => s + Math.hypot(x - c[i][0], y - c[i][1]), 0);
/** Puntos a distancia pareja sobre una curva, con su normal. */
export const pasos = (c: readonly Pt[], paso: number) => {
  const L = largo(c), k = Math.max(2, Math.round(L / paso)), out: { x: number; y: number; nx: number; ny: number; t: number }[] = []; let i = 0, s = 0;
  for (let j = 0; j <= k; j++) { const q = (L * j) / k; for (;;) { const l = Math.hypot(c[i + 1][0] - c[i][0], c[i + 1][1] - c[i][1]); if (s + l >= q || i >= c.length - 2) { const f = l ? Math.min(1, (q - s) / l) : 0; out.push({ x: c[i][0] + (c[i + 1][0] - c[i][0]) * f, y: c[i][1] + (c[i + 1][1] - c[i][1]) * f, nx: -(c[i + 1][1] - c[i][1]) / (l || 1), ny: (c[i + 1][0] - c[i][0]) / (l || 1), t: j / k }); break; } s += l; i++; } }
  return out;
};
export const sobre = (c: readonly Pt[], paso: number): Pt[] => pasos(c, paso).map(({ x, y }): Pt => [x, y]);

export type Tira = { eje: readonly Nodo[]; w: number | ((t: number) => number) };
export const huso = (w: number, a = 0.15, b = 0.15) => (t: number) => w * Math.min(1, Math.sqrt(Math.max(0, (t + 0.02) / a)), Math.sqrt(Math.max(0, (1.02 - t) / b)));
const borde = ({ eje, w }: Tira, extra = 0): Pt[] => { const ps = pasos(contorno(eje, true, 5), Math.min(1.5, largo(contorno(eje, true, 5)) / 5)), g = (t: number) => (typeof w === 'number' ? w : w(t)) / 2 + extra; return [...ps.map((p): Pt => [p.x + p.nx * g(p.t), p.y + p.ny * g(p.t)]), ...ps.map((p): Pt => [p.x - p.nx * g(p.t), p.y - p.ny * g(p.t)]).reverse()]; };
/** Raso: relleno acolchado y puntadas que cruzan la tira, algo sesgadas, con una de cada tantas más clara. */
export const raso = (nombre: string, tiras: readonly Tira[], [sombra, hilo, luz]: readonly [string, string, string], semilla = 1, paso = 0.36): Layer[] => {
  const r = azar(semilla), a: Pt[][] = [], b: Pt[][] = [];
  for (const { eje, w } of tiras) for (const p of pasos(contorno(eje, true, 5), paso)) {
    const g = (typeof w === 'number' ? w : w(p.t)) / 2, s = 0.28 * g, tx = p.ny * s, ty = -p.nx * s, j = r(-0.07, 0.07);
    a.push([[p.x + p.nx * (g + j) + tx, p.y + p.ny * (g + j) + ty], [p.x - p.nx * (g - j) - tx, p.y - p.ny * (g - j) - ty]]);
    // el brillo va en el lomo de la puntada, corrido hacia un lado
    if (r() < 0.5) b.push([[p.x + p.nx * g * r(0.45, 0.7) + tx * 0.5, p.y + p.ny * g * r(0.45, 0.7) + ty * 0.5], [p.x - p.nx * g * r(0.05, 0.35), p.y - p.ny * g * r(0.05, 0.35)]]);
  }
  return [...pliego(`${nombre}, relleno`, { fill: sombra }, tiras.map((t) => linea(borde(t, 0.12)) + 'z')), ...hebras(`${nombre}, puntada`, hilo, paso * 0.74, a), ...hebras(`${nombre}, brillo`, luz, paso * 0.4, b)];
};

/** Hileras entre dos curvas de igual número de nudos: la primera sale por `a` y la última por `b`. */
export const hileras = (a: readonly Nodo[], b: readonly Nodo[], k: number, fino = 4): Pt[][] => Array.from({ length: k }, (_, i) => { const f = (i + 0.5) / k; return contorno(a.map(([x, y, q], j): Nodo => { const p = [x + (b[j][0] - x) * f, y + (b[j][1] - y) * f] as const; return q ? [...p, 1] : p; }), true, fino); });
/** Hilo tendido: el relleno, las hileras y el brillo entrecortado que les da la luz. */
export const tendido = (nombre: string, forma: readonly Pt[], filas: readonly (readonly Pt[])[], [sombra, hilo, luz]: readonly [string, string, string], w: number, dash = 1.3): Layer[] => [
  ...pliego(`${nombre}, relleno`, { fill: sombra }, [linea(forma) + 'z']), ...hebras(`${nombre}, hilo tendido`, hilo, w, filas),
  ...(luz ? hebras(`${nombre}, brillo`, luz, w * 0.42, filas.map((f, i) => i % 2 ? f : sobre(f, 1.4).slice(1)), dash) : [])];

/** Cordoncillo: la soguilla torcida. */
export const cordoncillo = (nombre: string, curvas: readonly (readonly Pt[])[], w = 0.8, [sombra, hilo, luz]: readonly [string, string, string] = [HILO.bronce, HILO.oro, HILO.luz]): Layer[] => [
  ...hebras(`${nombre}, base`, sombra, w + 0.35, curvas), ...hebras(`${nombre}, hilo`, hilo, w, curvas),
  ...hebras(`${nombre}, torsión`, luz, w * 0.3, curvas.flatMap((c) => pasos(c, w * 0.85).map((p): Pt[] => { const g = w * 0.3; return [[p.x + p.nx * g - p.ny * g, p.y + p.ny * g + p.nx * g], [p.x - p.nx * g + p.ny * g, p.y - p.ny * g - p.nx * g]]; })))];

/** Lentejuelas cosidas una por una: el disco, su huequito y el brillo. */
export const lentejuelas = (nombre: string, pts: readonly Pt[], w: number, color: string, hueco: string, luz?: string): Layer[] => [
  ...puntos(nombre, color, w, pts), ...puntos(`${nombre}, huequito`, hueco, w * 0.3, pts), ...(luz ? puntos(`${nombre}, brillo`, luz, w * 0.24, pts.map(([x, y]): Pt => [x - w * 0.24, y - w * 0.24])) : [])];
export const aro = (x: number, y: number, r: number, k: number, giro = 0): Pt[] => Array.from({ length: k }, (_, i): Pt => [x + Math.cos(giro + (i / k) * Math.PI * 2) * r, y + Math.sin(giro + (i / k) * Math.PI * 2) * r]);
export const giro = (x: number, y: number, r: number, k = 26): Pt[] => [...aro(x, y, r, k), [x + r, y]];

/** Roleo de la pechera: una tira que nace gorda y se enrosca. `vueltas` con signo: hacia dónde gira. */
export const roleo = (x: number, y: number, r: number, vueltas: number, desde: number, cola: readonly Nodo[] = [], w = 1.5): Tira => {
  const k = Math.ceil(Math.abs(vueltas) * 8), esp = Array.from({ length: k + 1 }, (_, i): Nodo => { const t = i / k, a = desde + vueltas * Math.PI * 2 * t, q = r * (1 - 0.8 * t); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; });
  return { eje: [...cola, ...esp], w: (t) => w * (0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, 0.12 + 0.8 * t))) };
};

/** Pelo del terciopelo: hebritas cortas, apenas más claras que la tela, todas peinadas para el mismo lado. */
export const terciopelo = (color: string, semilla: number, k = 100): Layer[] => { const r = azar(semilla); return hebras('Pelo del terciopelo', color, 0.13, Array.from({ length: k }, () => { const x = r(-27, 27), y = r(-27, 27); return [[x, y], [x + 0.1, y + r(0.2, 0.45)]] as Pt[]; })); };
/** Agua: hebra ondulada de lado a lado. */
export const onda = (y: number, f: number, a = 0.5): Pt[] => contorno(Array.from({ length: 15 }, (_, i): Nodo => { const x = -28 + i * 4; return [x, y + a * Math.sin(x * 0.5 + f)]; }), true, 3);
/** Contorno cerrado entre dos curvas. */
export const cierra = (a: readonly Nodo[], b: readonly Nodo[], fino = 5): Pt[] => [...contorno(a, true, fino), ...contorno(b, true, fino).reverse()];

/** P U N O como en los estandartes: letra de raso dorado, acolchada, con filo rojo. Cada letra es su tira de trazos. */
const LETRA: Record<string, Nodo[][]> = {
  P: [[[0, 1, 1], [0, 0, 1]], [[0, 0.04], [0.42, 0.02], [0.66, 0.28], [0.42, 0.55], [0.04, 0.56]]], U: [[[0, 0, 1], [0, 0.5], [0.1, 0.88], [0.36, 1], [0.62, 0.88], [0.72, 0.5], [0.72, 0, 1]]],
  N: [[[0, 1, 1], [0, 0, 1]], [[0.02, 0.04, 1], [0.7, 0.96, 1]], [[0.72, 0, 1], [0.72, 1, 1]]], O: [[[0.38, 0], [0.08, 0.18], [0, 0.5], [0.08, 0.82], [0.38, 1], [0.68, 0.82], [0.76, 0.5], [0.68, 0.18], [0.38, 0]]],
};
export const rotulo = (s: string, x: number, y: number, h: number, paso: number, filo: string = HILO.rojo, w = 1.5): Layer[] => {
  const t = [...s].flatMap((c, i): Tira[] => LETRA[c].map((l) => ({ w, eje: l.map(([a, b, q]): Nodo => q ? [x + i * paso + a * h, y + b * h, 1] : [x + i * paso + a * h, y + b * h]) })));
  return [...hebras(`${s}, filo`, filo, w + 1, t.map(({ eje }) => contorno(eje, true, 4))), ...raso(s, t, [HILO.bronce, HILO.oro, HILO.luz], 9, 0.34)];
};
