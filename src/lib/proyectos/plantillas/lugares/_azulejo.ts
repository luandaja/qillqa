// Azulejo limeño, como el de los claustros de Santo Domingo y San Francisco (paños de 1604-1642, sevillanos y del horno limeño de
// Juan del Corral). El paño es una cuadrícula de losetas y cada loseta se pinta y se hornea aparte, así que:
//  1. la figura se corta en la junta y cada pedazo cae un pelo corrido del vecino; la junta es barro a la vista, no una raya encima;
//  2. el contorno es una pincelada de manganeso; el color va debajo, aguado, y no calza del todo: queda un filo de blanco;
//  3. la sombra es una segunda aguada del mismo pigmento, hecha de una pincelada, nunca un rayado;
//  4. pigmentos del horno: cobalto (fuerte o aguado), amarillo, ocre, verde de cobre, rojo de hierro y manganeso sobre blanco de estaño;
//  5. alrededor, verduguillos (piezas angostas de cobalto, cada una de un azul distinto) y cintillo de florecitas.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { bg, drawing, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { contornoFoto, foto, frase, type Pieza } from './_marco';
import { azar, contorno, trazo, type Nodo, type Pt } from './_dibujo';

export const VIDRIO = { blanco: '#f4efe2', cobalto: '#1d3791', celeste: '#8ba9d8', amarillo: '#f4bb2e', ocre: '#cf7420', verde: '#2c8672', agua: '#93c7a9', hierro: '#b23c22', manganeso: '#33202c', junta: '#a89a86' };
/** Lo mismo, con un poco más o menos de fuego. */
const HORNO: Record<string, string> = { '#f4efe2': '#ebe8dd', '#1d3791': '#2a47a6', '#f4bb2e': '#ecac26', '#8ba9d8': '#7c9ccf', '#2c8672': '#26786a' };

export type Masa = readonly (readonly Pt[])[];
const area = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0) / 2;
const derecho = (f: readonly Pt[], signo = 1): readonly Pt[] => area(f) * signo < 0 ? [...f].reverse() : f;

/** Masa de color por los puntos. */
export const llena = (pts: readonly Nodo[], fino = 4): Masa => [derecho(contorno(pts, false, fino))];
export const recta = (...pts: Pt[]): Masa => [derecho(pts)];
export const bola = (x: number, y: number, rx: number, ry = rx, k = 12, giro = 0): Masa => [Array.from({ length: k }, (_, i): Pt => { const t = (i / k) * Math.PI * 2, a = Math.cos(t) * rx, b = Math.sin(t) * ry; return [x + a * Math.cos(giro) - b * Math.sin(giro), y + a * Math.sin(giro) + b * Math.cos(giro)]; })];
/** Pincelada: carga, se abre y se levanta. `punta` = ancho al empezar y al terminar. */
export const brocha = (pts: readonly Nodo[], w: number, punta = 0.35, fino = 4, pulso = 0.14): Masa => {
  const c = contorno(pts, true, fino), k = c.length, iz: Pt[] = [], de: Pt[] = [], f = pts[0][0] * 3 + pts[0][1];
  c.forEach(([x, y], i) => { const [a, b] = c[Math.max(0, i - 1)], [u, v] = c[Math.min(k - 1, i + 1)], l = Math.hypot(u - a, v - b) || 1, t = i / (k - 1);
    const g = (w / 2) * (1 + pulso * Math.sin(i * 0.8 + f)) * (punta + (1 - punta) * Math.min(1, 4 * Math.min(t, 1 - t)));
    iz.push([x - ((v - b) / l) * g, y + ((u - a) / l) * g]); de.push([x + ((v - b) / l) * g, y - ((u - a) / l) * g]); });
  return [derecho([...iz, ...de.reverse()])];
};
/** Contorno cerrado a pincel: grueso y fino según la mano. */
export const perfil = (pts: readonly Nodo[], w: number, fino = 4): Masa => {
  const c = contorno(pts, false, fino), k = c.length, iz: Pt[] = [], de: Pt[] = [], f = pts[0][0] + pts[0][1] * 2, s = area(c) < 0 ? -1 : 1;
  for (let i = 0; i < k; i++) { const [x, y] = c[i], [a, b] = c[(i + k - 1) % k], [u, v] = c[(i + 1) % k], l = Math.hypot(u - a, v - b) || 1, g = (w / 2) * (1 + 0.2 * Math.sin((i / k) * 18.85 + f)) * s;
    iz.push([x + ((v - b) / l) * g, y - ((u - a) / l) * g]); de.push([x - ((v - b) / l) * g, y + ((u - a) / l) * g]); }
  return [derecho(iz), derecho(de, -1)];
};
export const poner = (m: Masa, x: number, y: number, g = 0, s = 1, espejo = false): Masa => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s;
  return m.map((f) => { const r = f.map(([u0, v]): Pt => { const u = espejo ? -u0 : u0; return [x + u * c - v * q, y + u * q + v * c]; }); return espejo ? r.reverse() : r; }); };
