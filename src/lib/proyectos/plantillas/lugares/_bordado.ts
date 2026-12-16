// Puno: el bordado de los trajes de la Candelaria. Todo va cosido sobre terciopelo oscuro y la figura se arma con hilo:
//   · hilo tendido: hileras largas, una al lado de otra, que siguen la forma; entre hilera e hilera se ve la sombra del relleno;
//   · raso: puntadas cortas que cruzan la tira de lado a lado y le dan bulto (roleos, hojas, letras);
//   · cordoncillo: la soguilla de hilo metálico torcido que cierra cada contorno;
//   · lentejuelas y perlas, una por una, con su huequito y su brillo, y el rosetón en aros de la pechera.
// Visto en fotos de la Diablada Azoguini, la Morenada Laykakota y sus estandartes (Commons). Nada va en cuadrícula ni en franjas.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { bg, drawing, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';
import { alrededor, contornoFoto, foto, frase, type Pieza } from './_marco';

export const TELA = { noche: '#14143f', guinda: '#4b0b26', petroleo: '#06353f', morado: '#2c0f3c' } as const;
export const HILO = { oro: '#eeb02f', luz: '#ffe596', bronce: '#8f5712', plata: '#c9d5e4', perla: '#fff8e8', rojo: '#d91c3c', fucsia: '#f0418f', turquesa: '#1fb5c4', azul: '#2a5bd7', verde: '#1f9a52', lima: '#a9d23c', naranja: '#f57f22' } as const;

/** Las puntadas se escriben en veinteavos de milímetro, con enteros, y cada una desde donde terminó la anterior: caben cientos en una capa. */
const U = 20, e = (v: number) => Math.round(v * U), par = (a: number, b: number) => `${a}${b < 0 ? '' : ' '}${b}`;
const pliego = (nombre: string, o: Partial<ShapeLayer>, lineas: readonly (readonly Pt[])[], cierra = false): Layer[] => {
  const hojas = ['']; let x = 0, y = 0;
  for (const l of lineas) {
    const ps = l.map(([a, b]): Pt => [e(a), e(b)]).filter(([a, b], i, t) => !i || a !== e(l[i - 1][0]) || b !== e(l[i - 1][1]) || t.length < 2); if (ps.length < 2) continue;
    const cose = (a: number, b: number) => { const s = `m${par(ps[0][0] - a, ps[0][1] - b)}`; return s + ps.slice(1).map(([u, v], i) => { const w = par(u - ps[i][0], v - ps[i][1]); return w[0] === '-' ? w : ` ${w}`; }).join('') + (cierra ? 'z' : ''); };
    let d = cose(x, y); if (hojas[hojas.length - 1].length + d.length > 7800) { hojas.push(''); d = cose(0, 0); }
    hojas[hojas.length - 1] += d; [x, y] = cierra ? ps[0] : ps[ps.length - 1];
  }
  return hojas.filter(Boolean).map((d, i) => drawing(d, [56 * U, 56 * U], { name: i ? `${nombre} ${i + 1}` : nombre, w: 56, h: 56, ...o }));
};
const hebra = (color: string, w: number, dash = 0): Partial<ShapeLayer> => ({ filled: false, stroke: w, strokeColor: color, ...(dash ? { dash } : {}) });
export const hebras = (nombre: string, color: string, w: number, lineas: readonly (readonly Pt[])[], dash = 0) => pliego(nombre, hebra(color, w, dash), lineas);
export const puntos = (nombre: string, color: string, w: number, pts: readonly Pt[]) => hebras(nombre, color, w, pts.map(([x, y]): Pt[] => [[x, y], [x + 0.05, y]]));
/** Puntadas de ida y vuelta: la aguja sale cerca de donde entró. */
const vaiven = (ls: readonly Pt[][]) => ls.map((l, i) => i % 2 ? [l[1], l[0]] : l);

