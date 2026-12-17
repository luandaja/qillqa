// Madrid: el rótulo castizo de vidrio dorado, el de las tiendas del centro antes de la guerra. Por qué es de Madrid, en lo leído:
//   · N. Rodríguez-Martín (UCM), «Prosa comercial en la ciudad: la publicidad exterior en el mundo urbano español, 1880-1936», El Futuro
//     del Pasado 17, 2025, pp. 617-640: con expedientes del Archivo de Villa, las muestras con el nombre de la tienda, «acompañadas en ocasiones
//     de orlas decorativas o dibujos», se pintaban sobre madera, azulejo, cristal o chapa, hasta que en los años veinte llegó el neón (p. 620);
//   · E. Ramírez Pacios, «El rótulo comercial en el tejido urbano», TFM, Universidad Complutense, 2023: con Satué (El paisaje comercial de la
//     ciudad, 2001), la letra dorada o plateada sobre negro o sobre colores terrosos (granate, verde, azul) es la combinación más usada de siempre;
//   · R. Gamonal Arroyo y C. Ecija Martínez, «Los rótulos comerciales como patrimonio historiográfico de la ciudad», Arte y Ciudad 26, 2024
//     (UCM): el rótulo ya es patrimonio de la ciudad (leí solo el resumen);
//   · Vivir Ediciones, «La rotulación castiza y artesanal en Madrid…»: antes de la Guerra Civil, «vidrio grabado, pan de oro y esmaltes»;
//     quedan en Casa Fidel y Casa Quiroga, y hoy lo hace a mano Diego Apesteguía (La Duquesita);
//   · del vidrio dorado al revés (verre églomisé, Wikipedia): el oro se pega por detrás del vidrio, el dibujo se pinta antes o se graba en el oro y
//     el fondo se pinta al final; con cola sale espejado y con mixtión, mate.
// No encontré un manual del rotulista madrileño: la sombra corrida y los filetes son de mirar rótulos, no de una fuente leída.
// Lima ya es azulejo (`_azulejo`): aquí no hay losetas ni juntas; el soporte es un solo vidrio. Reglas, para las diez piezas:
//  1. el fondo es el vidrio pintado por detrás con un esmalte oscuro y parejo: negro, verde botella o granate. Nunca un paisaje;
//  2. la figura es pan de oro, plano, sin brillos ni volumen: oro bruñido y, para lo que va detrás, oro mate;
//  3. lo de adentro del oro (estrías, plumas, nervios) se saca con punta: una raya fina por donde vuelve a verse el fondo. No es sombreado;
//  4. el oro bruñido lleva su sombra de esmalte bermellón, corrida abajo a la derecha, siempre igual, como las letras del rótulo; el mate, no;
//  5. lo que no es oro es esmalte (marfil, verde, bermellón, chocolate…), plano, y siempre cercado por un filete de oro;
//  6. el ojo: aro de oro con la niña de esmalte negro;
//  7. los bordes son filetes de oro y perlas de oro; la letra es una romana de rótulo, gruesa y fina, con remates.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { bg, drawing, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { alrededor, contornoFoto, foto, frase, type Pieza } from './_marco';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { curva, pila, punto, type Estilo } from './_pila';

export type { Nodo, Pt };
/** Esmaltes del revés del vidrio y los dos oros. */
export const VIDRIO = { negro: '#16120f', botella: '#173b2f', granate: '#4f1521', oro: '#ebc664', mate: '#b4873a', bermellon: '#c23a2a', marfil: '#f0e4c6', hoja: '#4e8c4f', chocolate: '#5c2e1c', naranja: '#e27d2c' } as const;
const V = VIDRIO;
/** Hacia dónde cae la sombra del oro, en mm. */
export const SOMBRA: Pt = [0.36, 0.42];

