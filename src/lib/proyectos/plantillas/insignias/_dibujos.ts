// Los dibujos de las insignias, en puntada satinada: planos, de pocas piezas, como se bordan de verdad.
import type { Layer } from '../../../botones/model';
import { n, poly, type Pt } from '../_trazos';
import { linea, pieza } from './_parche';

const scale = (pts: readonly Pt[], k: number, dx = 0, dy = 0): Pt[] => pts.map(([x, y]) => [x * k + dx, y * k + dy]);

/** El Ausangate visto desde Pacchanta: un macizo ancho de varias cumbres, la nieve hasta media falda. */
const ROCA: Pt[] = [[-18, 7], [-14, 1.5], [-11, -1.5], [-8.5, -3.6], [-6, -8.4], [-3.6, -6.6], [-0.4, -12.4], [2.4, -9.6], [4.8, -11], [8.6, -4.6], [11.6, -5.4], [14.4, -1], [18, 7]];
const NIEVE: Pt[] = [[-9.6, -2.6], [-6, -8.4], [-3.6, -6.6], [-0.4, -12.4], [2.4, -9.6], [4.8, -11], [8.6, -4.6], [10.4, -4.9], [8.2, -3.1], [6.4, -4.6], [4.6, -2.2], [2.6, -5.2], [0.8, -2.6], [-1.2, -5.6], [-3, -2.8], [-4.8, -4.6], [-6.6, -1.9], [-8, -3.4]];
export const nevado = (k: number, roca: string, nieve: string, dy = 0): Layer[] => [
  pieza(poly(scale(ROCA, k)), [36 * k, 25 * k], roca, { name: 'Cerro', y: dy }),
  pieza(poly(scale(NIEVE, k)), [36 * k, 25 * k], nieve, { name: 'Nieve', y: dy }),
];

/** Agua: franjas que ondean, de `w` mm de ancho. */
export const olas = (w: number, k: number, colores: readonly string[], dy = 0): Layer[] => colores.map((c, i) => {
  const top = (x: number) => Math.sin((x / w) * Math.PI * 5 + i * 1.3) * 0.9 * k, steps = 40, h = 2.2 * k;
  const pts: Pt[] = [
    ...Array.from({ length: steps + 1 }, (_, j): Pt => { const x = -w / 2 + (w * j) / steps; return [x, top(x) - h / 2]; }),
    ...Array.from({ length: steps + 1 }, (_, j): Pt => { const x = w / 2 - (w * j) / steps; return [x, top(x) + h / 2]; }),
  ];
  return pieza(poly(pts), [w, h + 2 * k], c, { name: `Ola ${i + 1}`, y: dy + i * 3.1 * k });
});

/** Un estante de libros: lomos de alto y ancho distintos, uno echado sobre el último. */
const LOMOS = [[2.6, 14], [3.4, 16.5], [2.2, 13], [3, 17.5], [2.6, 15], [3.6, 16], [2.4, 14.5]] as const;
export const libros = (k: number, colores: readonly string[], dy = 0): Layer[] => {
  let x = -12.6;
  const lomos = LOMOS.map(([w, h], i) => {
    const d = `M${n(x * k)} 0h${n(w * k)}v${n(-h * k)}h${n(-w * k)}Z`;
    x += w + 0.35;
    return { d, color: colores[i % colores.length] };
  });
  const tapas = colores.map((c) => lomos.filter((l) => l.color === c).map((l) => l.d).join(''));
  const fajas = LOMOS.map(([w, h], i) => { const x0 = -12.6 + LOMOS.slice(0, i).reduce((s, [a]) => s + a + 0.35, 0); return `M${n(x0 * k)} ${n(-h * k * 0.78)}h${n(w * k)}v${n(0.7 * k)}h${n(-w * k)}Z`; }).join('');
  const echado = linea(scale([[11.2, 0], [14, 0], [13.6, -14.2], [10.8, -13.4]] as Pt[], k).map(([a, b]) => [a, b] as Pt));
  // todo en una caja de 30 × 20 con el estante en y = 0 (abajo)
  return [
    ...tapas.map((d, i) => pieza(d, [30 * k, 36 * k], colores[i], { name: `Libros ${i + 1}`, y: dy, x: 0 })),
    pieza(fajas, [30 * k, 36 * k], colores.at(-1)!, { name: 'Fajas', y: dy, opacity: 0.55 }),
    pieza(echado, [30 * k, 36 * k], colores[1], { name: 'Libro echado', y: dy }),
    pieza(`M${n(-14 * k)} ${n(0.2 * k)}h${n(29 * k)}v${n(1.4 * k)}h${n(-29 * k)}Z`, [30 * k, 36 * k], colores[2], { name: 'Estante', y: dy }),
  ];
};