export const mueve = (pts: readonly Nodo[], x: number, y: number, g = 0, s = 1): Nodo[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return pts.map(([u, v, e]): Nodo => e ? [x + u * c - v * q, y + u * q + v * c, 1] : [x + u * c - v * q, y + u * q + v * c]); };

/** Recorta un polígono a un rectángulo. */
export const corta = (f: readonly Pt[], x0: number, y0: number, x1: number, y1: number): Pt[] => {
  let p = [...f];
  for (const [e, v, s] of [[0, x0, 1], [0, x1, -1], [1, y0, 1], [1, y1, -1]] as const) {
    const q: Pt[] = [];
    for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], A = (a[e] - v) * s, B = (b[e] - v) * s;
      if (A >= 0) q.push(a); if (A >= 0 !== B >= 0) { const t = A / (A - B); q.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }
    p = q; if (!p.length) break;
  }
  return p;
};
/** Trazos en números enteros (24 por mm) y relativos, sin los puntos que casi no doblan: la mitad de letras para el mismo dibujo. */
const K = 24; export const CAJA = 56 * K;
const aligera = (f: readonly Pt[], tol: number) => { const q: Pt[] = []; f.forEach((p, i) => { const a = q[q.length - 1], b = f[i + 1]; if (a && b) { const u = b[0] - a[0], v = b[1] - a[1], l = Math.hypot(u, v); if (l > 0.01 && l < 4 && Math.abs((p[0] - a[0]) * v - (p[1] - a[1]) * u) / l < tol && (p[0] - a[0]) * u + (p[1] - a[1]) * v > 0) return; } q.push(p); }); return q; };
export const escribe = (fs: readonly (readonly Pt[])[], tol = 0.04) => fs.map((g) => { const f = aligera(g, tol); let px = 0, py = 0, d = '', k = 0;
  f.forEach(([x, y], i) => { const X = Math.round(x * K), Y = Math.round(y * K), u = X - px, v = Y - py; if (i && !u && !v) return; d += i ? `${k === 1 ? 'l' : u < 0 ? '' : ' '}${u}${v < 0 ? '' : ' '}${v}` : `M${X} ${Y}`; k++; px = X; py = Y; });
  return d + 'z'; });

export type Loseta = { x: number; y: number; w: number; h: number; fondo: string };
/** Fila o columna de losetas entre dos cortes. */
export const losetas = (xs: readonly number[], ys: readonly number[], fondo: string | ((i: number, j: number) => string | null)): Loseta[] =>
  ys.slice(1).flatMap((b, j) => xs.slice(1).flatMap((r, i) => { const c = typeof fondo === 'string' ? fondo : fondo(i, j); return c ? [{ x: xs[i], y: ys[j], w: r - xs[i], h: b - ys[j], fondo: c }] : []; }));
export const cortes = (desde: number, paso: number, k: number) => Array.from({ length: k + 1 }, (_, i) => desde + paso * i);

/** Una sola loseta grande en lugar de las que caen en ese cuadro: el paño liso donde va escrito «qué es». */
export const una = (ls: readonly Loseta[], x: number, y: number, w: number, h: number, fondo: string): Loseta[] => [...ls.filter((l) => l.x < x - 0.1 || l.y < y - 0.1 || l.x + l.w > x + w + 0.1 || l.y + l.h > y + h + 0.1), { x, y, w, h, fondo }];

