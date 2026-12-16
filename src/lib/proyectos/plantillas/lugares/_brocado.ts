// Señor de Huanca: la pintura cusqueña del siglo XVIII con brocateado de oro. Reglas, sacadas de las fuentes y de mirar los cuadros:
//   · el oro va al final y con molde: es plano, se repite parejo y NO sigue ni los pliegues ni el contorno de lo que cubre;
//     donde la tela acaba, el dibujo del oro se corta (J. Rodríguez Nóbrega, «Nuevas visiones sobre antiguos esplendores», p. 79);
//   · no hay línea negra: las cosas salen de un fondo pardo en tres manchas de color (sombra, medio, luz), de frente y sin perspectiva;
//   · el lugar sagrado se muestra como en los cuadros de altar: cortinas rojas abiertas, flores y luces a los lados;
//   · flores de jardín y del campo en orla o sueltas en el suelo: rosas, azucenas, acianos, cantutas (I. Cruz, «Flores sagradas», UC, 2019);
//   · el nombre, en una cartela con letra romana pintada en oro.
// El dibujo del oro es propio: una red de ojivas con una flor al medio. No copia el molde de ningún cuadro.
import type { Layer } from '../../../botones/model';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { acolchado, hebras, pasos, puntos } from './_bordado';

export const OLEO = { pardo: '#2a1712', tierra: '#4a2a1c', siena: '#8a4f2a', bermellon: '#c2331f', granate: '#7d1c19', rosa: '#ea8f78', azul: '#1d3a57', cielo: '#6b9ab0', marfil: '#f4e8cc', piedra: '#cdbb98', hueso: '#a08c6c', verde: '#3f5f3a', oliva: '#7f9150', amarillo: '#f4c22b', oro: '#d9a23a', luz: '#f6d888', bronce: '#8c5f1f' } as const;

/** Quita los puntos que no cambian la curva (Douglas-Peucker): la pieza pesa menos y se ve igual. */
const aliviar = (f: readonly Pt[], e = 0.04): Pt[] => { if (f.length < 3) return [...f]; const [a, b] = f[0], [u, v] = f[f.length - 1], L = Math.hypot(u - a, v - b); let m = 0, k = 0; for (let i = 1; i < f.length - 1; i++) { const [x, y] = f[i], d = L < 1e-6 ? Math.hypot(x - a, y - b) : Math.abs((u - a) * (y - b) - (v - b) * (x - a)) / L; if (d > m) { m = d; k = i; } } return m > e ? [...aliviar(f.slice(0, k + 1), e).slice(0, -1), ...aliviar(f.slice(k), e)] : [f[0], f[f.length - 1]]; };
const area = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0);
/** Las manchas de un mismo color, en una capa; todas giran para el mismo lado, así donde se pisan no queda un hueco. */
export const mancha = (nombre: string, color: string, formas: readonly (readonly Pt[])[]): Layer[] => formas.length ? acolchado(nombre, color, formas.map((f) => { const g = aliviar([...f, f[0]]).slice(0, -1); return area(g) < 0 ? g.reverse() : g; })) : [];
/** Mancha con su canto de otro color, en una sola capa. */
export const filete = (nombre: string, color: string, canto: string, w: number, formas: readonly (readonly Pt[])[]): Layer[] => mancha(nombre, color, formas).map((l) => ({ ...l, stroke: w, strokeColor: canto }) as Layer);
/** Anillo: una sola forma con su hueco. */
export const aro = (fuera: readonly Pt[], hueco: readonly Pt[]): Pt[] => [...fuera, fuera[0], hueco[0], ...[...hueco].reverse()];
export const hilo = (nombre: string, color: string, w: number, lineas: readonly (readonly Pt[])[]): Layer[] => lineas.length ? hebras(nombre, color, w, lineas.map((l) => aliviar(l))) : [];
export const curva = (pts: readonly Nodo[], fino = 4): Pt[] => contorno(pts, false, fino);
export const linea = (pts: readonly Nodo[], fino = 4): Pt[] => contorno(pts, true, fino);
export const mueve = (f: readonly Pt[], x: number, y: number, g = 0, s = 1, espejo = false): Pt[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return f.map(([u, v]): Pt => { const U = espejo ? -u : u; return [x + U * c - v * q, y + U * q + v * c]; }); };
export const ovalo = (x: number, y: number, a: number, b = a, k = 16): Pt[] => Array.from({ length: k }, (_, i): Pt => [x + Math.cos((i / k) * 6.2832) * a, y + Math.sin((i / k) * 6.2832) * b]);
export const caja = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
/** Pincelada cargada: nace y muere en punta, más gorda hacia `panza`, arqueada por `comba`. */
export const petalo = ([ax, ay]: Pt, [bx, by]: Pt, w: number, comba = 0, panza = 0.5): Pt[] => {
  const l = Math.hypot(bx - ax, by - ay) || 1, cx = (bx - ax) / l, cy = (by - ay) / l, T = [0, 0.14, 0.32, 0.5, 0.68, 0.86, 1], e = Math.log(0.5) / Math.log(panza);
  const p = (t: number, s: number): Pt => { const v = comba * 4 * t * (1 - t) + s * (w / 2) * Math.sin(Math.PI * t ** e) ** 0.75; return [ax + cx * l * t - cy * v, ay + cy * l * t + cx * v]; };
  return [...T.map((t) => p(t, 1)), ...T.slice(1, -1).reverse().map((t) => p(t, -1))];
};
/** Cinta de ancho cambiante a lo largo de una curva. */
export const cinta = (eje: readonly Nodo[], w: (t: number) => number, paso = 0.5): Pt[] => { const ps = pasos(linea(eje, 6), paso); return [...ps.map((p): Pt => [p.x + p.nx * w(p.t) / 2, p.y + p.ny * w(p.t) / 2]), ...ps.map((p): Pt => [p.x - p.nx * w(p.t) / 2, p.y - p.ny * w(p.t) / 2]).reverse()]; };

