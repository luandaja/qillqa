// Iquitos: pintar sobre llanchama, la corteza interior del ojé batida hasta volverse tela. El fondo es la fibra misma: clara,
// manchada y con hilos que corren atravesados; nunca queda pareja. Primero se pinta de pardo el margen, con la orilla a pulso, y se
// pasa una línea negra; adentro todo lo vivo va suelto y apretado, sin dejar aire. Cada figura es una mancha plana de tinte, se
// llena con rayas, escamas o puntos, y se cierra con línea de huito. No hay sombra ni degradado.
import type { Layer } from '../../../botones/model';
import { azar, capa, contorno, n, trazo, type Nodo, type Pt } from './_dibujo';
import { curva, letras, ligero, pincelada, type Lienzo } from './_retablo';

/** Huito (negro azulado), achiote (rojo anaranjado), guisador (amarillo), hoja, hoja con barro (verde azulado), barro y la fibra. */
export const TINTE = { huito: '#1d1a20', achiote: '#c9431f', guisador: '#e5a51f', hoja: '#5c7f35', monte: '#2f5136', agua: '#4f7f80', barro: '#7d4429', fibra: '#d3a878', clara: '#f3dfb9' } as const;

const pinta = (nombre: string, color: string, ...d: string[]) => capa(nombre, color, ligero(d.join(''), 10)), raya = (nombre: string, color: string, w: number, ...d: string[]) => trazo(nombre, color, w, ligero(d.join(''), 10));
/** La tela: manchas largas en el sentido de la fibra y tres tandas de hilos. `g` es hacia dónde corre (grados). */
export const llanchama = (semilla: number, g = -14): Layer[] => {
  const r = azar(semilla), a = (g * Math.PI) / 180, u = Math.cos(a), v = Math.sin(a);
  const mancha = (w: number, h: number) => { const x = r(-27, 27), y = r(-27, 27); return curva([[0, 0], [0.3, -1], [0.75, -0.7], [1, 0.1], [0.6, 0.9], [0.25, 0.6]].map(([s, t]): Nodo => { const X = (s - 0.5) * w * r(0.85, 1.15), Y = t * h * r(0.6, 1.2); return [x + X * u - Y * v, y + X * v + Y * u]; })); };
  const hilos = (k: number, l0: number, l1: number) => Array.from({ length: k }, () => { const x = r(-29, 25), y = r(-28, 30), l = r(l0, l1), q = r(-1.3, 1.3), d = r(-0.4, 0.4); return `M${n(x)} ${n(y)}q${n(l * 0.5 * u - q * v)} ${n(l * 0.5 * v + q * u)} ${n(l * (u - d * v))} ${n(l * (v + d * u))}`; });
  return [pinta('Fibra, manchas claras', '#dfba8c', ...Array.from({ length: 10 }, () => mancha(r(14, 26), r(1.2, 3.4)))), pinta('Fibra, manchas pardas', '#c39564', ...Array.from({ length: 10 }, () => mancha(r(10, 22), r(0.7, 2)))),
    raya('Fibra, hilos claros', '#ecd0a4', 0.12, ...hilos(55, 2, 7)), raya('Fibra, hilos pardos', '#a87a4c', 0.09, ...hilos(45, 1.5, 6))];
};
/** Ventana irregular del margen, de afuera hacia adentro. */
const orilla = (x0: number, y0: number, x1: number, y1: number, semilla: number, tiembla: number): Nodo[] => { const r = azar(semilla), q = (x: number, y: number): Nodo => [x + r(-tiembla, tiembla), y + r(-tiembla, tiembla)], m = 4.6;
  const lado = (a: number, b: number) => [0.2, 0.4, 0.6, 0.8].map((t) => a + (b - a) * t);
  return [q(x0 + m, y0), ...lado(x0 + m, x1 - m).map((x) => q(x, y0)), q(x1 - m, y0), q(x1 - 1.2, y0 + 1.2), q(x1, y0 + m), ...lado(y0 + m, y1 - m).map((y) => q(x1, y)), q(x1, y1 - m), q(x1 - 1.2, y1 - 1.2), q(x1 - m, y1), ...lado(x1 - m, x0 + m).map((x) => q(x, y1)), q(x0 + m, y1), q(x0 + 1.2, y1 - 1.2), q(x0, y1 - m), ...lado(y1 - m, y0 + m).map((y) => q(x0, y)), q(x0, y0 + m), q(x0 + 1.2, y0 + 1.2)]; };