// ---- geometría
const area = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0) / 2;
/** El mismo contorno, girando para un lado (`1`) o para el otro (`-1`, un hueco). */
export const sentido = (f: readonly Pt[], s = 1): Pt[] => (area(f) * s < 0 ? [...f].reverse() : [...f]);
export const ovalo = (x: number, y: number, rx: number, ry = rx, k = 28, giro = 0): Pt[] => Array.from({ length: k }, (_, i): Pt => { const t = (i / k) * Math.PI * 2, a = Math.cos(t) * rx, b = Math.sin(t) * ry, g = (giro * Math.PI) / 180; return [x + a * Math.cos(g) - b * Math.sin(g), y + a * Math.sin(g) + b * Math.cos(g)]; });
/** Arco de óvalo, de `a` a `b` grados (0 = derecha, 90 = abajo). */
export const arco = (x: number, y: number, rx: number, ry: number, a: number, b: number, k = 12): Pt[] => Array.from({ length: k + 1 }, (_, i): Pt => { const t = ((a + ((b - a) * i) / k) * Math.PI) / 180; return [x + Math.cos(t) * rx, y + Math.sin(t) * ry]; });
export const pon = (f: readonly Pt[], x: number, y: number, g = 0, s = 1, espejo = false): Pt[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return f.map(([u0, v]): Pt => { const u = espejo ? -u0 : u0; return [x + u * c - v * q, y + u * q + v * c]; }); };
export const corre = (f: readonly Pt[], dx: number, dy: number): Pt[] => f.map(([x, y]): Pt => [x + dx, y + dy]);
/** Curva suave por los puntos (con `1`, esquina). */
export const liso = (pts: readonly Nodo[], abierta = false, fino = 6): Pt[] => contorno(pts, abierta, fino);
/** Tubo de ancho `w` por una línea suave, de puntas redondas: el churro, el tallo. `w` puede variar a lo largo (0–1). */
export const tubo = (pts: readonly Nodo[], w: number | ((t: number) => number), fino = 6): Pt[] => {
  const c = contorno(pts, true, fino), k = c.length, iz: Pt[] = [], de: Pt[] = [], ancho = typeof w === 'number' ? () => w : w;
  c.forEach(([x, y], i) => { const [a, b] = c[Math.max(0, i - 1)], [u, v] = c[Math.min(k - 1, i + 1)], l = Math.hypot(u - a, v - b) || 1, g = ancho(i / (k - 1)) / 2;
    iz.push([x - ((v - b) / l) * g, y + ((u - a) / l) * g]); de.push([x + ((v - b) / l) * g, y - ((u - a) / l) * g]); });
  const punta = (p: Pt, q: Pt, centro: Pt): Pt[] => { const r = Math.hypot(p[0] - centro[0], p[1] - centro[1]), a0 = Math.atan2(p[1] - centro[1], p[0] - centro[0]); return Array.from({ length: 7 }, (_, i): Pt => { const t = a0 - (Math.PI * (i + 1)) / 8; return [centro[0] + Math.cos(t) * r, centro[1] + Math.sin(t) * r]; }); };
  return [...iz, ...punta(iz[k - 1], de[k - 1], c[k - 1]), ...de.reverse(), ...punta(de[de.length - 1], iz[0], c[0])];
};
/** Línea paralela a una curva, a `d` mm (para las estrías). */
export const paralela = (pts: readonly Nodo[], d: number, desde = 0, hasta = 1, fino = 6): Pt[] => {
  const c = contorno(pts, true, fino), k = c.length;
  return c.map(([x, y], i): Pt => { const [a, b] = c[Math.max(0, i - 1)], [u, v] = c[Math.min(k - 1, i + 1)], l = Math.hypot(u - a, v - b) || 1; return [x - ((v - b) / l) * d, y + ((u - a) / l) * d]; }).filter((_, i) => i / (k - 1) >= desde && i / (k - 1) <= hasta);
};