/** Cortes del paño de Lima: seis losetas en los 50 mm, con una partida justo por cada costado, y la junta de la cenefa en 12,5. */
export const PASO = 25 / 3, XS = cortes(-3.5 * PASO, PASO, 7), ALTO = 8.54, YS = cortes(12.5 - ALTO * 5, ALTO, 5);
/** El campo del dibujo, con la esquina de arriba en una sola loseta para escribir «qué es». */
export const campo = (fondo: string, esquina: 'izquierda' | 'derecha' = 'izquierda') => una(losetas(XS, YS, fondo), esquina === 'izquierda' ? XS[0] : XS[5], YS[0], PASO * 2, ALTO * 2, fondo);

/** El paño: se ponen las losetas, se pinta encima y todo sale ya cortado por las juntas. `talla` achica el dibujo entero hacia la cenefa
 *  (lo que en el dibujo está en y = 16 queda en 12,5) y `dx`, `dy` lo corren; `tol`, cuánto
 *  se alisan las curvas. */
export const pano = (ls: readonly Loseta[], semilla: number, { junta = 0.26, tol = 0.04, talla = 1, dx: cx0 = 0, dy: cy0 = 0 } = {}) => {
  const r = azar(semilla), t = ls.map((l) => ({ ...l, dx: r(-0.13, 0.13), dy: r(-0.13, 0.13), otro: r() < 0.36 })), capas: Layer[] = [], h = junta / 2;
  const echa = (name: string, fill: string, fs: readonly (readonly Pt[])[]) => { let d = '', k = 0; const sale = () => { if (d) capas.push(drawing(d, [CAJA, CAJA], { name: `${name}${k ? ` ${k + 1}` : ''}`, w: 56, h: 56, fill } as Partial<ShapeLayer>)); d = ''; k++; };
    for (const s of escribe(fs, tol)) { if (d.length + s.length > 7800) sale(); d += s; } sale(); };
  const loseta = (l: (typeof t)[number]): Pt[] => { const m = () => r(0.12, 0.42), a = l.x + h, b = l.y + h, c = l.x + l.w - h, e = l.y + l.h - h, q = [m(), m(), m(), m()]; return [[a + q[0], b], [c - q[1], b + r(0, 0.08)], [c, b + q[1]], [c - r(0, 0.08), e - q[2]], [c - q[2], e], [a + q[3], e - r(0, 0.08)], [a, e - q[3]], [a + r(0, 0.08), b + q[0]]]; };
  for (const c of [...new Set(t.map((l) => l.fondo))]) for (const otro of [false, true]) { const g = t.filter((l) => l.fondo === c && l.otro === otro); if (g.length) echa(`Loseta ${nombre(c)}${otro ? ', otra hornada' : ''}`, otro ? HORNO[c] ?? c : c, g.map(loseta)); }
  const p = {
    capas,
    /** Pinta una masa, cortada por loseta. `corrido` = cuánto se sale del contorno. `hornada`: las losetas de la otra hornada salen de otro tono.
     *  `fondo`: se achica solo de alto, para que llegue al borde. `suelto`: no se achica. */
    pinta: (name: string, color: string, masas: readonly Masa[], o: { corrido?: Pt; hornada?: boolean; suelto?: boolean; fondo?: boolean } = {}) => {
      const [cx, cy] = o.corrido ?? [0, 0], fs = talla === 1 || o.suelto ? masas.flat() : masas.flat().map((f) => f.map(([x, y]): Pt => [o.fondo ? x : x * talla + cx0, 12.5 + (y - 16) * talla + cy0])), caja = fs.map((f) => [Math.min(...f.map((q) => q[0])), Math.min(...f.map((q) => q[1])), Math.max(...f.map((q) => q[0])), Math.max(...f.map((q) => q[1]))]);
      const parte = (g: typeof t) => g.flatMap((l) => fs.flatMap((f, i) => { const [a, b, c, e] = caja[i], X = l.x + h, Y = l.y + h, U = l.x + l.w - h, V = l.y + l.h - h, dx = l.dx + cx, dy = l.dy + cy;
        if (c + dx < X || a + dx > U || e + dy < Y || b + dy > V) return []; const q = corta(f.map(([x, y]): Pt => [x + dx, y + dy]), X, Y, U, V); return q.length > 2 && Math.abs(area(q)) > 0.012 ? [q] : []; }));
      if (o.hornada && HORNO[color]) { echa(name, color, parte(t.filter((l) => !l.otro))); echa(`${name}, otra hornada`, HORNO[color], parte(t.filter((l) => l.otro))); } else echa(name, color, parte(t));
      return p;
    },
  };
  return p;
};
const nombre = (c: string) => Object.entries(VIDRIO).find(([, v]) => v === c)?.[0] ?? 'pintada';

