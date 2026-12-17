// París: el vitral rayonnant de la Sainte-Chapelle (1242–1248), en la Île de la Cité. Se elige porque la isla es «l'âme historique» de la ciudad y
// el recorrido obligado del turista sigue la Seine entre Notre-Dame, el Palais y la Sainte-Chapelle (É. Fagnoni y C. Aymard, «Entre inertie et
// dynamisme touristique : le cas parisien», Téoros 21-1, 2002, pp. 4–11), y porque es un arte nacido en París. Lo leído:
//   · M. Hunault, F. Bauchau, K. Boulanger, M. Hérold, G. Calas y otros, «The rose of the Sainte-Chapelle in Paris: sophisticated stained
//     glasses for late medieval painters», Comptes Rendus Géoscience 354, 2022, pp. 101–120: la nave, de 1242–1248, tiene seis colores bien
//     definidos; el azul es de cobalto, el rojo de cobre (en capa fina sobre vidrio claro), el verde de cobre, el morado de manganeso; el amarillo
//     de la rosa (fines del XV) es «jaune d'argent» pintado encima, no vidrio de color; el vidrio va de 2 a 4 mm.
//   · Victoria and Albert Museum, panel 1221-1864 (h. 1243–1248), de la bahía G de la Sainte-Chapelle: el fondo va «diapered» con las armas de
//     san Luis y de su madre, Blanca de Castilla: flores de lis y castillos dentro de un enrejado.
//   · El escudo de la ciudad (Wikipedia, «Blason de Paris», que cita a M. Declerck, Les armoiries de Paris, 2007): de gules, la nave de plata sobre
//     las ondas y el jefe de azur sembrado de lises de oro. La nave ya está en el sello de los Marchands de l'eau en 1210; la divisa «Fluctuat nec
//     mergitur» aparece en el decreto de 1901. No pude abrir el dossier del Centre des monuments nationaux ni los artículos de Persée (Spencer 1932,
//     Grodecki): lo que dicen de bordes y ateliers no se afirma aquí.
// Las reglas que salen de ahí:
//   · la LÍNEA es el plomo: negra, gruesa y pareja (PLOMO), rodea cada pedazo de vidrio. Un pedazo es de un solo color; lo grande se corta en
//     varios. La barra de hierro (barlotière) es más gruesa y recta;
//   · los COLORES son los vidrios de la nave: azul cobalto, rojo, verde, morado, amarillo, el blanco verdoso y un blanco gris; y la grisalla, pintura parda
//     que dibuja encima del vidrio, fina, para pelo, plumas y caras;
//   · el FONDO es el enrejado: azul o rojo, cruzado por plomos finos en rombo, con un nudo del otro color en cada cruce; azul y rojo se turnan;
//   · el OJO es un vidrio blanco redondo con su plomo, y la pupila es un punto de grisalla.
// La unión: medio cuadrilóbulo azul con su lis, a los costados; medio rombo rojo arriba y abajo; el zócalo es el borde de la ventana, morado,
// con su barra, sus perlas y el nombre; y la franja sin nombre lleva la nave del escudo, una cada 10 mm.
import type { Layer } from '../../../botones/model';
import { bg, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { disco, pila } from './_mate';
import { alrededor, contornoFoto, foto, frase, type Pieza } from './_marco';

export const V = { plomo: '#17161b', gris: '#a9b5bd', azul: '#1d3f94', rojo: '#b5212f', verde: '#2f7d47', morado: '#5b2d6e', amarillo: '#eeb535', ambar: '#d47a22', blanco: '#e9ecdb', grisalla: '#3b2a1f' } as const;
/** El plomo de todo pedazo; el fino, para lo chico; la grisalla. */
export const PLOMO = 0.78, FINO = 0.5, GRIS = 0.32;

/** Trazo que engorda al medio (`panza`) o se afina: de `w0` en el arranque a `w1` en la punta. */
export const tallo = (nodos: readonly Nodo[], w0: number, w1 = w0, panza = 0, fino = 6): Pt[] => {
  const c = contorno(nodos, true, fino), L = [0];
  for (let i = 1; i < c.length; i++) L.push(L[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]));
  const tot = L[L.length - 1] || 1, iz: Pt[] = [], de: Pt[] = [];
  c.forEach((p, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, t = L[i] / tot, w = (w0 + (w1 - w0) * t + panza * Math.sin(Math.PI * t)) / 2;
    iz.push([p[0] + nx * w, p[1] + ny * w]); de.push([p[0] - nx * w, p[1] - ny * w]); });
  return [...iz, ...de.reverse()];
};
export const espejo = (f: readonly Pt[], eje = 0): Pt[] => f.map(([x, y]): Pt => [2 * eje - x, y]);
export const pieza = (...n: Nodo[]): Pt[] => contorno(n, false, 5);
export const linea = (...n: Nodo[]): Pt[] => contorno(n, true, 5);
/** Rombo de ancho `w` y alto `h`. */
export const rombo = (x: number, y: number, w: number, h: number): Pt[] => [[x - w / 2, y], [x, y - h / 2], [x + w / 2, y], [x, y + h / 2]];

