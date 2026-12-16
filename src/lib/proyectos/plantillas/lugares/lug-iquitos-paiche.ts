// Iquitos, fauna: el paiche, pintado con tintes sobre llanchama. Sube a tomar aire, como hace cada tanto porque respira por la
// vejiga; cada escama se dibuja con su orilla de atrás en achiote, que es donde el paiche es rojo ladrillo, más cuanto más cerca de la
// cola. Alrededor, hojas, peces y agua sin dejar aire.
import { bg } from '../../../botones/templates/kit';
import { contorno, n, type Nodo, type Pt } from './_dibujo';
import { curva, lienzo, punto } from './_retablo';
import { lleva } from './_cushma';
import { aguas, fondoVivo, hojaMonte, linea, llanchama, margen, pececito, puntos, TINTE as T, union } from './_llanchama';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

// el lomo del pez: de la cola (0) al hocico (1)
const EJE = contorno([[-15.4, 6.6], [-11.8, 6.9], [-7.4, 5.6], [-2.4, 2.6], [2.2, -1.8], [7.2, -7.2], [12, -12.4], [16.2, -16.6]], true, 14);
const eje = (t: number): [Pt, Pt] => { const i = Math.max(0, Math.min(EJE.length - 1.001, t * (EJE.length - 1))), j = Math.floor(i), f = i - j, a = EJE[j], b = EJE[j + 1], p = EJE[Math.max(0, j - 3)], q = EJE[Math.min(EJE.length - 1, j + 4)], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [[a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], [(q[0] - p[0]) / l, (q[1] - p[1]) / l]]; };
const ANCHO: [number, number][] = [[0, 1.5], [0.1, 2.9], [0.25, 4.5], [0.42, 5.5], [0.6, 5.6], [0.72, 5.1], [0.82, 3.9], [0.9, 2.7], [0.96, 1.8], [1, 1.1]];
const ancho = (t: number) => { const i = Math.max(0, ANCHO.findIndex(([u]) => u > t) - 1), [a, x] = ANCHO[t >= 1 ? ANCHO.length - 2 : i], [b, y] = ANCHO[t >= 1 ? ANCHO.length - 1 : i + 1]; return x + ((y - x) * (t - a)) / (b - a); };
/** Punto del pez: `t` a lo largo, `v` de lomo (-1) a panza (1), `mas` en mm hacia afuera. */
const en = (t: number, v: number, mas = 0): Pt => { const [[x, y], [u, w]] = eje(t), h = v * ancho(t) + Math.sign(v) * mas; return [x - w * h, y + u * h]; };