// ---- el pintor
/** Un rótulo sobre vidrio pintado de `fondo`. Se pinta de atrás hacia adelante; lo que se raya en el oro deja ver ese fondo. */
export const rotulo = (fondo: string) => {
  const l = pila(), c = (fs: readonly (readonly Pt[])[]) => fs.map((f) => curva(f, true)), a = (fs: readonly (readonly Pt[])[]) => fs.map((f) => curva(f, false));
  const s = {
    /** Pan de oro con su sombra de bermellón. `mate`: el oro de lo que va detrás. */
    oro: (name: string, fs: readonly (readonly Pt[])[], { mate = false, sombra = true, k = 1 } = {}) => {
      if (sombra) l.echa(`${name}, sombra`, 'Sombra de bermellón', { fill: V.bermellon }, c(fs.map((f) => corre(f, SOMBRA[0] * k, SOMBRA[1] * k))));
      l.echa(name, mate ? 'Oro mate' : 'Oro', { fill: mate ? V.mate : V.oro }, c(fs)); return s; },
    /** Raya sacada del oro con punta: vuelve a verse el fondo. */
    raya: (name: string, w: number, ...ls: (readonly Pt[])[]) => { l.echa(name, 'Rayas', { color: fondo, w }, a(ls)); return s; },
    /** Esmalte plano, cercado por su filete de oro. */
    esmalte: (name: string, color: string, fs: readonly (readonly Pt[])[], filete = 0.42, oro: string = V.oro) => {
      l.echa(name, 'Esmalte', { fill: color }, c(fs)); if (filete) l.echa(`${name}, filete`, 'Filete de oro', { color: oro, w: filete }, c(fs)); return s; },
    /** Esmalte sin filete: una mancha dentro de otro esmalte ya cercado. */
    mancha: (name: string, color: string, ...fs: (readonly Pt[])[]) => { l.echa(name, 'Esmalte', { fill: color }, c(fs)); return s; },
    /** Filete de oro (o del color que se diga) por una línea abierta. */
    filete: (name: string, w: number, ls: readonly (readonly Pt[])[], color: string = V.oro) => { l.echa(name, 'Filete de oro', { color, w }, a(ls)); return s; },
    /** Perlas de oro: puntos de diámetro `w`. */
    perlas: (name: string, w: number, ps: readonly Pt[], color: string = V.oro) => { l.echa(name, 'Perlas', { color, w }, ps.map((p) => punto(p, w))); return s; },
    /** Reserva: el dorador deja sin oro un filo alrededor de lo que va delante, para que se separe de lo de atrás. */
    reserva: (name: string, w: number, fs: readonly (readonly Pt[])[]) => { l.echa(name, 'Reserva', { color: fondo, w }, c(fs)); return s; },
    /** Ojo: aro de oro y niña de esmalte negro. */
    ojo: (name: string, x: number, y: number, r: number) => { l.echa(name, 'Oro', { fill: V.oro }, c([ovalo(x, y, r, r, 18)])); l.echa(`${name}, niña`, 'Esmalte', { fill: V.negro }, c([ovalo(x, y, r * 0.62, r * 0.62, 14)])); return s; },
    capas: (): Layer[] => l.capas(),
  };
  return s;
};

// ---- capas sueltas (las de la unión no se juntan con nada)
const U = 20;
const capa = (name: string, e: Estilo, fs: readonly (readonly Pt[])[], cierra = true, extra: Partial<ShapeLayer> = {}): Layer =>
  drawing(fs.map((f) => (f.length === 1 ? punto(f[0], 'w' in e ? e.w : 0.5).d : curva(f, cierra)?.d ?? '')).join(''), [56 * U, 56 * U], { name, w: 56, h: 56, ...('fill' in e ? { fill: e.fill } : { filled: false, stroke: e.w, strokeColor: e.color }), ...extra });