/** La flor de lis, de alto 1 y centrada; `k` la agranda. */
const LIS: Nodo[] = [[0, -0.5, 1], [0.12, -0.36], [0.15, -0.19], [0.1, -0.05, 1], [0.2, -0.14], [0.35, -0.29], [0.47, -0.24], [0.45, -0.09], [0.33, 0.02], [0.25, 0.03, 1], [0.25, 0.12, 1], [0.11, 0.12, 1], [0.15, 0.26], [0.23, 0.4, 1], [0, 0.32, 1]];
export const lis = (x: number, y: number, k: number): Pt[] => { const d = LIS.map(([a, b, e]): Nodo => (e ? [x + a * k, y + b * k, 1] : [x + a * k, y + b * k])), m = [...LIS].reverse().slice(1, -1).map(([a, b, e]): Nodo => (e ? [x - a * k, y + b * k, 1] : [x - a * k, y + b * k])); return contorno([...d, ...m], false, 4); };
/** La nave del escudo: casco, mástil y vela. */
export const nave = (x: number, y: number, k = 1) => ({
  casco: pieza([x - 3 * k, y + 0.2 * k, 1], [x + 3 * k, y + 0.2 * k, 1], [x + 2 * k, y + 1.7 * k], [x - 2 * k, y + 1.7 * k]),
  vela: pieza([x - 0.2 * k, y - 3.2 * k, 1], [x + 1.6 * k, y - 2.2 * k], [x + 2 * k, y - 0.8 * k, 1], [x - 0.2 * k, y - 0.8 * k, 1]),
  mastil: [[x - 0.6 * k, y - 3.4 * k], [x - 0.6 * k, y + 0.2 * k]] as Pt[],
});

/** El pintor: pedazos de vidrio con su plomo, grisalla encima y plomos sueltos. */
export const obra = () => {
  const l = pila(), o = {
    vidrio: (name: string, color: string, ...fs: (readonly Pt[])[]) => { l.pon(name, { fill: color, linea: V.plomo, w: PLOMO }, ...fs); return o; },
    chico: (name: string, color: string, ...fs: (readonly Pt[])[]) => { l.pon(name, { fill: color, linea: V.plomo, w: FINO }, ...fs); return o; },
    /** Plomo suelto: el corte entre dos pedazos del mismo color. */
    plomo: (name: string, w: number, ...fs: (readonly Pt[])[]) => { l.pon(name, { linea: V.plomo, w }, ...fs); return o; },
    /** Pintura de grisalla, línea abierta. */
    grisalla: (name: string, w: number, ...fs: (readonly Pt[])[]) => { l.pon(name, { linea: V.grisalla, w }, ...fs); return o; },
    liso: (name: string, color: string, ...fs: (readonly Pt[])[]) => { l.pon(name, { fill: color }, ...fs); return o; },
    /** Ojo: un vidrio blanco redondo, con su plomo, y la pupila en punto de grisalla. */
    ojo: (name: string, x: number, y: number, r: number) => { o.chico(name, V.blanco, disco(x, y, r, 18)); return o.liso(`${name}, pupila`, V.grisalla, disco(x, y, r * 0.5, 14)); },
    /** El enrejado del fondo: plomos finos en rombo, cada `paso` mm, con un nudo de `nudo` en cada cruce. El pie va en cantonera, un vidrio liso. */
    enrejado: (nudo: string, paso = 6.25) => {
      const tramos: Pt[][] = [], nudos: Pt[][] = [], borde = 28.5;
      // cada plomo es una recta de lado a lado: se corta en el borde del sangrado
      for (const s of [1, -1]) for (let k = -10; k <= 10; k++) { const c = k * paso; const x0 = Math.max(-borde, s > 0 ? -borde - c : c - borde), x1 = Math.min(borde, s > 0 ? borde - c : c + borde); if (x1 - x0 > 0.5) tramos.push([[x0, s * x0 + c], [x1, s * x1 + c]]); }
      for (let i = -12; i <= 12; i++) for (let j = -12; j <= 12; j++) { const x = ((i + j) * paso) / 2, y = ((j - i) * paso) / 2; if (Math.abs(x) < 29 && Math.abs(y) < 29) nudos.push(rombo(x, y, 1.5, 1.5)); }
      o.plomo('Enrejado', 0.26, ...tramos); l.pon('Enrejado, nudos', { fill: nudo, linea: V.plomo, w: 0.3 }, ...nudos); return o;
    },
    capas: (): Layer[] => l.capas(),
  };
  return o;
};

