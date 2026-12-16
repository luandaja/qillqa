// Huánuco: la cerámica de Kotosh y Shillacoto (fases Wairajirca y Kotosh, h. 1800–800 a. C.), la más antigua de la cuenca. Reglas, del informe de
// excavación de la Universidad de Tokio (Izumi, Cuculiza y Kano, «Excavations at Shillacoto, Huánuco, Peru», Bulletin 3, 1972, texto y láminas 27–52):
//   · el barro va pulido y oscuro: negro, pardo o con engobe rojo. La figura es ese mismo barro bruñido; no se pinta, se recorta;
//   · el dibujo es SURCO ancho y parejo, y el surco se rellena, ya cocida la pieza, con polvo rojo, blanco o amarillo. No hay contorno negro;
//   · las líneas van en familia: rectángulos, arcos y óvalos uno dentro de otro, del borde al corazón de la figura;
//   · las zonas se llenan con hileras de puntos, círculo con punto, triángulos seguidos y escalones; lo excavado va de un solo color;
//   · todo cuelga de bandas horizontales entre dos rayas. El pigmento es polvo: está gastado a trechos.
// La planta sale del frasco de la lám. 47-2 (tallo recto y arcos que caen a los lados) y el ave, de las láms. 31-3 y 31-6 (ojo en aros y cuello rayado).
import type { Layer } from '../../../botones/model';
import { azar, type Pt } from './_dibujo';
import { pila, raya } from './_mate';
import { bg, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { contornoFoto, foto, frase, type Pieza } from './_marco';

export const BARRO = { negro: '#1f1613', bruno: '#33221b', pardo: '#5a3424', rojo: '#8d3420', ante: '#b98b5c' } as const;
export const POLVO = { blanco: '#f2e6cf', amarillo: '#e5a92e', rojo: '#cf4526' } as const;
export type Polvo = keyof typeof POLVO;

export const losa = (semilla: number) => {
  const l0 = pila(), r = azar(semilla); let dy = 0;
  const l: typeof l0 = { capas: l0.capas, pon: (name, e, ...fs) => { l0.pon(name, e, ...(dy ? fs.map((f) => f.map(([x, y]): Pt => [x, y + dy])) : fs)); return l; } };
  const s = {
    ...l,
    /** Lo que sigue se dibuja `n` mm más abajo. */
    baja: (n: number) => { dy = n; return s; },
    /** Surco relleno de polvo. */
    surco: (name: string, c: Polvo, w: number, ...fs: (readonly Pt[])[]) => { l.pon(name, { linea: POLVO[c], w }, ...fs); return s; },
    /** Zona excavada, llena de un color. */
    zona: (name: string, color: string, ...fs: (readonly Pt[])[]) => { l.pon(name, { fill: color }, ...fs); return s; },
    /** Figura de barro bruñido, separada del campo por su surco. */
    bulto: (name: string, barro: string, c: Polvo, w: number, ...fs: (readonly Pt[])[]) => { l.pon(name, { fill: barro, linea: POLVO[c], w }, ...fs); return s; },
    /** Punzonado: puntos en hilera. */
    puntos: (name: string, c: Polvo, w: number, ps: readonly Pt[]) => { l.pon(name, { linea: POLVO[c], w }, ...ps.map(([x, y]): Pt[] => [[x, y], [x + 0.04, y]])); return s; },
    /** Círculo con punto. */
    ojo: (name: string, c: Polvo, x: number, y: number, R: number, w: number, punto: Polvo = c) => { l.pon(name, { linea: POLVO[c], w }, aro(x, y, R)); s.puntos(`${name}, punto`, punto, R * 0.95, [[x, y]]); return s; },
    /** Huellas del bruñido: pasadas del guijarro, apenas más claras. Arriba a la izquierda no, que ahí va el pie. */
    brunido: (color: string, k = 26) => { l.pon('Bruñido', { linea: color, w: 0.5 }, ...Array.from({ length: k }, (): Pt[] => { const x = r(-28, 16), y = r(-27, 27), a = r(5, 15); return [[x, y], [x + a / 2, y + r(-0.3, 0.3)], [x + a, y + r(-0.4, 0.4)]]; }).filter(([[x, y]]) => x > -2 || y > -8)); return s; },
    /** Desgaste: pedacitos donde el polvo se cayó y asoma el barro. */
    gasto: (color: string, k = 70): Layer[] => { l.pon('Polvo gastado', { fill: color }, ...Array.from({ length: k }, (): Pt[] => { const x = r(-25, 25), y = r(-25, 25), q = r(0.1, 0.26), t = r(0, 6); return [0, 1.6, 2.9, 4.5].map((u): Pt => [x + Math.cos(t + u) * q * r(0.7, 1.7), y + Math.sin(t + u) * q]); }).filter(([[x, y]]) => Math.max(Math.abs(x), -y) < 19.4 || y > 0)); return l.capas(); },
  };
  return s;
};
export const cierra = (f: readonly Pt[]): Pt[] => [...f, f[0]];
export const aro = (x: number, y: number, r: number, k = 22, ry = r): Pt[] => Array.from({ length: k + 1 }, (_, i): Pt => [x + Math.cos((i / k) * 6.2832) * r, y + Math.sin((i / k) * 6.2832) * ry]);
export const caja = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]];
export const recta = (y: number, x0 = -29, x1 = 29): Pt[] => [[x0, y], [(x0 + x1) / 2, y + 0.08], [x1, y]];
/** El mismo contorno convexo, `k` mm más adentro. */
export const adentro = (f: readonly Pt[], k: number): Pt[] => { const a = f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0) > 0 ? 1 : -1, n = f.length;
  const lado = (i: number) => { const p = f[(i + n) % n], q = f[(i + n + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = (-(q[1] - p[1]) / l) * a, ny = ((q[0] - p[0]) / l) * a; return { x: p[0] + nx * k, y: p[1] + ny * k, dx: (q[0] - p[0]) / l, dy: (q[1] - p[1]) / l }; };
  return f.map((_, i) => { const p = lado(i - 1), q = lado(i), d = p.dx * q.dy - p.dy * q.dx; if (Math.abs(d) < 0.05) return [q.x, q.y]; const t = ((q.x - p.x) * q.dy - (q.y - p.y) * q.dx) / d; return [p.x + p.dx * t, p.y + p.dy * t]; }); };
/** Grecas de rectángulos uno dentro de otro (lám. 30-4). */
export const nidos = (x0: number, y0: number, x1: number, y1: number, n: number, paso: number): Pt[][] => Array.from({ length: n }, (_, i) => caja(x0 + i * paso, y0 + i * paso, x1 - i * paso, y1 - i * paso));

// ---- letras: surco parejo de extremos redondos; la O y la A llevan el punto del círculo con punto
const P = (...p: Pt[]) => p;
const L: Record<string, { w: number; t: Pt[][]; p?: Pt }> = {
  H: { w: 0.66, t: [P([0, 0], [0, 1]), P([0.66, 0], [0.66, 1]), P([0, 0.5], [0.66, 0.5])] }, N: { w: 0.7, t: [P([0, 1], [0, 0], [0.7, 1], [0.7, 0])] },
  U: { w: 0.68, t: [raya([0, 0, 1], [0, 0.6], [0.1, 0.88], [0.34, 1], [0.58, 0.88], [0.68, 0.6], [0.68, 0, 1])] }, A: { w: 0.78, t: [P([0, 1], [0.39, 0], [0.78, 1])], p: [0.39, 0.76] },
  C: { w: 0.72, t: [Array.from({ length: 15 }, (_, i): Pt => { const a = ((-48 - (i / 14) * 264) * Math.PI) / 180; return [0.48 + Math.cos(a) * 0.48, 0.5 + Math.sin(a) * 0.5]; })] }, O: { w: 1, t: [aro(0.5, 0.5, 0.5, 22)], p: [0.5, 0.5] },
};
/** HUÁNUCO, con su tilde. Devuelve los surcos y los puntos. */
export const letras = (s: string, cx: number, y: number, h: number, aire: number): { surcos: Pt[][]; puntos: Pt[] } => {
  const base = (c: string) => (c === 'Á' ? 'A' : c), ancho = [...s].reduce((a, c) => a + L[base(c)].w * h + aire, -aire), surcos: Pt[][] = [], puntos: Pt[] = []; let x = cx - ancho / 2;
  for (const c of s) { const g = L[base(c)], en = ([a, b]: Pt): Pt => [x + a * h, y + b * h]; surcos.push(...g.t.map((t) => t.map(en))); if (g.p) puntos.push(en(g.p)); if (c === 'Á') surcos.push([en([0.38, -0.3]), en([0.62, -0.5])]); x += g.w * h + aire; }
  return { surcos, puntos };
};

/** Lo que se repite igual en las piezas de Huánuco para que encajen en cuadrícula, en cualquier orden: el zócalo con su hilera de
 *  triángulos (el paso, 5 mm, entra justo en los 50), el nombre a la misma altura, en cada costado media greca y, arriba y abajo,
 *  media hilera de rombos: la otra mitad está en la pieza vecina. */
export const union = (): Layer[] => {
  const l = losa(1), lados = [-25, 25];
  l.bulto('Greca de unión', BARRO.negro, 'blanco', 0.75, ...lados.map((x) => caja(x - 5, -4, x + 5, 10).slice(0, -1)));
  l.surco('Greca de unión, rojo', 'rojo', 0.85, ...lados.map((x) => caja(x - 3.4, -2.4, x + 3.4, 8.4)));
  l.surco('Greca de unión, amarillo', 'amarillo', 0.85, ...lados.map((x) => caja(x - 1.8, -0.8, x + 1.8, 6.8)));
  l.zona('Zócalo', BARRO.negro, [[-29, 12.4], [29, 12.4], [29, 29], [-29, 29]]);
  l.zona('Triángulos del zócalo', POLVO.rojo, ...Array.from({ length: 13 }, (_, i): Pt[] => { const x = -30 + i * 5; return [[x - 1.9, 15.1], [x, 12.9], [x + 1.9, 15.1]]; }));
  l.surco('Zócalo, raya', 'blanco', 0.75, [[-29, 12.4], [29, 12.4]]);
  l.bulto('Rombos de unión', POLVO.rojo, 'blanco', 0.5, ...lados.flatMap((y) => [-5, 0, 5].map((x): Pt[] => [[x - 2.1, y], [x, y - 2.1], [x + 2.1, y], [x, y + 2.1]])));
  const t = letras('HUÁNUCO', 0, 17.7, 3.9, 2.05); l.surco(NOMBRE, 'blanco', 1.2, ...t.surcos); l.puntos(`${NOMBRE}, puntos`, 'amarillo', 1.45, t.puntos);
  // en su lugar, rectángulos uno dentro de otro, cinco por pieza: entre uno y otro pasa el corte
  const b = losa(1), xs = [-30, -20, -10, 0, 10, 20, 30];
  b.surco(`${FRANJA}, rojo`, 'rojo', 0.8, ...xs.map((x) => caja(x - 4.1, 16.6, x + 4.1, 21.8)));
  b.surco(`${FRANJA}, amarillo`, 'amarillo', 0.8, ...xs.map((x) => caja(x - 2.4, 18.2, x + 2.4, 20.2)));
  return [...l.capas(), ...b.capas().map((x) => ({ ...x, hidden: true }))];
};
/** La foto con marco: las líneas en familia de Kotosh, una dentro de otra. */
export const conFoto = (p: Pieza): Made => {
  const marco = losa(1), filo = losa(1);
  marco.surco('Marco, rojo', 'rojo', 0.85, ...contornoFoto(p, 2.1)); marco.surco('Marco, amarillo', 'amarillo', 0.85, ...contornoFoto(p, 3.7));
  filo.surco('Marco, filo', 'blanco', 0.75, ...contornoFoto(p, 0.3));
  return { bg: bg({ a: BARRO.negro }), layers: [...marco.capas(), ...union(), ...filo.capas(), foto(p), ...frase(p, POLVO.blanco, BARRO.negro)] };
};
/** Solo el título: la ciudad en dos renglones, con surco blanco, relleno rojo y corazón amarillo, y los triángulos que cuelgan del borde. */
export const titulo = (): Made => {
  const l = losa(31), huan = letras('HUA', 0, -15.8, 11.6, 4.7), nuco = letras('NUCO', 0, 1.1, 7.7, 3.5), surcos = [...huan.surcos, [[12.6, -17.9], [15, -19.4]] as Pt[], ...nuco.surcos], puntos = [...huan.puntos, ...nuco.puntos];
  for (const s of [-1, 1]) l.zona('Triángulos', POLVO.rojo, [[s * 15.4, -29], [s * 20.2, -29], [s * 17.8, -22.6]], [[s * 19.6, -29], [s * 24.4, -29], [s * 22, -18.4]]);
  l.surco(TITULO, 'blanco', 3.1, ...surcos); l.surco(`${TITULO}, rojo`, 'rojo', 2.2, ...surcos); l.surco(`${TITULO}, amarillo`, 'amarillo', 0.65, ...surcos);
  l.puntos(`${TITULO}, puntos`, 'amarillo', 2.2, puntos);
  return { bg: bg({ a: BARRO.negro }), layers: [...l.gasto(BARRO.negro, 40), ...conTitulo(union())] };
};