export const dentro = ([x, y]: Pt, f: readonly Pt[]) => { let d = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [u, v] = f[j]; if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) d = !d; } return d; };
/** Corta las líneas donde se acaba la tela. `tapa`: lo que va encima y no lleva oro. */
export const corta = (lineas: readonly (readonly Pt[])[], tela: readonly Pt[], tapa: readonly (readonly Pt[])[] = []): Pt[][] => lineas.flatMap((l) => { const out: Pt[][] = [[]]; for (const p of l) { if (dentro(p, tela) && !tapa.some((t) => dentro(p, t))) out[out.length - 1].push(p); else if (out[out.length - 1].length) out.push([]); } return out.filter((o) => o.length > 1); });

/** El brocateado: red de ojivas, flor de ocho pétalos en cada hueco y ramito en cada cruce. Plano, cortado donde acaba la tela.
 *  `hueco`: zona que queda lisa; ahí el dibujo termina por ojivas enteras, sin cabos sueltos. */
export const brocado = (nombre: string, telas: readonly Pt[] | readonly (readonly Pt[])[], { paso = 5, w = 0.2, color = OLEO.oro as string, dx = 0, dy = 0, tapa = [] as readonly (readonly Pt[])[], hueco = [] as readonly Pt[] } = {}): Layer[] => {
  const red: Pt[][] = [], flor: Pt[][] = [], alto = paso * 1.36;
  for (const tela of (typeof telas[0][0] === 'number' ? [telas] : telas) as (readonly Pt[])[]) {
    const xs = tela.map((p) => p[0]), ys = tela.map((p) => p[1]), x0 = Math.min(...xs) - paso, x1 = Math.max(...xs) + paso, y0 = Math.min(...ys) - paso, y1 = Math.max(...ys) + paso;
    const j0 = Math.floor((y0 - dy) / alto), libre = (f: readonly Pt[]) => f.every((p) => dentro(p, tela) && !tapa.some((t) => dentro(p, t)));
    for (let i = Math.floor((x0 - dx) / paso); i * paso + dx < x1; i++) { const X = i * paso + dx;
      // la ojiva `j` de esta columna va de cruce a cruce: si un solo punto pisa el hueco, no se pinta ninguna de sus partes
      const punto = (s: number, v: number): Pt => [X + s * paso * 0.43 * Math.cos(Math.PI * (v + i)), dy + v * alto], entera = (j: number) => !hueco.length || ![1, -1].some((s) => Array.from({ length: 13 }, (_, k) => punto(s, j - 0.5 + k / 12)).some((p) => dentro(p, hueco)));
      for (const s of [1, -1]) { const l: Pt[][] = [[]]; for (let k = 0; j0 + k / 24 < (y1 - dy) / alto; k++) { const v = j0 + k / 24; if (entera(Math.floor(v + 0.5)) || (k % 24 === 12 && entera(Math.floor(v)))) l[l.length - 1].push(punto(s, v)); else if (l[l.length - 1].length) l.push([]); } red.push(...corta(l, tela, tapa).map((q) => aliviar(q, 0.07))); }
      for (let j = j0; j * alto + dy < y1; j++) { if (!entera(j)) continue; const Y = j * alto + dy, g: Pt[][] = (i + j) % 2 === 0
        ? Array.from({ length: 8 }, (_, k): Pt[] => { const a = k * 0.7854, r = paso * 0.21; return [[X + Math.cos(a) * r * 0.62, Y + Math.sin(a) * r * 0.62], [X + Math.cos(a) * r, Y + Math.sin(a) * r]]; })
        : [1, -1].flatMap((s) => [1, -1].map((v): Pt[] => [[X + s * paso * 0.06, Y + v * paso * 0.03], [X + s * paso * 0.1, Y + v * paso * 0.14], [X + s * paso * 0.2, Y + v * paso * 0.25]]));
        flor.push(...g.filter(libre)); }
    }
  }
  return [...hebras(`${nombre}, red de oro`, color, w, red), ...hebras(`${nombre}, flor de oro`, color, paso * 0.1, flor)];
};
/** Fimbria: el galón de oro que remata la tela, con su puntilla de medias lunas. */
export const fimbria = (nombre: string, ejes: readonly (readonly Nodo[])[], w = 1, lados: readonly number[] = [1], calado = true): Layer[] => {
  const l = ejes.map((e) => linea(e, 6)), ps = l.map((q) => pasos(q, w * 1.08).slice(1, -1)), lado = (i: number) => lados[i % lados.length];
  return [...hilo(`${nombre}, galón`, OLEO.oro, w, l), ...puntos(`${nombre}, puntilla`, OLEO.oro, w * 0.84, ps.flatMap((q, i) => q.map((p): Pt => [p.x + p.nx * lado(i) * w * 0.62, p.y + p.ny * lado(i) * w * 0.62]))),
    ...hilo(`${nombre}, luz`, OLEO.luz, w * 0.2, l.map((q, i) => pasos(q, w).map((p): Pt => [p.x - p.nx * w * 0.22 * lado(i), p.y - p.ny * w * 0.22 * lado(i)]))), ...(calado ? puntos(`${nombre}, calado`, OLEO.bronce, w * 0.34, ps.flatMap((q) => q.map((p): Pt => [p.x, p.y]))) : [])];
};