// ---- letra romana de rótulo: astas gruesas, perfiles finos, remates. Alto 1, de y = 0 (arriba) a 1.
const P = (...p: Pt[]): Pt[] => p, E = (x: number, y: number, rx: number, ry: number): Pt[] => arco(x, y, rx, ry, -90, 90, 14);
type Letra = { w: number; llenos: Pt[][]; huecos?: Pt[][] };
const LETRA: Record<string, Letra> = {
  I: { w: 0.44, llenos: [P([0, 0], [0.44, 0], [0.44, 0.05], [0.32, 0.07], [0.32, 0.93], [0.44, 0.95], [0.44, 1], [0, 1], [0, 0.95], [0.12, 0.93], [0.12, 0.07], [0, 0.05])] },
  D: { w: 0.86, llenos: [P([0, 0], [0.44, 0], ...E(0.44, 0.5, 0.41, 0.5).slice(1, -1), [0.44, 1], [0, 1], [0, 0.95], [0.1, 0.93], [0.1, 0.07], [0, 0.05])],
    huecos: [P([0.3, 0.07], [0.44, 0.07], ...E(0.44, 0.5, 0.2, 0.43).slice(1, -1), [0.44, 0.93], [0.3, 0.93])] },
  R: { w: 0.88, llenos: [P([0, 0], [0.3, 0], [0.3, 0.93], [0.4, 0.95], [0.4, 1], [0, 1], [0, 0.95], [0.1, 0.93], [0.1, 0.07], [0, 0.05]),
    P([0.29, 0], [0.42, 0], ...E(0.42, 0.265, 0.33, 0.265).slice(1, -1), [0.42, 0.53], [0.29, 0.53]), P([0.38, 0.5], [0.57, 0.5], [0.77, 0.94], [0.88, 0.95], [0.88, 1], [0.56, 1], [0.56, 0.95], [0.61, 0.94])],
    huecos: [P([0.3, 0.07], [0.42, 0.07], ...E(0.42, 0.265, 0.15, 0.195).slice(1, -1), [0.42, 0.46], [0.3, 0.46])] },
  A: { w: 0.96, llenos: [P([0.39, 0], [0.54, 0], [0.86, 0.955], [0.63, 0.955]), P([0.39, 0], [0.47, 0.02], [0.135, 0.955], [0.065, 0.955]), P([0, 0.95], [0.25, 0.95], [0.25, 1], [0, 1]),
    P([0.56, 0.95], [0.96, 0.95], [0.96, 1], [0.56, 1]), P([0.24, 0.6], [0.7, 0.6], [0.72, 0.67], [0.22, 0.67])] },
  M: { w: 1.14, llenos: [P([0.1, 0.02], [0.17, 0.02], [0.17, 0.97], [0.1, 0.97]), P([0, 0.95], [0.27, 0.95], [0.27, 1], [0, 1]), P([0, 0], [0.14, 0], [0.14, 0.05], [0, 0.05]),
    P([0.1, 0], [0.3, 0], [0.6, 0.9], [0.56, 1], [0.5, 1]), P([0.5, 1], [0.56, 1], [0.95, 0.03], [0.93, 0], [0.89, 0]),
    P([0.86, 0], [1.14, 0], [1.14, 0.05], [1.1, 0.07], [1.1, 0.93], [1.14, 0.95], [1.14, 1], [0.8, 1], [0.8, 0.95], [0.9, 0.93], [0.9, 0.07], [0.86, 0.05])] },
};
/** El texto, centrado en `cx`, con la línea de arriba en `y`. Lo hueco gira al revés y queda calado. */
export const letras = (t: string, cx: number, y: number, h: number, aire: number): Pt[][] => {
  const ancho = [...t].reduce((s, ch) => s + LETRA[ch].w * h + aire, -aire); let x = cx - ancho / 2; const out: Pt[][] = [];
  for (const ch of t) { const g = LETRA[ch], en = (f: Pt[]) => f.map(([u, v]): Pt => [x + u * h, y + v * h]); out.push(...g.llenos.map((f) => sentido(en(f))), ...(g.huecos ?? []).map((f) => sentido(en(f), -1))); x += g.w * h + aire; }
  return out;
};

// ---- lo que encaja con la pieza vecina
/** Cartela de rótulo: óvalo de oro, campo de esmalte negro y una flor de cuatro pétalos con botón de bermellón. */
const cartela = (cs: readonly (readonly [x: number, y: number, rx: number, ry: number])[]): Layer[] => {
  const petalo = P([0, 0], [0.3, -0.2], [0.72, -0.12], [0.86, 0], [0.72, 0.12], [0.3, 0.2]), hojita = P([0.3, 0], [0.5, -0.1], [0.66, 0], [0.5, 0.1]);
  const flor = (m: Pt[], gs: number[]) => cs.flatMap(([x, y, rx, ry]) => gs.map((g) => pon(m, x, y, g, Math.min(rx, ry) * 0.92)));
  return [
    capa('Cartela de unión, sombra', { fill: V.bermellon }, cs.map(([x, y, rx, ry]) => ovalo(x + SOMBRA[0], y + SOMBRA[1], rx, ry, 40))),
    capa('Cartela de unión', { fill: V.oro }, cs.map(([x, y, rx, ry]) => ovalo(x, y, rx, ry, 40))),
    capa('Cartela de unión, campo', { fill: V.negro }, cs.map(([x, y, rx, ry]) => ovalo(x, y, rx - 0.75, ry - 0.75, 40))),
    capa('Cartela de unión, filete', { color: V.mate, w: 0.25 }, cs.map(([x, y, rx, ry]) => [...ovalo(x, y, rx - 1.3, ry - 1.3, 40), ovalo(x, y, rx - 1.3, ry - 1.3, 40)[0]]), false),
    capa('Cartela de unión, flor', { fill: V.oro }, [...flor(petalo, [0, 90, 180, 270]), ...flor(hojita, [45, 135, 225, 315])]),
    capa('Cartela de unión, botón', { fill: V.bermellon }, cs.map(([x, y, rx, ry]) => ovalo(x, y, Math.min(rx, ry) * 0.2, Math.min(rx, ry) * 0.2, 14))),
  ];
};
/** Contario: óvalo y rombo, cada 5 mm. El corte pasa por la mitad de un rombo. */
const contario = (y: number): { ovalos: Pt[][]; rombos: Pt[][] } => ({
  ovalos: [-20, -10, 0, 10, 20].map((x) => ovalo(x, y, 1.35, 2.35, 24)),
  rombos: [-25, -15, -5, 5, 15, 25].map((x) => P([x - 1.15, y], [x, y - 1.85], [x + 1.15, y], [x, y + 1.85])),
});
const NOMBRE_Y = 15.5, NOMBRE_H = 4.8;
/** Lo que se repite igual en las piezas de Madrid para que encajen en cuadrícula, en cualquier orden: media cartela en cada costado y otra
 *  arriba y abajo, y el zócalo de vidrio negro con su filete, sus perlas (cada 2,5 mm) y MADRID en letra de rótulo. */
