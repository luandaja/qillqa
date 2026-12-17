// Las danzas de la Mamacha Carmen de Paucartambo, una pieza por comparsa. Lo que distingue a cada danza es su máscara y su
// tocado, y así se dibujan: el danzante de frente, de los hombros para arriba, con la máscara en grande, como se ven en la
// plaza o en el Museo de la Máscara. Notas y fuentes en docs/v2/santos-y-danzas.md.
//
// Técnica: la de los mismos trajes y máscaras de Paucartambo.
//   · la máscara de malla de alambre se pinta al óleo y se le ve la trama: sobre la cara pintada, una retícula fina de puntos
//     un poco más oscura (`malla`); la de yeso o de tela encolada va lisa, con el color entero;
//   · el traje es terciopelo bordado con hilo de oro, cordón, lentejuela y espejitos: la ropa son masas de color con su galón
//     de oro, y el bordado va en volutas de hilo y lentejuelas sueltas, nunca en degradado;
//   · los colores son de tienda de bordador: granate, azul rey, verde botella, morado, blanco y oro;
//   · nada de caricatura: las narices largas, las cejas y las chapas son las de la máscara, no un chiste puesto encima.
//
// Para que encajen en fila: en x = ±25 media flor bordada con su lentejuela; abajo, un galón de oro con lentejuelas cada
// 2,5 mm y un fleco de hilo cada 1,25 mm que pasa de pieza en pieza. El nombre de la danza va siempre en el mismo sitio.
import type { Layer } from '../../../botones/model';
import { bg, text, type Made, type Template } from '../../../botones/templates/kit';
import { contorno, hoja, n, poly, type Nodo, type Pt } from '../lugares/_dibujo';
import { curva, gota, lienzo, pincelada, type Lienzo } from '../lugares/_retablo';
import { pie, type Pie } from '../lugares/_pie';
import { dentro, punto } from './_corpus';
import { alrededor, foto } from '../lugares/_marco';

export { contorno, curva, dentro, gota, hoja, n, pincelada, poly, punto, type Lienzo, type Nodo, type Pt };

export const H = {
  oro: '#e0b048', oroOscuro: '#93661c', oroClaro: '#f8dd8e', plata: '#d4d8de', plataOscura: '#7b838f',
  granate: '#8e1730', granateOscuro: '#5c0d1f', rojo: '#cf2a2f', rosa: '#ef8fa6', fucsia: '#d1336f',
  azul: '#23489c', azulOscuro: '#14275c', celeste: '#6fb4e3', verde: '#1f7a4c', verdeOscuro: '#12482d', limon: '#c9d84a',
  morado: '#5b2c7d', amarillo: '#f5c431', naranja: '#ec7a2a', blanco: '#f7f1e3', crema: '#ead9b8',
  negro: '#1d1a1c', gris: '#5a5560', piel: '#f0c2a4', pielSombra: '#d39579', chapa: '#e46f72', rasgo: '#2a1715',
  cafe: '#6d4127', cafeOscuro: '#3f2415', espejo: '#9cc4dc',
} as const;

/** Terciopelos de fondo, que se turnan en la fila: [fondo, el bordado tenue que lo cubre]. */
export const FONDOS = [
  ['#3d1a4f', '#4a2460'], // morado
  ['#123a2c', '#1a4838'], // verde botella
  ['#5a0f22', '#6b1a2e'], // granate
  ['#142553', '#1c3064'], // azul
] as const;

const SERIF = 'Instrument Serif';
export const NOMBRE_Y = 19.2;

/* ---------- la unión ---------- */