type Flor = { x: number; y: number; r: number; g?: number; tipo: 'rosa' | 'blanca' | 'azucena' | 'aciano' | 'boton' };
/** Orla: cada flor en sombra, medio y luz. Las hojas van debajo de todas. */
export const orla = (nombre: string, flores: readonly Flor[], hojas: readonly (readonly [Pt, Pt, number, number?])[] = [], tallos: readonly (readonly Pt[])[] = []): Layer[] => {
  const d: Record<string, Pt[][]> = {}, P = (c: string, ...f: Pt[][]) => (d[c] = [...(d[c] ?? []), ...f]);
  for (const { x, y, r, g = 0, tipo } of flores) {
    const a0 = (g * Math.PI) / 180, en = (a: number, q: number): Pt => [x + Math.cos(a0 + a) * q * r, y + Math.sin(a0 + a) * q * r];
    if (tipo === 'rosa' || tipo === 'blanca') {
      const [S, M, L] = tipo === 'rosa' ? [OLEO.granate, OLEO.bermellon, OLEO.rosa] : [OLEO.hueso, OLEO.marfil, OLEO.luz];
      P(S, curva(Array.from({ length: 12 }, (_, i): Nodo => en(i * 0.5236, i % 2 ? 0.9 : 1.04)), 3));
      // seis pétalos de afuera, abiertos como cucharas, y el cogollo cerrado al centro
      for (let i = 0; i < 6; i++) { const a = i * 1.0472; P(M, curva([en(a - 0.4, 0.58), en(a - 0.46, 0.84), en(a, 0.97), en(a + 0.44, 0.82), en(a + 0.3, 0.55), en(a, 0.62)], 3)); P(L, petalo(en(a - 0.4, 0.8), en(a + 0.34, 0.84), r * 0.16, -r * 0.1)); }
      P(M, ovalo(x, y, r * 0.48, r * 0.46, 12)); P(S, petalo(en(2.7, 0.36), en(0.5, 0.36), r * 0.2, r * 0.2), petalo(en(5.4, 0.16), en(2.4, 0.2), r * 0.15, r * 0.1)); P(L, petalo(en(3.5, 0.4), en(5.9, 0.4), r * 0.16, -r * 0.16));
    }
    if (tipo === 'azucena') { for (let i = 0; i < 6; i++) { const a = i * 1.0472 + 0.3; P(i % 2 ? OLEO.piedra : OLEO.marfil, petalo(en(a, 0.1), en(a + 0.14, 1.1), r * 0.5, r * 0.05, 0.55)); } for (let i = 0; i < 3; i++) { const p = en(i * 2.1 + 0.8, 0.3); P(OLEO.oro, ovalo(...p, r * 0.1, r * 0.1, 6)); } }
    if (tipo === 'aciano') { for (let i = 0; i < 9; i++) { const a = i * 0.698; P(i % 2 ? OLEO.azul : OLEO.cielo, curva([en(a, 0.2), en(a - 0.3, 0.95), [...en(a, 0.78), 1], en(a + 0.3, 0.95)], 2)); } P(OLEO.granate, ovalo(x, y, r * 0.3, r * 0.3, 8)); }
    if (tipo === 'boton') { P(OLEO.granate, petalo(en(0, -0.9), en(0, 1), r * 1.2, 0, 0.4)); P(OLEO.bermellon, petalo(en(0, -0.5), en(0, 1), r * 0.8, r * 0.12, 0.45)); P(OLEO.rosa, petalo(en(0, 0), en(0, 0.95), r * 0.24, -r * 0.16)); }
  }
  const orden = [OLEO.hueso, OLEO.granate, OLEO.piedra, OLEO.azul, OLEO.cielo, OLEO.bermellon, OLEO.marfil, OLEO.rosa, OLEO.luz, OLEO.oro], capas: Layer[] = [];
  // el cogollo necesita su sombra encima del color: las pinceladas oscuras del centro se separan
  const encima = flores.filter((f) => f.tipo === 'rosa' || f.tipo === 'blanca').map(({ x, y, r, g = 0, tipo }) => { const a0 = (g * Math.PI) / 180, en = (a: number, q: number): Pt => [x + Math.cos(a0 + a) * q * r, y + Math.sin(a0 + a) * q * r]; return { tipo, f: [petalo(en(2.7, 0.36), en(0.5, 0.36), r * 0.2, r * 0.2), petalo(en(5.4, 0.16), en(2.4, 0.2), r * 0.15, r * 0.1)] }; });
  for (const c of orden) if (d[c]) capas.push(...mancha(`${nombre}, ${Object.entries(OLEO).find(([, v]) => v === c)![0]}`, c, d[c]));
  const s = (t: string) => encima.filter((e) => e.tipo === t).flatMap((e) => e.f);
  return [...mancha(`${nombre}, hojas`, OLEO.verde, [...tallos, ...hojas.map(([a, b, w, c]) => petalo(a, b, w, c ?? 0, 0.42))]), ...hilo(`${nombre}, luz de las hojas`, OLEO.oliva, 0.28, hojas.map(([a, b, w, c]) => { const l = petalo(a, b, w * 0.34, (c ?? 0) + w * 0.08, 0.42); return l.slice(0, 6); })), ...capas, ...mancha(`${nombre}, cogollos rojos`, OLEO.granate, s('rosa')), ...mancha(`${nombre}, cogollos claros`, OLEO.hueso, s('blanca'))];
};

