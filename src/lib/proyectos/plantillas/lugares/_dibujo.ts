// Herramientas para ilustrar a mano alzada en vectores: contornos curvos, masas, hojas, y la luz partida en planos.
// Todo en mm desde el centro de un imán de 50 × 50; el dibujo sangra hasta ±28.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';
import { n, poly, type Pt } from '../_trazos';

export { n, poly, type Pt };
export const capa = (name: string, fill: string, ...d: string[]): Layer => drawing(d.join(''), [56, 56], { name, fill });
export const trazo = (name: string, color: string, w: number, ...d: string[]): Layer => drawing(d.join(''), [56, 56], { name, filled: false, stroke: w, strokeColor: color } as Partial<ShapeLayer>);

/** Azar con semilla: el mismo dibujo sale igual siempre, si arranca de nuevo en cada armado. Lo que se use dentro de `make` se crea o se reinicia ahí (`let r = azar(8)` … `make: (s) => (r = azar(8), boton(…))`):
 *  suelto en el archivo sigue de largo y la segunda vez sale otro dibujo. Lo cuida `tests/plantillas-personalizables.test.ts`. */
export const azar = (semilla: number) => { let s = semilla; return (a = 0, b = 1) => { s = (s * 16807) % 2147483647; return a + ((b - a) * s) / 2147483647; }; };

/** Un punto del contorno; con `1` al final es una esquina, sin él la curva pasa de largo. */
export type Nodo = readonly [x: number, y: number, esquina?: 1];
/** Curva suave por los puntos, hecha polígono. `fino` = puntos por tramo. */
export const contorno = (pts: readonly Nodo[], abierto = false, fino = 6): Pt[] => {
  const k = pts.length, at = (i: number) => abierto ? pts[Math.max(0, Math.min(k - 1, i))] : pts[(i + k) % k];
  const tan = (i: number): Pt => at(i)[2] ? [0, 0] : [(at(i + 1)[0] - at(i - 1)[0]) / 2, (at(i + 1)[1] - at(i - 1)[1]) / 2];
  const out: Pt[] = [];
  for (let i = 0; i < (abierto ? k - 1 : k); i++) {
    const p = at(i), q = at(i + 1), a = tan(i), b = tan(i + 1), pasos = p[2] && q[2] ? 1 : fino;
    for (let j = 0; j < pasos; j++) {
      const t = j / pasos, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((c) => (2 * t3 - 3 * t2 + 1) * p[c as 0 | 1] + (t3 - 2 * t2 + t) * a[c] + (3 * t2 - 2 * t3) * q[c as 0 | 1] + (t3 - t2) * b[c]) as unknown as Pt);
    }
  }
  if (abierto) out.push([at(k - 1)[0], at(k - 1)[1]]);
  return out;
};
export const forma = (...pts: Nodo[]) => poly(contorno(pts));

/** Varias formas como una sola masa: todas giran para el mismo lado, así donde se pisan no queda un hueco. */
export const masa = (...formas: readonly (readonly Pt[])[]) => formas.map((f) =>
  poly(f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0) < 0 ? [...f].reverse() : f)).join('');

/** Hoja o pincelada: dos curvas entre `a` y `b`, gruesa hacia `panza` (0–1) y arqueada por `comba`. */
export const hoja = ([ax, ay]: Pt, [bx, by]: Pt, w: number, comba = 0, panza = 0.4) => {
  const l = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / l, ny = (bx - ax) / l;
  const p = (t: number, d: number) => `${n(ax + (bx - ax) * t + nx * (d + comba))} ${n(ay + (by - ay) * t + ny * (d + comba))}`;
  return `M${n(ax)} ${n(ay)}Q${p(panza, w)} ${n(bx)} ${n(by)}Q${p(panza, -w)} ${n(ax)} ${n(ay)}Z`;
};

/** Mata de hojas sueltas: borde irregular de copa, arbusto o nube baja. */
export const copa = (x: number, y: number, rx: number, ry: number, semilla: number, k = 11, mella = 0.2): Pt[] => {
  const r = azar(semilla);
  return contorno(Array.from({ length: k * 2 }, (_, i): Nodo => {
    const t = (i / (k * 2)) * Math.PI * 2 + r(-0.08, 0.08), m = i % 2 ? 1 + r(-0.05, 0.08) : 1 - mella * r(0.5, 1);
    return [x + Math.cos(t) * rx * m, y + Math.sin(t) * ry * m];
  }), false, 3);
};

/** Franja de un fuste redondo que se angosta: entre `y0` y `y1`, y de `a` a `b` del ancho (-1 izquierda, 1 derecha). */
export const anillo = (cx: number, medio: (y: number) => number, y0: number, y1: number, a = -1, b = 1, arco: (y: number) => number = () => 0.3): Pt[] => {
  const borde = (y: number) => Array.from({ length: 9 }, (_, i): Pt => { const t = a + ((b - a) * i) / 8; return [cx + medio(y) * t, y - arco(y) * Math.sqrt(Math.max(0, 1 - t * t))]; });
  return [...borde(y0), ...borde(y1).reverse()];
};