const FLOR_Y = -2;
/** Flor bordada: pétalos de hilo de oro con su contorno de cordón y una lentejuela al centro. */
const florBordada = (l: Lienzo, nombre: string, x: number, y: number, r: number, k = 6) => {
  for (let i = 0; i < k; i++) { const a = (i * 2 * Math.PI) / k - Math.PI / 2, p = (q: number): Pt => [x + Math.cos(a) * q, y + Math.sin(a) * q]; l.pinta(nombre, H.oro, hoja(p(r * 0.28), p(r), r * 0.34, 0, 0.55)); l.raya(`${nombre}, hilo`, H.oroOscuro, 0.22, `M${p(r * 0.4).map(n).join(' ')}L${p(r * 0.85).map(n).join(' ')}`); }
  l.pinta(`${nombre}, lentejuela`, H.plata, punto(x, y, r * 0.3));
  l.pinta(`${nombre}, ojo`, H.plataOscura, punto(x, y, r * 0.1));
};
export const union = (): Layer[] => {
  const l = lienzo();
  for (const x of [-25, 25]) {
    for (const v of [-1, 1]) l.pinta('Flor de unión, hojas', H.verde, hoja([x, FLOR_Y + v * 2.5], [x, FLOR_Y + v * 7.2], 1.5, 0, 0.5));
    l.raya('Flor de unión, hojas, hilo', H.limon, 0.22, `M${x} ${FLOR_Y - 3.4}V${FLOR_Y - 6.4}M${x} ${FLOR_Y + 3.4}V${FLOR_Y + 6.4}`);
    florBordada(l, 'Flor de unión', x, FLOR_Y, 4.6, 8);
  }
  l.pinta('Zócalo', '#1a1214', 'M-29 12.4H29V29H-29Z');
  l.pinta('Zócalo, galón', H.oro, 'M-29 12.4H29V15.2H-29Z', 'M-29 23.2H29V24.1H-29Z');
  l.raya('Zócalo, cordón', H.oroOscuro, 0.22, ...Array.from({ length: 48 }, (_, i) => `M${n(-30 + i * 1.25)} 12.6l0.9 2.4`));
  for (let i = -12; i < 12; i++) { const x = 1.25 + i * 2.5; l.pinta('Zócalo, lentejuelas', i % 2 ? H.plata : H.oroClaro, punto(x, 13.8, 0.72)); l.pinta('Zócalo, lentejuelas, ojo', H.oroOscuro, punto(x, 13.8, 0.2)); }
  for (let i = -24; i < 24; i++) l.pinta('Zócalo, fleco', H.oro, `M${n(0.625 + i * 1.25 - 0.3)} 24.1h0.6l-0.1 4.9h-0.4Z`);
  return l.capas();
};

/** Terciopelo con bordado tenue: ramas de hilo del mismo tono, en tresbolillo. */
const terciopelo = (l: Lienzo, color: string) => {
  const d: string[] = [];
  for (let j = 0; j < 6; j++) for (let i = -4; i <= 4; i++) {
    const x = i * 7.15 + (j % 2 ? 3.57 : 0), y = -24 + j * 7.2;
    // una flor de lis de hilo, en un solo trazo relativo
    d.push(`M${n(x)} ${n(y + 1.6)}q-0.7 -1.6 0 -3.2q0.7 1.6 0 3.2q-0.6 -1.6 -2.1 -1.4q0.6 1.5 2.1 1.4q0.6 -1.6 2.1 -1.4q-0.6 1.5 -2.1 1.4Z`);
  }
  l.pinta('Bordado del fondo', color, ...d);
};

/* ---------- la máscara y el traje ---------- */

/** La trama de la malla de alambre: dos haces de hilos finos en diagonal, cortados al borde de la máscara. Cada hilo es un solo
 *  trazo de lado a lado, así la trama pesa poco aunque sea fina. */
