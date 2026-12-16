// Pucallpa, fauna: el bufeo colorado (Inia geoffrensis) entre los troncos del bosque inundado, donde entra a pescar cuando sube el
// río. Cuerpo laminado: listones de cedro y marupá doblados del pico a la cola. Pico largo y fino, frente abombada, ojo chico,
// aletas como remos y, en el lomo, solo una cresta baja y larga: no es un delfín de mar.
import { bg, type Template } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { banco, caja, nombre, ovalo, type Especie } from './_parque';

// de la cola (0) a la frente (1)
const EJE = contorno([[-14.8, 6.5], [-11.8, 3.7], [-6.8, 0.1], [-0.6, -2.6], [5.4, -4], [10.6, -5.4]], true, 14);
const eje = (t: number): [Pt, Pt] => { const i = Math.max(0, Math.min(EJE.length - 1.001, t * (EJE.length - 1))), j = Math.floor(i), f = i - j, a = EJE[j], b = EJE[j + 1], p = EJE[Math.max(0, j - 3)], q = EJE[Math.min(EJE.length - 1, j + 4)], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [[a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], [(q[0] - p[0]) / l, (q[1] - p[1]) / l]]; };
const ANCHO: [number, number][] = [[0, 1.1], [0.1, 1.45], [0.25, 2.4], [0.42, 4.2], [0.58, 5.3], [0.74, 4.9], [0.84, 4.3], [0.93, 4], [1, 3.1]];
const ancho = (t: number) => { const i = Math.min(ANCHO.length - 2, Math.max(0, ANCHO.findIndex(([u]) => u > t) - 1)), [a, x] = ANCHO[t >= 1 ? ANCHO.length - 2 : i], [b, y] = ANCHO[t >= 1 ? ANCHO.length - 1 : i + 1]; return x + ((y - x) * (t - a)) / (b - a); };
const en = (t: number, v: number, mas = 0): Pt => { const [[x, y], [u, w]] = eje(t), h = v * ancho(t) + Math.sign(v) * mas; return [x - w * h, y + u * h]; };
const TS = [0.06, 0.16, 0.3, 0.46, 0.62, 0.78, 0.9, 1], ES = (v: number) => TS.map((t) => en(t, v)), SE = (v: number) => ES(v).reverse(), dura = ([x, y]: Pt): Nodo => [x, y, 1];
const MUESCA: Pt = [-17.4, 8.9];
/** Una veta que corre del hombro a la cola y sale por donde le toca. */
const veta = (v: number, ...sale: Pt[]): Pt[] => contorno([...SE(v), ...sale], true, 5);