/** Relleno acolchado que va debajo del hilo. */
export const acolchado = (nombre: string, color: string, formas: readonly (readonly Pt[])[]) => pliego(nombre, { fill: color }, formas, true);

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
    if (r() < 0.42) b.push([[p.x + p.nx * g * r(0.45, 0.7) + tx * 0.5, p.y + p.ny * g * r(0.45, 0.7) + ty * 0.5], [p.x - p.nx * g * r(0.05, 0.35), p.y - p.ny * g * r(0.05, 0.35)]]);
  }
  return [...acolchado(`${nombre}, relleno`, sombra, tiras.map((t) => borde(t, 0.12))), ...hebras(`${nombre}, puntada`, hilo, paso * 0.74, vaiven(a)), ...hebras(`${nombre}, brillo`, luz, paso * 0.4, vaiven(b))];
};

/** Hileras entre dos curvas de igual número de nudos: la primera sale por `a` y la última por `b`. */
export const hileras = (a: readonly Nodo[], b: readonly Nodo[], k: number, fino = 4): Pt[][] => Array.from({ length: k }, (_, i) => { const f = (i + 0.5) / k; return contorno(a.map(([x, y, q], j): Nodo => { const p = [x + (b[j][0] - x) * f, y + (b[j][1] - y) * f] as const; return q ? [...p, 1] : p; }), true, fino); });
/** Hilo tendido: el relleno, las hileras y el brillo entrecortado que les da la luz. */
export const tendido = (nombre: string, forma: readonly Pt[], filas: readonly (readonly Pt[])[], [sombra, hilo, luz]: readonly [string, string, string], w: number, dash = 1.3): Layer[] => [
  ...acolchado(`${nombre}, relleno`, sombra, [forma]), ...hebras(`${nombre}, hilo tendido`, hilo, w, filas),
  ...(luz ? hebras(`${nombre}, brillo`, luz, w * 0.42, filas.map((f, i) => i % 2 ? f : f.slice(1)), dash) : [])];

/** Cordoncillo: la soguilla torcida. */
export const cordoncillo = (nombre: string, curvas: readonly (readonly Pt[])[], w = 0.8, [sombra, hilo, luz]: readonly [string, string, string] = [HILO.bronce, HILO.oro, HILO.luz]): Layer[] => [
  ...hebras(`${nombre}, base`, sombra, w + 0.35, curvas), ...hebras(`${nombre}, hilo`, hilo, w, curvas),
  ...hebras(`${nombre}, torsión`, luz, w * 0.3, vaiven(curvas.flatMap((c) => pasos(c, w * 0.85).map((p): Pt[] => { const g = w * 0.3; return [[p.x + p.nx * g - p.ny * g, p.y + p.ny * g + p.nx * g], [p.x - p.nx * g + p.ny * g, p.y - p.ny * g - p.nx * g]]; }))))];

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

/** Agua: hebra ondulada de lado a lado. */
export const onda = (y: number, f: number, a = 0.5): Pt[] => contorno(Array.from({ length: 15 }, (_, i): Nodo => { const x = -28 + i * 4; return [x, y + a * Math.sin(x * 0.5 + f)]; }), true, 2);
/** Contorno cerrado entre dos curvas. */
export const cierra = (a: readonly Nodo[], b: readonly Nodo[], fino = 5): Pt[] => [...contorno(a, true, fino), ...contorno(b, true, fino).reverse()];