export const malla = (l: Lienzo, nombre: string, color: string, pol: readonly Pt[], paso = 0.8) => {
  const b = pol.reduce((a, [x, y]) => [Math.min(a[0], x), Math.min(a[1], y), Math.max(a[2], x), Math.max(a[3], y)], [99, 99, -99, -99]), d: string[] = [];
  for (const s of [1, -1]) for (let c = -40; c < 40; c += paso) {
    // el hilo y = s·x + c, recorrido en pasos cortos; se dibuja cada tramo que cae adentro
    let ini: Pt | null = null, fin: Pt | null = null;
    for (let x = b[0] - 0.2; x <= b[2] + 0.2; x += 0.2) {
      const y = s * x + c, adentro = y > b[1] - 0.2 && y < b[3] + 0.2 && dentro(pol, x, y);
      if (adentro) { ini ??= [x, y]; fin = [x, y]; }
      else if (ini && fin) { d.push(`M${n(ini[0])} ${n(ini[1])}L${n(fin[0])} ${n(fin[1])}`); ini = fin = null; }
    }
    if (ini && fin) d.push(`M${n(ini[0])} ${n(ini[1])}L${n(fin[0])} ${n(fin[1])}`);
  }
  l.raya(nombre, color, 0.07, ...d);
};
/** Un color entre dos, ya mezclado (los diseños compartidos no guardan transparencias): `t` = cuánto del segundo. */
export const mezcla = (a: string, b: string, t: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
/** Una forma en coordenadas espejadas: lo que se escribe para el lado derecho sale también en el izquierdo. */
export const par = (f: (s: 1 | -1) => string) => f(1) + f(-1);
export const sim = (pts: readonly Nodo[], s: number): Nodo[] => pts.map(([x, y, q]) => (q ? [s * x, y, 1] : [s * x, y]));
/** Lo mismo para trazos de pincel: el tercer número es el grosor, no la marca de esquina. */
export const simW = (pts: readonly (readonly [number, number, number])[], s: number) => pts.map(([x, y, w]) => [s * x, y, w] as const);
/** Polígono suave cerrado y simétrico: se escribe la mitad derecha, de arriba a abajo. */
export const mitad = (pts: readonly Nodo[]): Pt[] => contorno([...pts, ...sim([...pts].reverse(), -1)]);

/** Hombros y pecho del danzante: la ropa entera y, encima, el bordado que le toca. */
export interface Traje {
  ropa: string; sombra: string; oro?: string;
  /** El cuello: lo que se ve entre la máscara y la ropa. */
  cuello?: string;
  /** Lo que se borda o se cuelga encima del pecho. */
  pecho?: (l: Lienzo) => void;
}
export const HOMBROS: Pt[] = mitad([[0, 1.6], [5.5, 2.2], [11.5, 4.6], [16.6, 8.6], [19.4, 12.6, 1]]);
export const traje = (l: Lienzo, t: Traje) => {
  if (t.cuello) l.pinta('Cuello', t.cuello, curva([[-3.4, 3.2], [-3, -0.6], [0, -1.2], [3, -0.6], [3.4, 3.2], [0, 4.4]]));
  l.pinta('Ropa', t.ropa, poly(HOMBROS));
  // el terciopelo se oscurece hacia afuera, donde el hombro se va de la vista, y hace un pliegue donde cae el brazo
  l.pinta('Ropa, sombra', t.sombra, par((s) => curva(sim([[11.5, 4.7], [16.6, 8.7], [19.4, 12.6, 1], [15.2, 12.6, 1], [14.6, 9.6], [12.2, 6.6]], s))));
  l.raya('Ropa, pliegues', t.sombra, 0.32, par((s) => curva(sim([[9.8, 6.4], [10.6, 9.4], [10.2, 12.6]], s), true)));
  // el galón de oro con su fila de lentejuelas cosidas
  const borde = (s: number) => sim([[0.2, 1.7], [5.5, 2.3], [11.5, 4.7], [16.6, 8.7], [19.4, 12.6]], s);
  l.raya('Ropa, galón', t.oro ?? H.oro, 0.7, par((s) => curva(borde(s), true)));
  const pts = contorno(borde(1)), cosidas: string[] = [];
  for (let i = 0, d = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], L = Math.hypot(bx - ax, by - ay); for (; d < L; d += 1.6) for (const s of [-1, 1]) cosidas.push(punto(s * (ax + ((bx - ax) * d) / L), ay + ((by - ay) * d) / L + 0.85, 0.36)); d -= L; }
  l.pinta('Ropa, lentejuelas', H.plata, ...cosidas);
  t.pecho?.(l);
};