// ---- letras lombardas: trazos que engordan al medio, con su remate; caja de alto 1
const P = (...p: Nodo[]) => p;
const PATA: Nodo[] = [[0.12, 1], [0.12, 0.5], [0.12, 0]];
const L: Record<string, { w: number; t: Nodo[][]; r?: Pt[] }> = {
  P: { w: 0.7, t: [PATA, P([0.12, 0.02], [0.46, 0.02], [0.66, 0.2], [0.58, 0.42], [0.3, 0.5], [0.14, 0.48])], r: [[0.02, 0], [0.22, 0], [0.02, 1], [0.22, 1]] },
  A: { w: 0.86, t: [P([0.06, 1], [0.12, 0.55], [0.3, 0.14], [0.5, 0.02]), P([0.43, 0.02], [0.66, 0.3], [0.76, 1]), P([0.2, 0.62], [0.72, 0.62])], r: [[0.66, 1], [0.86, 1], [-0.04, 1], [0.16, 1]] },
  R: { w: 0.8, t: [PATA, P([0.12, 0.02], [0.46, 0.02], [0.64, 0.18], [0.56, 0.4], [0.3, 0.48], [0.14, 0.47]), P([0.34, 0.48], [0.56, 0.62], [0.66, 0.92], [0.82, 1])], r: [[0.02, 0], [0.22, 0], [0.02, 1], [0.22, 1]] },
  I: { w: 0.26, t: [P([0.13, 0], [0.13, 0.5], [0.13, 1])], r: [[0.03, 0], [0.23, 0], [0.03, 1], [0.23, 1]] },
  S: { w: 0.7, t: [P([0.64, 0.12], [0.42, 0.01], [0.14, 0.1], [0.12, 0.32], [0.36, 0.48], [0.58, 0.6], [0.62, 0.86], [0.38, 1], [0.06, 0.9])], },
};
/** Las letras de `s`, centradas en `cx` con el medio en `y`, de alto `h`. `mas` las engorda parejo (para el plomo de abajo). */
export const letras = (s: string, cx: number, y: number, h: number, aire: number, g = 0.2, mas = 0): Pt[][] => {
  const ancho = [...s].reduce((a, c) => a + L[c].w * h + aire, -aire), out: Pt[][] = []; let x = cx - ancho / 2;
  for (const c of s) { const q = L[c], en = ([a, b]: Pt): Nodo => [x + a * h, y + (b - 0.5) * h];
    for (const t of q.t) out.push(tallo(t.map((p) => en([p[0], p[1]])), g * h * 0.62 + mas, g * h * 0.62 + mas, g * h * 0.38));
    // remates: cuñas cortas en los extremos
    for (let i = 0; q.r && i < q.r.length; i += 2) out.push(tallo([en(q.r[i]), en(q.r[i + 1])], g * h * 0.36 + mas, g * h * 0.36 + mas));
    x += q.w * h + aire; }
  return out;
};

/** Cuadrilóbulo: cuatro lóbulos redondos. */
const cuadrilobulo = (x: number, y: number, rx: number, ry: number): Pt[] => Array.from({ length: 72 }, (_, i): Pt => { const t = (i / 72) * Math.PI * 2, q = 0.68 + 0.32 * Math.sqrt(Math.abs(Math.cos(2 * t))); return [x + Math.cos(t) * rx * q, y + Math.sin(t) * ry * q]; });