/** P U N O como en los estandartes: letra de raso dorado, acolchada, con filo rojo. Cada letra es su tira de trazos. */
const LETRA: Record<string, Nodo[][]> = {
  P: [[[0, 1, 1], [0, 0, 1]], [[0, 0.04], [0.42, 0.02], [0.66, 0.28], [0.42, 0.55], [0.04, 0.56]]], U: [[[0, 0, 1], [0, 0.5], [0.1, 0.88], [0.36, 1], [0.62, 0.88], [0.72, 0.5], [0.72, 0, 1]]],
  N: [[[0, 1, 1], [0, 0, 1]], [[0.02, 0.04, 1], [0.7, 0.96, 1]], [[0.72, 0, 1], [0.72, 1, 1]]], O: [Array.from({ length: 14 }, (_, i): Nodo => { const a = (i * Math.PI) / 6 + 0.4; return [0.4 + 0.4 * Math.cos(a), 0.5 + 0.5 * Math.sin(a)]; })],
};
export const rotulo = (nombre: string, s: string, x: number, y: number, h: number, paso: number, filo: string = HILO.rojo, w = 1.5, ancho = h, hilo = 0.34): Layer[] => {
  const t = [...s].flatMap((c, i): Tira[] => LETRA[c].map((l) => ({ w, eje: l.map(([a, b, q]): Nodo => q ? [x + i * paso + a * ancho, y + b * h, 1] : [x + i * paso + a * ancho, y + b * h]) })));
  return [...hebras(nombre, filo, w * 1.1 + 0.85, t.map(({ eje }) => sobre(contorno(eje, true, 4), w * 0.45).slice(1, -1))), ...raso(nombre, t, [HILO.bronce, HILO.oro, HILO.luz], 9, hilo)];
};

/** El mismo bordado repetido en cada corrimiento: las puntadas son idénticas, así la mitad de una pieza calza con la de al lado. */
const corre = (capas: readonly Layer[], ds: readonly Pt[]): Layer[] => capas.map((l) => l.type !== 'shape' || !l.drawing ? l : { ...l, drawing: { ...l.drawing, d: ds.map(([x, y]) => l.drawing!.d.replace(/^m(-?\d+) ?(-?\d+)/, (_, a, b) => `M${par(Number(a) + e(x), Number(b) + e(y))}l`)).join('') } });
/** El dibujo encogido `k` veces y corrido, con su hilo. La caja crece a la par, para que no recorte lo que sangra. */
export const achica = (capas: readonly Layer[], k: number, dx = 0, dy = 0): Layer[] => { const q = (v: number) => Math.round(v * 1000) / 1000;
  return capas.map((l) => l.type !== 'shape' || !l.drawing ? l : { ...l, x: q(dx), y: q(dy), drawing: { ...l.drawing, box: [q(l.drawing.box[0] / k), q(l.drawing.box[1] / k)] as [number, number] }, stroke: q(l.stroke * k), ...(l.dash ? { dash: q(l.dash * k) } : {}) }); };

/** Grosor de soguilla con que la torsión da 75 vueltas en los 50 mm. */
const SOGA = 0.7843;

/** Lo que se repite igual en las piezas de Puno para que encajen en cuadrícula: en cada costado, media flor de la pechera (raso, filo de oro y
 *  ruedo de perlas); arriba y abajo, medio rosetón de lentejuelas; y el zócalo de terciopelo guinda con su soguilla y una perla cada 2,5 mm. */