// ---- cenefas
/** Florecita de cintillo en una loseta chica: corola blanca, corazón y cuatro hojas a las esquinas. */
export const cintillo = (cs: readonly (readonly [number, number])[], s: number) => ({
  flor: cs.map(([x, y]) => bola(x, y, s * 0.27, s * 0.27, 10)), hojas: cs.flatMap(([x, y]) => [45, 135, 225, 315].map((g) => poner(llena([[0, 0, 1], [s * 0.17, -s * 0.12], [s * 0.42, -s * 0.03, 1], [s * 0.2, s * 0.1]], 2), x + Math.cos(g * 0.01745) * s * 0.17, y + Math.sin(g * 0.01745) * s * 0.17, g))),
  petalos: cs.flatMap(([x, y]) => Array.from({ length: 6 }, (_, i) => bola(x + Math.cos(i * 1.047) * s * 0.17, y + Math.sin(i * 1.047) * s * 0.17, s * 0.07, s * 0.07, 4, i * 1.047))), boton: cs.map(([x, y]) => bola(x, y, s * 0.08, s * 0.08, 6)),
});

/** Roleo de grutesco: tallo que se enrosca, hojas de acanto por fuera y una flor al centro. Para el lado derecho; `espejo` lo da vuelta. */
export const roleo = (x: number, y: number, s: number, g = 0, espejo = false) => { const en = (m: Masa) => poner(m, x, y, g, s, espejo);
  const hoja = (a: number, b: number, t: number, e: number): Masa => poner(llena([[0, 0, 1], [1, -1.5], [2.9, -2.2], [2.6, -1.2, 1], [4.6, -1.9], [4.1, -0.7, 1], [5.8, -0.5, 1], [4, 0.7], [1.8, 0.8]], 3), a, b, t, e);
  const puesto = [[-6.8, 4.6, 205, 0.86], [-6.4, -2.4, 262, 0.92], [-0.6, -6.5, 318, 0.95], [5.4, -3.6, 22, 0.92], [5.6, 3, 84, 0.8]] as const;
  return { tallo: [en(brocha([[-9, 11], [-7.6, 5], [-6.6, -0.6], [-3.4, -5.4], [2, -6], [5.6, -2], [4.8, 3.2], [0.6, 4.8], [-2.6, 2.4], [-2.2, -1]], 1.5, 0.5, 5))], hojas: puesto.map(([a, b, t, e]) => en(hoja(a, b, t, e))),
    vena: puesto.map(([a, b, t, e]) => en(poner(brocha([[0.6, -0.1], [2.6, -0.7], [4.8, -0.7]], 0.42, 0.3, 2), a, b, t, e))), flor: [en(bola(1.2, -0.6, 1.9, 1.9, 9))], boton: [en(bola(1.2, -0.6, 0.8, 0.8, 7))] }; };

