// Los santos del Corpus del Cusco, pintados como la Escuela Cusqueña pintó su propia procesión (la serie del Corpus de Santa Ana,
// hacia 1675): cada imagen de frente, quieta, con la silueta de triángulo que le dan el manto y la ropa de vestir; el color plano,
// de pigmento entero (cochinilla, añil, bermellón, verde, blanco de plomo), sin modelar; el oro no da volumen: se aplica encima, en
// un brocateado de florecitas que no sigue los pliegues. El rostro es chico y sereno: ojo almendrado, ceja alta, chapas rosadas.
// Cada imagen va en su anda de plata repujada, con sus espejos, y abajo una cartela de marco dorado con su nombre, como las que
// rotulan los lienzos. Notas y fuentes en docs/v2/santos-y-danzas.md.
//
// Reglas del dibujo
//   · el cuerpo no se arma con óvalos y rectángulos: túnica, manto y capa son contornos curvos que caen; el manto se abre adelante;
//   · lo que distingue a cada imagen está en las manos, en la cabeza y a los pies, y se dibuja grande: a 150 px se lee la silueta;
//   · el oro va en filos (galones) y en brocado de puntos; la plata del anda en volutas y espejos;
//   · nada de rayos: la aureola es un disco de plata con su filo, la corona es de orfebrería, la luna es de plata.
//
// Para que encajen en fila: en x = ±25, a la misma altura, media rosa de plata repujada que se completa con la pieza de al lado;
// la cartela dorada de abajo es una sola moldura que sigue de pieza en pieza (ovas cada 2,5 mm), y el nombre va siempre ahí,
// del mismo tamaño. Es texto de verdad: se cambia en el editor.
import type { Layer } from '../../../botones/model';
import { bg, text, type Made, type Template } from '../../../botones/templates/kit';
import { contorno, hoja, n, poly, type Nodo, type Pt } from '../lugares/_dibujo';
import { curva, gota, lienzo, pincelada, type Lienzo } from '../lugares/_retablo';
import { pie, type Pie } from '../lugares/_pie';
import { alrededor, foto } from '../lugares/_marco';

export { curva, gota, hoja, n, pincelada, poly, contorno, type Lienzo, type Nodo, type Pt };

/** Un punto o un óvalo, en un trazo corto: un solo arco que da la vuelta casi entera desde el borde izquierdo. En estas piezas
 *  van cientos de perlas, cuentas y lentejuelas, y así cada una pesa la mitad. */