// Letra romana de cartela: asta gorda, trazo fino y remate. Cuadro de 10 de alto; devuelve [ancho, formas].
const asta = (x: number, w = 1.9, y0 = 0, y1 = 10): Pt[] => [[x - 0.8, y0], [x + w + 0.8, y0], [x + w + 0.8, y0 + 0.5], [x + w, y0 + 1.2], [x + w, y1 - 1.2], [x + w + 0.8, y1 - 0.5], [x + w + 0.8, y1], [x - 0.8, y1], [x - 0.8, y1 - 0.5], [x, y1 - 1.2], [x, y0 + 1.2], [x - 0.8, y0 + 0.5]];
const arcoR = (x: number, y: number, a: number, b: number, t0: number, t1: number, k = 10): Pt[] => Array.from({ length: k + 1 }, (_, i): Pt => { const t = t0 + ((t1 - t0) * i) / k; return [x + Math.cos(t) * a, y + Math.sin(t) * b]; });
const PI = Math.PI, panza = (x: number, y: number, a: number, b: number, g: number): Pt[] => [...arcoR(x, y, a, b, -PI / 2, PI / 2), ...arcoR(x, y, a - g, b - 0.75, PI / 2, -PI / 2)];
const brazo = (x: number, y: number, l: number, v: number): Pt[] => [[x, y], [x + l, y], [x + l, y + v * 2.2], [x + l - 0.5, y + v * 2.2], [x + l - 1.1, y + v * 0.8], [x, y + v * 0.8]];
const A: [number, Pt[][]] = [8.4, [[[1.1, 9.3], [3.9, -0.2], [4.8, -0.2], [2.1, 9.3]], [[3.2, 2.1], [3.9, -0.2], [4.9, -0.2], [7.7, 9.3], [5.5, 9.3]], [[2.2, 6.3], [5.4, 6.3], [5.4, 7.1], [2, 7.1]], [[0.2, 10], [0.2, 9.5], [1, 9.1], [2.2, 9.1], [3, 9.5], [3, 10]], [[4.6, 10], [4.6, 9.5], [5.4, 9.1], [7.8, 9.1], [8.6, 9.5], [8.6, 10]]]];
const N: [number, Pt[][]] = [8.4, [asta(0.4, 0.9), asta(7, 0.9), [[-0.4, 0], [2.3, 0], [7.9, 8.6], [7.9, 10], [6.9, 10], [0.9, 1.2]]]];
const ROMANA: Record<string, [number, Pt[][]]> = {
  A, N, Ñ: [8.4, [...N[1], cinta([[1.6, -1.5], [3, -2.5], [4.9, -1.8], [6.4, -2.7]], (t) => 0.5 + 0.8 * Math.sin(PI * t), 0.8)]], H: [8.2, [asta(0), asta(6.2), [[1.9, 4.6], [6.2, 4.6], [6.2, 5.4], [1.9, 5.4]]]],
  E: [6.2, [asta(0), brazo(1.9, 0, 4.4, 1), brazo(1.9, 10, 4.8, -1), [[1.9, 4.6], [4, 4.6], [4.4, 3.6], [4.9, 3.6], [4.9, 6.4], [4.4, 6.4], [4, 5.4], [1.9, 5.4]]]],
  D: [8.2, [asta(0), panza(1.9, 5, 6.4, 5, 2)]], O: [8.8, [aro(ovalo(4.4, 5, 4.6, 5.2, 24), ovalo(4.4, 5, 2.6, 4.4, 24))]],
  R: [8, [asta(0), panza(1.9, 2.7, 4.6, 2.7, 1.8), [[2.8, 5.2], [4.6, 4.9], [7.5, 9.2], [8.4, 9.4], [8.4, 10], [5.6, 10]]]], C: [7.6, [[...arcoR(4.6, 5, 4.7, 5.2, -0.8, -2 * PI + 0.7, 22), ...arcoR(5, 5, 3.1, 4.3, -2 * PI + 0.75, -0.8, 18)], [[7.3, 0.4], [7.9, 0.4], [7.9, 3.5], [7.3, 3.5], [6.6, 1.9], [6.6, 1]]]],
  U: [8.4, [([[-0.8, 0], [2.7, 0], [2.7, 0.5], [1.9, 1.2], [1.9, 6.2], ...arcoR(4.2, 6.2, 2.3, 2.9, PI, 0, 10), [6.5, 1.2], [5.7, 0.5], [5.7, 0], [8.2, 0], [8.2, 0.5], [7.4, 1.2], [7.4, 6.2], ...arcoR(3.7, 6.2, 3.7, 4, 0, PI, 14), [0, 1.2], [-0.8, 0.5]] as Pt[]).map(([x, y]): Pt => [x + 0.8, y])]],
  S: [6.2, [cinta([[5.6, 2.2], [4.4, 0.6], [2.2, 0.7], [1, 2.6], [2.4, 4.4], [4.6, 5.6], [5.4, 7.6], [4, 9.3], [1.8, 9.4], [0.3, 7.8]], (t) => 0.7 + 1.4 * Math.sin(PI * t) ** 2, 0.6), [[5.3, 0.1], [5.9, 0.1], [5.9, 3], [5.3, 3]], [[0, 7], [0.6, 7], [0.6, 9.9], [0, 9.9]]]],
};
/** El nombre centrado en `cx`; `h` es el alto. Letra de oro con su sombra corrida, como pintada a pincel. */
export const nombre = (s: string, cx: number, y: number, h: number, { color = OLEO.luz as string, sombra = OLEO.pardo as string, sep = 1.5, esp = 3.4, corrida = true } = {}): Layer[] => {
  const k = h / 10, total = [...s].reduce((a, c) => a + (c === ' ' ? esp : ROMANA[c][0] + sep), -sep) * k; let x = cx - total / 2;
  const f = [...s].flatMap((c) => { const x0 = x; x += (c === ' ' ? esp : ROMANA[c][0] + sep) * k; return c === ' ' ? [] : ROMANA[c][1].map((g) => g.map(([a, b]): Pt => [x0 + a * k, y + b * k])); });
  return [...(corrida ? mancha(`${s}, sombra`, sombra, f.map((g) => g.map(([a, b]): Pt => [a + h * 0.07, b + h * 0.08]))) : []), ...mancha(s, color, f)];
};
/** Cartela: la tablilla del nombre, con rocalla (conchas y ces de oro) en las puntas y al medio. */
export const cartela = (cx: number, cy: number, w: number, h: number, fondo: string = OLEO.pardo): Layer[] => {
  const a = w / 2, b = h / 2, f = curva([[cx - a, cy, 1], [cx - a + 1.2, cy - b * 0.8], [cx - a + 3.4, cy - b], [cx, cy - b - 0.25], [cx + a - 3.4, cy - b], [cx + a - 1.2, cy - b * 0.8], [cx + a, cy, 1], [cx + a - 1.2, cy + b * 0.8], [cx + a - 3.4, cy + b], [cx, cy + b + 0.25], [cx - a + 3.4, cy + b], [cx - a + 1.2, cy + b * 0.8]], 5);
  const ce = (s: number, v: number): Pt[][] => [cinta([[cx + s * (a - 6.4), cy + v * (b + 0.5)], [cx + s * (a - 3), cy + v * (b + 0.95)], [cx + s * (a - 0.4), cy + v * (b - 0.1)], [cx + s * (a + 0.9), cy + v * 1.1], [cx + s * (a + 0.3), cy + v * 0.35]], (t) => 0.25 + 0.65 * Math.sin(Math.PI * t)),
    ...[0, 1, 2].map((i) => petalo([cx + s * (a - 2.6 + i * 1.1), cy + v * (b + 0.5 - i * 0.55)], [cx + s * (a - 1.5 + i * 1.2), cy + v * (b + 2.1 - i * 0.75)], 0.75, s * v * 0.25, 0.6))];
  const concha = (v: number): Pt[][] => [-2, -1, 0, 1, 2].map((i) => petalo([cx + i * 0.35, cy + v * (b - 0.1)], [cx + i * 1.15, cy + v * (b + 1.7 - Math.abs(i) * 0.38)], 1, 0, 0.62));
  const oro = [-1, 1].flatMap((s) => [...ce(s, 1), ...ce(s, -1)]);
  return [...mancha('Cartela', OLEO.oro, [...oro, ...concha(-1)]), ...filete('Cartela, fondo', fondo, OLEO.oro, 0.5, [f])];
};
