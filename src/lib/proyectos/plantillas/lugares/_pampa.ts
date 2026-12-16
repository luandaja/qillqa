// Nazca: el engobe de los cuencos nasca, para las cuatro piezas. Figuras planas de tierra con contorno negro a pincel, sobre engobe claro u
// oscuro. Los geoglifos van con la misma mano: conservan el trazado de la foto aérea, pero como línea de engobe crema sobre guinda.
import type { Layer } from '../../../botones/model';
import { bg, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { azar, capa, contorno, masa, n, poly, trazo, type Nodo, type Pt } from './_dibujo';
import { aligera } from './_friso';
import { alrededor, contornoFoto, foto, frase, type Pieza } from './_marco';

export const ENGOBE = { crema: '#efe2c2', negro: '#241916', rojo: '#9d3827', naranja: '#d0703a', guinda: '#5d2727', gris: '#86807a', ocre: '#dca548', hueso: '#fbf3dd' };
const E = ENGOBE;

/** Motas del engobe: la misma tierra, apenas más clara u oscura. */
export const motas = (semilla: number, color: string, k = 150): Layer => { const r = azar(semilla); return capa('Motas del engobe', color, ...Array.from({ length: k }, () => { const x = r(-28, 28), y = r(-28, 12), s = r(0.06, 0.2); return poly([[x - s, y], [x, y - s], [x + s * 1.3, y + s * 0.2], [x, y + s * 0.8]]); })); };
/** Curva a pulso por los puntos, apenas temblada. */
export const pulso = (pts: readonly Nodo[], semilla: number, tiembla = 0.1, fino = 6) => { const r = azar(semilla); return linea(contorno(pts, true, fino).map(([x, y]): Pt => [x + r(-tiembla, tiembla), y + r(-tiembla, tiembla)])); };
const linea = (f: readonly Pt[]) => 'M' + f.map(([x, y]) => `${n(x)} ${n(y)}`).join('L');
/** Una línea de la pampa pintada: la figura llena de una tierra y la línea crema con su filo negro. */
export const geoglifo = (nombre: string, w: number, tierra: string, ...d: string[]): Layer[] => [
  trazo(`${nombre}, filo`, E.negro, w + 0.6, ...d), capa(`${nombre}, tierra`, tierra, ...d.map((x) => `${x}Z`)), trazo(`${nombre}, línea`, E.crema, w, ...d)];

/** Pincelada: nace fina, engorda y se adelgaza, con el pulso de la mano. Cerrada da la vuelta completa. */
export const pincel = (pts: readonly Nodo[], w: number, semilla = 1, cerrada = false, punta = 0.35) => {
  const r = azar(semilla), c = contorno(pts, !cerrada, 5), k = c.length, at = (i: number) => cerrada ? c[(i + k) % k] : c[Math.max(0, Math.min(k - 1, i))], izq: Pt[] = [], der: Pt[] = [], f1 = r(0, 6), f2 = r(0, 6);
  for (let i = 0; i < k + (cerrada ? 1 : 0); i++) {
    const [x, y] = at(i), [a, b] = at(i - 1), [u, v] = at(i + 1), l = Math.hypot(u - a, v - b) || 1, t = i / (k - 1);
    const g = (w / 2) * (1 + 0.16 * Math.sin(i * 0.55 + f1) + 0.1 * Math.sin(i * 1.3 + f2)) * (cerrada ? 1 : punta + (1 - punta) * Math.min(1, 5 * Math.min(t, 1 - t)));
    izq.push([x - ((v - b) / l) * g, y + ((u - a) / l) * g]); der.push([x + ((v - b) / l) * g, y - ((u - a) / l) * g]);
  }
  return cerrada ? poly(izq) + poly([...der].reverse()) : masa([...izq, ...der.reverse()]);
};
export const mover = (pts: readonly Nodo[], x: number, y: number, g = 0, s = 1): Nodo[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return pts.map(([u, v, e]): Nodo => e ? [x + u * c - v * q, y + u * q + v * c, 1] : [x + u * c - v * q, y + u * q + v * c]); };

// ---- letras, en un cuadro de 0.8 × 1: los palos, uno por pincelada
const palo = (a: number, b: number, c: number, d: number): Nodo[] => [[a, b], [(a + c) / 2, (b + d) / 2], [c, d]];
const L: Record<string, Nodo[][]> = {
  N: [palo(0.04, 1, 0.04, 0), palo(0.04, 0, 0.74, 1), palo(0.74, 1, 0.74, 0)], A: [palo(0.42, 0, 0, 1), palo(0.42, 0, 0.84, 1), palo(0.17, 0.66, 0.67, 0.66)],
  Z: [palo(0.04, 0, 0.76, 0), palo(0.76, 0, 0.02, 1), palo(0.02, 1, 0.78, 1)], C: [Array.from({ length: 13 }, (_, i): Nodo => { const a = ((-44 - i * 22.7) * Math.PI) / 180; return [0.47 + Math.cos(a) * 0.45, 0.5 + Math.sin(a) * 0.5]; })],
};
const letras = (s: string, cx: number, y: number, h: number, paso: number) => [...s].map((c, i) => L[c].map((t) => mover(t, cx + (i - (s.length - 1) / 2) * paso - 0.4 * h, y, 0, h)));

/** Lo que se repite igual en las piezas de Nazca para que encajen en cuadrícula: en cada costado, media espiral, que está en la pampa y
 *  en los cuencos y que solo se completa con la pieza vecina; abajo, la base del cuenco con su banda de rayas (una cada 2,5 mm) y el nombre
 *  a la misma altura; arriba y abajo, pallares partidos por la mitad. */
export const union = (): Layer[] => {
  const lados = [-25, 25], oval = (rx: number, ry: number) => lados.map((x) => poly(Array.from({ length: 48 }, (_, i): Pt => [x + Math.cos(i * 0.1309) * rx, 5.6 + Math.sin(i * 0.1309) * ry])));
  const espiral = Array.from({ length: 31 }, (_, i): Nodo => { const t = i / 30, g = -1.5708 + t * 2.4 * 6.2832, r = 3.5 * (1 - t * 0.94); return [Math.cos(g) * r, Math.sin(g) * r * 1.16]; });
  const pallar: Nodo[] = [[0.2, -2.3], [1.3, -1.3], [1.6, 0.3], [1, 1.9], [-0.3, 2.3], [-1.4, 1.4], [-1.6, -0.2], [-0.9, -1.7]], ps = lados.flatMap((y) => [-4.6, 0, 4.6].map((x): Pt => [x, y]));
  const GANCHO: Pt[] = [[-5, 5.2], [-5, 4], [-3.8, 4], [-3.8, 2.8], [-2.6, 2.8], [-2.6, 1.6], [-1.4, 1.6], [-1.4, 0], [3.6, 0], [3.6, 3.6], [0.8, 3.6], [0.8, 2], [2, 2], [2, 1.2], [0, 1.2], [0, 5.2]];
  return [
    capa('Espiral de unión, filo', E.hueso, ...oval(4.95, 5.75)), capa('Espiral de unión, aro', E.negro, ...oval(4.5, 5.3)),
    trazo('Espiral de unión', E.ocre, 0.85, ...lados.map((x) => linea(contorno(mover(espiral, x, 5.6), true, 3)))),
    capa('Zócalo', E.rojo, poly([[-29, 12.4], [29, 12.4], [29, 29], [-29, 29]])), capa('Zócalo, banda', E.crema, poly([[-29, 12.4], [29, 12.4], [29, 14.9], [-29, 14.9]])),
    capa('Zócalo, rayas', E.negro, poly([[-29, 12.05], [29, 12.05], [29, 12.75], [-29, 12.75]]), poly([[-29, 14.6], [29, 14.6], [29, 15.15], [-29, 15.15]]), ...Array.from({ length: 23 }, (_, i) => pincel([[-27.1 + i * 2.5, 12.7], [-27.5 + i * 2.5, 13.7], [-27.9 + i * 2.5, 14.7]], 0.75, 5, false, 0.8))),
    capa('Pallares de unión', E.ocre, ...ps.map(([x, y]) => poly(contorno(mover(pallar, x, y))))),
    capa('Pallares de unión, pinta', E.guinda, ...ps.map(([x, y]) => poly(contorno(mover([[0.1, -1.2], [0.75, 0], [0.1, 1.2], [-0.5, 0]], x, y))))),
    capa('Pallares de unión, contorno', E.negro, ...ps.map(([x, y]) => pincel(mover(pallar, x, y), 0.5, 8, true))),
    trazo(NOMBRE, E.crema, 1.1, ...letras('NAZCA', 0, 17, 4, 5.4).flat().map((t) => linea(contorno(t, true, 4)))),
    // en su lugar, escalera y gancho, cinco por pieza
    { ...capa(FRANJA, E.crema, ...[-30, -20, -10, 0, 10, 20, 30].map((x) => poly(GANCHO.map(([u, v]): Pt => [x + u + 0.7, 16.5 + v])))), hidden: true },
  ];
};
/** La foto con marco: un collar de pallares sobre engobe guinda. */
export const conFoto = (p: Pieza): Made => {
  const libres = alrededor(p, 2.95).filter(({ y, g }) => g !== 90 || y < -1.5);
  return { bg: bg({ a: E.guinda }), layers: aligera([
    capa('Marco, pallares', E.ocre, ...libres.map(({ x, y, g }) => poly(contorno(mover([[0, -1.45], [0.85, -0.6], [0.9, 0.5], [0, 1.4], [-0.85, 0.5], [-0.8, -0.7]], x, y, g), false, 3)))),
    capa('Marco, pintas', E.negro, ...libres.map(({ x, y, g }) => poly(contorno(mover([[0, -0.6], [0.4, 0], [0, 0.65], [-0.35, 0]], x, y, g), false, 3)))),
    ...union(), trazo('Marco, filo', E.crema, 0.75, ...contornoFoto(p, 0.3).map(linea)), foto(p), ...frase(p, E.crema, E.guinda)]) };
};
/** Solo el título: cada letra rodeada por una línea, como las figuras de la pampa, y llena de una tierra. */
export const titulo = (): Made => {
  const todas = [...letras('NAZ', 0, -16, 10, 13), ...letras('CA', 0, -1.2, 9.4, 13)], d = (t: Nodo[]) => linea(contorno(t, true, 5)), tierras = [E.naranja, E.ocre, E.rojo, E.ocre, E.naranja];
  return { bg: bg({ a: E.guinda }), layers: aligera([motas(5, '#7a3d38'),
    trazo(`${TITULO}, filo`, E.negro, 4.5, ...todas.flat().map(d)), trazo(TITULO, E.crema, 3.7, ...todas.flat().map(d)),
    ...todas.map((t, i) => trazo(`${TITULO}, tierra ${i + 1}`, tierras[i], 2.3, ...t.map(d))), ...conTitulo(union())]) };
};
