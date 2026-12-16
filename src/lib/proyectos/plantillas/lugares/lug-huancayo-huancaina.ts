// Huancayo, gastronomía: papa a la huancaína servida en medio mate: la calabaza partida a lo largo queda como una fuente con forma de pera;
// el borde va burilado y por dentro es clara, porque ahí no se talla.
// Papas sancochadas en rodajas sobre hojas de lechuga, la crema de queso y ají amarillo, huevo duro y aceituna de botija.
import { bg, type Template } from '../../../botones/templates/kit';
import { ANILINA as T, corte, curva, disco, estrella, FUEGO as F, hojita, letras, mueve, pila } from './_mate';
import { pie } from './_pie';
import type { Nodo, Pt } from './_dibujo';

const CREMA = '#ee9d1a', PAPA = '#fbdc8c';
// media calabaza: barriga abajo a la izquierda, cuello arriba a la derecha
const FUENTE: Nodo[] = [[-18.6, 3], [-19.6, -4.5], [-16, -12.4], [-8.4, -16.8], [0.6, -17.2], [7, -17.4], [11.6, -20.4], [16.6, -21.2], [19.4, -18.2], [18.6, -13.4], [15.8, -8.6], [15.6, -2], [13.2, 5.4], [6.4, 10.8], [-2.6, 12.4], [-12, 9.8]];
// el hueco no entra al cuello: ahí la cáscara queda maciza
const HONDO_FUENTE: Nodo[] = [[-14.5, 2.4], [-15.3, -4.2], [-12.6, -9.7], [-7, -12.6], [1, -13.1], [7.6, -13.4], [11.6, -14.6], [13.2, -13], [11.9, -8.6], [11.4, -2.4], [9.7, 2.9], [4.6, 6.9], [-2.6, 8.3], [-9.9, 6.2]];
const hacia = (f: readonly Pt[], k: number): Pt[] => { // el mismo contorno, `k` mm más adentro
  return f.map((p, i) => { const a = f[(i + f.length - 2) % f.length], b = f[(i + 2) % f.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - ((b[1] - a[1]) / l) * k, p[1] + ((b[0] - a[0]) / l) * k]; }); };
const lejos = ([x, y]: Pt, f: readonly Pt[]) => Math.min(...f.map(([a, b]) => Math.hypot(a - x, b - y)));
/** El punto cae dentro de la forma, a más de `m` del borde. */
const adentro = (p: Pt, f: readonly Pt[], m = 0) => { let d = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [u, v] = f[j]; if (b > p[1] !== v > p[1] && p[0] < ((u - a) * (p[1] - b)) / (v - b) + a) d = !d; } return d && (!m || lejos(p, f) > m); };
// hoja de lechuga: abanico de borde rizado, con la penca blanca
const rizo = (r: number, n: number, m: number): Pt[] => [[-0.9, 0.6], ...Array.from({ length: n * 6 + 1 }, (_, i): Pt => { const t = i / (n * 6), a = -2.95 + t * 2.76, q = r * (0.72 + 0.28 * Math.sin(Math.PI * t)) * (1 + m * Math.sin(t * n * 6.2832 - 1.2)); return [Math.cos(a) * q * 0.86, Math.sin(a) * q]; }), [0.9, 0.6]];