export const punto = (x: number, y: number, r: number, ry = r) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(ry)} 0 1 1 0 0.01Z`;

/** Pigmentos de la pintura cusqueña y los metales de las andas. */
export const P = {
  oro: '#d7a43c', oroOscuro: '#8f6118', oroClaro: '#f3d27a',
  plata: '#c9ced6', plataOscura: '#6f7884', plataClara: '#f1f3f5', espejo: '#8fb3cc',
  carne: '#eebf9f', carneSombra: '#cf9474', chapa: '#de7a6c', rasgo: '#2b1a13', boca: '#b2343a',
  carmin: '#a3182f', carminOscuro: '#6f0f20', bermellon: '#d24a2c', rosa: '#e98da0',
  azul: '#24468a', azulOscuro: '#16285a', celeste: '#7fa7d6',
  verde: '#2e6b47', verdeOscuro: '#1b4430', blanco: '#f6eddb', blancoSombra: '#d9ccb4',
  pardo: '#6a3c22', pardoOscuro: '#41220f', negro: '#211915', morado: '#5d2a63', ocre: '#c08431',
  pelo: '#3a2316', cana: '#e4ddcf', canaSombra: '#b9ad9a',
} as const;

/** Los cuatro fondos de damasco, que se turnan en la fila: [fondo, dibujo del damasco]. */
export const FONDOS = [
  ['#6c1424', '#7e1d2e'], // cochinilla
  ['#182a55', '#213562'], // añil
  ['#1d4231', '#264e3b'], // verde
  ['#4a2615', '#57301d'], // tierra
] as const;

const SERIF = 'Instrument Serif';
/** Dónde va el nombre: la misma altura y el mismo tamaño en todas. */
export const NOMBRE_Y = 18.9;

/** ¿El punto cae dentro del polígono? */
export const dentro = (pol: readonly Pt[], x: number, y: number) => {
  let d = false;
  for (let i = 0, j = pol.length - 1; i < pol.length; j = i++) { const [a, b] = pol[i], [u, v] = pol[j]; if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) d = !d; }
  return d;
};
/** Cuán lejos del borde: para que el brocado no toque el filo. */
const lejos = (pol: readonly Pt[], x: number, y: number, m: number) => dentro(pol, x, y) && [0, 1, 2, 3, 4, 5].every((k) => dentro(pol, x + Math.cos(k * 1.047) * m, y + Math.sin(k * 1.047) * m));

export type Motivo = 'flor' | 'punto' | 'estrella' | 'rama';
/** Brocateado: florecitas de oro en tresbolillo sobre la tela, que no siguen los pliegues. */
export const brocado = (l: Lienzo, nombre: string, color: string, pol: readonly Pt[], paso = 1.7, motivo: Motivo = 'flor', k = 1) => {
  const b = pol.reduce((a, [x, y]) => [Math.min(a[0], x), Math.min(a[1], y), Math.max(a[2], x), Math.max(a[3], y)], [99, 99, -99, -99]);
  const d: string[] = [];
  for (let j = 0, y = b[1] + paso * 0.6; y < b[3]; j++, y += paso * 0.866) for (let x = Math.round((b[0] - paso) / paso) * paso + (j % 2 ? paso / 2 : 0); x < b[2]; x += paso) {
    if (!lejos(pol, x, y, 0.55 * k)) continue;
    // motivos en trazo relativo, cortos: cientos de ellos tienen que caber en una capa
    const M = `M${n(x)} ${n(y)}`, q = (v: number) => n(v * k);
    if (motivo === 'punto') d.push(`${M}m0 -${q(0.24)}l${q(0.24)} ${q(0.24)}l-${q(0.24)} ${q(0.24)}l-${q(0.24)} -${q(0.24)}Z`);
    else if (motivo === 'estrella') d.push(`${M}m0 -${q(0.5)}l${q(0.15)} ${q(0.35)}l${q(0.35)} ${q(0.15)}l-${q(0.35)} ${q(0.15)}l-${q(0.15)} ${q(0.35)}l-${q(0.15)} -${q(0.35)}l-${q(0.35)} -${q(0.15)}l${q(0.35)} -${q(0.15)}Z`);
    else if (motivo === 'rama') d.push(`${M}m0 ${q(0.45)}q-${q(0.55)} -${q(0.2)} -${q(0.35)} -${q(0.85)}q${q(0.4)} ${q(0.3)} ${q(0.35)} ${q(0.85)}q${q(0.55)} -${q(0.2)} ${q(0.35)} -${q(0.85)}q-${q(0.4)} ${q(0.3)} -${q(0.35)} ${q(0.85)}Z`);
    else d.push(`${M}m0 -${q(0.5)}q${q(0.32)} ${q(0.18)} ${q(0.5)} ${q(0.5)}q-${q(0.18)} ${q(0.32)} -${q(0.5)} ${q(0.5)}q-${q(0.32)} -${q(0.18)} -${q(0.5)} -${q(0.5)}q${q(0.18)} -${q(0.32)} ${q(0.5)} -${q(0.5)}Z`);
  }
  l.pinta(nombre, color, ...d);
};
/** Una forma hecha polígono para pintarla y saber qué cae dentro. */
export const tela = (...pts: Nodo[]) => contorno(pts);
/** Galón de oro por el filo de una tela abierta. */
export const galon = (l: Lienzo, pts: readonly Nodo[], w = 0.55, color: string = P.oro, nombre = 'Galones de oro') => l.raya(nombre, color, w, curva(pts, true));

/* ---------- el fondo y la unión ---------- */

const ROSA_Y = -2;
/** Lo que se repite igual en todas: la rosa de plata de los costados y la cartela dorada. Va encima del dibujo y debajo del nombre. */
export const union = (): Layer[] => {
  const l = lienzo();
  for (const x of [-25, 25]) {
    // rosa de plata: ocho hojas repujadas con su nervio, un aro de perlas y el botón
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + Math.PI / 8, p = (r: number): Pt => [x + Math.cos(a) * r, ROSA_Y + Math.sin(a) * r]; l.pinta('Rosa de unión', P.plata, hoja(p(1.4), p(5.3), 1.35, 0, 0.5)); l.raya('Rosa de unión, nervios', P.plataOscura, 0.28, `M${p(2.4).map(n).join(' ')}L${p(4.4).map(n).join(' ')}`); }
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; l.pinta('Rosa de unión, sombras', P.plataOscura, hoja([x + Math.cos(a) * 1.6, ROSA_Y + Math.sin(a) * 1.6], [x + Math.cos(a) * 3.4, ROSA_Y + Math.sin(a) * 3.4], 0.55)); }
    l.pinta('Rosa de unión, botón', P.plataClara, punto(x, ROSA_Y, 1.55));
    for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5; l.pinta('Rosa de unión, sombras', P.plataOscura, punto(x + Math.cos(a) * 1.95, ROSA_Y + Math.sin(a) * 1.95, 0.24)); }
    l.pinta('Rosa de unión, centro', P.oro, punto(x, ROSA_Y, 0.75));
  }
  // la cartela: moldura de ovas, campo liso para el nombre y un filete de cuentas
  l.pinta('Zócalo', P.oro, 'M-29 12.4H29V29H-29Z');
  l.pinta('Zócalo, sombras', P.oroOscuro, 'M-29 12.4H29V13H-29Z', 'M-29 15.15H29V15.55H-29Z', 'M-29 22.75H29V23.15H-29Z');
  // las ovas y las cuentas en un solo trazo cada fila: cada una se mueve desde el final de la anterior
  l.pinta('Zócalo, ovas', P.oroClaro, 'M-32.07 14.06' + 'm2.5 -0.01a0.82 0.68 0 1 1 0 0.01'.repeat(24), 'M-25.985 24.21' + 'm1.25 -0.01a0.36 0.36 0 1 1 0 0.01'.repeat(40));
  l.pinta('Zócalo, sombras', P.oroOscuro, 'M-30 13.3' + 'm2.5 0l0.3 0.75l-0.3 0.75l-0.3 -0.75Z'.repeat(24));
  return l.capas();
};

/** El damasco del fondo: un ramo de lirios en el mismo color, apenas más claro, en tresbolillo. Lo que queda tapado por el anda
 *  o por la figura (si se da su silueta) no se dibuja. */
const damasco = (l: Lienzo, color: string, anda: Anda = {}, silueta?: readonly Pt[]) => {
  const tapa = (x: number, y: number) => (Math.abs(x) < (anda.ancho ?? 9.6) + 0.4 && y > (anda.y ?? 5.6) - 0.2) || (!!silueta && [[0, -1.6], [-1.4, 0], [1.4, 0], [0, 1.6]].every(([u, v]) => dentro(silueta, x + u, y + v)));
  // un ramito de tres hojas en un solo trazo relativo: hoja del medio y las dos de los lados, que nacen del mismo tallo
  // todos en un trazo: cada ramito se mueve desde el pie del anterior
  const ramo = 'q-0.9 -1.6 0 -3.2q0.9 1.6 0 3.2q-0.3 -1.5 -1.4 -2q0 1.4 1.4 2q0.3 -1.5 1.4 -2q0 1.4 -1.4 2Z';
  let d = '', px = 0, py = 0;
  for (let j = 0; j < 7; j++) for (let i = -4; i <= 4; i++) {
    const x = i * 6.25 + (j % 2 ? 3.125 : 0), y = -25 + j * 6.2;
    if (tapa(x, y)) continue;
    d += (d ? `m${n(x - px)} ${n(y - py)}` : `M${n(x)} ${n(y + 1.6)}`) + ramo; px = x; py = y;
  }
  l.pinta('Damasco', color, d);
};

/* ---------- el anda ---------- */

export interface Anda {
  /** Alto donde se apoya la imagen. */
  y?: number;
  /** Medio ancho de la tabla de arriba. */
  ancho?: number;
  /** Cirios en las esquinas. */
  cirios?: boolean;
  /** El anda de San Cristóbal: forrada de tul celeste que hace de río, con peces de hilo de oro. */
  rio?: boolean;
}
/** Anda de plata repujada en dos cuerpos, con espejos ovalados entre volutas, y sus floreros o cirios a los lados. */
export const anda = (l: Lienzo, { y = 5.6, ancho = 9.6, cirios = false, rio = false }: Anda = {}) => {
  // Plata repujada: el fondo en plata media, lo que el platero levantó a golpes en plata clara con su sombra abajo, y los espejos
  // en marcos de cuentas. Arriba, un cuerpo con su cornisa; abajo, otro más ancho que se pierde detrás de la cartela.
  const a = ancho, b = a + 4.4, y1 = y + 3, y2 = 13.4;
  // los dos cuerpos, con cornisa volada y basa
  l.pinta('Anda', P.plata, curva([[-a - 0.7, y - 0.25, 1], [a + 0.7, y - 0.25, 1], [a + 0.7, y + 0.55, 1], [a + 0.2, y + 0.75, 1], [a + 0.2, y1 - 0.4, 1], [a + 0.8, y1, 1], [-a - 0.8, y1, 1], [-a - 0.2, y1 - 0.4, 1], [-a - 0.2, y + 0.75, 1], [-a - 0.7, y + 0.55, 1]]));
  l.pinta('Anda', P.plata, curva([[-b, y1 + 0.1, 1], [b, y1 + 0.1, 1], [b + 0.6, y1 + 0.9, 1], [b + 0.1, y1 + 1.4, 1], [b + 0.3, y2, 1], [-b - 0.3, y2, 1], [-b - 0.1, y1 + 1.4, 1], [-b - 0.6, y1 + 0.9, 1]]));
  // las sombras de las cornisas van como líneas en la misma capa que la sombra del relieve
  const sombras = [`M${n(-a - 0.2)} ${n(y + 0.72)}H${n(a + 0.2)}`, `M${n(-b - 0.1)} ${n(y1 + 1.37)}H${n(b + 0.1)}`, `M${n(-a - 0.8)} ${n(y1 + 0.07)}H${n(a + 0.8)}`];
  // la cornisa con su fila de cuentas
  const cuentas = (x0: number, yy: number, m: number) => `M${n(x0)} ${n(yy)}` + 'm0.9 -0.01a0.21 0.21 0 1 1 0 0.01'.repeat(m);
  const filete = [`M${n(-a - 0.7)} ${n(y - 0.25)}H${n(a + 0.7)}v0.3H${n(-a - 0.7)}Z`, `M${n(-b)} ${n(y1 + 0.1)}H${n(b)}v0.3H${n(-b)}Z`];
  // acanto: dos roleos en C que se enfrentan, con su hoja al centro; la sombra va corrida hacia abajo
  const acanto = (x: number, yy: number, k: number) => {
    const c = (s: number, dy: number) => `M${n(x)} ${n(yy + 0.7 * k + dy)}c${n(s * 0.2 * k)} ${n(-1 * k)} ${n(s * 1.6 * k)} ${n(-1.5 * k)} ${n(s * 1.7 * k)} ${n(-0.4 * k)}c${n(s * 0.05 * k)} ${n(0.6 * k)} ${n(-s * 0.6 * k)} ${n(0.7 * k)} ${n(-s * 0.7 * k)} ${n(0.2 * k)}`;
    return { luz: [c(1, 0), c(-1, 0)], sombra: [c(1, 0.22), c(-1, 0.22)], hoja: `M${n(x)} ${n(yy - 0.9 * k)}q${n(0.5 * k)} ${n(0.7 * k)} 0 ${n(1.6 * k)}q${n(-0.5 * k)} ${n(-0.9 * k)} 0 ${n(-1.6 * k)}Z` };
  };
  const relieves: ReturnType<typeof acanto>[] = [];
  const espejos: [number, number, number, number][] = [];
  const ym = (y + 0.9 + y1 - 0.4) / 2, yb = (y1 + 1.55 + 12.4) / 2;
  for (const x of [-a * 0.62, 0, a * 0.62]) espejos.push([x, ym, x ? 0.62 : 0.8, 0.62]);
  for (const x of [-a * 0.31, a * 0.31, -a * 0.93, a * 0.93]) relieves.push(acanto(x, ym, 0.62));
  if (!rio) {
    for (const x of [-b * 0.74, 0, b * 0.74]) espejos.push([x, yb, 0.95, 1.2]);
    for (const x of [-b * 0.37, b * 0.37]) relieves.push(acanto(x, yb, 1));
  }
  // los espejos, y encima el relieve: los roleos con su sombra, la cornisa con sus cuentas, el marco de cada espejo y su brillo
  l.pinta('Anda, espejos', P.espejo, ...espejos.map(([x, yy, rx, ry]) => punto(x, yy, rx, ry)));
  l.raya('Anda, relieve, sombra', P.plataOscura, 0.3, ...sombras, ...relieves.flatMap((r) => r.sombra));
  l.raya('Anda, relieve, luz', P.plataClara, 0.3, ...relieves.flatMap((r) => r.luz), ...[-1, 1].flatMap((s) => [`M${n(s * (a - 0.35))} ${n(y + 1.1)}V${n(y1 - 0.6)}`, `M${n(s * (b - 0.5))} ${n(y1 + 1.9)}V${n(y2 - 0.6)}`]), ...espejos.map(([x, yy, rx, ry]) => punto(x, yy, rx + 0.2, ry + 0.2)));
  l.pinta('Anda, relieve', P.plataClara, ...filete, ...relieves.map((r) => r.hoja), cuentas(-a - 0.66, y + 0.31, Math.floor((2 * a) / 0.9)), cuentas(-b - 0.66, y1 + 0.86, Math.floor((2 * b) / 0.9)),
    ...espejos.map(([x, yy, rx, ry]) => gota([x - rx * 0.35, yy + ry * 0.4], [x + rx * 0.2, yy - ry * 0.55], rx * 0.45, 0.1)));
  if (rio) {
    // el tul celeste cubre el cuerpo de abajo, en ondas, y por él nadan peces bordados
    l.pinta('Anda, río', '#a9d3ec', curva([[-b + 0.2, y1 + 1.6, 1], [b - 0.2, y1 + 1.6, 1], [b + 0.2, y2, 1], [-b - 0.2, y2, 1]]));
    l.raya('Anda, río, ondas', P.plataClara, 0.3, ...[0, 1, 2].map((j) => `M${n(-b + 0.5)} ${n(y1 + 2.3 + j * 1.25)}` + Array.from({ length: 12 }, () => `q${n(b / 12)} ${j % 2 ? 0.5 : -0.5} ${n(b / 6)} 0`).join('')));
    for (const [x, yy, s] of [[-b * 0.6, y1 + 2.9, 1], [b * 0.05, y1 + 4, -1], [b * 0.62, y1 + 3, -1], [-b * 0.15, y1 + 2.4, 1]] as const) {
      l.pinta('Anda, peces', P.oro, curva([[x - 1.3 * s, yy], [x - 0.2 * s, yy - 0.65], [x + 0.9 * s, yy], [x + 1.6 * s, yy - 0.55, 1], [x + 1.45 * s, yy, 1], [x + 1.6 * s, yy + 0.55, 1], [x + 0.9 * s, yy], [x - 0.2 * s, yy + 0.65]]));
      l.pinta('Anda, peces, ojo', P.oroOscuro, punto(x - 0.75 * s, yy - 0.1, 0.16));
    }
  }
  // flores al pie de la imagen, como se arreglan las andas para la procesión
  const m = Math.floor((2 * a) / 1.5), x0 = -a + 0.75;
  const fila = (y0: number, dx: number, c: number) => `M${n(x0 + dx - 0.55)} ${n(y0)}` + Array.from({ length: c }, (_, i) => (i ? 'm3 -0.01' : '') + 'a0.55 0.55 0 1 1 0 0.01').join('');
  const flores = [fila(y - 0.45, 0, Math.ceil(m / 2)), fila(y - 0.8, 1.7, Math.floor(m / 2))];
  l.pinta('Anda, flores, hojas', P.verde, `M${n(x0 - 0.9)} ${n(y - 0.25)}` + Array.from({ length: m }, (_, i) => (i ? `m${i % 2 ? 1.7 : 1.3} ${i % 2 ? -0.35 : 0.35}` : '') + 'q0.9 -0.7 1.8 0q-0.9 0.5 -1.8 0Z').join(''));
  l.pinta('Anda, flores', P.blanco, ...flores);
  // los candeleros de plata sobre el cuerpo de abajo, con su cirio: el cirio va en la capa de las flores, que es del mismo blanco
  if (cirios) for (const s of [-1, 1]) {
    const x = s * (a + 2.6), yb = y1 + 0.1;
    l.pinta('Anda', P.plata, curva([[x - 1.3, yb, 1], [x + 1.3, yb, 1], [x + 0.5, yb - 0.7], [x + 0.25, yb - 2], [x + 0.9, yb - 2.4, 1], [x + 0.9, yb - 2.8, 1], [x - 0.9, yb - 2.8, 1], [x - 0.9, yb - 2.4, 1], [x - 0.25, yb - 2], [x - 0.5, yb - 0.7]]));
    l.pinta('Anda, flores', P.blanco, `M${n(x - 0.45)} ${n(yb - 8.6)}h0.9V${n(yb - 2.8)}h-0.9Z`);
    l.pinta('Cirios, llama', P.oroClaro, gota([x, yb - 8.7], [x, yb - 10.6], 0.8));
  }
};

/* ---------- la figura ---------- */

export type Cara = 'joven' | 'barba' | 'cana' | 'mujer' | 'nino';
/** Rostro de la Escuela Cusqueña: óvalo claro, ceja alta, ojo almendrado, nariz de una línea, boca chica y chapas. `k`: tamaño. */
export const cara = (l: Lienzo, x: number, y: number, tipo: Cara, k = 1, pelo: string = P.pelo, piel: string = P.carne, de = '') => {
  const e = (u: number, v: number): Pt => [x + u * k, y + v * k], c = (pts: readonly Nodo[]) => curva(pts.map(([u, v, q]): Nodo => (q ? [...e(u, v), 1] : e(u, v))));
  const barba = tipo === 'barba' || tipo === 'cana', color = tipo === 'cana' ? P.cana : pelo;
  // pelo de atrás, que cae a los hombros (en la mujer lo cubre el manto o la toca, que se pintan después)
  if (tipo !== 'nino') l.pinta(('Pelo') + de, color, c([[-1.9, -1.4], [-1.6, -2.7], [0, -3.25], [1.6, -2.7], [1.9, -1.4], [2.1, 1.2], [2.5, 3], [1.2, 2.6], [0, 1.6], [-1.2, 2.6], [-2.5, 3], [-2.1, 1.2]]));
  l.pinta((piel === P.carne ? 'Rostros' : 'Rostro moreno') + de, piel, c([[-1.55, -0.9], [-1.1, -2.35], [0, -2.6], [1.1, -2.35], [1.55, -0.9], [1.35, 0.9], [0.65, 2.05], [0, 2.3], [-0.65, 2.05], [-1.35, 0.9]]));
  // frente con raya al medio
  if (tipo !== 'nino') l.pinta(('Pelo') + de, color, c([[-1.6, -0.7], [-1.25, -2.3], [0, -2.75], [1.25, -2.3], [1.6, -0.7], [1.05, -1.6], [0.05, -2.05], [-1.05, -1.6]]));
  else l.pinta(('Pelo') + de, P.ocre, c([[-1.55, -0.6], [-1.3, -2.2], [0, -2.7], [1.3, -2.2], [1.55, -0.6], [0.9, -1.75], [0, -1.85], [-0.9, -1.75]]));
  if (barba) {
    l.pinta((tipo === 'cana' ? 'Barbas canas' : 'Barbas') + de, color, c([[-1.5, -0.2], [-1, 1], [-0.4, 0.95], [0, 1.25], [0.4, 0.95], [1, 1], [1.5, -0.2], [1.3, 1.7], [0.6, 3.1], [0, 3.8, 1], [-0.6, 3.1], [-1.3, 1.7]]));
    l.raya((tipo === 'cana' ? 'Barbas canas, mechones' : 'Barbas, mechones') + de, tipo === 'cana' ? P.canaSombra : P.pardoOscuro, 0.13 * k, ...[-0.7, 0, 0.7].map((u) => curva([e(u, 1.6), e(u * 0.6, 3)], true)));
  }
  l.pinta(('Rostros, chapas') + de, P.chapa, punto(...e(-0.85, 0.45), 0.38 * k, 0.28 * k), punto(...e(0.85, 0.45), 0.38 * k, 0.28 * k));
  // ojos almendrados que miran de frente, ceja alta y fina, nariz de una línea
  for (const sx of [-1, 1]) {
    l.pinta(('Ojos') + de, P.blanco, curva([e(sx * 0.32, -0.36), e(sx * 0.7, -0.6), e(sx * 1.06, -0.36), e(sx * 0.7, -0.17)].map((p): Nodo => p)));
    l.pinta(('Rasgos') + de, P.rasgo, punto(...e(sx * 0.68, -0.38), 0.17 * k), pincelada([[...e(sx * 0.3, -0.38), 0.04 * k], [...e(sx * 0.7, -0.62), 0.11 * k], [...e(sx * 1.1, -0.38), 0.04 * k]] as never),
      pincelada([[...e(sx * 0.32, -1.12), 0.04 * k], [...e(sx * 0.72, -1.3), 0.1 * k], [...e(sx * 1.12, -1.12), 0.03 * k]] as never));
  }
  l.pinta(('Rasgos') + de, P.rasgo, pincelada([[...e(0.06, -0.45), 0.03 * k], [...e(0.13, 0.2), 0.08 * k], [...e(-0.06, 0.42), 0.04 * k]] as never));
  if (!barba || tipo === 'barba' || tipo === 'cana') l.pinta(('Bocas') + de, P.boca, c([[-0.32, 0.98], [0, 0.9], [0.32, 0.98], [0, 1.18]]));
};

/** Mano: tres dedos juntos y el pulgar, como en la imaginería. `g`: hacia dónde apunta, en grados. */
export const mano = (l: Lienzo, x: number, y: number, g = -90, k = 1, nombre = 'Manos') => {
  const a = (g * Math.PI) / 180, e = (u: number, v: number): Pt => [x + (u * Math.cos(a) - v * Math.sin(a)) * k, y + (u * Math.sin(a) + v * Math.cos(a)) * k];
  l.pinta(nombre, P.carne, curva([e(-0.55, -0.55), e(0.5, -0.6), e(1.1, -0.4), e(1.2, 0.15), e(0.6, 0.5), e(-0.1, 0.65), e(-0.6, 0.35)].map((p): Nodo => p)));
};

/** Aureola: disco de plata con su filo de cuentas, detrás de la cabeza. */
export const aureola = (l: Lienzo, x: number, y: number, r = 3.4) => {
  l.pinta('Aureola', P.plata, punto(x, y, r));
  l.raya('Aureola, filo', P.plataClara, 0.32, punto(x, y, r - 0.5));
  for (let i = 0; i < 24; i++) { const a = (i * Math.PI) / 12; l.pinta('Aureola, cuentas', P.plataOscura, punto(x + Math.cos(a) * (r - 0.2), y + Math.sin(a) * (r - 0.2), 0.17)); }
};

/** Corona imperial de orfebrería: aro con piedras, florones y dos imperiales que cierran en la cruz. */
export const corona = (l: Lienzo, x: number, y: number, k = 1, piedra: string = P.carmin, de = '') => {
  const e = (u: number, v: number, q?: 1): Nodo => (q ? [x + u * k, y + v * k, 1] : [x + u * k, y + v * k]);
  l.pinta('Corona' + de, P.oro, curva([e(-2.1, 0, 1), e(2.1, 0, 1), e(2.3, -1.6), e(2.6, -2.2, 1), e(1.6, -1.9), e(1.2, -2.6, 1), e(0.55, -1.9), e(0, -2.7, 1), e(-0.55, -1.9), e(-1.2, -2.6, 1), e(-1.6, -1.9), e(-2.6, -2.2, 1), e(-2.3, -1.6)].map((p): Nodo => p)));
  l.pinta('Corona' + de, P.oro, curva([e(-1.9, -2), e(-1.2, -4.1), e(0, -4.6), e(1.2, -4.1), e(1.9, -2), e(1.3, -2.1), e(0.9, -3.6), e(0, -3.95), e(-0.9, -3.6), e(-1.3, -2.1)].map((p): Nodo => p)));
  l.pinta('Corona' + de, P.oro, `M${n(x - 0.22 * k)} ${n(y - 4.3 * k)}h${n(0.44 * k)}v${n(-0.6 * k)}h${n(0.45 * k)}v${n(0.44 * k)}h${n(-0.45 * k)}v${n(0.7 * k)}h${n(-0.44 * k)}v${n(-0.7 * k)}h${n(-0.45 * k)}v${n(-0.44 * k)}h${n(0.45 * k)}Z`);
  l.pinta('Corona, sombra' + de, P.oroOscuro, curva([e(-2.1, -0.15, 1), e(2.1, -0.15, 1), e(2.15, -0.7, 1), e(-2.15, -0.7, 1)].map((p): Nodo => p)));
  l.pinta('Piedras' + de, piedra, ...[-1.3, 0, 1.3].map((u) => punto(x + u * k, y - 0.42 * k, 0.24 * k)));
  l.pinta('Perlas' + de, P.blanco, ...[-2.6, -1.2, 0, 1.2, 2.6].map((u) => punto(x + u * k, y + ([-2.2, -2.6, -2.7, -2.6, -2.2][[-2.6, -1.2, 0, 1.2, 2.6].indexOf(u)] - 0.2) * k, 0.26 * k)));
};

/* ---------- la pieza ---------- */

export interface Santo {
  id: string; nombre: string; orden: number;
  /** Qué es: la parroquia o el templo de donde sale. Rodea una esquina. */
  sale: string;
  fondo: 0 | 1 | 2 | 3;
  anda?: Anda;
  pie?: Pie;
  /** El contorno de la figura, para no dibujar el damasco que queda debajo. */
  silueta?: readonly Pt[];
  /** Lo que se pinta: figura, atributos y lo que lleve. Se pinta sobre el fondo y antes del anda si `delante` lo pide. */
  dibujo: (l: Lienzo) => void;
  /** Lo que va delante del anda (un león, un cerdito). */
  delante?: (l: Lienzo) => void;
}
/** Arma la pieza: damasco, figura, anda, rosas de unión, cartela con el nombre y la parroquia en una esquina. */
export const santo = (s: Santo): Template => ({
  order: s.orden, id: `cor-santo-${s.id}`, name: `Corpus: ${s.nombre}`, style: 'Colección', occasion: 'Corpus Christi', fits: ['square'],
  make: (): Made => {
    const [f, d] = FONDOS[s.fondo], l = lienzo();
    damasco(l, d, s.anda, s.silueta);
    s.dibujo(l);
    anda(l, s.anda);
    s.delante?.(l);
    return {
      bg: bg({ a: f }),
      layers: [
        ...l.capas(), ...union(),
        text(s.nombre, { name: 'Santo', font: SERIF, size: 6.6, color: '#3a1d0f', y: NOMBRE_Y, maxW: 40 }),
        ...pie(s.sale, P.oroClaro, { entra: 2.7, ...s.pie }),
      ],
    };
  },
});

/** Las capas que se preguntan al sumar «Otro santo» a la colección: solo las tiene la pieza con foto, porque en los dibujos el
 *  nombre ya va puesto. */
export const PREGUNTA = { imagen: 'Imagen', sale: 'Parroquia' } as const;
/** La pieza con tu foto, para la imagen que no está dibujada: el mismo damasco, las mismas uniones y la cartela, y la foto en un
 *  marco dorado de ovas, como el de un lienzo de la Catedral. El nombre y la parroquia se escriben. */
export const retrato = (): Made => {
  const [f, d] = FONDOS[0], l = lienzo();
  damasco(l, d, { ancho: 17, y: -16 });
  l.raya('Marco', P.oro, 1.5, 'M-20.4 12.4V-18.4H20.4V12.4');
  l.raya('Marco, filo', P.oroOscuro, 0.3, 'M-19.75 12.4V-17.75H19.75V12.4', 'M-21.15 12.4V-19.15H21.15V12.4');
  l.pinta('Marco, ovas', P.oroClaro, ...alrededor('sola', 2.3).map(({ x, y, esquina }) => (esquina ? punto(x, y, 0.55) : punto(x, y, 0.62, 0.5))));
  return {
    bg: bg({ a: f }),
    layers: [
      ...l.capas(), ...union(), foto('sola'),
      text('San Martín de Porres', { name: PREGUNTA.imagen, font: SERIF, size: 6.6, color: '#3a1d0f', y: NOMBRE_Y, maxW: 40 }),
      text('Parroquia de tu barrio', { name: PREGUNTA.sale, font: 'Bricolage Grotesque Variable', weight: 700, size: 2.2, color: P.oroClaro, spacing: 0.08, y: -23, maxW: 40 }),
    ],
  };
};

/* ---------- el cuerpo vestido ---------- */

/** Dónde quedan la cabeza y las manos: los atributos se dibujan a partir de aquí. */
export const CUERPO = { cabeza: [0, -14.9] as Pt, k: 1.15, izq: [-3.35, -4.6] as Pt, der: [3.35, -4.6] as Pt, hombros: -11.9, ruedo: 5.8 };

export interface Ropa {
  /** santo: túnica y manto abierto; capa: alba y capa pluvial con su broche; campana: el manto de la Virgen, de triángulo. */
  forma: 'santo' | 'capa' | 'campana';
  tunica: string; tunicaSombra: string;
  manto: string; mantoSombra: string;
  /** El forro del manto, que se ve en la vuelta. */
  forro?: string;
  brocado?: Motivo; brocadoTunica?: Motivo;
  /** Flores grandes pintadas sobre el manto, debajo del brocado (el manto de Belén las lleva azules). */
  flores?: string;
  oro?: string;
  cara?: Cara; pelo?: string; piel?: string;
  /** En la campana: el rostrillo de perlas de las vírgenes, o la toca blanca de una santa mayor. */
  marco?: 'rostrillo' | 'toca' | 'pelo';
  /** Qué hacen las manos: dónde van y hacia dónde apuntan; `null` las deja sin pintar (las tapa un atributo). */
  manos?: readonly ([x: number, y: number, g: number] | null)[];
}
/** La imagen vestida: el cuerpo, la ropa con su brocado y galones, la cara y las manos. La cabeza (corona, mitra…) va aparte. */
export const vestido = (l: Lienzo, r: Ropa) => {
  const [cx, cy] = CUERPO.cabeza, oro = r.oro ?? P.oro, Y = CUERPO.ruedo, H = CUERPO.hombros;
  if (r.forma === 'campana') {
    // el manto de la Virgen cae desde la corona: un triángulo de lados curvos, con la vuelta del forro abajo
    const manto = tela([cx, cy - 3.4], [-2.6, -15.6], [-3.6, -12.2], [-5.6, -6], [-8.2, 0.6], [-10.6, Y, 1], [10.6, Y, 1], [8.2, 0.6], [5.6, -6], [3.6, -12.2], [2.6, -15.6]);
    l.pinta('Manto', r.manto, poly(manto));
    if (r.flores) brocado(l, 'Manto, flores', r.flores, manto, 3.4, 'flor', 2.1);
    brocado(l, 'Manto, brocado', oro, manto, 2, r.brocado ?? 'flor');
    // el vestido de adelante, más angosto, entre los dos lados del manto
    const vest = tela([-1.6, -12.3], [1.6, -12.3], [2.9, -6], [4.9, Y, 1], [-4.9, Y, 1], [-2.9, -6]);
    l.pinta('Vestido', r.tunica, poly(vest));
    l.pinta('Vestido, pliegues', r.tunicaSombra, ...[-2.4, 0, 2.4].map((x) => gota([x * 1.4, Y], [x * 0.35, -6], 0.9)));
    brocado(l, 'Vestido, brocado', oro, vest, 1.45, r.brocadoTunica ?? 'estrella', 0.85);
    galon(l, [[-1.6, -12.3], [-2.9, -6], [-4.9, Y]], 0.6, oro); galon(l, [[1.6, -12.3], [2.9, -6], [4.9, Y]], 0.6, oro);
    galon(l, [[-10.6, Y - 0.3], [0, Y - 0.6], [10.6, Y - 0.3]], 0.7, oro);
    const marco = r.marco ?? 'rostrillo';
    if (marco === 'toca') l.pinta('Toca', P.blanco, punto(cx, cy + 0.5, 2.5, 3.3), curva([[-2.3, cy + 1.2], [2.3, cy + 1.2], [2.9, -10.6], [0, -9.6], [-2.9, -10.6]]));
    if (marco === 'rostrillo') l.pinta('Rostrillo', P.blanco, punto(cx, cy + 0.1, 2.35, 3));
    if (marco === 'pelo') l.pinta('Pelo', r.pelo ?? P.pelo, punto(cx, cy + 0.2, 2.3, 3), curva([[-2.2, cy], [2.2, cy], [2.8, -9.8], [0, -11], [-2.8, -9.8]]));
    cara(l, cx, cy, 'mujer', 0.92, r.pelo, r.piel);
    if (marco === 'toca') l.raya('Toca, pliegues', P.blancoSombra, 0.22, curva([[-2.2, cy - 1.6], [-2.4, cy + 0.6], [-1.3, cy + 2.6]], true), curva([[2.2, cy - 1.6], [2.4, cy + 0.6], [1.3, cy + 2.6]], true));
    if (marco === 'rostrillo') for (let i = 0; i < 18; i++) { const a = (i * Math.PI) / 9; l.pinta('Rostrillo, perlas', P.blanco, punto(cx + Math.cos(a) * 2.25, cy + 0.15 + Math.sin(a) * 2.85, 0.27)); l.pinta('Rostrillo, piedras', i % 2 ? P.carmin : P.oro, punto(cx + Math.cos(a) * 2.25, cy + 0.15 + Math.sin(a) * 2.85, 0.12)); }
    for (const m of r.manos ?? [[-2.6, -5.2, -60], [2.6, -5.2, -120]]) if (m) mano(l, m[0], m[1], m[2], 0.95);
    return;
  }
  // túnica (o alba) de hombros a ruedo
  const tun = tela([-2.3, H], [2.3, H], [4.1, -9.6], [5.3, -2], [6.6, Y, 1], [-6.6, Y, 1], [-5.3, -2], [-4.1, -9.6]);
  l.pinta('Túnica', r.tunica, poly(tun));
  l.pinta('Túnica, pliegues', r.tunicaSombra, gota([-1.6, Y], [-0.6, -5], 0.9), gota([1.7, Y], [0.7, -4], 0.8));
  if (r.brocadoTunica) brocado(l, 'Túnica, brocado', oro, tun, 1.3, r.brocadoTunica, 0.8);
  if (r.forma === 'capa') for (let x = -6; x <= 6; x += 1.2) l.pinta('Túnica, encaje', P.blancoSombra, punto(x, Y - 1.1, 0.42));
  // las dos mitades del manto (o de la capa), abiertas adelante
  for (const s of [-1, 1]) {
    const m = (pts: readonly Nodo[]) => pts.map(([x, y, q]): Nodo => (q ? [s * x, y, 1] : [s * x, y]));
    const half = contorno(m([[1.3, H - 0.4], [3.5, H - 0.5], [5.3, -10.4], [6.6, -4], [8.3, 3.2], [9, Y, 1], [4.5, Y, 1], [4, 2], [3.25, -3], [2.3, -8.3]]));
    l.pinta('Manto', r.manto, poly(half));
    l.pinta('Manto, pliegues', r.mantoSombra, gota(m([[7.3, Y]])[0] as unknown as Pt, m([[5.2, -6]])[0] as unknown as Pt, 1.3, s * 0.2));
    if (r.forro) l.pinta('Manto, forro', r.forro, curva(m([[4.5, Y, 1], [4, 2], [3.25, -3], [3.75, -2.6], [4.7, 1.5], [5.6, Y, 1]])));
    brocado(l, 'Manto, brocado', oro, half, 1.75, r.brocado ?? 'flor');
    if (r.forma === 'capa') {
      // la faja bordada de la capa pluvial, con sus medallones
      const faja = contorno(m([[1.3, H - 0.4], [2.3, -8.3], [3.25, -3], [4, 2], [4.5, Y, 1], [6.1, Y, 1], [5.5, 2], [4.8, -3], [3.9, -8.3], [3, H - 0.45]]));
      l.pinta('Capa, faja', oro, poly(faja));
      for (const y of [-7, -2.4, 2.2]) { const x = s * (y < -5 ? 3.1 : y < 0 ? 4 : 4.75); l.pinta('Capa, medallones', r.manto, punto(x, y, 0.62, 0.8)); l.pinta('Capa, medallones, centro', P.oroClaro, punto(x, y, 0.22)); }
    } else galon(l, m([[1.3, H - 0.4], [2.3, -8.3], [3.25, -3], [4, 2], [4.5, Y]]), 0.6, oro);
  }
  galon(l, [[-9, Y - 0.25], [-4.5, Y - 0.25]], 0.6, oro); galon(l, [[4.5, Y - 0.25], [9, Y - 0.25]], 0.6, oro);
  if (r.forma === 'capa') { l.pinta('Capa, broche', oro, punto(0, -9.4, 1.25, 0.95)); l.pinta('Piedras', P.carmin, punto(0, -9.4, 0.5, 0.38)); }
  // cuello de la túnica
  l.pinta('Túnica', r.tunica, curva([[-1.5, H - 0.6], [0, H + 0.4], [1.5, H - 0.6], [1.2, H + 0.6], [-1.2, H + 0.6]]));
  cara(l, cx, cy, r.cara ?? 'barba', CUERPO.k, r.pelo, r.piel);
  for (const m of r.manos ?? [[...CUERPO.izq, -70], [...CUERPO.der, -110]] as const) if (m) mano(l, m[0], m[1], m[2]);
};