export const union = (): Layer[] => {
  const lados = [-25, 25], nombre = letras('MADRID', 0, NOMBRE_Y, NOMBRE_H, 0.95), franja = contario(18);
  return [
    capa('Zócalo', { fill: V.negro }, [[[-29, 12.4], [29, 12.4], [29, 29], [-29, 29]]]),
    capa('Zócalo, filete', { color: V.oro, w: 0.55 }, [[[-29, 12.95], [29, 12.95]]], false),
    capa('Zócalo, perlas', { color: V.oro, w: 0.62 }, Array.from({ length: 24 }, (_, i): Pt[] => [[-28.75 + i * 2.5, 14.15]])),
    ...cartela([...lados.map((x) => [x, -2, 4.3, 5.7] as const), ...lados.map((y) => [0, y, 5.6, 3.3] as const)]),
    capa(`${NOMBRE}, sombra`, { fill: V.bermellon }, nombre.map((f) => corre(f, SOMBRA[0], SOMBRA[1]))), capa(NOMBRE, { fill: V.oro }, nombre),
    ...[capa(`${FRANJA}, sombra`, { fill: V.bermellon }, [...franja.ovalos, ...franja.rombos].map((f) => corre(f, SOMBRA[0], SOMBRA[1]))), capa(FRANJA, { fill: V.oro }, [...franja.ovalos, ...franja.rombos]),
      capa(`${FRANJA}, rayas`, { color: V.negro, w: 0.3 }, [-20, -10, 0, 10, 20].map((x): Pt[] => [[x, 16.9], [x, 19.1]]), false)].map((l) => ({ ...l, hidden: true })),
  ];
};
/** La foto con marco: filete de oro, una cinta de esmalte bermellón con perlas de oro, y otro filete afuera. */
export const conFoto = (p: Pieza): Made => {
  const perlas = alrededor(p, 1.95).filter(({ x, y }) => !(Math.abs(Math.abs(x) - 25) < 5.4 && Math.abs(y + 2) < 7.2) && !(Math.abs(x) < 7.4 && Math.abs(Math.abs(y) - 25) < 4.6));
  return { bg: bg({ a: V.negro }), layers: [
    capa('Marco, esmalte', { color: V.granate, w: 2.2 }, contornoFoto(p, 1.95), false),
    capa('Marco, filete de afuera', { color: V.oro, w: 0.42 }, contornoFoto(p, 3.4), false),
    capa('Marco, perlas', { color: V.oro, w: 0.85 }, perlas.map(({ x, y }): Pt[] => [[x, y]])),
    capa('Marco, filete', { color: V.oro, w: 0.6 }, contornoFoto(p, 0.55), false),
    ...union(), foto(p), ...frase(p, V.oro, V.negro)] };
};
/** Solo el título: MA y DRID en letra de rótulo grande, con su sombra, y un filete con perlas debajo. */
export const titulo = (): Made => {
  const ma = letras('MA', 0, -18.6, 11.8, 1.6), drid = letras('DRID', 0, -4.6, 10.4, 1.35), k = 1.9, todas = [...ma, ...drid];
  const raya = [[-15.6, 8.6], [15.6, 8.6]] as Pt[];
  return { bg: bg({ a: V.negro }), layers: [
    capa(`${TITULO}, sombra`, { fill: V.bermellon }, todas.map((f) => corre(f, SOMBRA[0] * k, SOMBRA[1] * k))), capa(TITULO, { fill: V.oro }, todas),
    capa('Filete', { color: V.oro, w: 0.5 }, [raya], false), capa('Perlas', { color: V.oro, w: 0.9 }, [-17.4, 17.4].map((x): Pt[] => [[x, 8.6]])),
    ...conTitulo(union())] };
};