/** Lo que se repite igual en las piezas de París para que encajen en cuadrícula. */
export const union = (): Layer[] => {
  const l = pila(), lados = [-25, 25], Y = 2.2;
  l.pon('Cuadrilóbulo de unión', { fill: V.azul, linea: V.plomo, w: PLOMO }, ...lados.map((x) => cuadrilobulo(x, Y, 5, 6.2)));
  l.pon('Cuadrilóbulo de unión, filete', { linea: V.blanco, w: 0.45 }, ...lados.map((x) => { const c = cuadrilobulo(x, Y, 3.9, 5); return [...c, c[0]]; }));
  l.pon('Lis de unión', { fill: V.amarillo, linea: V.plomo, w: FINO }, ...lados.map((x) => lis(x, Y, 6.2)));
  l.pon('Rombo de unión', { fill: V.rojo, linea: V.plomo, w: PLOMO }, ...lados.map((y) => rombo(0, y, 11, 5.6)));
  l.pon('Rombo de unión, centro', { fill: V.amarillo, linea: V.plomo, w: FINO }, ...lados.map((y) => rombo(0, y, 4.2, 2.1)));
  // el borde de la ventana: aparte, para que no se funda con lo de arriba
  const z = pila();
  z.pon('Zócalo', { fill: V.morado }, [[-29, 12.4], [29, 12.4], [29, 29], [-29, 29]]);
  z.pon('Zócalo, filete', { linea: V.blanco, w: 0.45 }, [[-29, 13.55], [29, 13.55]]);
  z.pon('Zócalo, barra', { linea: V.plomo, w: 1.1 }, [[-29, 12.5], [29, 12.5]]);
  z.pon('Zócalo, perlas', { fill: V.blanco }, ...Array.from({ length: 25 }, (_, i) => disco(-30 + i * 2.5, 14.85, 0.5, 10)));
  z.pon(`${NOMBRE}, plomo`, { fill: V.plomo }, ...letras('PARIS', 0, 19.3, 4.5, 1.25, 0.2, 0.75));
  z.pon(NOMBRE, { fill: V.amarillo }, ...letras('PARIS', 0, 19.3, 4.5, 1.25, 0.2));
  // en su lugar, la nave del escudo, una cada 10 mm: el corte pasa entre dos
  const b = pila(), xs = [-30, -20, -10, 0, 10, 20, 30], ns = xs.map((x) => nave(x, 19.4, 1));
  b.pon(`${FRANJA}, mástiles`, { linea: V.plomo, w: 0.55 }, ...ns.map((n) => n.mastil));
  b.pon(`${FRANJA}, cascos`, { fill: V.blanco, linea: V.plomo, w: FINO }, ...ns.map((n) => n.casco));
  b.pon(`${FRANJA}, velas`, { fill: V.amarillo, linea: V.plomo, w: FINO }, ...ns.map((n) => n.vela));
  b.pon(`${FRANJA}, ondas`, { linea: V.blanco, w: 0.4 }, Array.from({ length: 241 }, (_, i): Pt => { const x = -30 + i * 0.25; return [x, 22.3 + 0.35 * Math.sin((x * Math.PI) / 1.25)]; }));
  return [...l.capas(), ...z.capas(), ...b.capas().map((x) => ({ ...x, hidden: true }))];
};

/** La foto con marco: el borde de una ventana, un filete blanco y una fila de perlas entre dos plomos, con un rombo amarillo en cada esquina. */
export const conFoto = (p: Pieza): Made => {
  const m = pila(), f = pila(), sitios = alrededor(p, 2.7);
  m.pon('Marco, filete', { linea: V.blanco, w: 0.45 }, ...contornoFoto(p, 1.25));
  m.pon('Marco, perlas', { fill: V.blanco }, ...sitios.filter((s) => !s.esquina).map(({ x, y }) => disco(x, y, 0.52, 10)));
  m.pon('Marco, rombos', { fill: V.amarillo, linea: V.plomo, w: FINO }, ...sitios.filter((s) => s.esquina).map(({ x, y }) => rombo(x, y, 2.6, 2.6)));
  m.pon('Marco, plomo', { linea: V.plomo, w: 0.9 }, ...contornoFoto(p, 4.3));
  f.pon('Marco, filo', { linea: V.plomo, w: PLOMO }, ...contornoFoto(p, 0.35));
  return { bg: bg({ a: V.rojo }), layers: [...m.capas(), ...union(), ...f.capas(), foto(p), ...frase(p, V.blanco, V.rojo)] };
};

/** Solo el título: PA-RIS en letras lombardas de vidrio amarillo, con su plomo, sobre el enrejado azul. */
export const titulo = (): Made => {
  const o = obra(), r = (mas: number) => [...letras('PA', 0, -11.2, 12.4, 2.2, 0.2, mas), ...letras('RIS', 0, 4.2, 12.4, 2.6, 0.2, mas)];
  o.enrejado(V.rojo);
  o.liso(`${TITULO}, plomo`, V.plomo, ...r(1.5)); o.liso(TITULO, V.amarillo, ...r(0));
  return { bg: bg({ a: V.azul }), layers: [...o.capas(), ...conTitulo(union())] };
};
