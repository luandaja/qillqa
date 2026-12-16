// Ayacucho: pintar como se pintan las puertas de un cajón de San Marcos. Fondo blanco y filo rojo; cada pétalo y cada hoja es una
// sola pincelada, oscura en la punta y que se abre en pelos claros hacia el centro; los tallos son zarcillos que acaban en un
// punto; todo se abre a los dos lados de un eje. Adentro, en los pisos de la caja, las figuras son de pasta: masa de color, un
// plano de luz y los rasgos con línea negra. Colores de anilina, enteros, sin mezclar.
import type { Layer } from '../../../botones/model';
import { bg, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { azar, capa, hoja, n, trazo, type Nodo, type Pt } from './_dibujo';
import { alrededor, contornoFoto, foto, frase, type Pieza } from './_marco';

export const ANILINA = { blanco: '#fdf7ea', rojo: '#d9242b', guinda: '#8c1239', rosa: '#f2669b', azul: '#1d46a8', marino: '#161a3f', celeste: '#58b4e0', amarillo: '#f9c623', naranja: '#f17a24', verde: '#2f8a43', bosque: '#134a30', morado: '#6b2f9c', tierra: '#9a5a2e' } as const;

/** Curva suave por los puntos (`1` = esquina). Cerrada gira siempre para el mismo lado, así dos formas se suman sin dejar huecos. */
export const curva = (pts: readonly Nodo[], abierta = false): string => {
  const area = pts.reduce((s, [x, y], i) => { const [u, v] = pts[(i + 1) % pts.length]; return s + x * v - u * y; }, 0);
  const p = !abierta && area < 0 ? [...pts].reverse() : pts, k = p.length, at = (i: number) => abierta ? p[Math.max(0, Math.min(k - 1, i))] : p[(i + k) % k];
  const tan = (i: number): Pt => at(i)[2] ? [0, 0] : [(at(i + 1)[0] - at(i - 1)[0]) / 6, (at(i + 1)[1] - at(i - 1)[1]) / 6];
  let d = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 0; i < (abierta ? k - 1 : k); i++) { const a = at(i), b = at(i + 1), s = tan(i), t = tan(i + 1); d += a[2] && b[2] ? `L${n(b[0])} ${n(b[1])}` : `C${n(a[0] + s[0])} ${n(a[1] + s[1])} ${n(b[0] - t[0])} ${n(b[1] - t[1])} ${n(b[0])} ${n(b[1])}`; }
  return abierta ? d : d + 'Z';
};
export const punto = (x: number, y: number, r: number, ry = r) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(ry)} 0 1 1 ${n(2 * r)} 0a${n(r)} ${n(ry)} 0 1 1 ${n(-2 * r)} 0Z`;

const ARIDAD: Record<string, number> = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, a: 7 };
const corto = (v: number) => { const s = String(v / 100); return s.startsWith('0.') ? s.slice(1) : s.startsWith('-0.') ? '-' + s.slice(2) : s; };
/**
 * El mismo trazo escrito corto: todo relativo y `s` donde la curva sigue de largo. `paso` = redondeo en centésimas de mm: 10 (una
 * décima) basta para las formas grandes y de tramos largos, menos que un punto de
 * impresión; lo chico y lo que lleva muchos puntos seguidos se guarda en centésimas.
 */
export const ligero = (d: string, paso = 1): string => {
  const R = (v: number) => Math.round(v / paso) * paso;
  let out = '', ult = '', X = 0, Y = 0, x0 = 0, y0 = 0, rx = 0, ry = 0; // en centésimas
  let previo = ''; // el número anterior: si ya lleva punto, «.4» puede ir pegado
  const pon = (c: string, v: number[]) => { const sigue = c === ult && c !== 'M'; if (!sigue) { out += c; previo = ''; } v.forEach((q, i) => { const s = corto(q); out += (!sigue && i === 0) || s[0] === '-' || (s[0] === '.' && previo.includes('.')) ? s : ` ${s}`; previo = s; }); ult = c; };
  for (const [, cmd, resto] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const C = cmd.toLowerCase(), rel = cmd === C, v = (resto.match(/-?\d*\.?\d+/g) ?? []).map((q) => Number(q) * 100), k = ARIDAD[C];
    if (C === 'z') { out += 'Z'; ult = ''; X = x0; Y = y0; rx = ry = 0; continue; }
    for (let i = 0; i < v.length; i += k) {
      const g = v.slice(i, i + k), ox = rel ? X : 0, oy = rel ? Y : 0;
      if (C === 'h') { const x = Math.round(ox + g[0]); pon('h', [x - X]); X = x; rx = ry = 0; continue; }
      if (C === 'v') { const y = Math.round(oy + g[0]); pon('v', [y - Y]); Y = y; rx = ry = 0; continue; }
      if (C === 'a') { const x = Math.round(ox + g[5]), y = Math.round(oy + g[6]), f = (q: number) => corto(Math.round(q)); out += `a${f(g[0])} ${f(g[1])} 0 ${g[3] / 100} ${g[4] / 100} ${f(x - X)} ${f(y - Y)}`; ult = ''; X = x; Y = y; rx = ry = 0; continue; }
      const p0 = g.map((q, j) => R(q + (j % 2 ? oy : ox))), p = C === 's' ? [X + rx, Y + ry, ...p0] : p0, r = p.map((q, j) => q - (j % 2 ? Y : X)), x = p[p.length - 2], y = p[p.length - 1];
      if (C === 'm' && i === 0) { pon('M', [x, y]); x0 = x; y0 = y; rx = ry = 0; }
      else if (C === 'm' || C === 'l') { pon('l', r); rx = ry = 0; }
      else if (C === 'q') { pon('q', r); rx = ry = 0; }
      else { if (Math.abs(r[0] - rx) < 2 * paso && Math.abs(r[1] - ry) < 2 * paso && (ult === 'c' || ult === 's')) pon('s', r.slice(2)); else pon('c', r); rx = x - p[2]; ry = y - p[3]; }
      X = x; Y = y;
    }
  }
  return out;
};

const grande = (d: string) => { const v = (d.match(/^[^a-y]*/)?.[0].match(/-?\d*\.?\d+/g) ?? []).map(Number), x = v.filter((_, i) => i % 2 === 0), y = v.filter((_, i) => i % 2), alto = (q: number[]) => Math.max(...q) - Math.min(...q); const a = alto(x), b = alto(y); return v.length > 11 && !/[a-zHV]/.test(d) && Math.min(a, b) > 1.5 && (a + b) * 2 > 1.15 * d.split(/[CLQS]/).length; };

/** Capas por nombre: lo que se pinta con el mismo nombre va en la misma capa, en el lugar donde apareció primero. `raya` es línea
 * pareja. Llamar a `pinta` sin trazos aparta el lugar. */
export const lienzo = () => {
  const m = new Map<string, { color: string; w: number; d: string[]; relleno?: string }>();
  const suma = (nombre: string, color: string, w: number, d: string[], relleno?: string) => { const c = m.get(nombre) ?? { color, w, d: [''], relleno }; m.set(nombre, c); for (const e of d) { const s = ligero(e, grande(e) ? 10 : 1); if (c.d[c.d.length - 1].length + s.length > 7800) c.d.push(''); c.d[c.d.length - 1] += s; } };
  return {
    pinta: (nombre: string, color: string, ...d: string[]) => suma(nombre, color, 0, d),
    raya: (nombre: string, color: string, w: number, ...d: string[]) => suma(nombre, color, w, d),
    /** Relleno y contorno en una sola capa. */
    cubre: (nombre: string, relleno: string, color: string, w: number, ...d: string[]) => suma(nombre, color, w, d, relleno),
    capas: (): Layer[] => [...m].flatMap(([k, { color, w, d, relleno }]) => d.filter(Boolean).map((s, i) => { const nombre = i ? `${k} ${i + 1}` : k; return relleno ? { ...capa(nombre, relleno, s), stroke: w, strokeColor: color } as Layer : w ? trazo(nombre, color, w, s) : capa(nombre, color, s); })),
  };
};
export type Lienzo = ReturnType<typeof lienzo>;

/** Una pincelada: centro y grosor en cada punto. Donde termina gruesa, termina redonda. */
export const pincelada = (pts: readonly (readonly [x: number, y: number, w: number])[]): string => {
  const k = pts.length, dir = (i: number): Pt => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(k - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const izq: Nodo[] = [], der: Nodo[] = [];
  pts.forEach(([x, y, w], i) => { const [u, v] = dir(i), g = w / 2; izq.push([x - v * g, y + u * g]); der.push([x + v * g, y - u * g]); });
  const punta = (i: number, s: number): Nodo[] => { const [u, v] = dir(i), [x, y, w] = pts[i]; return w < 0.25 ? [[x + u * s * 0.1, y + v * s * 0.1, 1]] : [[x + u * s * w * 0.52, y + v * s * w * 0.52]]; };
  return curva([...izq, ...punta(k - 1, 1), ...der.reverse(), ...punta(0, -1)]);
};
/** Gota: la pincelada que se apoya en `b` y se levanta hacia `a`. */
export const gota = ([ax, ay]: Pt, [bx, by]: Pt, w: number, comba = 0): string => {
  const l = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / l, ny = (bx - ax) / l, q = (t: number, c: number, g: number): Nodo => [ax + (bx - ax) * t + nx * (c * comba + g), ay + (by - ay) * t + ny * (c * comba + g)];
  return curva([[ax, ay, 1], q(0.42, 0.9, w * 0.3), q(0.8, 0.85, w * 0.48), q(1.02, 0.4, 0), q(0.8, 0.85, -w * 0.48), q(0.42, 0.9, -w * 0.3)]);
};
/** Zarcillo: sale en el ángulo `g` (grados) y se va cerrando solo; termina en su punto. */
export const zarcillo = (x: number, y: number, g: number, largo: number, k0: number, k1: number, w = 0.5, bola = 0.6): string => {
  const pasos = 11, pts: [number, number, number][] = []; let a = (g * Math.PI) / 180, X = x, Y = y;
  for (let i = 0; i <= pasos; i++) { const t = i / pasos; pts.push([X, Y, w * (1 - 0.45 * t)]); a += ((k0 + (k1 - k0) * t) * Math.PI) / 180 / pasos; X += (Math.cos(a) * largo) / pasos * (1 - 0.35 * t); Y += (Math.sin(a) * largo) / pasos * (1 - 0.35 * t); }
  return pincelada(pts) + (bola ? punto(pts[pasos][0], pts[pasos][1], bola) : '');
};

type Punta = 'corazon' | 'redondo' | 'punta' | 'onda';
const PETALO: Record<Punta, Nodo[]> = {
  corazon: [[0, 0.18], [0.4, 0.62], [0.78, 1], [1, 0.62], [0.86, 0, 1], [1, -0.62], [0.78, -1], [0.4, -0.62], [0, -0.18]],
  redondo: [[0, 0.2], [0.45, 0.78], [0.8, 0.86], [1, 0], [0.8, -0.86], [0.45, -0.78], [0, -0.2]],
  punta: [[0, 0.2], [0.45, 0.86], [0.8, 0.74], [1.02, 0, 1], [0.8, -0.74], [0.45, -0.86], [0, -0.2]],
  onda: [[0, 0.3], [0.5, 0.8], [0.72, 1.05], [0.92, 0.8], [0.94, 0.45, 1], [1.04, 0.2], [0.96, -0.12, 1], [1, -0.4], [0.9, -0.72, 1], [0.74, -1.05], [0.5, -0.8], [0, -0.3]],
};
const girar = (pts: readonly Nodo[], x: number, y: number, a: number): Nodo[] => { const c = Math.cos(a), s = Math.sin(a); return pts.map(([u, v, e]): Nodo => e ? [x + u * c - v * s, y + u * s + v * c, 1] : [x + u * c - v * s, y + u * s + v * c]); };
/** Pétalo desde el radio `r0` hasta `r1`, en el ángulo `a` (radianes). `s` encoge para el segundo tono. */
export const petalo = (x: number, y: number, a: number, r0: number, r1: number, w: number, tipo: Punta = 'redondo', s = 1) => ligero(curva(girar(PETALO[tipo].map(([u, v, e]): Nodo => e ? [r0 + (r1 - r0) * u * s, (v * w * s) / 2, 1] : [r0 + (r1 - r0) * u * s, (v * w * s) / 2]), x, y, a)), (r1 - r0) * s > 1.4 ? 10 : 1);
/** Los pelos del pincel: el claro que entra desde el centro y se deshilacha. */
export const pelos = (x: number, y: number, a: number, r0: number, r1: number, w: number, k: number, semilla: number): string => {
  const r = azar(semilla), q: Nodo[] = [[r0, -w * 0.16, 1]];
  for (let i = 0; i < k; i++) { const t = (i + 0.5) / k * 2 - 1, alto = (1 - 0.45 * t * t) * r(0.72, 1); q.push([r0 + (r1 - r0) * alto, (t * w) / 2 * 0.8, 1]); if (i < k - 1) q.push([r0 + (r1 - r0) * alto * 0.45, ((t + 1 / k) * w) / 2 * 0.62, 1]); }
  q.push([r0, w * 0.16, 1]); return ligero(curva(girar(q, x, y, a)), r1 - r0 > 1.4 ? 10 : 1);
};
export interface Aro { k: number; r0: number; r1: number; w: number; tipo?: Punta; fase?: number; color: string; luz?: string; pelo?: string; solo?: (a: number) => boolean }
/** Una flor: aros de pétalos de afuera hacia adentro. */
export const flor = (l: Lienzo, nombre: string, x: number, y: number, aros: readonly Aro[], ojo: readonly (readonly [number, string])[], semilla = 3) => {
  aros.forEach((o, j) => { for (let i = 0; i < o.k; i++) { const a = ((i + (o.fase ?? 0)) / o.k) * Math.PI * 2 - Math.PI / 2; if (o.solo && !o.solo(a)) continue;
    l.pinta(`${nombre}, pétalos ${j + 1}`, o.color, petalo(x, y, a, o.r0, o.r1, o.w, o.tipo)); if (o.luz) l.pinta(`${nombre}, luz ${j + 1}`, o.luz, petalo(x, y, a, o.r0, o.r1, o.w, o.tipo === 'corazon' ? 'redondo' : o.tipo, 0.74)); if (o.pelo) l.pinta(`${nombre}, pelos ${j + 1}`, o.pelo, pelos(x, y, a, o.r0, o.r0 + (o.r1 - o.r0) * 0.62, o.w, 5, semilla + j * 31 + i * 7)); } });
  ojo.forEach(([r, c], i) => l.pinta(`${nombre}, ojo ${i + 1}`, c, punto(x, y, r)));
};
/** Hoja de puerta: un lomo arqueado y pinceladas que salen a los dos lados, cada vez más cortas. Da [oscuro, claro]. */
export const acanto = ([ax, ay]: Pt, [bx, by]: Pt, w: number, comba: number, k = 4, lado: 0 | 1 | -1 = 0): [string, string] => {
  const l = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / l, uy = (by - ay) / l, c = (t: number): Pt => { const h = 4 * t * (1 - t) * comba; return [ax + ux * l * t - uy * h, ay + uy * l * t + ux * h]; };
  let a = '', b = ''; const paso = l / (k + 0.6);
  for (let i = 0; i < k; i++) { const t = i / (k + 0.6), [x, y] = c(t), g = w * (1 - 0.5 * (i / k)); for (const s of [1, -1]) { if (lado && s !== lado) continue; const fx = x + ux * paso * 1.5 - uy * s * g, fy = y + uy * paso * 1.5 + ux * s * g; a += gota([x, y], [fx, fy], paso * 1.25, s * -0.12 * g); b += gota([x + ux * paso * 0.5 - uy * s * g * 0.16, y + uy * paso * 0.5 + ux * s * g * 0.16], [x + (fx - x) * 0.9, y + (fy - y) * 0.9], paso * 0.5, s * -0.12 * g); } }
  const m = c(0.5), q = c(0.82), p = c(0.25); a += pincelada([[ax + ux * 0.25, ay + uy * 0.25, 0.1], [p[0], p[1], w * 0.42], [m[0], m[1], w * 0.5], [q[0], q[1], w * 0.36], [c(0.93)[0], c(0.93)[1], 0.1]]);
  return [ligero(a, 10), ligero(b + pincelada([[m[0], m[1], 0.12], [c(0.72)[0], c(0.72)[1], w * 0.2], [c(0.9)[0], c(0.9)[1], 0.12]]), 10)];
};
export const espejo = (f: (s: 1 | -1) => void) => { f(1); f(-1); };

type T = readonly (readonly [number, number, number])[];
/** Letras en una caja de 0.8 × 1; el tercer número es la carga del pincel. */
const L: Record<string, T[]> = {
  A: [[[0.41, 0.1, 0.7], [0.24, 0.5, 0.85], [0.04, 0.98, 1.05]], [[0.39, 0.03, 1.1], [0.58, 0.5, 1.15], [0.76, 0.98, 0.95]], [[0.2, 0.68, 0.6], [0.4, 0.65, 0.7], [0.6, 0.68, 0.6]]],
  Y: [[[0.03, 0.02, 1.15], [0.2, 0.32, 0.95], [0.4, 0.56, 0.7]], [[0.77, 0.02, 1.05], [0.58, 0.34, 0.8], [0.4, 0.58, 0.95], [0.39, 0.98, 1.1]]],
  C: [[[0.72, 0.2, 1.1], [0.5, 0.02, 0.7], [0.2, 0.12, 1], [0.05, 0.5, 1.3], [0.2, 0.88, 1], [0.5, 0.98, 0.75], [0.74, 0.8, 0.5]]],
  U: [[[0.08, 0.02, 1.15], [0.07, 0.5, 1.1], [0.16, 0.86, 1], [0.4, 0.99, 0.9], [0.63, 0.86, 1], [0.72, 0.5, 1.05], [0.71, 0.02, 1.15]]],
  H: [[[0.08, 0.02, 1.15], [0.1, 0.5, 1], [0.07, 0.98, 1.15]], [[0.71, 0.02, 1.15], [0.69, 0.5, 1], [0.72, 0.98, 1.15]], [[0.1, 0.52, 0.65], [0.4, 0.47, 0.75], [0.7, 0.5, 0.65]]],
  O: [[[0.42, 0, 0.75], [0.13, 0.17, 1.05], [0.05, 0.5, 1.25], [0.15, 0.85, 1], [0.4, 1, 0.75], [0.66, 0.84, 1.05], [0.75, 0.5, 1.2], [0.65, 0.15, 1], [0.4, 0, 0.75]]],
  I: [[[0.4, 0.02, 1.1], [0.38, 0.5, 1], [0.4, 0.98, 1.1]]],
  Q: [[[0.42, 0, 0.8], [0.13, 0.17, 1.05], [0.05, 0.5, 1.2], [0.15, 0.85, 1], [0.4, 0.98, 0.8], [0.66, 0.84, 1.05], [0.75, 0.5, 1.2], [0.65, 0.15, 1], [0.4, 0, 0.8]], [[0.46, 0.66, 0.9], [0.62, 0.86, 0.95], [0.82, 1.06, 0.8]]],
  T: [[[0.04, 0.05, 1], [0.4, 0.02, 0.9], [0.76, 0.05, 1]], [[0.4, 0.04, 0.9], [0.39, 0.5, 1], [0.4, 0.98, 1.15]]],
  S: [[[0.7, 0.16, 1], [0.44, 0.01, 0.8], [0.12, 0.16, 1], [0.18, 0.42, 1], [0.6, 0.56, 1.1], [0.7, 0.82, 1], [0.4, 0.99, 0.8], [0.08, 0.84, 1]]],
};
/** Nombre pintado: `w` es el grueso medio, `parejo` quita la carga del pincel, `ancho` angosta la letra; con `w` = 0 sale solo el eje, para trazarlo. La I ocupa menos. */
export const letras = (s: string, cx: number, y: number, h: number, w: number, paso: number, parejo = false, ancho = h): string => {
  const an = (c: string) => c === 'I' ? 0.62 : 1, total = [...s].reduce((a, c) => a + paso * an(c), 0) - (paso - 0.8 * ancho); let x = cx - total / 2, d = '';
  for (const c of s) { const dx = c === 'I' ? -(1 - 0.62) * paso / 2 : 0; for (const t of L[c]) d += w ? pincelada(t.map(([a, b, g]) => [x + dx + a * ancho, y + b * h, parejo ? w : w * g])) : curva(t.map(([a, b]): Nodo => [x + dx + a * ancho, y + b * h]), true); x += paso * an(c); }
  return d;
};
/** El filo de la caja: sangra por fuera; por dentro deja una ventana de esquinas redondas (izquierda, arriba, derecha, abajo, radio). */
export const filo = (x0: number, y0: number, x1: number, y1: number, r: number) => `M-28 -28H28V28H-28Z${ventana(x0, y0, x1, y1, r, true)}`;
export const ventana = (x0: number, y0: number, x1: number, y1: number, r: number, hueco = false) => hueco
  ? `M${n(x0 + r)} ${n(y0)}Q${n(x0)} ${n(y0)} ${n(x0)} ${n(y0 + r)}V${n(y1 - r)}Q${n(x0)} ${n(y1)} ${n(x0 + r)} ${n(y1)}H${n(x1 - r)}Q${n(x1)} ${n(y1)} ${n(x1)} ${n(y1 - r)}V${n(y0 + r)}Q${n(x1)} ${n(y0)} ${n(x1 - r)} ${n(y0)}Z`
  : `M${n(x0 + r)} ${n(y0)}H${n(x1 - r)}Q${n(x1)} ${n(y0)} ${n(x1)} ${n(y0 + r)}V${n(y1 - r)}Q${n(x1)} ${n(y1)} ${n(x1 - r)} ${n(y1)}H${n(x0 + r)}Q${n(x0)} ${n(y1)} ${n(x0)} ${n(y1 - r)}V${n(y0 + r)}Q${n(x0)} ${n(y0)} ${n(x0 + r)} ${n(y0)}Z`;

export const PIEL = '#a85f34';
/** Figura de pasta. `x`: el centro; `y`: el piso. Alto, unos 7.4 mm. */
export const mujer = (l: Lienzo, x: number, y: number, s: 1 | -1, pollera: 'azul' | 'verde' | 'rosa', blusa: 'azul' | 'rojo' | 'blanco') => {
  l.pinta('Gente, piel', PIEL, gota([x - 0.6, y - 0.1], [x - 0.5, y - 1.4], 0.7), gota([x + 0.6, y - 0.1], [x + 0.5, y - 1.4], 0.7));
  l.pinta(`Ropa ${pollera}`, ANILINA[pollera], curva([[x - 0.8, y - 4.1, 1], [x + 0.8, y - 4.1, 1], [x + 1.6, y - 2.6], [x + 2.25 + 0.25 * s, y - 0.9, 1], [x + 1.4, y - 0.6], [x + 0.5, y - 0.9], [x - 0.5, y - 0.6], [x - 1.5, y - 0.9], [x - 2.25 + 0.25 * s, y - 0.7, 1], [x - 1.6, y - 2.6]]));
  l.pinta('Ropa blanco', ANILINA.blanco, pincelada([[x - 1.75 + 0.2 * s, y - 1.5, 0.22], [x - 0.8, y - 1.4, 0.36], [x + 0.6, y - 1.5, 0.36], [x + 1.75 + 0.2 * s, y - 1.65, 0.22]]));
  l.pinta('Gente, piel', PIEL, punto(x - 1.95 + 0.5 * s, y - 3.75, 0.34), punto(x + 1.95 + 0.5 * s, y - 3.75, 0.34));
  l.pinta(`Ropa ${blusa}`, ANILINA[blusa], curva([[x - 0.95, y - 5.4], [x, y - 5.7], [x + 0.95, y - 5.4], [x + 0.9, y - 4], [x - 0.9, y - 4]]), pincelada([[x - 0.8, y - 5.2, 0.6], [x - 1.7, y - 4.8, 0.65], [x - 1.9 + 0.5 * s, y - 4, 0.55]]), pincelada([[x + 0.8, y - 5.2, 0.6], [x + 1.7, y - 4.8, 0.65], [x + 1.9 + 0.5 * s, y - 4, 0.55]]));
};
export const cabeza = (l: Lienzo, x: number, y: number, sombrero: 'marino' | 'blanco', trenzas = false) => {
  if (trenzas) l.pinta('Ropa marino', ANILINA.marino, gota([x - 1, y + 2.1], [x - 0.75, y - 0.1], 0.55), gota([x + 1, y + 2.1], [x + 0.75, y - 0.1], 0.55));
  l.pinta('Gente, piel', PIEL, curva([[x - 0.78, y - 0.35], [x, y - 0.9], [x + 0.78, y - 0.35], [x + 0.55, y + 0.55], [x, y + 0.85], [x - 0.55, y + 0.55]]));
  l.pinta(`Ropa ${sombrero}`, ANILINA[sombrero], curva([[x - 1.55, y - 0.5], [x - 0.75, y - 0.75], [x - 0.72, y - 1.7], [x, y - 1.55], [x + 0.72, y - 1.7], [x + 0.75, y - 0.75], [x + 1.55, y - 0.5], [x, y - 0.2]]));
  l.pinta('Cintas y tinya', ANILINA.rojo, pincelada([[x - 0.74, y - 0.86, 0.26], [x, y - 0.74, 0.28], [x + 0.74, y - 0.86, 0.26]]));
  l.pinta('Ropa marino', ANILINA.marino, punto(x - 0.28, y, 0.12), punto(x + 0.28, y, 0.12));
};
export const hombre = (l: Lienzo, x: number, y: number, poncho: 'rojo' | 'morado') => {
  l.pinta('Gente, piel', PIEL, punto(x - 1.55, y - 2.35, 0.36), punto(x + 1.55, y - 2.35, 0.36));
  l.pinta('Ropa marino', ANILINA.marino, curva([[x - 1, y - 2.4, 1], [x, y - 2, 1], [x + 1, y - 2.4, 1], [x + 0.95, y - 0.1, 1], [x + 0.25, y - 0.1, 1], [x, y - 2, 1], [x - 0.25, y - 0.1, 1], [x - 0.95, y - 0.1, 1]]));
  l.pinta(`Ropa ${poncho}`, ANILINA[poncho], curva([[x - 0.7, y - 5.6], [x, y - 5.75], [x + 0.7, y - 5.6], [x + 1.75, y - 2.7, 1], [x, y - 2, 1], [x - 1.75, y - 2.7, 1]]));
  l.pinta('Ropa blanco', ANILINA.blanco, pincelada([[x - 0.75, y - 5.2, 0.14], [x - 1, y - 3.9, 0.3], [x - 1.1, y - 2.8, 0.14]]), pincelada([[x + 0.75, y - 5.2, 0.14], [x + 1, y - 3.9, 0.3], [x + 1.1, y - 2.8, 0.14]]));
};

// ---- Ayacucho como rompecabezas: cada pieza es un cuarto del mismo cajón
/** El marco rojo del cajón, con la ventana de esquinas redondas. Va encima del dibujo. Los cuartos de adentro son azules y las puertas, blancas. */
export const cajon = (l: Lienzo): void => { l.pinta('Cajón', ANILINA.rojo, filo(-20.7, -20.6, 20.7, 27, 6)); l.raya('Cajón, filo', ANILINA.blanco, 0.6, ventana(-20.7, -20.6, 20.7, 27, 6)); };
/** Encoge un dibujo ya pintado y lo baja `y` mm. */
export const talla = (capas: readonly Layer[], k: number, y: number): Layer[] => capas.map((l) => l.type === 'shape' ? { ...l, w: l.w * k, h: l.h * k, stroke: l.stroke * k, y: l.y * k + y } : l);
/** Lo que se repite igual en las piezas de Ayacucho para que encajen en cuadrícula: en cada costado, media flor de puerta con sus hojas,
 *  que se completa con la pieza vecina; abajo, el piso del cajón con su canto de puntos (uno cada 2,5 mm) y el nombre a la misma altura;
 *  arriba y abajo, botones amarillos que pasan de una pieza a la otra. */
export const union = (): Layer[] => {
  const l = lienzo(), b = lienzo(), C = ANILINA, Y = 3.2, lados = [-25, 25], toque = (x: number, y: number) => `M${n(x)} ${n(y)}h0.01`, palito = (x: number, y: number, a: number, r0: number, r1: number) => `M${n(x + Math.cos(a) * r0)} ${n(y + Math.sin(a) * r0)}L${n(x + Math.cos(a) * r1)} ${n(y + Math.sin(a) * r1)}`;
  // la flor entera es un solo contorno de ocho pétalos en corazón
  const rosa = Array.from({ length: 8 }, (_, i) => ([[-0.5, 2.5], [-0.27, 4.4], [0, 3.9], [0.27, 4.4]] as const).map(([d, r]): Nodo => { const a = (i * Math.PI) / 4 + d * 0.7854; return d === 0 || d === -0.5 ? [Math.cos(a) * r, Math.sin(a) * r, 1] : [Math.cos(a) * r, Math.sin(a) * r]; })).flat();
  for (const x of lados) {
    for (const v of [1, -1]) for (const d of [-0.6, 0.6, 0]) { const a = (Math.PI / 2) * v + d, r = d ? 7.2 : 8; l.cubre('Flor de unión, hojas', C.verde, C.blanco, 0.5, hoja([x + Math.cos(a) * 1.8, Y + Math.sin(a) * 1.8], [x + Math.cos(a) * r, Y + Math.sin(a) * r], 2.6, 0, 0.55)); l.raya('Flor de unión, hojas, luz', '#a5d35c', 0.6, palito(x, Y, a, 4.4, r - 1.4)); }
    l.cubre('Flor de unión', C.azul, C.blanco, 0.55, curva(rosa.map(([u, v, e]): Nodo => e ? [x + u, Y + v, 1] : [x + u, Y + v])));
    for (let i = 0; i < 8; i++) for (const d of [-0.15, 0.15]) l.raya('Flor de unión, pelos', C.celeste, 0.5, palito(x, Y, (i * Math.PI) / 4 + d, 1.9, 3.2));
    l.cubre('Flor de unión, centro', C.amarillo, C.naranja, 0.5, punto(x, Y, 1.35));
  }
  l.pinta('Zócalo', C.rojo, 'M-29 12.4H29V29H-29Z'); l.pinta('Zócalo, canto', C.marino, 'M-29 12.4H29V15.1H-29Z'); l.raya('Zócalo, filo', C.blanco, 0.6, 'M-29 12.4H29');
  for (let i = 0; i < 24; i++) l.raya(i % 2 ? 'Zócalo, puntos rosados' : 'Zócalo, puntos amarillos', i % 2 ? C.rosa : C.amarillo, 1.35, toque(-28.75 + i * 2.5, 13.9));
  // botón: cinco toques de pincel redondo
  const petalos = (x: number, y: number, k: number) => Array.from({ length: 5 }, (_, i) => toque(x + Math.sin(i * 1.2566) * k, y - Math.cos(i * 1.2566) * k));
  for (const y of lados) for (const x of [-5.4, 0, 5.4]) { const ps = petalos(x, y, 1.3); l.raya('Botones de unión, filo', C.marino, 2.5, ...ps); l.raya('Botones de unión', C.amarillo, 1.75, ...ps); l.raya('Botones de unión, ojo', C.naranja, 1.3, toque(x, y)); }
  l.raya(NOMBRE, C.blanco, 1.05, letras('AYACUCHO', 0, 16.8, 4.1, 0, 4.6));
  // en su lugar, botones entre pares de hojas, cinco por pieza
  for (const x of [-30, -20, -10, 0, 10, 20, 30]) { b.raya(FRANJA, C.amarillo, 1.95, ...petalos(x, 19, 1.5)); b.raya(`${FRANJA}, ojo`, C.naranja, 1.5, toque(x, 19)); for (const s of [0.6, -0.6, Math.PI + 0.6, Math.PI - 0.6]) b.raya(`${FRANJA}, hojas`, C.blanco, 1.15, palito(x + 5, 19, s, 0.8, 1.9)); }
  return [...l.capas(), ...b.capas().map((c) => ({ ...c, hidden: true }))];
};
/** La foto con marco: el cajón rojo, con una guía de hojas y puntos que sale del medio. */
export const conFoto = (p: Pieza): Made => {
  const m = lienzo(), f = lienzo(), C = ANILINA;
  alrededor(p, 2.95).filter(({ y, g }) => g !== 90 || y < -5.5).forEach(({ x, y, g, esquina }, i) => { const a = (g * Math.PI) / 180, en = (u: number, v: number): Pt => [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)];
    if (esquina || i % 2) m.pinta('Marco, puntos', C.amarillo, punto(x, y, 0.75)); else for (const v of [-1, 1]) m.pinta('Marco, hojas', C.blanco, gota(en(-1.5, 0), en(0.9, v * 0.85), 1.1, v * 0.15)); });
  f.raya('Marco, filo', C.blanco, 0.75, ...contornoFoto(p, 0.3).map((t) => 'M' + t.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')));
  return { bg: bg({ a: C.rojo }), layers: [...m.capas(), ...union(), ...f.capas(), foto(p), ...frase(p, C.blanco, C.rojo)] };
};
/** Solo el título: la ciudad en dos renglones sobre la puerta blanca, letras de pincel cargado con su pelo de luz. */
export const titulo = (): Made => {
  const l = lienzo(), C = ANILINA, aya = (w: number) => letras('AYA', 0, -17.3, 12, w, 12.2, false, 12), cucho = (w: number) => letras('CUCHO', 0, -0.9, 9.8, w, 7.5, false, 7.4);
  l.pinta(TITULO, C.rojo, aya(2.7)); l.pinta(`${TITULO}, segundo renglón`, C.azul, cucho(1.75));
  l.raya(`${TITULO}, luz`, C.rosa, 0.6, aya(0)); l.raya(`${TITULO}, segundo renglón, luz`, C.celeste, 0.45, cucho(0));
  cajon(l);
  return { bg: bg({ a: C.blanco }), layers: [...l.capas(), ...conTitulo(union())] };
};