// ---- letras: capital romana a pincel, una por loseta, como el nombre de una calle
const astil = (x: number, y0: number, y1: number, w: number): Masa => llena([[x - w / 2 - 0.09, y0, 1], [x + w / 2 + 0.09, y0 - 0.01, 1], [x + w / 2, y0 + 0.08], [x + w / 2 - 0.012, (y0 + y1) / 2], [x + w / 2, y1 - 0.08], [x + w / 2 + 0.09, y1, 1], [x - w / 2 - 0.09, y1, 1], [x - w / 2, y1 - 0.08], [x - w / 2 + 0.012, (y0 + y1) / 2], [x - w / 2, y0 + 0.08]], 2);
const LETRA: Record<string, Masa[]> = {
  L: [astil(-0.2, -0.5, 0.5, 0.2), recta([-0.28, 0.39], [0.2, 0.4], [0.31, 0.2], [0.37, 0.2], [0.35, 0.5], [-0.28, 0.5])],
  I: [astil(0, -0.5, 0.5, 0.2)],
  M: [astil(-0.42, -0.5, 0.5, 0.11), astil(0.42, -0.5, 0.5, 0.2), recta([-0.5, -0.5], [-0.27, -0.5], [0.05, 0.22], [0.02, 0.46], [-0.04, 0.46], [-0.44, -0.42]), recta([0.02, 0.46], [-0.02, 0.3], [0.32, -0.5], [0.46, -0.5], [0.4, -0.36])],
  A: [recta([-0.02, -0.54], [0.08, -0.54], [0.42, 0.44], [0.52, 0.46], [0.52, 0.5], [0.16, 0.5], [0.16, 0.46], [0.22, 0.44], [-0.06, -0.36]), recta([-0.05, -0.42], [0.02, -0.3], [-0.3, 0.44], [-0.2, 0.46], [-0.2, 0.5], [-0.52, 0.5], [-0.52, 0.46], [-0.41, 0.44]), recta([-0.2, 0.13], [0.18, 0.13], [0.2, 0.21], [-0.23, 0.21])],
};
export const letras = (s: string, cs: readonly (readonly [number, number])[], alto: number): Masa[] => [...s].flatMap((c, i) => LETRA[c].map((m) => poner(m, cs[i][0], cs[i][1], 0, alto)));

// ---- lo que encaja con la pieza vecina
const capa = (name: string, fill: string, fs: readonly (readonly Pt[])[]): Layer => drawing(escribe(fs).join(''), [CAJA, CAJA], { name, w: 56, h: 56, fill } as Partial<ShapeLayer>);
/** Loseta de canto gastado, siempre igual: la que parte el corte tiene que calzar con su otra mitad. */
const placa = (x: number, y: number, w: number, h: number): Pt[] => { const a = w / 2 - 0.13, b = h / 2 - 0.13, q = 0.3; return [[x - a + q, y - b], [x + a - q, y - b], [x + a, y - b + q], [x + a, y + b - q], [x + a - q, y + b], [x - a + q, y + b], [x - a, y + b - q], [x - a, y - b + q]]; };
const gira = (cs: readonly Pt[], gs: readonly number[], m: Masa, s = 1) => cs.flatMap(([x, y]) => gs.flatMap((g) => poner(m, x, y, g, s)));
const CRUZ = [0, 90, 180, 270], ASPA = [45, 135, 225, 315];
/** Florón: cuatro pétalos de cobalto a los lados, cuatro amarillos entre ellos y hojas de cobre que van a las esquinas. `h` es el alto de su loseta. */
const floron = (cs: readonly (readonly [x: number, y: number, h: number])[]): Layer[] => {
  const en = (gs: (g: number) => readonly number[], m: Masa, s: (h: number) => number) => cs.flatMap(([x, y, h]) => gira([[x, y]], gs(Math.atan2(h, PASO) * 57.2958), m, s(h)));
  return [capa('Florón de unión', VIDRIO.blanco, cs.map(([x, y, h]) => placa(x, y, PASO, h))),
    capa('Florón de unión, hojas', VIDRIO.verde, en((g) => [g, 180 - g, 180 + g, -g], llena([[2.3, 0, 1], [3, -1.25], [4.9, -0.95], [5.15, 0, 1], [4.9, 0.95], [3, 1.25]], 2), (h) => Math.min(1, h / 8.2))),
    capa('Florón de unión, pétalos de cobalto', VIDRIO.cobalto, en(() => CRUZ, llena([[0.5, 0, 1], [1.6, -1.25], [2.9, -0.95], [3.7, 0, 1], [2.9, 0.95], [1.6, 1.25]], 2), (h) => h / 8.6)),
    capa('Florón de unión, pétalos amarillos', VIDRIO.amarillo, en(() => ASPA, llena([[0.4, 0, 1], [1.5, -0.85], [2.7, 0, 1], [1.5, 0.85]], 2), (h) => h / 8.6)),
    capa('Florón de unión, botón', VIDRIO.hierro, cs.flatMap(([x, y, h]) => bola(x, y, h * 0.1, h * 0.1, 10)))];
};
/** Las losetas del zócalo, de a seis por pieza. */
const fila = (desde: number, k: number, y: number, h: number) => Array.from({ length: k }, (_, i) => placa(desde + i * PASO, y, PASO, h));
const NOMBRES: readonly Pt[] = [-1.5, -0.5, 0.5, 1.5].map((k): Pt => [k * PASO, 17.85]);
const cenefa = (name: string, cs: readonly Pt[]): Layer[] => { const c = cintillo(cs, 7.3); return [capa(name, VIDRIO.amarillo, cs.map(([x, y]) => placa(x, y, PASO, 7.1))), capa(`${name}, hojas`, VIDRIO.verde, c.hojas.flat()), capa(`${name}, flor`, VIDRIO.blanco, c.flor.flat()), capa(`${name}, pétalos`, VIDRIO.cobalto, c.petalos.flat()), capa(`${name}, botón`, VIDRIO.ocre, c.boton.flat())]; };
/** Lo que se repite igual en las piezas de Lima para que encajen en cuadrícula, en cualquier orden: en cada costado, media loseta de florón
 *  entre dos verduguillos; arriba y abajo, otra más baja; y el zócalo, con su cinta de verduguillos y el nombre, una letra por loseta. */