export const union = (): Layer[] => {
  const lados: Pt[] = [[-25, 5.2], [25, 5.2]], techo: Pt[] = [[0, -25], [0, 25]], larga = (y: number): Pt[] => [[-30, y], [30, y]];
  const petalos = Array.from({ length: 8 }, (_, i): Tira => { const a = (i + 0.5) * (Math.PI / 4), c = Math.cos(a), s = Math.sin(a); return { eje: [[c * 2, s * 2], [c * 3.5, s * 3.5], [c * 5.3, s * 5.3]], w: (t) => 2.9 * Math.sqrt(Math.max(0.12, Math.sin(Math.PI * (0.14 + 0.72 * t)))) }; });
  // la guía de la franja: una onda de 10 mm, repetida
  const guia = Array.from({ length: 11 }, (_, i): Pt => [i, 18.9 - 1.5 * Math.sin((i * Math.PI) / 5)]), valles = (d: number, dy: number) => Array.from({ length: 6 }, (_, i): Pt => [-27.5 + d + i * 10, 18.9 + dy]);
  return [
    ...corre([...[[TELA.guinda, 5.5], [HILO.oro, 4.3], ['#8a1250', 3.3]].map(([c, w], i) => puntos(`Flor de unión, ${['terciopelo', 'filo', 'relleno'][i]}`, c as string, w as number, aro(0, 0, 3.75, 8, Math.PI / 8))[0]), ...raso('Flor de unión', petalos, ['', HILO.fucsia, '#ffc2de'], 6, 0.5).slice(1),
      ...puntos('Flor de unión, corazón', TELA.guinda, 4.4, [[0, 0]]), ...puntos('Flor de unión, perlas', HILO.perla, 0.9, aro(0, 0, 1.6, 10)), ...puntos('Flor de unión, lentejuela', HILO.oro, 1.8, [[0, 0]])], lados),
    { ...acolchado('Zócalo', TELA.guinda, [[[-29, 12.4], [29, 12.4], [29, 29], [-29, 29]]])[0], stroke: SOGA + 0.35, strokeColor: HILO.bronce } as Layer,
    ...cordoncillo('Zócalo, soguilla', [larga(12.4)], SOGA).slice(1),
    ...puntos('Zócalo, perlas', HILO.perla, 0.95, Array.from({ length: 23 }, (_, i): Pt => [-27.5 + i * 2.5, 14.4])),
    ...corre([{ ...acolchado('Rosetón de unión', '#0d5b64', [aro(0, 0, 2.5, 20)])[0], stroke: 0.55, strokeColor: HILO.oro } as Layer, ...puntos('Rosetón de unión, perlas', HILO.perla, 0.85, aro(0, 0, 1.6, 10)), ...puntos('Rosetón de unión, lentejuela', HILO.turquesa, 1.8, [[0, 0]])], techo),
    ...rotulo(NOMBRE, 'PUNO', -13.15, 16.8, 4.4, 7.7, HILO.turquesa, 1.5, 4.4),
    // en su lugar, una guía de soguilla con una lentejuela en cada vuelta
    ...[...corre(cordoncillo(FRANJA, [guia], 0.85), [-30, -20, -10, 0, 10, 20].map((x): Pt => [x, 0])), ...puntos(`${FRANJA}, lentejuelas`, HILO.fucsia, 2, valles(0, 1.15)), ...puntos(`${FRANJA}, otras lentejuelas`, HILO.turquesa, 2, valles(5, -1.15)), ...puntos(`${FRANJA}, huequitos`, HILO.perla, 0.7, [...valles(0, 1.15), ...valles(5, -1.15)])].map((l) => ({ ...l, hidden: true })),
  ];
};
/** La foto con marco: soguilla de oro y un ruedo de perlas y lentejuelas. */
export const conFoto = (p: Pieza): Made => {
  // donde va la flor de unión no hay perlas
  const perlas = alrededor(p, 2.75).filter(({ y, g }) => g !== 90 || y < -2 || y > 12.2).map(({ x, y }): Pt => [x, y]);
  return { bg: bg({ a: TELA.guinda }), layers: [...puntos('Marco, perlas', HILO.perla, 0.95, perlas), ...hebras('Marco, orilla', HILO.oro, 0.5, contornoFoto(p, 4.1)), ...union(), ...cordoncillo('Marco, soguilla', contornoFoto(p, 0.4), SOGA), foto(p), ...frase(p, HILO.luz, TELA.guinda)] };
};
/** Solo el título: PUNO en dos renglones de raso, como en los estandartes, con lentejuelas sueltas. */
export const titulo = (): Made => ({ bg: bg({ a: TELA.guinda }), layers: [
  ...lentejuelas('Lentejuelas', [-20.8, 20.8].flatMap((x) => [-14.6, -10.8, -7].map((y): Pt => [x, y])), 1.9, HILO.fucsia, HILO.perla),
  ...rotulo(TITULO, 'PU', -14.5, -17.5, 10, 18.4, HILO.turquesa, 3.2, 14.6, 0.42), ...rotulo(`${TITULO}, segundo renglón`, 'NO', -14.5, -1.4, 10, 18.4, HILO.turquesa, 3.2, 14.6, 0.42),
  ...conTitulo(union()),
] });