/** La chichería: un porongo de barro y, en un palo, la bandera que avisa que hay chicha. */
export const chicheria = (k: number, barro: string, palo: string, bandera: string, franja: string, dy = 0): Layer[] => {
  const cuerpo = `M${n(-2.2 * k)} ${n(-9 * k)}h${n(4.4 * k)}v${n(1.6 * k)}C${n(7.6 * k)} ${n(-6.2 * k)} ${n(8.6 * k)} ${n(4 * k)} ${n(3.4 * k)} ${n(8 * k)}H${n(-3.4 * k)}C${n(-8.6 * k)} ${n(4 * k)} ${n(-7.6 * k)} ${n(-6.2 * k)} ${n(-2.2 * k)} ${n(-7.4 * k)}Z`;
  const zig = Array.from({ length: 8 }, (_, i) => { const x = (-6 + i * 1.5) * k; return `M${n(x)} ${n(0.25 * k)}l${n(0.75 * k)} ${n(-1.1 * k)}l${n(0.75 * k)} ${n(1.1 * k)}v${n(0.6 * k)}l${n(-0.75 * k)} ${n(-1.1 * k)}l${n(-0.75 * k)} ${n(1.1 * k)}Z`; }).join('');
  const flameo = poly(scale([[-3.8, -2.7], [-1.4, -3.4], [0.8, -2], [3.6, -2.7], [2.6, -0.1], [3.8, 2.7], [1, 3.4], [-1.4, 1.9], [-3.8, 2.7]], k));
  return [
    pieza(`M${n(-0.5 * k)} ${n(-10 * k)}h${n(1 * k)}v${n(20 * k)}h${n(-1 * k)}Z`, [1 * k, 20 * k], palo, { name: 'Palo', x: 7.4 * k, y: dy - 1 * k }),
    pieza(flameo, [7.6 * k, 7.6 * k], bandera, { name: 'Bandera', x: 11.2 * k, y: dy - 8.4 * k }),
    pieza(cuerpo, [18 * k, 20 * k], barro, { name: 'Porongo', x: -3 * k, y: dy + 1.5 * k }),
    pieza(zig, [12 * k, 1.8 * k], franja, { name: 'Guarda', x: -3 * k, y: dy + 1.1 * k }),
  ];
};

/** Las gradas del Camino Inca: piedras escalonadas que suben a la derecha. */
export const gradas = (k: number, piedra: string, junta: string, dy = 0): Layer[] => {
  const steps = 6, sw = 3.2, sh = 2.4;
  const d = poly([[-steps * sw / 2, sh * 1], ...Array.from({ length: steps }, (_, i): Pt[] => [[-steps * sw / 2 + i * sw, -i * sh], [-steps * sw / 2 + (i + 1) * sw, -i * sh]]).flat(), [steps * sw / 2, sh]].map(([x, y]) => [x * k, y * k] as Pt));
  const juntas = Array.from({ length: steps }, (_, i) => `M${n((-steps * sw / 2 + i * sw) * k)} ${n((-i * sh + 0.5) * k)}h${n(sw * k * (steps - i))}v${n(0.35 * k)}h${n(-sw * k * (steps - i))}Z`).join('');
  const box: [number, number] = [steps * sw * k, 26 * k];
  return [
    pieza(d, box, piedra, { name: 'Gradas', y: dy }),
    pieza(juntas, box, junta, { name: 'Juntas', y: dy }),
  ];
};