/** Puntos parejos alrededor de una curva cerrada: el paso se ajusta para que el último no choque con el primero. */
const vuelta = (o: Nodo[], cada = 1.93): string => { const p = [...o, o[0]], m = contorno(p, true, 8), largo = m.slice(1).reduce((a, [x, y], i) => a + Math.hypot(x - m[i][0], y - m[i][1]), 0); return puntos(p, largo / Math.round(largo / cada) - 0.001); };
/** Esquina de arriba donde la tela se mete para que el texto corra por el margen: hasta dónde llega el texto por arriba y por el costado. */
export interface Rincon { lado: 'izquierda' | 'derecha'; arriba: number; costado: number; adentro?: number; /** Texto corto: basta con redondear más la esquina. */ radio?: number }
/** La orilla con esa esquina metida: se quitan los puntos que caen ahí y la mano da la vuelta más adentro. */
const metida = (o: Nodo[], l: number, { lado, arriba, costado, adentro = 19.8, radio }: Rincon, resta = 0): Nodo[] => {
  const s = lado === 'izquierda' ? -1 : 1, a = adentro - resta, fuera = ([x, y]: Nodo) => !((s * x > arriba - 3.4 && y < -l + 3) || (s * x > l - 3 && y < -costado + 3.4));
  const nuevos: Nodo[] = radio ? [0, 18, 36, 54, 72, 90].map((g): Nodo => { const t = (g * Math.PI) / 180, c = l - radio; return [s * (c + Math.sin(t) * (radio - resta * 0.1)), -c - Math.cos(t) * (radio - resta * 0.1)]; }) : [[s * (arriba - 2.8), -l], [s * (arriba - 0.9), -(l + a) / 2], [s * (arriba + 0.7), -a], [s * (a - 3.2), -a + 0.1], [s * (a - 0.9), -a + 0.9], [s * (a - 0.1), -a + 3.2], [s * a, -costado - 0.7], [(s * (l + a)) / 2, -costado + 0.9], [s * l, -costado + 2.8]], resto = o.filter(fuera);
  if (s < 0) return [...nuevos.reverse(), ...resto]; // la vuelta empieza arriba a la izquierda
  const k = resto.findIndex(([x, y]) => x > l - 3 && y > -l + 3); return [...resto.slice(0, k), ...nuevos, ...resto.slice(k)]; };
/** El margen pintado de barro y el nombre, que se deja en fibra clara. `cenefa`: una línea negra adentro; nada, para que la figura se
 * salga de la tela; o línea y fila de puntos sobre el margen. `lado`: media ventana. */
