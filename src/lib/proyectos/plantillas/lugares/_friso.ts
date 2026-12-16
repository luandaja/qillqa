// Trujillo, la pared de barro. Dos maneras de hacerla que son de ahí: el altorrelieve chimú de Chan Chan (barro sin pintar o con
// restos de color, en paños hundidos) y el relieve pintado de Huaca de la Luna (moche: rojo, amarillo, blanco, negro y gris).
// Reglas vistas en los muros: la figura es una placa plana que sale de la pared, con canto y sombra siempre del mismo lado (la luz
// llega de arriba a la izquierda); por dentro solo lleva surcos de ancho parejo, que parten colas y alas en dedos; las curvas
// son franjas gruesas en C; peces y orlas van escalonados, en la cuadrícula del adobe; el ojo es un aro; el hueco se llena
// con triángulos, líneas horizontales (olas) o la red de rombos.
import type { Layer } from '../../../botones/model';
import { azar, capa, contorno, masa, n, poly, trazo, type Nodo, type Pt } from './_dibujo';

/** Adobe a la luz, de la cara al hueco. Y los restos de pintura que todavía tienen los muros de Chan Chan. */
export const BARRO = { sal: '#f8e3b4', claro: '#e9bf7c', medio: '#cf9a56', pared: '#b87d40', canto: '#8f5a2c', hondo: '#57321a', blanco: '#f7ecd6', negro: '#33221a', ocre: '#e2a02c' };
/** Pigmentos minerales de los muros moche. */
export const MURAL = { rojo: '#a83a26', ocre: '#e3a62e', blanco: '#f5ead2', negro: '#241a19', gris: '#7f9097', hondo: '#7a2719', adobe: '#c98f52' };

const corre = (pts: readonly Pt[], x: number, y: number): Pt[] => pts.map(([a, b]) => [a + x, b + y]);
/** Contorno modelado a mano: apenas desgastado, nunca perfecto. */
export const barro = (pts: readonly Nodo[], semilla = 1, gasto = 0.05, fino = 6): Pt[] => { const r = azar(semilla); return contorno(pts, false, fino).map(([x, y]) => [x + r(-gasto, gasto), y + r(-gasto, gasto)]); };
export const reflejo = (pts: readonly Nodo[], cx = 0): Nodo[] => pts.map(([x, y, e]): Nodo => e ? [2 * cx - x, y, 1] : [2 * cx - x, y]).reverse();

type Tono = { cara: string; luz: string; canto: string; sombra: string };
const TONO: Tono = { cara: BARRO.claro, luz: BARRO.sal, canto: BARRO.canto, sombra: BARRO.hondo };
/** Placa que sale de la pared: sombra, canto, filo de luz y cara. `alto` = cuánto sale, en mm. Si el canto es del color de la sombra, o el filo del de la cara, esa capa sobra. */
export const placa = (nombre: string, formas: readonly (readonly Pt[])[], alto = 0.9, tono: Partial<Tono> = {}): Layer[] => { const t = { ...TONO, ...tono }, gruesa = alto > 0.65 || t.canto === t.sombra && alto > 0.4;
  const baja = (...ks: [number, number][]) => masa(...formas.flatMap((f) => (gruesa ? ks : ks.slice(1)).map(([x, y]) => corre(f, alto * x, alto * y))));
  return [capa(`${nombre}, sombra`, t.sombra, baja([0.7, 0.85], [1.25, 1.5])), ...(t.canto === t.sombra ? [] : [capa(`${nombre}, canto`, t.canto, baja([0.3, 0.4], [0.6, 0.75]))]),
    ...(t.luz === t.cara ? [] : [capa(`${nombre}, filo de luz`, t.luz, masa(...formas.map((f) => corre(f, -0.2, -0.24))))]), capa(nombre, t.cara, masa(...formas))]; };
/** Línea abierta por los puntos. */
export const linea = (pts: readonly Nodo[], fino = 4) => 'M' + contorno(pts, true, fino).map(([x, y]) => `${n(x)} ${n(y)}`).join('L');
/** Surcos: la pared de abajo agarra luz, el fondo queda oscuro. */
export const surcos = (nombre: string, w: number, lineas: readonly (readonly Nodo[])[], hondo = BARRO.hondo, luz = BARRO.sal): Layer[] => [
  trazo(`${nombre}, luz`, luz, w, ...lineas.map((l) => linea(l.map(([x, y, e]): Nodo => e ? [x + 0.24, y + 0.28, 1] : [x + 0.24, y + 0.28])))), trazo(nombre, hondo, w, ...lineas.map((l) => linea(l)))];