export default { order: 18, id: 'lug-huancayo-huancaina', name: 'Huancayo, papa a la huancaína', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = pila(), cr = (fill: string, w = 0.36) => ({ fill, linea: F.crema, w }), solo = (fill: string) => ({ fill }), borde = curva(...FUENTE), dentro = curva(...HONDO_FUENTE);
    l.pon('Sombra de la fuente', solo('#5c0d27'), borde.map(([x, y]): Pt => [x + 1.1, y + 1.7]));
    l.pon('Rabito', solo(F.cafe), curva([16.4, -19.6, 1], [18.6, -21.6], [19.4, -23, 1], [21.2, -22.2, 1], [20.2, -20.2], [18.4, -18, 1]));
    l.pon('Borde quemado', solo(F.negro), borde);
    l.pon('Filo de la calabaza', { linea: F.caramelo, w: 0.9 }, [...hacia(borde, 0.45), hacia(borde, 0.45)[0]]);
    // greca del borde: hojitas que dan la vuelta
    const eje = hacia(borde, 2.3), largo = eje.map((p, i) => Math.hypot(p[0] - eje[(i + 1) % eje.length][0], p[1] - eje[(i + 1) % eje.length][1])), total = largo.reduce((a, b) => a + b, 0), en = (d: number): { p: Pt; g: number } => { let s = ((d % total) + total) % total, i = 0; while (s > largo[i]) { s -= largo[i]; i++; } const a = eje[i], b = eje[(i + 1) % eje.length], t = s / largo[i]; return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], g: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI }; };
    const K = 30, paso = total / K;
    for (let i = 0; i < K; i++) { const { p: [x, y], g } = en(i * paso); if (i % 2) l.pon('Estrellitas del borde', solo(F.crema), estrella(x, y, 0.85, i)); else { l.pon('Hojitas del borde', solo(F.miel), mueve(hojita([-0.5, 0], [2.3, -0.9], 1.1, 0, 0.5, 4), x, y, g), mueve(hojita([0.5, 0], [-2.3, 0.9], 1.1, 0, 0.5, 4), x, y, g)); l.pon('Flor del borde', solo(T.rojo), disco(x, y, 0.62, 8)); } }
    l.pon('Interior claro', { fill: F.crema, linea: F.caramelo, w: 0.5 }, dentro);
    // lechuga
    for (const [x, y, g, s] of [[8.6, -9, 40, 1], [-7, -6.4, -50, 0.95], [5.4, 0.8, 122, 0.95], [-6.6, 2.4, -128, 0.82]] as const) { const q = (f: readonly Pt[]) => mueve(f, x, y, g, s); l.pon('Lechuga', cr(T.verde, 0.32), q(rizo(9.6, 9, 0.065))); l.pon('Lechuga, hoja', solo(T.hoja), q(rizo(8.2, 9, 0.085))); l.pon('Lechuga, luz', solo('#b9cf62'), q(rizo(6, 6, 0.07))); l.pon('Lechuga, penca', solo(F.crema), ...[[0, -7.4, 1.3], [-3.2, -6, 0.7], [3.2, -6, 0.7]].map(([u, v, w]) => q(corte([0, 0.4], [u, v], w, 0.15)))); }
    // rodajas de papa, una montada en otra, y la crema encima
    const R = [[7.6, -8, 4.7, 12], [-10, -2.2, 4.8, -20], [-2.8, -8.8, 4.9, -8], [5.2, 0.8, 5, 8], [-3.6, 3.8, 4.8, -6]] as const;
    for (const [x, y, r, g] of R) { const o = (k: number) => mueve(disco(0, 0, r * k, 24, r * k * 0.88), x, y, g);
      l.pon('Papas en rodajas', cr(PAPA, 0.55), o(1)); l.pon('Papas, muescas', solo(F.caramelo), ...Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 6.2832, c = Math.cos(a), q = Math.sin(a) * 0.88; return corte([c * r * 0.7, q * r * 0.7], [c * r * 0.88, q * r * 0.88], 0.42); }).map((f) => mueve(f, x, y, g))); }
    const SALSA = curva([7, -11], [9.8, -9.4], [9.4, -6.4], [7.2, -4.8], [7.4, -2.2], [6.2, 0.4], [5.8, 2.8], [4.2, 2.6], [2.8, 0.8], [-0.2, 1.4], [-1.6, 4.6], [-4.4, 4.6], [-6, 1.6], [-7.2, -0.2], [-10.2, -0.4], [-12, -2.4], [-10.8, -5], [-7.4, -6], [-6.2, -9.8], [-3.2, -11.6], [0.6, -11], [3.2, -9.2], [4.6, -10.4]);
    l.pon('Crema de ají amarillo', cr(CREMA, 0.5), SALSA);
    // huevo, aceituna y el punteado del mate, que llena la crema en hileras
    const HUEVO = curva([-3.5, 0], [-2.4, -2], [0.2, -2.5], [2.6, -1.8], [3.6, 0.1], [2.4, 1.9], [0, 2.4], [-2.4, 1.9]), hs = [[-3.4, -4.4, -32], [5, -5.2, 38]].map(([x, y, g]) => mueve(HUEVO, x, y, g)), as = [[0.9, -0.6, 20], [-8.2, -2.4, -24], [1.2, -8, 70]].map(([x, y, g]) => mueve(disco(0, 0, 1.95, 18, 1.4), x, y, g));
    const puntos: Pt[] = []; for (let i = 0; i < 26; i++) for (let j = 0; j < 22; j++) { const p: Pt = [-13 + j * 1.15 + (i % 2) * 0.57, -12 + i * 0.95]; if (adentro(p, SALSA, 0.75) && [...hs, ...as].every((f) => !adentro(p, f) && lejos(p, f) > 0.6)) puntos.push(p); }
    l.pon('Crema, punteado', { linea: F.cafe, w: 0.36 }, ...puntos.map(([x, y]): Pt[] => [[x, y], [x + 0.04, y]]));
    l.pon('Huevo, clara', { fill: '#fffaf0', linea: F.cafe, w: 0.3 }, ...hs); l.pon('Huevo, yema', solo('#f3b52c'), ...[[-3.4, -4.4, -32], [5, -5.2, 38]].map(([x, y, g]) => mueve(disco(0.2, 0, 1.6, 16, 1.4), x, y, g)));
    l.pon('Aceituna de botija', cr('#3b1226', 0.4), ...as);
    // el paño: estrellitas cortadas y el nombre
    l.pon('Estrellitas', solo('#e58a9d'), ...([[20.6, -4.6], [19.4, 4.6], [-19.6, 10.4], [13.6, 11.2], [3.4, -20.6]] as const).map(([x, y], i) => estrella(x, y, 1.05 - (i % 3) * 0.15, i)));
    l.pon('Huancayo', solo(F.crema), ...letras('HUANCAYO', 4.5, 0.72, ([x, y]) => [x, 18.4 + y]));
    return { bg: bg({ a: T.guinda }), layers: [...l.capas(), ...pie('Papa a la huancaína', F.crema)] };
  } } satisfies Template;
