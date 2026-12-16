// Puno, gastronomía: la quinua del altiplano. La panoja se arma grano por grano, con perla y lentejuela cosida en racimos; la
// hoja, de rombo dentado, es raso que abre desde la nervadura.
import { bg, type Template } from '../../../botones/templates/kit';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';
import { HILO as H, TELA, acolchado, cordoncillo, hebras, pasos, puntos, rotulo, sobre, terciopelo } from './_bordado';
import { pie } from './_pie';

/** Glomérulos: racimos disparejos que se aprietan alrededor del eje; la panoja engorda cerca de la base, suelta ramitas a los lados y se afina
 *  hasta terminar en granos sueltos. Dos granos nunca caen en el mismo sitio. */
const panoja = (eje: readonly Nodo[], ancho: number, semilla: number): Pt[] => {
  const r = azar(semilla), out: Pt[] = [], cose = (x: number, y: number) => { if (out.every(([a, b]) => Math.hypot(a - x, b - y) > 0.84)) out.push([x, y]); };
  const racimo = (x: number, y: number, R: number) => { const f = r(0, 6), k = Math.max(3, Math.round(R * 4.4)); cose(x, y); for (let j = 0; j < k; j++) cose(x + Math.cos(f + (j / k) * 6.283) * R * r(0.8, 1.08), y + Math.sin(f + (j / k) * 6.283) * R * r(0.8, 1.08)); };
  const ps = pasos(contorno(eje, true, 6), 1.4), gordo = (t: number) => ancho * (t < 0.22 ? 0.62 + 1.7 * t : 1 - 1.02 * (t - 0.22) ** 1.15);
  ps.forEach((p, i) => { const t = i / (ps.length - 1), g = Math.max(0, gordo(t)); if (t > 0.88) { cose(p.x, p.y); cose(p.x + r(0.2, 0.5), p.y + 0.8); return; } racimo(p.x, p.y, 1.15 - 0.5 * t);
    for (const l of [-1, 1]) { const suelto = r() < 0.24 ? 1.24 : r(0.6, 0.95), s = l * (g - 0.7) * suelto, u = r(-0.5, 0.9); if (g > 1.1) racimo(p.x + p.nx * s + p.ny * u, p.y + p.ny * s - p.nx * u, r(0.85, 1.35) * (1 - 0.45 * t)); } });
  return out;
};
const MEDIO: Nodo[] = [[0, 4], [0.3, -4], [-0.2, -12], [0.7, -21.4]], IZQ: Nodo[] = [[-9.4, 4], [-11.4, -1.4], [-13.8, -6.6], [-17.4, -13.4]], DER: Nodo[] = [[9.6, 4.6], [11.8, -0.4], [14.4, -5], [18, -11]];
/** Hoja de quinua: rombo con tres dientes por lado; la puntada sale de la nervadura y se inclina hacia la punta. */
const FILO: Pt[] = [[0.1, 0.03], [0.2, 0.06], [0.37, 0.27], [0.41, 0.21], [0.55, 0.25], [0.59, 0.165], [0.73, 0.17], [0.77, 0.1], [1, 0]];
const hoja = ([ax, ay]: Pt, [bx, by]: Pt, gorda = 1) => { const dx = bx - ax, dy = by - ay, en = (u: number, v: number): Pt => [ax + dx * u - dy * v * gorda, ay + dy * u + dx * v * gorda];
  const puntadas = [1, -1].flatMap((l) => sobre(FILO, 0.023).map(([u, v]): Pt[] => [en(Math.max(0.06, u - v * 0.75), 0), en(u, v * l)]));
  return { forma: [...FILO.map(([u, v]) => en(u, v)), ...[...FILO].reverse().map(([u, v]) => en(u, -v))], puntadas, nervio: [en(-0.02, 0), en(0.95, 0)] }; };
const HOJAS = [hoja([-3, 11.6], [-20, 9.4], 0.82), hoja([3, 11.6], [20, 9.8], 0.82), hoja([0, 11], [-4.6, 5.2], 1.1), hoja([0, 11], [4.6, 5.4], 1.1)];
const grano = (nombre: string, pts: readonly Pt[], sombra: string, color: string, luz: string) => [...puntos(`${nombre}, engaste`, sombra, 1.75, pts), ...puntos(nombre, color, 1.16, pts), ...puntos(`${nombre}, brillo`, luz, 0.42, pts.filter((_, i) => i % 8 < 5).map(([x, y]): Pt => [x - 0.22, y - 0.24]))];

export default { order: 15, id: 'lug-puno-quinua', name: 'Puno, la quinua', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: TELA.morado }), layers: [
    ...terciopelo('#4a2260', 4),
    ...cordoncillo('Tallos', [contorno([[0, 14.2], ...MEDIO], true, 4), contorno([[-0.6, 13.8], [-5.4, 9.4], ...IZQ], true, 4), contorno([[0.6, 13.8], [5.4, 9.8], ...DER], true, 4)], 1, ['#3c5210', H.lima, '#f4fbb8']),
    ...acolchado('Hojas, relleno', '#0c4a2c', HOJAS.map((h) => h.forma)), ...hebras('Hojas, puntada', H.verde, 0.34, HOJAS.flatMap((h) => h.puntadas)), ...hebras('Hojas, brillo', '#8fe0a0', 0.2, HOJAS.flatMap((h) => h.puntadas.filter((_, i) => i % 3 === 0).map(([p, q]): Pt[] => [[p[0] + (q[0] - p[0]) * 0.3, p[1] + (q[1] - p[1]) * 0.3], [p[0] + (q[0] - p[0]) * 0.7, p[1] + (q[1] - p[1]) * 0.7]]))), ...hebras('Nervaduras', H.lima, 0.5, HOJAS.map((h) => h.nervio)),
    ...grano('Panoja naranja', panoja(IZQ, 2.9, 3), '#7a2a08', H.naranja, '#ffd9a8'), ...grano('Panoja dorada', panoja(DER, 2.8, 9), H.bronce, H.oro, '#fff6d4'), ...grano('Panoja rosada', panoja(MEDIO, 3.8, 5), '#6b0d3c', H.fucsia, '#ffd3e8'),
    ...rotulo('PUNO', -11.6, 17.2, 4.3, 6.6, H.turquesa, 1.4),
    ...pie('Quinua', H.luz),
  ] }) } satisfies Template;