/* ---------- la pieza ---------- */

export interface Danza {
  id: string; nombre: string; orden: number;
  /** Qué es, en chico, rodeando una esquina. */
  que: string;
  fondo: 0 | 1 | 2 | 3;
  pie?: Pie;
  dibujo: (l: Lienzo) => void;
}
export const danza = (d: Danza): Template => ({
  order: d.orden, id: `vir-danza-${d.id}`, name: `Paucartambo: ${d.nombre}`, style: 'Colección', occasion: 'Virgen del Carmen', fits: ['square'],
  make: (): Made => {
    const [f, b] = FONDOS[d.fondo], l = lienzo();
    terciopelo(l, b);
    d.dibujo(l);
    return {
      bg: bg({ a: f }),
      layers: [
        ...l.capas(), ...union(),
        text(d.nombre, { name: 'Danza', font: SERIF, size: 6.4, color: H.oroClaro, y: NOMBRE_Y, maxW: 40 }),
        ...pie(d.que, H.oroClaro, { entra: 2.7, ...d.pie }),
      ],
    };
  },
});

/** Las capas que se preguntan al sumar «Otra danza»: solo las tiene la pieza con foto. */
export const PREGUNTA = { danza: 'Comparsa', que: 'Personaje' } as const;
/** La pieza con tu foto, para la comparsa o el personaje que no está dibujado: el mismo terciopelo y las mismas uniones, y la foto
 *  en un marco de galón bordado con lentejuelas. */
export const retrato = (): Made => {
  const [f, b] = FONDOS[0], l = lienzo();
  terciopelo(l, b);
  l.raya('Marco', H.oro, 1.4, 'M-20.4 12.4V-18.4H20.4V12.4');
  l.raya('Marco, cordón', H.oroOscuro, 0.28, 'M-19.75 12.4V-17.75H19.75V12.4', 'M-21.1 12.4V-19.1H21.1V12.4');
  const sitios = alrededor('sola', 2.4);
  l.pinta('Marco, lentejuelas', H.plata, ...sitios.map(({ x, y }) => punto(x, y, 0.62)));
  l.pinta('Marco, lentejuelas, ojo', H.plataOscura, ...sitios.map(({ x, y }) => punto(x, y, 0.2)));
  return {
    bg: bg({ a: f }),
    layers: [
      ...l.capas(), ...union(), foto('sola'),
      text('Negrillo', { name: PREGUNTA.danza, font: SERIF, size: 6.4, color: H.oroClaro, y: NOMBRE_Y, maxW: 40 }),
      text('Caporal de la comparsa', { name: PREGUNTA.que, font: 'Bricolage Grotesque Variable', weight: 700, size: 2.2, color: H.oroClaro, spacing: 0.08, y: -23, maxW: 40 }),
    ],
  };
};

/* ---------- la cara (máscara o rostro) ---------- */