export const margen = (semilla: number, color: string = TINTE.barro, abajo = 15.6, cenefa: 'linea' | 'nada' | 'puntos' = 'linea', lado = 22.8, rincon?: Rincon): Layer[] => {
  const tela = orilla(-lado, -lado, lado, abajo, semilla, 0.28), borde = curva(rincon ? metida(tela, lado, rincon) : tela), dentro = orilla(1.1 - lado, 1.1 - lado, lado - 1.1, abajo - 1.1, semilla + 4, 0.14);
  const libre = (d: string) => !rincon ? d : d.split('M').slice(1).filter((p) => { const [x, y] = p.split(/[ h]/).map(Number), s = rincon.lado === 'izquierda' ? -x : x; return !((s > rincon.arriba - 1.6 && y < -lado) || (s > lado && y < -rincon.costado + 1.6)); }).map((p) => `M${p}`).join('');
  return [
    pinta('Margen pintado', color, `M-28 -28V28H28V-28Z${borde}`),
    ...(cenefa === 'linea' ? [raya('Margen, línea', TINTE.huito, 0.34, curva(rincon ? metida(dentro, lado - 1.1, rincon, 1) : dentro))] : []),
    ...(cenefa === 'puntos' ? [raya('Margen, línea', TINTE.huito, 0.5, borde), raya('Margen, puntos', TINTE.guisador, 0.95, libre(vuelta(orilla(-lado - 1.5, -lado - 1.5, lado + 1.5, abajo + 1.5, semilla, 0.1))))] : []),
    capa('IQUITOS', TINTE.clara, ligero(letras('IQUITOS', 0, 17.6, 4.2, 0.9, 4.9, true))),
  ];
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
export const NERVIO: Record<keyof typeof TINTE, string> = { huito: '#f3dfb9', achiote: '#f3dfb9', guisador: '#a8501f', hoja: '#2f5136', monte: '#86a04a', agua: '#f3dfb9', barro: '#f3dfb9', fibra: '#7d4429', clara: '#c9431f' };
/** Ancho relativo de un perfil en `t`, para que una raya nunca pase del borde. */
export const perfil = (p: readonly (readonly [t: number, w: number])[], t: number): number => { const i = Math.max(1, p.findIndex(([u]) => u >= t)), [a, x] = p[i - 1], [b, y] = p[i]; return x + ((y - x) * (t - a)) / (b - a); };
const HOJA = [[0, 0], [0.18, 0.62], [0.42, 1], [0.7, 0.78], [1, 0]] as const;
/** Hoja del monte: mancha de tinte, línea de huito, nervio y rayas a los lados. */
export const hojaMonte = (l: Lienzo, [ax, ay]: Pt, [bx, by]: Pt, w: number, comba: number, tinte: keyof typeof TINTE, k = 6, grupo = '') => {
  const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, en = (t: number, v: number): Pt => { const h = 4 * t * (1 - t) * comba + v * w; return [ax + ux * L * t - uy * h, ay + uy * L * t + ux * h]; };
  const b: Nodo[] = [[...en(0, 0), 1], en(0.18, 0.62), en(0.42, 1), en(0.7, 0.78), [...en(1, 0), 1], en(0.7, -0.78), en(0.42, -1), en(0.18, -0.62)];
  l.pinta(`Hojas${grupo}, ${tinte}`, TINTE[tinte], curva(b)); l.raya(`Hojas${grupo}, nervios ${tinte}`, NERVIO[tinte], 0.28, curva([en(0.03, 0), en(0.5, 0), en(0.95, 0)], true), ...Array.from({ length: k }, (_, i) => { const t = 0.14 + (i * 0.68) / k, q = 0.72 * perfil(HOJA, t + 0.12); return [1, -1].map((s) => curva([en(t, 0), en(t + 0.12, s * q)], true)).join(''); }));
  l.raya(`Hojas${grupo}, huito`, TINTE.huito, 0.32, curva(b));
};
/** Pececito: cuerpo, cola en dos puntas y agalla. `g` en grados; `s` = largo. */
export const pececito = (l: Lienzo, x: number, y: number, g: number, s: number, tinte: keyof typeof TINTE, grupo = '') => {
  const a = (g * Math.PI) / 180, c = Math.cos(a) * s, d = Math.sin(a) * s, en = (u: number, v: number): Pt => [x + u * c - v * d, y + u * d + v * c];
  const b: Nodo[] = [[...en(0.5, 0.02), 1], en(0.3, -0.16), en(0.02, -0.21), en(-0.26, -0.07), [...en(-0.52, -0.24), 1], en(-0.42, 0), [...en(-0.5, 0.24), 1], en(-0.26, 0.07), en(0.02, 0.2), en(0.3, 0.15)];
  l.pinta(`Peces${grupo}, ${tinte}`, TINTE[tinte], curva(b)); l.raya(`Peces${grupo}, rayas`, TINTE.huito, 0.2, curva([en(0.24, -0.16), en(0.18, 0), en(0.24, 0.15)], true), ...[0.08, -0.04, -0.16].map((u) => curva([en(u, -0.15 + Math.abs(u) * 0.2), en(u - 0.04, 0), en(u, 0.14 - Math.abs(u) * 0.2)], true)));
  l.raya(`Peces${grupo}, huito`, TINTE.huito, 0.3, curva(b), `M${en(0.34, -0.03).map(n).join(' ')}h0.12`);
};
/** Agua: rayas onduladas sueltas. */
export const aguas = (l: Lienzo, pts: readonly (readonly [x: number, y: number, largo: number])[], color: string = TINTE.agua, w = 0.36, nombre = 'Agua') => l.raya(nombre, color, w, ...pts.map(([x, y, s]) => { const k = Math.max(2, Math.round(s / 2)); return `M${n(x)} ${n(y)}${Array.from({ length: k }, (_, i) => `q${n(s / k / 2)} ${i % 2 ? 0.7 : -0.7} ${n(s / k)} 0`).join('')}`; }));
/** Aparta el orden de las capas de hojas y peces: tinte abajo, rayas y línea de huito arriba. */
export const fondoVivo = (l: Lienzo, grupo = '') => {
  for (const t of ['hoja', 'monte', 'guisador', 'achiote', 'agua'] as const) l.pinta(`Hojas${grupo}, ${t}`, TINTE[t]); l.raya(`Hojas${grupo}, huito`, TINTE.huito, 0.32);
  for (const t of ['guisador', 'achiote', 'agua', 'clara'] as const) l.pinta(`Peces${grupo}, ${t}`, TINTE[t]); l.raya(`Peces${grupo}, rayas`, TINTE.huito, 0.2); l.raya(`Peces${grupo}, huito`, TINTE.huito, 0.3);
};
/** Puntos en fila a lo largo de una curva; se pintan con `raya`, y su grosor es el tamaño del punto. */
export const puntos = (pts: readonly Nodo[], cada: number): string => { const m = contorno(pts, true, 8); let resto = 0, d = ''; for (let i = 1; i < m.length; i++) { const l = Math.hypot(m[i][0] - m[i - 1][0], m[i][1] - m[i - 1][1]); let s = cada - resto; while (s <= l) { const t = s / l; d += `M${n(m[i - 1][0] + (m[i][0] - m[i - 1][0]) * t)} ${n(m[i - 1][1] + (m[i][1] - m[i - 1][1]) * t)}h0.01`; s += cada; } resto = l - (s - cada); } return d; };
