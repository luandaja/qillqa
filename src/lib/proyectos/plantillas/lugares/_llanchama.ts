// Iquitos: pintar sobre llanchama, la corteza interior del ojé batida hasta volverse tela. El fondo es la fibra misma: clara,
// manchada y con hilos que corren atravesados; nunca queda pareja. Primero se pinta el margen, con la orilla a pulso, y se
// pasa una línea negra; adentro todo lo vivo va suelto y apretado, sin dejar aire. Cada figura es una mancha plana de tinte, se
// llena con rayas, escamas o puntos, y se cierra con línea de huito. No hay sombra ni degradado.
import type { Layer } from '../../../botones/model';
import { azar, capa, contorno, n, trazo, type Nodo, type Pt } from './_dibujo';
import { bg, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { alrededor, contornoFoto, foto, frase, type Pieza } from './_marco';
import { curva, lienzo, ligero, pincelada, punto, type Lienzo } from './_retablo';

/** Huito (negro azulado), achiote (rojo anaranjado), guisador (amarillo), hoja, hoja con barro (verde azulado), barro y la fibra. */
export const TINTE = { huito: '#1d1a20', achiote: '#c9431f', guisador: '#e5a51f', hoja: '#5c7f35', monte: '#2f5136', agua: '#4f7f80', barro: '#7d4429', fibra: '#d3a878', clara: '#f3dfb9' } as const;

const pinta = (nombre: string, color: string, ...d: string[]) => capa(nombre, color, ligero(d.join(''), 10)), raya = (nombre: string, color: string, w: number, ...d: string[]) => trazo(nombre, color, w, ligero(d.join(''), 10));
/** La tela: manchas largas en el sentido de la fibra y tres tandas de hilos. `g` es hacia dónde corre (grados). */
export const llanchama = (semilla: number, g = -14): Layer[] => {
  const r = azar(semilla), a = (g * Math.PI) / 180, u = Math.cos(a), v = Math.sin(a);
  const mancha = (w: number, h: number) => { const x = r(-27, 27), y = r(-27, 27); return curva([[0, 0], [0.3, -1], [0.75, -0.7], [1, 0.1], [0.6, 0.9], [0.25, 0.6]].map(([s, t]): Nodo => { const X = (s - 0.5) * w * r(0.85, 1.15), Y = t * h * r(0.6, 1.2); return [x + X * u - Y * v, y + X * v + Y * u]; })); };
  const hilos = (k: number, l0: number, l1: number) => Array.from({ length: k }, () => { const x = r(-29, 25), y = r(-28, 30), l = r(l0, l1), q = r(-1.3, 1.3), d = r(-0.4, 0.4); return `M${n(x)} ${n(y)}q${n(l * 0.5 * u - q * v)} ${n(l * 0.5 * v + q * u)} ${n(l * (u - d * v))} ${n(l * (v + d * u))}`; });
  return [pinta('Fibra, manchas claras', '#dfba8c', ...Array.from({ length: 7 }, () => mancha(r(14, 26), r(1.4, 3.4)))), pinta('Fibra, manchas pardas', '#c39564', ...Array.from({ length: 6 }, () => mancha(r(10, 22), r(0.8, 2)))),
    raya('Fibra, hilos claros', '#ecd0a4', 0.12, ...hilos(22, 2.5, 7.5)), raya('Fibra, hilos pardos', '#a87a4c', 0.09, ...hilos(16, 2, 6.5))];
};
/** Ventana irregular del margen, de afuera hacia adentro. */
const orilla = (x0: number, y0: number, x1: number, y1: number, semilla: number, tiembla: number): Nodo[] => { const r = azar(semilla), q = (x: number, y: number): Nodo => [x + r(-tiembla, tiembla), y + r(-tiembla, tiembla)], m = 4.6;
  const lado = (a: number, b: number) => [0.2, 0.4, 0.6, 0.8].map((t) => a + (b - a) * t);
  return [q(x0 + m, y0), ...lado(x0 + m, x1 - m).map((x) => q(x, y0)), q(x1 - m, y0), q(x1 - 1.2, y0 + 1.2), q(x1, y0 + m), ...lado(y0 + m, y1 - m).map((y) => q(x1, y)), q(x1, y1 - m), q(x1 - 1.2, y1 - 1.2), q(x1 - m, y1), ...lado(x1 - m, x0 + m).map((x) => q(x, y1)), q(x0 + m, y1), q(x0 + 1.2, y1 - 1.2), q(x0, y1 - m), ...lado(y1 - m, y0 + m).map((y) => q(x0, y)), q(x0, y0 + m), q(x0 + 1.2, y0 + 1.2)]; };
/** Esquina de arriba donde la tela se mete para que el texto corra por el margen: hasta dónde llega el texto por arriba y por el costado. */
interface Rincon { lado: 'izquierda' | 'derecha'; arriba: number; costado: number; adentro?: number; /** Texto corto: basta con redondear más la esquina. */ radio?: number }
/** La orilla con esa esquina metida: se quitan los puntos que caen ahí y la mano da la vuelta más adentro. */
const metida = (o: Nodo[], l: number, { lado, arriba, costado, adentro = 19.8, radio }: Rincon): Nodo[] => {
  const s = lado === 'izquierda' ? -1 : 1, a = adentro, fuera = ([x, y]: Nodo) => !((s * x > arriba - 3.4 && y < -l + 3) || (s * x > l - 3 && y < -costado + 3.4));
  const nuevos: Nodo[] = radio ? [0, 18, 36, 54, 72, 90].map((g): Nodo => { const t = (g * Math.PI) / 180, c = l - radio; return [s * (c + Math.sin(t) * radio), -c - Math.cos(t) * radio]; }) : [[s * (arriba - 2.8), -l], [s * (arriba - 0.9), -(l + a) / 2], [s * (arriba + 0.7), -a], [s * (a - 3.2), -a + 0.1], [s * (a - 0.9), -a + 0.9], [s * (a - 0.1), -a + 3.2], [s * a, -costado - 0.7], [(s * (l + a)) / 2, -costado + 0.9], [s * l, -costado + 2.8]], resto = o.filter(fuera);
  if (s < 0) return [...nuevos.reverse(), ...resto]; // la vuelta empieza arriba a la izquierda
  const k = resto.findIndex(([x, y]) => x > l - 3 && y > -l + 3); return [...resto.slice(0, k), ...nuevos, ...resto.slice(k)]; };
/** Verde de monte del margen, del zócalo y del marco: uno solo en toda la ciudad. */
const MARGEN = '#2b4a34', BORDE = 21.3;
/** El margen pintado: la tela asoma con su orilla a pulso y llega hasta el zócalo; en una esquina se mete para dejarle sitio al rótulo. */
export const margen = (semilla: number, rincon?: Rincon): Layer[] => {
  const tela = orilla(-BORDE, -BORDE, BORDE, 15, semilla, 0.28), borde = curva(rincon ? metida(tela, BORDE, rincon) : tela);
  const l = lienzo(); l.cubre('Margen pintado', MARGEN, TINTE.huito, 0.5, `M-30 -30V30H30V-30Z${borde}`); return l.capas();
};
/** Línea de huito: grosor casi parejo, con el pulso del palito. */
export const linea = (pts: readonly Nodo[], w: number, semilla = 1, cerrada = false): string => {
  const r = azar(semilla);
  if (!cerrada) { const m = contorno(pts, true, 2); return pincelada(m.map(([x, y], i) => [x, y, (i === 0 || i === m.length - 1 ? 0.7 : 1) * w * r(0.82, 1.18)])); }
  // cada tramo con su punto medio; entre dos esquinas el tramo es recto
  const k = pts.length, at = (i: number) => pts[(i + k) % k], tan = (i: number): Pt => at(i)[2] ? [0, 0] : [(at(i + 1)[0] - at(i - 1)[0]) / 2, (at(i + 1)[1] - at(i - 1)[1]) / 2];
  const m: Nodo[] = pts.flatMap((p, i): Nodo[] => { const q = at(i + 1), a = tan(i), b = tan(i + 1); return p[2] && q[2] ? [p] : [p, [(p[0] + q[0]) / 2 + (a[0] - b[0]) / 8, (p[1] + q[1]) / 2 + (a[1] - b[1]) / 8]]; });
  const lado = (s: 1 | -1, anchos: number[]): Nodo[] => m.map(([x, y, e], i) => { const A = m[(i + m.length - 1) % m.length], B = m[(i + 1) % m.length], d1 = Math.hypot(x - A[0], y - A[1]) || 1, d2 = Math.hypot(B[0] - x, B[1] - y) || 1, n1: Pt = [(y - A[1]) / d1, (A[0] - x) / d1], n2: Pt = [(B[1] - y) / d2, (x - B[0]) / d2], l = Math.hypot(n1[0] + n2[0], n1[1] + n2[1]) || 1, u = (n1[0] + n2[0]) / l, v = (n1[1] + n2[1]) / l, g = (s * anchos[i]) / 2 * Math.min(1.7, 1 / Math.max(0.2, u * n1[0] + v * n1[1])); return e ? [x + u * g, y + v * g, 1] : [x + u * g, y + v * g]; });
  const anchos = m.map(() => w * r(0.82, 1.18)); // una de las dos orillas va al revés: por eso queda el aro
  return curva(lado(1, anchos)) + invertir(curva(lado(-1, anchos)));
};
/** La misma curva cerrada recorrida al revés (para abrir un hueco). */
const invertir = (d: string): string => { const t = [...d.matchAll(/[MCL]([^MCLZ]+)/g)].map((m) => m[1].trim().split(/\s+/).map(Number)), cmd = [...d.matchAll(/[MCL]/g)].map((m) => m[0]);
  let s = `M${t[t.length - 1].slice(-2).join(' ')}`; for (let i = t.length - 1; i > 0; i--) { const p = t[i], a = t[i - 1].slice(-2); s += cmd[i] === 'L' ? `L${a.join(' ')}` : `C${p[2]} ${p[3]} ${p[0]} ${p[1]} ${a.join(' ')}`; } return s + 'Z'; };

/** Las rayas de cada tinte van en otro tinte, no en negro: el huito queda para el contorno. */
const NERVIO: Record<keyof typeof TINTE, string> = { huito: '#f3dfb9', achiote: '#f3dfb9', guisador: '#a8501f', hoja: '#2f5136', monte: '#86a04a', agua: '#f3dfb9', barro: '#f3dfb9', fibra: '#7d4429', clara: '#c9431f' };
/** Ancho relativo de un perfil en `t`, para que una raya nunca pase del borde. */
export const perfil = (p: readonly (readonly [t: number, w: number])[], t: number): number => { const i = Math.max(1, p.findIndex(([u]) => u >= t)), [a, x] = p[i - 1], [b, y] = p[i]; return x + ((y - x) * (t - a)) / (b - a); };
const HOJA = [[0, 0], [0.18, 0.62], [0.42, 1], [0.7, 0.78], [1, 0]] as const;
/** Hoja del monte: mancha de tinte, línea de huito, nervio y rayas a los lados. */
export const hojaMonte = (l: Lienzo, [ax, ay]: Pt, [bx, by]: Pt, w: number, comba: number, tinte: keyof typeof TINTE, k = 6, grupo = '') => {
  const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, en = (t: number, v: number): Pt => { const h = 4 * t * (1 - t) * comba + v * w; return [ax + ux * L * t - uy * h, ay + uy * L * t + ux * h]; };
  const b: Nodo[] = [[...en(0, 0), 1], en(0.18, 0.62), en(0.42, 1), en(0.7, 0.78), [...en(1, 0), 1], en(0.7, -0.78), en(0.42, -1), en(0.18, -0.62)];
  l.cubre(`Hojas${grupo}, ${tinte}`, TINTE[tinte], TINTE.huito, 0.32, curva(b)); l.raya(`Hojas${grupo}, nervios ${tinte}`, NERVIO[tinte], 0.28, curva([en(0.03, 0), en(0.5, 0), en(0.95, 0)], true), ...Array.from({ length: k }, (_, i) => { const t = 0.14 + (i * 0.68) / k, q = 0.72 * perfil(HOJA, t + 0.12); return [1, -1].map((s) => curva([en(t, 0), en(t + 0.12, s * q)], true)).join(''); }));
};
/** Pececito: cuerpo, cola en dos puntas y agalla. `g` en grados; `s` = largo. */
export const pececito = (l: Lienzo, x: number, y: number, g: number, s: number, tinte: keyof typeof TINTE, grupo = '') => {
  const a = (g * Math.PI) / 180, c = Math.cos(a) * s, d = Math.sin(a) * s, en = (u: number, v: number): Pt => [x + u * c - v * d, y + u * d + v * c];
  const b: Nodo[] = [[...en(0.5, 0.02), 1], en(0.3, -0.16), en(0.02, -0.21), en(-0.26, -0.07), [...en(-0.52, -0.24), 1], en(-0.42, 0), [...en(-0.5, 0.24), 1], en(-0.26, 0.07), en(0.02, 0.2), en(0.3, 0.15)];
  l.cubre(`Peces${grupo}, ${tinte}`, TINTE[tinte], TINTE.huito, 0.3, curva(b)); l.raya(`Peces${grupo}, rayas`, TINTE.huito, 0.22, `M${en(0.34, -0.03).map(n).join(' ')}h.12`, curva([en(0.24, -0.16), en(0.18, 0), en(0.24, 0.15)], true), ...[0.06, -0.13].map((u) => curva([en(u, -0.15 + Math.abs(u) * 0.2), en(u - 0.04, 0), en(u, 0.14 - Math.abs(u) * 0.2)], true)));
};
/** Agua: rayas onduladas sueltas. */
export const aguas = (l: Lienzo, pts: readonly (readonly [x: number, y: number, largo: number])[], color: string = TINTE.agua, w = 0.36, nombre = 'Agua') => l.raya(nombre, color, w, ...pts.map(([x, y, s]) => { const k = Math.max(2, Math.round(s / 2)); return `M${n(x)} ${n(y)}${Array.from({ length: k }, (_, i) => `q${n(s / k / 2)} ${i % 2 ? 0.7 : -0.7} ${n(s / k)} 0`).join('')}`; }));
/** Aparta el orden de las capas de hojas y peces. */
export const fondoVivo = (l: Lienzo, grupo = '') => {
  for (const t of ['hoja', 'monte', 'guisador', 'achiote', 'agua'] as const) l.cubre(`Hojas${grupo}, ${t}`, TINTE[t], TINTE.huito, 0.32);
  for (const t of ['guisador', 'achiote', 'agua', 'clara'] as const) l.cubre(`Peces${grupo}, ${t}`, TINTE[t], TINTE.huito, 0.3); l.raya(`Peces${grupo}, rayas`, TINTE.huito, 0.22);
};
/** Puntos en fila a lo largo de una curva; se pintan con `raya`, y su grosor es el tamaño del punto. */
export const puntos = (pts: readonly Nodo[], cada: number): string => { const m = contorno(pts, true, 8); let resto = 0, d = ''; for (let i = 1; i < m.length; i++) { const l = Math.hypot(m[i][0] - m[i - 1][0], m[i][1] - m[i - 1][1]); let s = cada - resto; while (s <= l) { const t = s / l; d += `M${n(m[i - 1][0] + (m[i][0] - m[i - 1][0]) * t)} ${n(m[i - 1][1] + (m[i][1] - m[i - 1][1]) * t)}h0.01`; s += cada; } resto = l - (s - cada); } return d; };


/** Letras de un palo parejo, en un cuadro de alto 1; se pintan con `raya`. */
const LETRA: Record<string, [ancho: number, ...Nodo[][]]> = {
  I: [0.06, [[0.03, 0], [0.01, 0.5], [0.04, 1]]], Q: [0.78, [[0.39, 0], [0.1, 0.17], [0, 0.5], [0.1, 0.84], [0.38, 1], [0.64, 0.84], [0.74, 0.5], [0.65, 0.15], [0.39, 0]], [[0.46, 0.68], [0.62, 0.86], [0.84, 1.06]]],
  U: [0.68, [[0.02, 0], [0, 0.5], [0.1, 0.87], [0.34, 1], [0.58, 0.87], [0.67, 0.5], [0.66, 0]]], T: [0.76, [[0, 0.04], [0.38, 0], [0.76, 0.04]], [[0.38, 0.02], [0.37, 0.5], [0.39, 1]]],
  O: [0.76, [[0.39, 0], [0.1, 0.17], [0, 0.5], [0.12, 0.85], [0.37, 1], [0.64, 0.84], [0.75, 0.5], [0.65, 0.15], [0.39, 0]]], S: [0.64, [[0.63, 0.15], [0.36, 0], [0.06, 0.15], [0.1, 0.4], [0.54, 0.57], [0.63, 0.82], [0.34, 1], [0, 0.86]]],
};
const nombre = (s: string, y: number, h: number, aire: number): string => { let x = -[...s].reduce((a, c) => a + LETRA[c][0] * h + aire, -aire) / 2, d = ''; for (const c of s) { const [w, ...ts] = LETRA[c]; d += ts.map((t) => { const p = t.map(([a, b]): Nodo => [x + a * h, y + b * h]), redonda = t[0][0] === t[t.length - 1][0]; return curva(redonda ? p.slice(1) : p, !redonda); }).join(''); x += w * h + aire; } return ligero(d); };

/** Lo que se repite igual en las piezas de Iquitos para que encajen en cuadrícula: en cada costado, media hoja de victoria regia vista desde
 *  arriba, con su flor; arriba y abajo, tres hojas del monte que pasan de una pieza a la otra. El zócalo es del verde del margen, con su
 *  línea de huito, una fila de puntos (uno cada 2,5 mm) y el nombre en fibra clara. */
export const union = (): Layer[] => {
  const l = lienzo(), z = lienzo(), b = lienzo(), T = TINTE, lados = [-25, 25], Y = 5.4, G = 'Victoria de unión';
  const cada = (k: number, f: (u: number, v: number, g: number) => string) => Array.from({ length: k }, (_, i) => { const g = ((i + 0.5) * 2 * Math.PI) / k; return f(Math.cos(g), Math.sin(g), g); });
  for (const x of lados) {
    const en = (u: number, v: number, r: number) => `${n(x + u * r)} ${n(Y + v * r)}`;
    l.cubre(`${G}, canto`, T.achiote, T.huito, 0.42, punto(x, Y, 4.7)); l.cubre(`${G}, plato`, T.hoja, T.huito, 0.36, punto(x, Y, 3.95));
    l.raya(`${G}, nervios`, T.huito, 0.3, ...cada(12, (u, v) => `M${en(u, v, 2)}L${en(u, v, 3.7)}`)); l.raya(`${G}, puntos`, T.guisador, 0.5, ...cada(12, (_u, _v, g) => `M${en(Math.cos(g + Math.PI / 12), Math.sin(g + Math.PI / 12), 3.3)}h.01`));
    l.cubre(`${G}, flor`, T.clara, T.huito, 0.28, ...cada(8, (u, v) => `M${en(u, v, 0.3)}Q${n(x + u * 1.9 - v * 1.5)} ${n(Y + v * 1.9 + u * 1.5)} ${en(u, v, 2.85)}Q${n(x + u * 1.9 + v * 1.5)} ${n(Y + v * 1.9 - u * 1.5)} ${en(u, v, 0.3)}Z`)); l.cubre(`${G}, corazón`, T.achiote, T.huito, 0.25, punto(x, Y, 0.72));
  }
  z.pinta('Zócalo', MARGEN, 'M-30 12.4H30V30H-30Z'); z.raya('Zócalo, línea', T.huito, 0.55, 'M-30 12.4H30'); z.raya('Zócalo, puntos', T.guisador, 0.95, ...Array.from({ length: 24 }, (_, i) => `M${-28.75 + i * 2.5} 14.2h.01`));
  z.cubre('Hojas de unión, achiote', T.achiote, T.huito, 0.32); z.cubre('Hojas de unión, guisador', T.guisador, T.huito, 0.32);
  for (const y of lados) for (const x of [-4.2, 0, 4.2]) { z.cubre(`Hojas de unión, ${x ? 'achiote' : 'guisador'}`, x ? T.achiote : T.guisador, T.huito, 0.32, `M${x} ${n(y - 2.9)}C${n(x + 1.9)} ${n(y - 1.1)} ${n(x + 1.9)} ${n(y + 1.1)} ${x} ${n(y + 2.9)}C${n(x - 1.9)} ${n(y + 1.1)} ${n(x - 1.9)} ${n(y - 1.1)} ${x} ${n(y - 2.9)}Z`); z.raya(`Hojas de unión, nervios${x ? '' : ' del medio'}`, x ? T.clara : NERVIO.guisador, 0.28, `M${x} ${n(y - 2)}V${n(y + 2)}`, ...[-1, 0, 1].map((d) => `M${n(x - 0.8)} ${n(y + d - 0.6)}L${x} ${n(y + d)}L${n(x + 0.8)} ${n(y + d - 0.6)}`)); }
  // en su lugar, un cardumen: cuatro peces por pieza y agua entre uno y otro
  fondoVivo(b); for (let i = -2; i < 2; i++) pececito(b, 6.25 + i * 12.5, 18.9, 0, 8, i % 2 ? 'achiote' : 'guisador');
  aguas(b, [-25, -12.5, 0, 12.5, 25].flatMap((x) => [17.8, 20.2].map((y) => [x - 1.5, y, 3] as const)), T.clara, 0.36);
  return [...l.capas(), ...z.capas(), trazo(NOMBRE, T.clara, 0.95, nombre('IQUITOS', 16.8, 4.1, 1.75)), ...b.capas().map((x) => ({ ...x, name: `${FRANJA}, ${x.name.toLowerCase()}`, hidden: true }))];
};
/** La foto con marco: puesta sobre una tira de llanchama, con la línea de huito y la fila de puntos del margen. */
export const conFoto = (p: Pieza): Made => {
  // el pulso se repite cada 50 mm, así la tira sigue en la otra mitad
  const pulso = (c: readonly Pt[]): string => { const o: Nodo[] = []; c.slice(1).forEach(([u, v], i) => { const [x, y] = c[i], k = Math.max(1, Math.round(Math.hypot(u - x, v - y) / 2.5)); for (let j = i ? 1 : 0; j <= k; j++) { const a = x + ((u - x) * j) / k, b = y + ((v - y) * j) / k, q = 0.12 * Math.sin(((a + b) * 6 * Math.PI) / 25); o.push(u === x ? [a + q, b] : [a, b + q]); } }); return curva(o, true); };
  const tira = contornoFoto(p, 0.9).map(pulso);
  return { bg: bg({ a: MARGEN }), layers: [raya('Marco, línea', TINTE.huito, 2.9, ...tira), raya('Marco, llanchama', TINTE.fibra, 2, ...tira), raya('Marco, puntos', TINTE.guisador, 0.95, ...alrededor(p, 3.5).filter(({ y, g }) => g !== 90 || y < 0).map(({ x, y }) => `M${n(x)} ${n(y)}h.01`)),
    ...union(), raya('Marco, filo', TINTE.huito, 0.4, ...contornoFoto(p, 0.15).map((c) => curva(c.map(([x, y]): Nodo => [x, y, 1]), true))), foto(p), ...frase(p, TINTE.clara, MARGEN)] };
};
/** Solo el título: la ciudad en dos renglones, pintada en achiote sobre la llanchama. */
export const titulo = (): Made => {
  const d = nombre('IQUI', -15.9, 9.4, 4.1) + nombre('TOS', -0.5, 9.4, 4.6);
  return { bg: bg({ a: TINTE.fibra }), layers: [...llanchama(77, -16), ...margen(33), trazo(`${TITULO}, huito`, TINTE.huito, 3.3, d), trazo(TITULO, TINTE.achiote, 2.5, d), trazo(`${TITULO}, raya`, TINTE.clara, 0.4, d), ...conTitulo(union())] };
};