export interface Rostro {
  /** malla de alambre (con su trama), pasta de yeso (lisa y con un brillo de esmalte) o la cara sin máscara. */
  tecnica: 'malla' | 'pasta' | 'cara';
  piel: string; sombra?: string;
  ojos?: { iris: string; forma?: 'almendra' | 'saltones' | 'caidos'; parpado?: string };
  cejas?: { color: string; forma?: 'arco' | 'gruesa' | 'filete' };
  nariz?: 'fina' | 'larga' | 'enorme' | 'ganchuda';
  bigote?: { color: string; forma: 'engominado' | 'rulos' | 'crin' | 'fino' };
  piocha?: string;
  boca?: 'chica' | 'sonrisa' | 'cerrada' | 'pena';
  lunar?: boolean; chapas?: string; moneda?: boolean; lagrimas?: boolean;
  /** Las cintas que amarran la máscara detrás de la cabeza. */
  amarras?: string;
  /** Filo de la máscara: el borde se ve, porque es un objeto que se pone. */
  filo?: string;
  /** Alto de la cara, de la frente a la barbilla. */
  y0?: number; y1?: number; ancho?: number;
}
/** Lo que se ve de la máscara: el contorno, para pintarle encima trama, pelo o sombrero. */
export const caraDe = (r: Rostro): Pt[] => {
  const a = r.ancho ?? 5.6, t = r.y0 ?? -13, b = r.y1 ?? 1.8, h = b - t, y = (q: number) => t + h * q;
  return mitad([[0, t], [a * 0.62, y(0.03)], [a * 0.93, y(0.2)], [a, y(0.46)], [a * 0.86, y(0.75)], [a * 0.5, y(0.95)], [0, b]]);
};
export const rostro = (l: Lienzo, r: Rostro) => {
  const pol = caraDe(r), a = r.ancho ?? 5.6, t = r.y0 ?? -13, b = r.y1 ?? 1.8, h = b - t, Y = (q: number) => t + h * q, sombra = r.sombra ?? H.pielSombra, M = r.tecnica === 'cara' ? 'Cara' : 'Máscara';
  if (r.amarras) l.raya(`${M}, amarras`, r.amarras, 0.4, par((s) => curva(sim([[a * 0.9, Y(0.32)], [a + 1.6, Y(0.3)], [a + 2.2, Y(0.12)]], s), true)), par((s) => curva(sim([[a * 0.85, Y(0.7)], [a + 1.4, Y(0.62)], [a + 2.3, Y(0.4)]], s), true)));
  if (r.filo) {
    const ribete = mitad([[0, t - 0.6], [a * 0.64, Y(0.02) - 0.55], [a * 0.95 + 0.55, Y(0.2)], [a + 0.6, Y(0.46)], [a * 0.88 + 0.55, Y(0.76)], [a * 0.5, Y(0.95) + 0.55], [0, b + 0.6]]);
    l.pinta(`${M}, filo`, r.filo, poly(ribete));
    // los remaches que sujetan la malla al ribete
    if (r.tecnica === 'malla') l.pinta(`${M}, remaches`, '#e9edf1', ...ribete.filter((_, i) => i % 4 === 2).map(([x, y]) => punto(x * 0.97, y > 0 ? y - 0.25 : y + 0.25, 0.17)));
  }
  l.pinta(M, r.piel, poly(pol));
  // los planos de la talla: sienes y bajo los pómulos, en el tono de sombra
  // los planos de la talla: sienes y bajo los pómulos, en el tono de sombra; la malla, que es lisa, no los lleva: lleva su trama
  // y el brillo del metal pintado en la frente
  if (r.tecnica === 'malla') { malla(l, `${M}, malla`, sombra, pol); l.pinta(`${M}, brillo`, mezcla(r.piel, '#ffffff', 0.45), par((s) => gota([s * a * 0.5, Y(0.16)], [s * a * 0.1, Y(0.08)], 0.7))); }
  else l.pinta(`${M}, sombras`, sombra, par((s) => curva(sim([[a * 0.9, Y(0.22)], [a, Y(0.46)], [a * 0.86, Y(0.74)], [a * 0.62, Y(0.62)], [a * 0.74, Y(0.42)]], s))));
  const ey = Y(0.43), ex = a * 0.42, o = r.ojos ?? { iris: H.rasgo };
  if (r.chapas) l.pinta(`${M}, chapas`, r.chapas, par((s) => punto(s * a * 0.58, Y(0.62), a * 0.2, a * 0.15)));
  // ojos
  const alto = o.forma === 'saltones' ? 0.95 : o.forma === 'caidos' ? 0.5 : 0.62;
  l.pinta(`${M}, ojos`, H.blanco, par((s) => curva(sim([[ex - 1.2, ey + (o.forma === 'caidos' ? -0.2 : 0)], [ex, ey - alto], [ex + 1.2, ey], [ex, ey + alto * (o.forma === 'saltones' ? 0.95 : 0.6)]], s))));
  l.pinta(`${M}, iris`, o.iris, par((s) => punto(s * ex, ey - 0.05, o.forma === 'saltones' ? 0.62 : 0.5)));
  l.pinta(`${M}, rasgos`, H.rasgo, par((s) => punto(s * ex, ey - 0.05, 0.22)));
  l.raya(`${M}, párpados`, o.parpado ?? H.rasgo, 0.22, par((s) => curva(sim([[ex - 1.25, ey + 0.05], [ex, ey - alto - 0.05], [ex + 1.25, ey + 0.05]], s), true)));
  // cejas
  const c = r.cejas ?? { color: H.rasgo };
  const cy = ey - 1.9;
  if (c.forma === 'filete') l.raya(`${M}, cejas`, c.color, 0.42, par((s) => curva(sim([[ex - 1.4, cy + 0.4], [ex, cy - 0.35], [ex + 1.6, cy + 0.3]], s), true)));
  else l.pinta(c.color === H.rasgo ? `${M}, rasgos` : `${M}, cejas`, c.color, par((s) => pincelada(sim([[ex - 1.5, cy + 0.45], [ex - 0.3, cy - 0.3], [ex + 1.6, cy + 0.2]], s).map(([x, y], i) => [x, y, c.forma === 'gruesa' ? [0.5, 1.05, 0.3][i] : [0.2, 0.55, 0.12][i]] as const))));
  // nariz
  const nz = r.nariz ?? 'fina', ny = Y(0.68);
  if (nz === 'fina') { l.pinta(`${M}, nariz`, sombra, curva([[-0.55, ny], [0, ey - 0.6], [0.55, ny], [0, ny + 0.35]])); l.pinta(`${M}, rasgos`, H.rasgo, punto(-0.42, ny + 0.05, 0.16), punto(0.42, ny + 0.05, 0.16)); }
  else {
    const largo = nz === 'larga' ? 1.4 : nz === 'enorme' ? 4.6 : 2.6, gancho = nz === 'ganchuda' ? 1.1 : 0;
    l.pinta(`${M}, nariz`, r.piel, curva([[-0.9, ey - 0.4], [0.9, ey - 0.4], [1.2 + largo * 0.12, ny + largo * 0.4], [0.8 + gancho * 0.3, ny + largo * 0.85], [0, ny + largo + gancho * 0.4], [-0.8 - gancho * 0.3, ny + largo * 0.85], [-1.2 - largo * 0.12, ny + largo * 0.4]]));
    l.pinta(`${M}, nariz, sombra`, sombra, curva([[0.2, ey], [0.9 + largo * 0.1, ny + largo * 0.45], [0.6, ny + largo * 0.86], [0.1, ny + largo * 0.5]]));
    l.pinta(`${M}, rasgos`, H.rasgo, punto(-0.55, ny + largo * 0.78, 0.2, 0.14), punto(0.55, ny + largo * 0.78, 0.2, 0.14));
  }
  if (r.moneda) l.pinta(`${M}, moneda`, H.oro, punto(0, ny + 0.55, 0.42));
  if (r.lunar) l.pinta(`${M}, rasgos`, H.rasgo, punto(a * 0.5, Y(0.7), 0.42));
  // boca
  const my = Y(0.86), bo = r.boca ?? 'chica';
  if (bo === 'sonrisa') { l.pinta(`${M}, boca`, H.rojo, curva([[-2.2, my - 0.5], [0, my - 0.2], [2.2, my - 0.5], [1.4, my + 0.7], [0, my + 1], [-1.4, my + 0.7]])); l.pinta(`${M}, dientes`, H.blanco, curva([[-1.7, my - 0.32], [0, my - 0.08], [1.7, my - 0.32], [1.3, my + 0.15], [0, my + 0.28], [-1.3, my + 0.15]])); }
  else if (bo === 'pena') l.pinta(`${M}, boca`, '#a14a4a', pincelada([[-1.2, my + 0.35, 0.15], [0, my - 0.05, 0.42], [1.2, my + 0.35, 0.15]]));
  else if (bo === 'cerrada') l.pinta(`${M}, boca`, '#7e2a2e', pincelada([[-1.3, my, 0.15], [0, my + 0.15, 0.45], [1.3, my, 0.15]]));
  else l.pinta(`${M}, boca`, H.rojo, curva([[-0.9, my], [0, my - 0.25], [0.9, my], [0, my + 0.4]]));
  // bigote y piocha
  const bg = r.bigote;
  if (bg) {
    const by = my - 0.85;
    if (bg.forma === 'engominado') l.pinta(`${M}, bigote`, bg.color, par((s) => pincelada(simW([[0.1, by, 0.5], [1.4, by - 0.1, 0.8], [2.8, by - 0.6, 0.5], [3.7, by - 1.6, 0.12]], s))));
    else if (bg.forma === 'fino') l.pinta(`${M}, bigote`, bg.color, par((s) => pincelada(simW([[0.1, by, 0.3], [1.5, by + 0.05, 0.4], [2.4, by + 0.5, 0.1]], s))));
    else if (bg.forma === 'rulos') { l.pinta(`${M}, bigote`, bg.color, par((s) => pincelada(simW([[0.1, by, 0.6], [1.6, by - 0.15, 0.9], [2.9, by + 0.2, 0.6]], s))), par((s) => punto(s * 3.4, by - 0.25, 0.75))); l.raya(`${M}, bigote, rulos`, H.oroOscuro, 0.18, par((s) => punto(s * 3.4, by - 0.25, 0.35))); }
    else l.pinta(`${M}, bigote`, bg.color, par((s) => pincelada(simW([[0.1, by, 0.55], [1.6, by - 0.05, 0.85], [3.1, by + 0.6, 0.7], [4.1, by + 3.2, 0.5], [4.4, by + 6.4, 0.18]], s))));
    if (bg.forma === 'crin') l.raya(`${M}, bigote, trenza`, H.oroOscuro, 0.16, par((s) => [0.9, 1.9, 2.8, 3.4].map((q) => `M${n(s * (3 + q * 0.3))} ${n(by + q * 1.4)}l${n(s * 0.5)} 0.4`).join('')));
  }
  if (r.piocha) l.pinta(`${M}, piocha`, r.piocha, gota([0, my + 0.55], [0, b + 1.6], 0.9));
  if (r.lagrimas) l.pinta(`${M}, lágrimas`, H.blanco, par((s) => gota([s * ex, ey + 1.1], [s * (ex - 0.1), ey + 3], 0.62)), par((s) => gota([s * (ex + 0.7), ey + 3.3], [s * (ex + 0.6), ey + 4.9], 0.5)));
  if (r.tecnica === 'pasta') l.pinta(`${M}, brillo`, '#ffffff', par((s) => gota([s * a * 0.55, Y(0.2)], [s * a * 0.3, Y(0.13)], 0.45)));
};