export default { order: 24, id: 'lug-pucallpa-bufeo', name: 'Pucallpa, el bufeo colorado', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const b = banco(17);
    // agua: tablas anchas y oscuras con el canto ondeado; troncos inundados de pie
    const onda = (y: number, f: number): Nodo[] => [-28, -20, -12, -4, 4, 12, 20, 28].map((x, i): Nodo => [x, y + 0.7 * Math.sin(i * 1.3 + f)]);
    for (let i = 0; i < 8; i++) { const a = onda(-28.5 + i * 5.6, i * 2), c = onda(-22.9 + i * 5.6, i * 2 + 2), p = (q: Nodo[]): Nodo[] => q.map(([x, y], j): Nodo => j === 0 || j === 7 ? [x, y, 1] : [x, y]); b.pieza('Agua', i % 2 ? 'quinilla' : 'shihuahuaco', [...p(a), ...p(c).reverse()], { tipo: 'guia', curvas: [0.2, 0.42, 0.66, 0.86].map((f) => contorno(a.map(([x, y], j): Nodo => [x, y + (c[j][1] - y) * f + (j % 3) * 0.2]), true, 5).slice(Math.floor(b.azar(0, 12)), 36 - Math.floor(b.azar(0, 12)))) }); }
    const tronco = (x: number, w: number, m: Especie, s: number) => b.pieza('Troncos', m, [[x - w, -28, 1], [x + w, -28, 1], [x + w * 0.9, -6], [x + w * 1.05, 6], [x + w * 1.5 + s, 12], [x + w * 2.3 + s, 15.4, 1], [x - w * 2.2 + s, 15.4, 1], [x - w * 1.4, 11.6], [x - w * 1.05, 5], [x - w * 0.95, -8]], { tipo: 'arco', g: -90, paso: 1.5, agudo: 4 });
    tronco(-19, 2.1, 'tahuari', 0); tronco(-5.6, 1.5, 'tahuariOscuro', 0.3); tronco(7.4, 2.4, 'tahuari', 0); tronco(22.4, 1.7, 'tahuariOscuro', -0.4);
    b.pieza('Banda', 'shihuahuaco', caja(-28, 15.4, 28, 28), { tipo: 'recta', g: 0, paso: 1.5 });
    // cresta y aleta de atrás
    b.pieza('Cresta', 'caoba', [[...en(0.2, -0.8), 1], en(0.3, -1, 0.8), en(0.42, -1, 1.5), en(0.52, -1, 1), [...en(0.6, -0.8), 1]], { tipo: 'recta', g: -32, paso: 0.7 });
    b.pieza('Aleta de atrás', 'caoba', [[5, 0, 1], [8, 0.4], [10.6, 3], [11.4, 6.4], [9.6, 7.4], [6.6, 5], [4, 2, 1]], { tipo: 'recta', g: 50, paso: 0.8 });
    // cuerpo en tres listones que se afinan en el pedúnculo y siguen de largo: el lomo se abre en el lóbulo de arriba, el vientre en
    // el de abajo y el flanco muere en la escotadura
    b.pieza('Vientre', 'marupa', [...ES(0.3), [10.6, -5.4], [13.6, -5.9], [17.4, -7.4], [20.9, -9.4], [21.6, -8.9], [20.6, -7.6], [17.8, -5.5], [14.6, -3.5], [11, -1.8], ...SE(1).slice(2, -1), [-12.5, 6.8], [-12.6, 8.4], [-11.8, 10.8], dura([-10.2, 13.4]), [-13.6, 13.1], [-15.9, 11.5], dura(MUESCA), [-15.6, 7.2]], { tipo: 'guia', curvas: [veta(0.46, [-15.2, 8.6], [-14.8, 10.8]), veta(0.64, [-14, 8.8], [-13.2, 11.2], [-12.4, 12.4]), veta(0.84, [-13, 8.6], [-12.4, 10.8], [-11.4, 12.4])] });
    b.pieza('Flanco', 'cedro', [...ES(-0.5), ...SE(0.3), [-15.4, 7.3], dura(MUESCA), [-15.8, 6.9]], { tipo: 'guia', curvas: [-0.36, -0.2, -0.04, 0.14].map((v) => veta(v).slice(0, -3)) });
    b.pieza('Lomo', 'caoba', [...ES(-0.5), ...SE(-1), [-15.4, 4.7], [-17.8, 4.2], dura([-21.4, 1.8]), [-21, 5.4], [-19.6, 7.6], dura(MUESCA), [-15.8, 6.8]], { tipo: 'guia', curvas: [veta(-0.66, [-15.6, 6.1], [-17.6, 6.3], [-19.6, 5.8]), veta(-0.84, [-15.4, 5.5], [-17.8, 5.2], [-20.4, 3.6])] });
    // cabeza y pico de una sola pieza: la frente cae y sigue en el pico; la boca corre hasta debajo del ojo y la comisura sube
    b.pieza('Cabeza', 'cedro', [dura(en(0.8, -1)), [8.2, -10.1], [11, -10.3], [13, -9.3], [14.6, -8.4], [16.8, -8.5], [19.2, -9.5], [21.2, -10.6], [21.9, -10], [21.2, -9], [18.4, -7], [15.4, -5.5], [12.8, -4.9], [11, -3.9], [9, -2.6], [7, -3], [6, -5.2], [6.1, -7.4]], { tipo: 'guia', curvas: [contorno([[8, -8.8], [11, -9.1], [13.4, -7.6], [17, -7.4], [20.6, -9.4]], true, 6), contorno([[7.4, -7], [8.4, -8], [10.6, -8.3], [12.4, -7.2], [14.4, -6.5], [18, -7.4]], true, 6), contorno([[7.4, -5], [8.4, -4.6], [10, -4.6]], true, 6), contorno([[8, -3.2], [9.2, -3.2], [10.4, -3.9]], true, 6)] });
    b.pieza('Boca', 'shihuahuaco', [dura([21.7, -9.4]), [18.5, -7.1], [15.4, -5.6], [13.2, -4.95], [12, -5.05], dura([11, -5.6]), [12, -4.78], [13.2, -4.68], [15.5, -5.32], [18.6, -6.84]]);
    b.pieza('Ojo', 'capirona', ovalo(10, -6.9, 0.78, 0.62, -20)); b.pieza('Pupila', 'shihuahuaco', ovalo(10.1, -6.9, 0.42));
    // aleta de adelante, como remo
    b.pieza('Aleta', 'cedro', [[1.2, 0.2, 1], [4.4, -0.4], [5.6, 1.6], [4.8, 5], [2.4, 9.4], [0, 11.6], [-2, 11], [-1.8, 7.6], [-0.4, 3.6]], { tipo: 'arco', g: 108, paso: 0.9, agudo: 1.6 });
    nombre(b, 17.2, 4.4, 1);
    return { bg: bg({ a: '#4a2618' }), layers: [...b.capas(), ...pie('Bufeo colorado', '#f4e6c3', { cantonera: '#4a2618', filo: '#24100b' })] };
  } } satisfies Template;