export const ronda = (x: number, y: number, r: number, ry = r, k = 14): Pt[] => Array.from({ length: k }, (_, i): Pt => [x + Math.cos((i / k) * 6.2832) * r, y + Math.sin((i / k) * 6.2832) * ry]);
export const caja = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/** La pared: parches de enlucido y paja del adobe. */
export const pared = (semilla: number, claro = '#c48a4a', oscuro = '#a96f36'): Layer[] => { const r = azar(semilla);
  const parche = () => { const x = r(-28, 24), y = r(-28, 26), l = r(7, 18), h = r(1.2, 3.6); return poly(contorno([[x, y], [x + l * 0.4, y - h * r(0.3, 0.8)], [x + l, y + r(-0.4, 0.6)], [x + l * 0.8, y + h * 0.7], [x + l * 0.3, y + h]], false, 3)); };
  const paja = () => { const x = r(-28, 28), y = r(-28, 28), a = r(0, 3.14), l = r(0.5, 1.5); return `M${n(x)} ${n(y)}l${n(Math.cos(a) * l)} ${n(Math.sin(a) * l)}`; };
  return [capa('Enlucido claro', claro, ...Array.from({ length: 10 }, parche)), capa('Enlucido oscuro', oscuro, ...Array.from({ length: 10 }, parche)),
    trazo('Paja del adobe', BARRO.medio, 0.16, ...Array.from({ length: 80 }, paja))]; };
/** Paño hundido: un hueco rectangular en la pared, con sombra arriba a la izquierda y luz abajo a la derecha. */
export const pano = (nombre: string, x: number, y: number, w: number, h: number, fondo = BARRO.pared, alto = 0.8): Layer[] => [
  capa(`${nombre}, borde de luz`, BARRO.sal, poly(caja(x - 0.1, y - 0.1, w + 0.45, h + 0.5))), capa(`${nombre}, sombra`, BARRO.hondo, poly(caja(x, y, w, h))), capa(nombre, fondo, poly(caja(x + alto * 0.8, y + alto, w - alto * 0.8, h - alto)))];
/** Paja y gasto encima de las placas, para que todo sea el mismo barro. */
export const gasto = (nombre: string, color: string, semilla: number, k: number, dentro: (x: number, y: number) => boolean, t = 0.3): Layer => { const r = azar(semilla), d: string[] = [];
  for (let i = 0; d.length < k && i < k * 40; i++) { const x = r(-26, 26), y = r(-26, 26); if (!dentro(x, y)) continue; const s = r(0.1, t); d.push(poly([[x - s, y], [x - s * 0.2, y - s * r(0.4, 0.9)], [x + s * r(0.8, 1.6), y - s * 0.1], [x + s * 0.3, y + s * r(0.5, 1)]])); }
  return capa(nombre, color, ...d); };

/** Figura escrita en cuadros de adobe, unida en filas: peces, orlas y letras escalonadas. */
export const cuadros = (filas: readonly string[], x: number, y: number, c: number): Pt[][] => filas.flatMap((f, j) => { if (f === filas[j - 1]) return []; let k = 1; while (filas[j + k] === f) k++;
  return [...f.matchAll(/#+/g)].map((m) => caja(x + m.index * c, y + j * c, m[0].length * c, c * k + 0.02)); });

const L: Record<string, string[]> = {
  T: ['######', '######', '..##..', '..##..', '..##..', '..##..', '..##..'], R: ['#####', '#####', '##.##', '#####', '####.', '##.##', '##.##'], U: ['##.##', '##.##', '##.##', '##.##', '##.##', '#####', '#####'],
  J: ['.####', '.####', '...##', '...##', '##.##', '#####', '#####'], I: ['##', '##', '##', '##', '##', '##', '##'], L: ['##..', '##..', '##..', '##..', '##..', '####', '####'], O: ['#####', '#####', '##.##', '##.##', '##.##', '#####', '#####'],
};
/** El nombre en bloques escalonados, en relieve. `c` = cuadro en mm. */
export const rotulo = (s: string, y: number, c: number, tono: Partial<Tono> = {}, alto = 0.5, sep = 1.15): Layer[] => { const ls = [...s].map((l) => L[l]), w = ls.reduce((a, l) => a + l[0].length + sep, -sep) * c; let x = -w / 2;
  return placa(s, ls.flatMap((l) => { const f = cuadros(l, x, y, c); x += (l[0].length + sep) * c; return f; }), alto, tono); };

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