export const union = (): Layer[] => {
  const lados = [-25, 25], medio = 3.96 - ALTO / 2, pares = (fs: Pt[][], k: number) => fs.filter((_, i) => i % 2 === k), cinta = fila(-25, 7, 13.4, 1.8), piso = fila(-4 * PASO, 9, 25, 7.2).filter((_, i) => i !== 4);
  return [
    capa('Zócalo', VIDRIO.junta, [[[-29, 12.37], [29, 12.37], [29, 29], [-29, 29]]]),
    capa('Florón de unión, junta', VIDRIO.junta, [...lados.map((x) => placa(x, medio, PASO + 0.52, ALTO + 2.92)), ...lados.map((y) => placa(0, y, PASO + 0.52, 7.72))]),
    capa('Zócalo, verduguillos', VIDRIO.cobalto, [...pares(cinta, 0), ...pares(piso, 0), ...lados.flatMap((x) => [-1, 1].map((s) => placa(x, medio + s * (ALTO / 2 + 0.6), PASO, 1.2)))]), capa('Zócalo, verduguillos, otra hornada', HORNO[VIDRIO.cobalto], [...pares(cinta, 1), ...pares(piso, 1)]),
    ...floron([...lados.map((x) => [x, medio, ALTO] as const), ...lados.map((y) => [0, y, 7.2] as const)]),
    ...cenefa('Zócalo, cintillo', [-3.5, -2.5, 2.5, 3.5].map((k): Pt => [k * PASO, 17.85])),
    capa(NOMBRE, VIDRIO.blanco, NOMBRES.map(([x, y]) => placa(x, y, PASO, 7.1))), capa(`${NOMBRE}, letras`, VIDRIO.cobalto, letras('LIMA', NOMBRES, 4.9).flat()),
    ...cenefa(FRANJA, NOMBRES).map((l) => ({ ...l, hidden: true })),
  ];
};
/** La foto con marco: un verduguillo amarillo y una cinta de losetitas, sobre paño de cobalto. */
export const conFoto = (p: Pieza): Made => {
  const i = p !== 'derecha', d = p !== 'izquierda', arriba = p !== 'abajo', Q = 3.125, sitios: Pt[] = [];
  if (arriba) for (let k = -9; k <= 9; k++) if ((!i || k >= -7) && (!d || k <= 7)) sitios.push([k * Q, -19.875]);
  // las que taparía el florón de unión no se ponen
  for (const s of [...(i ? [-1] : []), ...(d ? [1] : [])]) for (let k = arriba ? 1 : -2; k < 16; k++) { const y = -19.875 + k * Q; if (Math.abs(y + 0.31) > 7) sitios.push([s * 7 * Q, y]); }
  const remate = [...(i ? [-1] : []), ...(d ? [1] : [])].map((s) => placa(s * 7 * Q, 6.1, Q, 1.2));
  const par = (q: Pt) => Math.round(q[0] / Q + (q[1] + 19.875) / Q) % 2 === 0, a = sitios.filter(par), b = sitios.filter((q) => !par(q)), ls = losetas(XS, [...YS, 21, 29], VIDRIO.cobalto);
  const pone = (name: string, fill: string, cs: readonly Pt[]) => capa(`Marco, ${name}`, fill, cs.map(([x, y]) => placa(x, y, Q, Q)));
  return { bg: bg({ a: VIDRIO.junta }), layers: [
    ...[0, 1].map((k) => capa(`Marco, paño${k ? ', otra hornada' : ''}`, k ? HORNO[VIDRIO.cobalto] : VIDRIO.cobalto, ls.filter((_, j) => (j * 5) % 3 === 0 === Boolean(k)).map((l) => placa(l.x + l.w / 2, l.y + l.h / 2, l.w, l.h)))),
    trazo('Marco, junta', VIDRIO.junta, 4.2, ...contornoFoto(p, 1.9).map((f) => f.map(([x, y], j) => `${j ? 'L' : 'M'}${x} ${y}`).join(''))),
    pone('losetitas blancas', VIDRIO.blanco, a), capa('Marco, losetitas amarillas', VIDRIO.amarillo, [...b.map(([x, y]) => placa(x, y, Q, Q)), ...remate]),
    capa('Marco, florecitas', VIDRIO.cobalto, gira(a, ASPA, llena([[0.1, 0, 1], [0.8, -0.5], [1.5, 0, 1], [0.8, 0.5]], 2))), capa('Marco, botones', VIDRIO.verde, gira(b, ASPA, llena([[0.45, 0, 1], [1.05, -0.4], [1.75, 0, 1], [1.05, 0.4]], 2))), capa('Marco, botón', VIDRIO.blanco, b.flatMap(([x, y]) => bola(x, y, 0.5, 0.5, 8))),
    trazo('Marco, verduguillo', VIDRIO.amarillo, 0.7, ...contornoFoto(p, 0.25).map((f) => f.map(([x, y], j) => `${j ? 'L' : 'M'}${x} ${y}`).join(''))),
    ...union(), foto(p), ...frase(p, VIDRIO.blanco, VIDRIO.cobalto)] };
};
/** Solo el título: la ciudad en cuatro losetas grandes, dos y dos, cercadas por un verduguillo amarillo. */
export const titulo = (): Made => {
  const cs: Pt[] = [[-8.5, -11.6], [8.5, -11.6], [-8.5, 3], [8.5, 3]], ls = losetas(XS, YS, VIDRIO.cobalto), hoja = llena([[0.3, 0, 1], [1.2, -0.75], [2.9, 0, 1], [1.2, 0.75]], 3);
  const esquinas = cs.flatMap(([x, y]) => [[-1, -1, 45], [1, -1, 135], [1, 1, 225], [-1, 1, -45]].map(([a, b, g]) => poner(hoja, x + a * 7.9, y + b * 6.7, g)));
  return { bg: bg({ a: VIDRIO.junta }), layers: [
    ...[0, 1].map((k) => capa(`Paño${k ? ', otra hornada' : ''}`, k ? HORNO[VIDRIO.cobalto] : VIDRIO.cobalto, ls.filter((_, j) => (j * 5) % 3 === 0 === Boolean(k)).map((l) => placa(l.x + l.w / 2, l.y + l.h / 2, l.w, l.h)))),
    capa('Cartela, junta', VIDRIO.junta, [placa(0, -4.3, 37.4, 32.1)]), capa('Cartela, verduguillo', VIDRIO.amarillo, [placa(0, -4.3, 36.9, 31.6)]), capa('Cartela, junta de adentro', VIDRIO.junta, [placa(0, -4.3, 34.9, 29.8)]),
    capa('Cartela, losetas', VIDRIO.blanco, cs.map(([x, y]) => placa(x, y, 17, 14.6))), capa('Cartela, hojas', VIDRIO.verde, esquinas.flat()),
    capa(TITULO, VIDRIO.cobalto, letras('LIMA', cs, 10.6).flat()), ...conTitulo(union())] };
};
