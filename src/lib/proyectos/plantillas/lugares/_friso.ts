// Trujillo, la pared de barro pintado. Junta dos maneras que son de ahí: el altorrelieve chimú de Chan Chan (placas de barro en paños
// hundidos) y el color de Huaca de la Luna (moche: rojo, amarillo, blanco, negro y gris). Todas las piezas llevan el mismo relieve
// (sombra negra, canto, filo de luz), el mismo zócalo negro y, en los costados, el rombo escalonado donde se cruza la red del mural.
// Reglas vistas en los muros: la figura es una placa plana que sale de la pared, con canto y sombra siempre del mismo lado (la luz
// llega de arriba a la izquierda); por dentro solo lleva surcos de ancho parejo, que parten colas y alas en dedos; las curvas
// son franjas gruesas en C; peces y orlas van escalonados, en la cuadrícula del adobe; el ojo es un aro; el hueco se llena
// con triángulos, líneas horizontales (olas) o la red de rombos.
import type { Layer } from '../../../botones/model';
import { bg, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { azar, capa, contorno, masa, n, poly, trazo, type Nodo, type Pt } from './_dibujo';
import { contornoFoto, foto, frase, type Pieza } from './_marco';

/** Pigmentos minerales de los muros, y el adobe. */
export const MURAL = { rojo: '#a83a26', ocre: '#e3a62e', blanco: '#f5ead2', negro: '#241a19', gris: '#8fa3a8', hondo: '#7a2719', adobe: '#c98f52', oscuro: '#a3682f' };

const corre = (pts: readonly Pt[], x: number, y: number): Pt[] => pts.map(([a, b]) => [a + x, b + y]);
/** Contorno modelado a mano: apenas desgastado, nunca perfecto. */
export const barro = (pts: readonly Nodo[], semilla = 1, gasto = 0.05, fino = 6): Pt[] => { const r = azar(semilla); return contorno(pts, false, fino).map(([x, y]) => [x + r(-gasto, gasto), y + r(-gasto, gasto)]); };
export const reflejo = (pts: readonly Nodo[], cx = 0): Nodo[] => pts.map(([x, y, e]): Nodo => e ? [2 * cx - x, y, 1] : [2 * cx - x, y]).reverse();

type Tono = { cara: string; luz: string; canto: string; sombra: string };
const tono = (cara: string, luz: string, canto: string): Tono => ({ cara, luz, canto, sombra: MURAL.negro });
/** Cada color con su filo de luz y su canto: la misma luz para todas las figuras. */
export const T = { barro: tono('#e9bf7c', '#fbe8bf', '#9a6130'), medio: tono('#cf9a56', '#ecc388', '#84501f'), ocre: tono(MURAL.ocre, '#f8d27a', '#9c6a18'), rojo: tono(MURAL.rojo, '#cf6646', '#6a2014'), blanco: tono(MURAL.blanco, '#ffffff', '#b09468'), negro: tono('#33241f', '#6d5244', MURAL.negro) };
/** Para lo chico: sin canto ni filo. */
export const llano = ({ cara }: Tono): Tono => ({ cara, luz: cara, canto: MURAL.negro, sombra: MURAL.negro });
/** Placa que sale de la pared: sombra, canto, filo de luz y cara. `alto` = cuánto sale, en mm. Si el canto es del color de la sombra, o el filo del de la cara, esa capa sobra. */
export const placa = (nombre: string, formas: readonly (readonly Pt[])[], alto = 0.9, t: Tono = T.barro): Layer[] => { const gruesa = alto > 0.65 || t.canto === t.sombra && alto > 0.4;
  const baja = (...ks: [number, number][]) => masa(...formas.flatMap((f) => (gruesa ? ks : ks.slice(1)).map(([x, y]) => corre(f, alto * x, alto * y))));
  return [capa(`${nombre}, sombra`, t.sombra, baja([0.7, 0.85], [1.25, 1.5])), ...(t.canto === t.sombra ? [] : [capa(`${nombre}, canto`, t.canto, baja([0.3, 0.4], [0.6, 0.75]))]),
    ...(t.luz === t.cara ? [] : [capa(`${nombre}, filo de luz`, t.luz, masa(...formas.map((f) => corre(f, -0.2, -0.24))))]), capa(nombre, t.cara, masa(...formas))]; };
/** Línea abierta por los puntos. */
export const linea = (pts: readonly Nodo[], fino = 4) => 'M' + contorno(pts, true, fino).map(([x, y]) => `${n(x)} ${n(y)}`).join('L');
/** Surcos: la pared de abajo agarra luz, el fondo queda oscuro. */
export const surcos = (nombre: string, w: number, lineas: readonly (readonly Nodo[])[], hondo = MURAL.negro, luz = T.barro.luz): Layer[] => [
  trazo(`${nombre}, luz`, luz, w, ...lineas.map((l) => linea(l.map(([x, y, e]): Nodo => e ? [x + 0.24, y + 0.28, 1] : [x + 0.24, y + 0.28])))), trazo(nombre, hondo, w, ...lineas.map((l) => linea(l)))];
export const ronda = (x: number, y: number, r: number, ry = r, k = 14): Pt[] => Array.from({ length: k }, (_, i): Pt => [x + Math.cos((i / k) * 6.2832) * r, y + Math.sin((i / k) * 6.2832) * ry]);
export const caja = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/** Paño hundido, de lado a lado: la faja de arriba le echa sombra. */
export const pano = (y: number, fondo: string): Layer[] => [capa('Paño', fondo, poly(caja(-28, y, 56, 60))), capa('Paño, sombra', MURAL.negro, poly(caja(-28, y, 56, 0.9))), capa('Paño, canto', T.medio.luz, poly(caja(-28, y - 0.45, 56, 0.45)))];
/** Pintura saltada: asoma el adobe. Es la misma en todas. */
export const gasto = (semilla: number, k: number, dentro: (x: number, y: number) => boolean): Layer => { const r = azar(semilla), d: string[] = [];
  for (let i = 0; d.length < k && i < k * 40; i++) { const x = r(-26, 26), y = r(-26, 12); if (!dentro(x, y)) continue; const s = r(0.1, 0.32); d.push(poly([[x - s, y], [x - s * 0.2, y - s * r(0.4, 0.9)], [x + s * r(0.8, 1.6), y - s * 0.1], [x + s * 0.3, y + s * r(0.5, 1)]])); }
  return capa('Barro a la vista', MURAL.adobe, ...d); };

/** Figura escrita en cuadros de adobe, unida en filas: peces, orlas y letras escalonadas. */
export const cuadros = (filas: readonly string[], x: number, y: number, c: number): Pt[][] => filas.flatMap((f, j) => { if (f === filas[j - 1]) return []; let k = 1; while (filas[j + k] === f) k++;
  return [...f.matchAll(/#+/g)].map((m) => caja(x + m.index * c, y + j * c, m[0].length * c, c * k + 0.02)); });

const L: Record<string, string[]> = {
  T: ['######', '######', '..##..', '..##..', '..##..', '..##..', '..##..'], R: ['#####.', '######', '##..##', '######', '#####.', '##..##', '##..##'], U: ['##..##', '##..##', '##..##', '##..##', '##..##', '######', '.####.'],
  J: ['..####', '..####', '....##', '....##', '##..##', '######', '.####.'], I: ['##', '##', '##', '##', '##', '##', '##'], L: ['##...', '##...', '##...', '##...', '##...', '#####', '#####'], O: ['.####.', '######', '##..##', '##..##', '##..##', '######', '.####.'],
};
/** El nombre en bloques escalonados. `c` = cuadro en mm. */
const letras = (s: string, y: number, c: number, sep = 1.9): Pt[][] => { const ls = [...s].map((l) => L[l]), w = ls.reduce((a, l) => a + l[0].length + sep, -sep) * c; let x = -w / 2;
  return ls.flatMap((l) => { const f = cuadros(l, x, y, c); x += (l[0].length + sep) * c; return f; }); };
// El dibujo, en menos letras: cuadrícula de 0,04 mm, pasos relativos y sin los puntos que no cambian la línea. Los arcos (`a`) son siempre medios discos.
const FINO = 25;
const lejos = ([x, y]: Pt, [a, b]: Pt, [c, d]: Pt) => { const u = c - a, v = d - b, l = u * u + v * v, t = l ? Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / l)) : 0; return Math.hypot(x - a - t * u, y - b - t * v); };
const podar = (p: readonly Pt[], h: number): Pt[] => { if (p.length < 3) return [...p]; let k = 0, m = 0; for (let i = 1; i < p.length - 1; i++) { const e = lejos(p[i], p[0], p[p.length - 1]); if (e > m) [k, m] = [i, e]; } return m > h ? [...podar(p.slice(0, k + 1), h).slice(0, -1), ...podar(p.slice(k), h)] : [p[0], p[p.length - 1]]; };
const breve = (d: string, h: number): string => { let out = '', cx = 0, cy = 0; const par = (x: number, y: number) => `${x}${y < 0 ? '' : ' '}${y}`;
  for (const tramo of d.match(/M[^M]+/g) ?? []) { const pts: Pt[] = []; let cola = '', x = 0, y = 0;
    for (const [, c, r] of tramo.matchAll(/([MLHVlhvaZ])([^MLHVlhvaZ]*)/g)) { const v = (r.match(/-?[\d.]+/g) ?? []).map(Number);
      if (c === 'a') cola += `a${v.slice(0, 2).map((q) => Math.round(q * FINO)).join(' ')} 0 ${v[3]} ${v[4]} ${par(Math.sign(v[5]) * 2 * Math.round(v[0] * FINO), 0)}`;
      else if (c === 'H' || c === 'h') pts.push([x = (c === 'h' ? x : 0) + v[0] * FINO, y]); else if (c === 'V' || c === 'v') pts.push([x, y = (c === 'v' ? y : 0) + v[0] * FINO]);
      else for (let i = 0; i < v.length; i += 2) pts.push([x = (c === 'l' ? x : 0) + v[i] * FINO, y = (c === 'l' ? y : 0) + v[i + 1] * FINO]); }
    const cierra = tramo.trim().endsWith('Z'), q = podar(cierra && !cola ? [...pts, pts[0]] : pts, h).map(([a, b]): Pt => [Math.round(a), Math.round(b)]); if (cierra && !cola) q.pop();
    const [x0, y0] = q[0], abs = `M${par(x0, y0)}`, rel = `m${par(x0 - cx, y0 - cy)}`; out += out && rel.length < abs.length ? rel : abs; [cx, cy] = [x0, y0]; let antes = '';
    for (const [a, b] of q.slice(1)) { const u = a - cx, w = b - cy; if (!u && !w) continue; const c = !w ? 'h' : !u ? 'v' : 'l', t = c === 'h' ? `${u}` : c === 'v' ? `${w}` : par(u, w); out += c === antes ? `${t[0] === '-' ? '' : ' '}${t}` : c + t; antes = c; [cx, cy] = [a, b]; }
    out += cola + (cierra ? 'Z' : ''); if (cierra) [cx, cy] = [x0, y0]; }
  return out; };
/** Las capas, con su dibujo abreviado. Va al final de cada pieza. `holgura`: cuánto puede moverse la línea, en cuadritos. */
export const aligera = (capas: readonly Layer[], holgura = 0.7): Layer[] => capas.map((l) => l.type === 'shape' && l.drawing ? { ...l, drawing: { ...l.drawing, d: breve(l.drawing.d, holgura), box: [56 * FINO, 56 * FINO] } } : l);
/** El dibujo entero, más chico y corrido, para que entre en lo que dejan el zócalo y los rombos de unión. Lo que sangra sigue sangrando. */
export const encoge = (capas: readonly Layer[], s: number, dx: number, dy: number, holgura?: number): Layer[] => aligera(capas, holgura).map((l) => l.type === 'shape' && l.drawing ? { ...l, x: dx, y: dy, stroke: l.stroke * s, drawing: { ...l.drawing, box: [Math.round((56 * FINO) / s), Math.round((56 * FINO) / s)] } } : l);

const SUELO = 12.4;
/** Alto al que se cruzan el rombo de los costados y la red del mural. */
export const CRUCE = -4.5;
/** Las esquinas de arriba: los rombos vecinos de la red, a `k` del cruce. */
export const esquinas = (k: number): string[] => [-1, 1].map((s) => poly([[s * 40, CRUCE - k], [0, CRUCE - k], [s * k * 1.16, CRUCE], [s * 40, CRUCE]]));
/** Rombo escalonado de `k` gradas por lado, en cuadros de `c`. */
const escalon = (x: number, y: number, k: number, c: number): Pt[] => { const q: Pt[] = []; for (let i = 0; i < k; i++) q.push([(i + 0.5) * c, (i - k + 0.5) * c], [(i + 0.5) * c, (i - k + 1.5) * c]);
  const d = q.slice(0, -1), a = d.map(([u, v]): Pt => [u, v]), b = d.map(([u, v]): Pt => [u, -v]).reverse(); return [...a, ...b, ...a.map(([u, v]): Pt => [-u, -v]), ...b.map(([u, v]): Pt => [-u, -v])].map(([u, v]): Pt => [x + u, y + v]); };
/** En el zócalo negro la sombra no se ve: alcanza con el canto. */
const SOBRE_NEGRO: Tono = { ...T.ocre, sombra: T.ocre.canto };
const disco = (x: number, y: number, r: number) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;
/** Pez del friso de los peces de Chan Chan, en cuadros de adobe: el contorno de la mitad de arriba y su reflejo. */
const LOMO: Pt[] = [[2, 3], [1, 3], [1, 2], [0, 2], [0, 0], [2, 0], [2, 1], [3, 1], [3, 2], [4, 2], [4, 1], [6, 1], [6, 0], [10, 0], [10, 1], [12, 1], [12, 2], [13, 2]];
const pez = (x: number, y: number, c: number): Pt[] => [...LOMO, ...LOMO.map(([u, v]): Pt => [u, 7 - v]).reverse()].map(([u, v]): Pt => [x + u * c, y + v * c]);
/** Lo que es igual en todas las piezas: el zócalo, los rombos que se completan al juntarlas y el nombre o los peces. */
export const union = (): Layer[] => {
  const cs = [[-25, CRUCE, 1.44], [25, CRUCE, 1.44], [0, -25, 0.82], [0, 25, 0.82]] as const, N = 'Rombo de unión', rombos = (k: number) => cs.map(([x, y, c]) => escalon(x, y, 4, c * k)), ojo = (r: number) => cs.map(([x, y, c]) => disco(x, y, r * c)).join('');
  const xs = [-18.75, -6.25, 6.25, 18.75], peces = xs.map((x) => pez(x - 3.9, 15.7, 0.6)), medios = [-25, -12.5, 0, 12.5, 25].map((x) => escalon(x, 17.8, 3, 0.6));
  return aligera([
    capa('Zócalo', MURAL.negro, poly(caja(-29, SUELO, 58, 17))), capa('Zócalo, filete', MURAL.blanco, poly(caja(-29, SUELO, 58, 0.85))),
    ...placa(N, rombos(1), 0.4, llano(T.blanco)), capa(`${N}, negro`, MURAL.negro, masa(...rombos(0.8))), capa(`${N}, rojo`, MURAL.rojo, masa(...rombos(0.6))),
    capa(`${N}, ojo`, MURAL.ocre, ojo(1.15)), capa(`${N}, pupila`, MURAL.negro, ojo(0.5)),
    ...placa(NOMBRE, letras('TRUJILLO', 15.7, 0.6), 0.28, SOBRE_NEGRO),
    ...[...placa(FRANJA, peces, 0.28, SOBRE_NEGRO), capa(`${FRANJA}, rombos`, MURAL.rojo, masa(...medios)), capa(`${FRANJA}, ojos`, MURAL.blanco, masa(...medios.map((_, i) => ronda(-25 + i * 12.5, 17.8, 0.5, 0.5, 10)), ...xs.map((x) => ronda(x + 1.9, 17.2, 0.72, 0.72, 12)))), capa(`${FRANJA}, pupilas`, MURAL.negro, masa(...xs.map((x) => ronda(x + 1.9, 17.2, 0.34, 0.34, 8))))].map((l) => ({ ...l, hidden: true })),
  ], 0.3);
};
/** La foto con marco: la ola escalonada, grada y voluta, sobre blanco, en una pared de adobe. */
export const conFoto = (p: Pieza): Made => {
  const i = p !== 'derecha', d = p !== 'izquierda', arriba = p !== 'abajo', K = 2.5, C = 0.58, gradas: string[] = [], volutas: string[] = [], linea = (k: number) => contornoFoto(p, k).map((f) => f.map(([x, y], j) => `${j ? 'L' : 'M'}${x} ${y}`).join(''));
  // `u` avanza por el marco, `v` sale de la foto
  const ola = (en: (u: number, v: number) => Pt) => {
    gradas.push(masa(([[-2.2, -2, -2.2, 2], [-2.2, 2, -1, 2], [-1, 2, -1, 0.7], [-1, 0.7, 0.2, 0.7], [0.2, 0.7, 0.2, -0.7], [0.2, -0.7, 1.4, -0.7], [1.4, -0.7, 1.4, -2]] as const).map(([u, v]) => en(u * C - 1.1, v * C)).concat([en(1.4 * C - 1.1, -2 * C)])));
    volutas.push('M' + contorno([[2.1, -1.15, 1], [2.1, 0.1], [1.5, 0.95], [0.6, 0.9], [0.35, 0.2], [0.95, -0.05]], true, 3).map(([u, v]) => en(u, v).map(n).join(' ')).join('L')); };
  if (arriba) for (let x = -27.5; x < 29; x += 5) { if ((x < -20 && i) || (x > 20 && d)) continue; const g = p === 'izquierda' || (i && x < 0) ? -1 : 1; ola((u, v) => [x + g * u, -17.6 - K - v]); }
  for (const s of [...(i ? [-1] : []), ...(d ? [1] : [])]) for (let y = arriba ? -15 : -30; y < (p === 'arriba' ? 29 : 13); y += 5) ola((u, v) => [s * (19.6 + K + v), y + u]);
  const puntas = arriba ? [...(i ? [-1] : []), ...(d ? [1] : [])].map((s): Pt => [s * (19.6 + K), -17.6 - K]) : [];
  return { bg: bg({ a: MURAL.adobe }), layers: [
    trazo('Marco, sombra', MURAL.negro, 5, ...linea(K)), trazo('Marco', MURAL.ocre, 4.3, ...linea(K)), trazo('Marco, banda', MURAL.blanco, 3.1, ...linea(K)),
    capa('Marco, gradas', MURAL.negro, ...gradas, masa(...puntas.map(([x, y]) => escalon(x, y, 3, 0.62)))), trazo('Marco, volutas', MURAL.rojo, 0.62, ...volutas), ...(arriba ? [capa('Marco, esquinas', MURAL.ocre, masa(...puntas.map(([x, y]) => ronda(x, y, 0.6))))] : []),
    trazo('Marco, filo', MURAL.negro, 0.6, ...linea(0.2)), ...union(), foto(p), ...frase(p, MURAL.negro, MURAL.ocre)] };
};
/** Solo el título: la ciudad en dos renglones de bloques, sobre el rojo del mural. */
export const titulo = (): Made => ({ bg: bg({ a: MURAL.rojo }), layers: [...aligera([
  capa('Esquinas, filete', MURAL.blanco, ...esquinas(32)), capa('Esquinas', MURAL.negro, ...esquinas(33.2)),
  ...placa(TITULO, [...letras('TRU', -18.4, 1.7), ...letras('JILLO', -2.8, 1.18)], 0.8, T.ocre), gasto(21, 50, () => true),
]), ...conTitulo(union())] });