export default enRedondo({ order: 23, id: 'lug-iquitos-paiche', name: 'Iquitos, el paiche', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = lienzo();
    // el agua corre en rayas y puntos entre todo lo demás
    aguas(l, [[-17.2, -15.6, 4], [-16.4, -16.8, 4], [-3.4, -20.3, 8], [-9.6, -6.4, 5], [-10.6, -5.1, 6], [-9.8, -3.8, 5], [-11.4, -0.8, 5], [-20, 1.6, 4], [6.6, 4.4, 4], [5.4, 5.7, 5], [4.6, 7, 5], [4.4, 8.3, 6], [-20.2, 12.2, 5], [-20, 13.4, 7], [9, -20.4, 9], [12.6, -4, 4], [13.2, 1.4, 4], [13, 2.7, 3]], T.agua, 0.3);
    l.raya('Boya', T.agua, 0.42, ...[2.4, 3.6, 4.8].map((r) => `M${n(15 - r * 1.2)} ${n(-15.4 - r * 0.5)}A${n(r * 1.1)} ${n(r * 0.8)} 0 0 1 ${n(15 + r)} ${n(-15 + r * 0.35)}`));
    fondoVivo(l);
    hojaMonte(l, [-21.2, -13.4], [-9, -7.2], 3.1, 1.2, 'hoja', 7); hojaMonte(l, [-12.6, -20.6], [-2.8, -13], 2.5, -1.2, 'monte', 6); hojaMonte(l, [-21.2, -6.2], [-12.6, -1.8], 1.8, 0.9, 'guisador', 5);
    hojaMonte(l, [20.8, 13.6], [8.6, 11.4], 2.2, 1, 'hoja', 6); hojaMonte(l, [21, 9.4], [11.4, 5.4], 2, -0.8, 'monte', 5); hojaMonte(l, [20.8, 4.4], [17.4, -3], 1.7, 0.6, 'guisador', 5);
    pececito(l, -5, -10.2, 38, 6.2, 'guisador'); pececito(l, 17, -8, -98, 5.6, 'achiote'); pececito(l, 3.4, -17.6, 8, 7.4, 'achiote'); pececito(l, -16.4, 0.6, 14, 5.4, 'achiote'); pececito(l, 2.4, 11.8, 172, 6.4, 'guisador');
    // aletas: lomo y panza hasta la cola, redonda
    const ALETA = (v: 1 | -1): Nodo[] => [[...en(0.3, v, -0.6), 1], en(0.25, v, 1), en(0.17, v, 2.2), en(0.11, v, 2.9), en(0.06, v, 2.7), [...en(0.03, v, 1.3), 1], [...en(0.02, v, -0.6), 1]];
    const cola: Nodo[] = [[...en(0.03, -0.95), 1], [-17.2, 3.4], [-19.2, 3.6], [-20.2, 5.4], [-20.2, 7.8], [-19.1, 9.6], [-17.2, 9.8], [...en(0.03, 0.95), 1]];
    const pelvica: Nodo[] = [[...en(0.36, 0.9), 1], en(0.32, 1, 1.6), en(0.28, 1, 2.6), en(0.32, 1, 2.7), [...en(0.41, 0.9), 1]], pectoral: Nodo[] = [[...en(0.75, 0.7), 1], en(0.73, 1, 1.4), en(0.66, 1, 4.6), en(0.615, 1, 5.2), en(0.63, 1, 2.6), [...en(0.69, 0.72), 1]];
    l.cubre('Aletas', T.achiote, T.huito, 0.42, curva(ALETA(-1)), curva(ALETA(1)), curva(cola), curva(pelvica));
    l.raya('Aletas, rayas', T.huito, 0.22, ...[0.05, 0.09, 0.13, 0.17, 0.21].flatMap((t) => ([-1, 1] as const).map((v) => curva([en(t + 0.03, v), en(t, v, 2.1 - t * 4)], true))), ...[[-18.7, 4.7], [-19.5, 6.6], [-18.6, 8.5]].map(([x, y]) => curva([[-16.2, 6.6], [x, y]], true)), ...[0, 0.03].map((d) => curva([en(0.385 - d, 1, 0.2), en(0.33 - d, 1, 2)], true)));
    // cuerpo
    const ts = [0, 0.1, 0.25, 0.42, 0.58, 0.72, 0.82, 0.9, 0.96], borde: Nodo[] = [...ts.map((t): Nodo => en(t, -1)), en(1, -0.7), en(1.0, 0.75), ...[...ts].reverse().map((t): Nodo => en(t, 1))];
    l.pinta('Paiche', T.agua, curva(borde));
    l.pinta('Paiche, panza', T.clara, curva([en(0.2, 0.62), en(0.4, 0.6), en(0.6, 0.62), en(0.74, 0.7), en(0.74, 1), en(0.58, 1), en(0.42, 1), en(0.25, 1)]));
    // escamas: la orilla de atrás, y el achiote por dentro
    const filas = 6, cols = 16;
    for (let i = 0; i < cols; i++) for (let j = 0; j < filas; j++) {
      const t = 0.008 + (i * 0.72) / cols, v = -0.86 + ((j + (i % 2 ? 0.5 : 0)) * 1.72) / (filas - 0.5), dv = 0.86 / (filas - 0.5), dt = 0.042; if (v > 0.98) continue;
      const u = (m: number, f: number, g: number) => { const a = en(t + dt * f, v - dv * g), b = en(t - 0.004 + m, v), c = en(t + dt * f, v + dv * g), x = (b[0] - (a[0] + c[0]) / 2) * 1.33, y = (b[1] - (a[1] + c[1]) / 2) * 1.33; return `M${n(a[0])} ${n(a[1])}C${n(a[0] + x)} ${n(a[1] + y)} ${n(c[0] + x)} ${n(c[1] + y)} ${n(c[0])} ${n(c[1])}`; };
      l.raya('Escamas', T.huito, 0.22, u(0, 1, 1)); if (t < 0.52 - (0.1 - v) * 0.3) l.raya('Escamas, achiote', T.achiote, 0.46, u(0.011, 0.75, 0.66));
    }
    // cabeza
    l.pinta('Cabeza', T.monte, curva([[...en(0.765, -0.99), 1], en(0.82, -1), en(0.9, -1), en(0.96, -1), en(1, -0.7), en(1, 0.75), en(0.96, 1), en(0.9, 1), en(0.82, 1), [...en(0.75, 0.98), 1], en(0.72, 0.4), en(0.73, -0.3)]));
    l.pinta('Cabeza, quijada', T.clara, curva([[...en(0.8, 0.98), 1], en(0.86, 0.62), en(0.94, 0.5), [...en(1, 0.5), 1], en(0.985, 0.9), en(0.92, 0.98)]));
    l.raya('Cabeza, rayas', T.guisador, 0.3, curva([en(0.785, -0.72), en(0.765, 0), en(0.79, 0.6)], true), ...[-0.62, -0.3].map((v) => curva([en(0.82, v), en(0.88, v * 0.9), en(0.95, v)], true)));
    l.pinta('Paiche, huito', T.huito, linea(borde, 0.56, 30, true), linea([en(0.765, -0.95), en(0.728, -0.3), en(0.722, 0.4), en(0.755, 0.97)], 0.46, 31), linea([en(1.0, 0.42), en(0.95, 0.46), en(0.895, 0.6)], 0.42, 32));
    l.pinta('Aleta pectoral', T.achiote, curva(pectoral)); l.raya('Aleta pectoral, rayas', T.huito, 0.22, ...[0, 0.03].map((d) => curva([en(0.715 - d, 0.95), en(0.655 - d, 1, 3.6)], true))); l.pinta('Aleta pectoral, huito', T.huito, linea(pectoral, 0.44, 33, true));
    const [ox, oy] = en(0.9, -0.2); l.pinta('Ojo, aro', T.huito, punto(ox, oy, 1.15)); l.pinta('Ojo', T.guisador, punto(ox, oy, 0.82)); l.pinta('Ojo, huito', T.huito, punto(ox, oy, 0.4));
    l.raya('Cabeza, puntos', T.guisador, 0.42, puntos([en(0.8, 0.1), en(0.86, 0.3), en(0.91, 0.36)], 0.95));
    return { bg: bg({ a: T.fibra }), layers: [...llanchama(12, -20), ...margen(3, { lado: 'izquierda', arriba: 11, costado: 8, radio: 14.6 }), ...lleva(l.capas(), 0.87, 0.2, -0.7), ...union(), ...pie('Paiche', T.clara)] };
  } });