/* ---------- lo que llevan en la mano ---------- */

/** Mano que empuña algo vertical (una vara, una lanza): el dorso de lado, los cuatro dedos que rodean el palo y el pulgar
 *  encima. `s`: 1 si la mano es la derecha de la pieza (el pulgar mira a la izquierda). Con guante blanco si se pide. */
export const puno = (l: Lienzo, x: number, y: number, color: string = H.piel, nombre = 'Manos', s: 1 | -1 = 1) => {
  const sombra = color === H.piel ? H.pielSombra : '#c9c2b4';
  // el dorso, que viene de la muñeca y queda detrás del palo
  l.pinta(nombre, color, curva([[x + s * 0.4, y + 2.4], [x + s * 1.75, y + 1.4], [x + s * 1.7, y - 1], [x + s * 0.9, y - 1.5], [x, y - 1.3], [x, y + 1.5]]));
  // los cuatro dedos que rodean el palo por delante, cada uno con su nudillo, y el pulgar cruzado encima
  const dedos = [0, 1, 2, 3].map((i) => curva([[x + s * 0.5, y - 0.95 + i * 0.66], [x - s * 0.6, y - 1.05 + i * 0.66], [x - s * 1.3, y - 0.8 + i * 0.66], [x - s * 1.35, y - 0.42 + i * 0.66], [x - s * 0.6, y - 0.36 + i * 0.66], [x + s * 0.5, y - 0.32 + i * 0.66]]));
  l.pinta(nombre, color, ...dedos);
  l.raya(`${nombre}, dedos`, sombra, 0.12, ...dedos, `M${n(x + s * 1.2)} ${n(y - 1.25)}Q${n(x - s * 0.2)} ${n(y - 1.95)} ${n(x - s * 0.95)} ${n(y - 1.35)}`);
};
export const sombrero = (l: Lienzo, o: { y: number; ala: number; copa: number; alto: number; color: string; sombra: string; cinta?: string; nombre?: string; paja?: boolean; hundida?: boolean }) => {
  const N = o.nombre ?? 'Sombrero', { y, ala, copa, alto } = o;
  l.pinta(N, o.color, curva([[-ala, y], [-ala * 0.6, y - 1.6], [0, y - 2], [ala * 0.6, y - 1.6], [ala, y], [ala * 0.6, y + 1.3], [0, y + 1.5], [-ala * 0.6, y + 1.3]]), curva([[-copa, y - 0.6, 1], [-copa * 0.96, y - alto * 0.8], [-copa * 0.7, y - alto], [0, y - alto - (o.hundida ? -0.6 : 0.3)], [copa * 0.7, y - alto], [copa * 0.96, y - alto * 0.8], [copa, y - 0.6, 1]]));
  l.pinta(`${N}, sombra`, o.sombra, curva([[-ala * 0.86, y + 0.55], [0, y + 0.1], [ala * 0.86, y + 0.55], [ala * 0.55, y + 1.3], [0, y + 1.5], [-ala * 0.55, y + 1.3]]), curva([[copa * 0.45, y - 0.7, 1], [copa * 0.7, y - alto * 0.85], [copa * 0.62, y - alto + 0.2], [copa * 0.96, y - alto * 0.8], [copa, y - 0.6, 1]]));
  if (o.hundida) l.raya(`${N}, sombra`, o.sombra, 0.35, `M${n(-copa * 0.5)} ${n(y - alto + 0.2)}Q0 ${n(y - alto + 1.4)} ${n(copa * 0.5)} ${n(y - alto + 0.2)}`);
  if (o.paja) l.raya(`${N}, paja`, o.sombra, 0.14, ...Array.from({ length: Math.floor(alto / 0.7) }, (_, i) => `M${n(-copa * 0.97)} ${n(y - 1.2 - i * 0.7)}H${n(copa * 0.97)}`), `M${n(-ala * 0.8)} ${n(y - 0.9)}Q0 ${n(y - 2.2)} ${n(ala * 0.8)} ${n(y - 0.9)}`);
  if (o.cinta) l.pinta(`${N}, cinta`, o.cinta, `M${n(-copa)} ${n(y - 0.5)}L${n(copa)} ${n(y - 0.5)}L${n(copa * 0.98)} ${n(y - 2)}L${n(-copa * 0.98)} ${n(y - 2)}Z`);
};
export const vara = (x0: number, y0: number, x1: number, y1: number, w: number) => { const L = Math.hypot(x1 - x0, y1 - y0), nx = (-(y1 - y0) / L) * (w / 2), ny = ((x1 - x0) / L) * (w / 2); return `M${n(x0 + nx)} ${n(y0 + ny)}L${n(x1 + nx)} ${n(y1 + ny)}L${n(x1 - nx)} ${n(y1 - ny)}L${n(x0 - nx)} ${n(y0 - ny)}Z`; };
