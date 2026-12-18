// El camino de una ruta: asfalto, trocha, rieles o piedra, en tres anchos. Todos cruzan los bordes en el mismo sitio y con el dibujo a
// medio paso, así que uno sigue en el de al lado aunque cambie de material.
import type { Layer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';
import { claro, curva, paralela, tierra } from '../_coleccion';
import { n, poly, type Pt } from '../_trazos';
import type { Via } from '../../vias';
import { BARRO, MADERA, PAJA, PIEDRA, azar, suave } from './_biomas';

/** Dónde cruza los lados y dónde cruza arriba y abajo: pegada al borde, para que la foto quede libre en todos los recorridos. */
export const CRUCE = 16.5;
export const ANCHOS = { media: 7, ancha: 10, delgada: 4 } as const;
export const CAMINOS = ['asfalto', 'trocha', 'tren', 'piedra'] as const;
export type Camino = (typeof CAMINOS)[number];

const C = CRUCE, AFUERA = 32, CAJA: [number, number] = [2 * AFUERA, 2 * AFUERA];
/** El eje: derecho por el borde, y dobla en la esquina de abajo a la derecha. */
export const EJES: Record<Via, readonly Pt[]> = {
  'izq-der': [[-25, C], [-10, C], [10, C], [25, C]],
  'arr-aba': [[C, -25], [C, -10], [C, 10], [C, 25]],
  'izq-aba': curva([-25, C], [[-14, C], [-2, C], [8, C]], [[13, C], [C, 20], [C, 25]]),
  'aba-der': curva([C, 25], [[C, 20.3], [20.3, C], [25, C]]),
  'izq-arr': curva([-25, C], [[-14, C], [-4, C], [5.5, C]], [[12, C], [C, 12], [C, 5.5]], [[C, -4], [C, -14], [C, -25]]),
  'arr-der': curva([C, -25], [[C, -12], [C, -2], [C, 8]], [[C, 13.4], [19.8, C], [25, C]]),
};

/** Reparte `k` pasos iguales por el eje. Como empieza y termina a medio paso, calza con el vecino. */
function pasos(eje: readonly Pt[], cada: number) {
  const at = [0];
  eje.slice(1).forEach(([x, y], i) => at.push(at[i] + Math.hypot(x - eje[i][0], y - eje[i][1])));
  const total = at.at(-1)!, k = Math.max(1, Math.round(total / cada)), paso = total / k;
  /** El punto a `s` del comienzo y a `d` hacia el costado, y hacia dónde va. */
  const punto = (s: number, d = 0): [x: number, y: number, a: number] => {
    const j = at.findIndex((v) => v >= s - 1e-9), i = Math.max(1, j < 0 ? at.length - 1 : j), t = (s - at[i - 1]) / (at[i] - at[i - 1] || 1), [p, q] = [eje[i - 1], eje[i]], a = Math.atan2(q[1] - p[1], q[0] - p[0]);
    return [p[0] + (q[0] - p[0]) * t - Math.sin(a) * d, p[1] + (q[1] - p[1]) * t + Math.cos(a) * d, a];
  };
  return { k, paso, punto, total };
}

/** El camino entero, de abajo hacia arriba; con `-1`, en espejo. La primera capa es siempre «Camino»: la que dice por dónde va. */
export function pista(tipo: Camino, via: Via, ancho: number, [sx, sy]: Pt = [1, 1]): Layer[] {
  const eje = EJES[via].map(([x, y]): Pt => [x * sx, y * sy]), a = ancho / 2, fuera = ([x, y]: Pt): Pt => (Math.abs(x) >= 25 ? [Math.sign(x) * AFUERA, y] : [x, Math.sign(y) * AFUERA]), largo = [fuera(eje[0]), ...eje, fuera(eje.at(-1)!)];
  const banda = (de: number, hasta: number) => poly([...paralela(largo, de), ...paralela(largo, hasta).reverse()]);
  const capa = (name: string, fill: string, d: string, o = {}) => drawing(d, CAJA, { name, fill, ...o });
  if (tipo === 'asfalto') {
    const { k, paso, punto } = pasos(eje, ancho > 8 ? 10 : 6.25), g = ancho / 20 + (ancho < 8 ? 0.06 : 0), borde = Math.min(0.5, ancho * 0.075);
    const rayas = Array.from({ length: k }, (_, j) => { const t = Array.from({ length: 6 }, (_, i): Pt => { const [x, y] = punto(paso * (j + 0.25 + i / 10)); return [x, y]; }); return poly([...paralela(t, g), ...paralela(t, -g).reverse()]); }).join('');
    return [capa('Camino', tierra, banda(a, -a)), capa('Bordes del camino', claro, [1, -1].map((s) => banda(s * (a * 0.89), s * (a * 0.89 - borde))).join('')), capa('Línea del camino', claro, rayas)];
  }
  if (tipo === 'trocha') {
    const { punto, total } = pasos(eje, 5), r = azar(41), huella = (s: number) => banda(s * a * 0.62, s * a * 0.28);
    const guijarros = Array.from({ length: Math.round(total * 0.9) }, (_, i) => { const [x, y] = punto(1 + ((total - 2) * i) / (total * 0.9), (i % 3 === 0 ? 0 : i % 3 === 1 ? 1 : -1) * a * (i % 3 ? 0.8 : 0.12) + (r() - 0.5) * a * 0.24), q = 0.16 + r() * 0.2; return `M${n(x - q)} ${n(y)}a${n(q)} ${n(q * 0.8)} 0 1 1 ${n(2 * q)} 0a${n(q)} ${n(q * 0.8)} 0 1 1 ${n(-2 * q)} 0Z`; }).join('');
    return [capa('Camino', BARRO, banda(a, -a)), capa('Polvo del camino', PAJA, banda(a * 0.94, a * 0.2 - 0.02) + banda(-a * 0.2 + 0.02, -a * 0.94), { opacity: 0.45 }), capa('Huellas', MADERA, huella(1) + huella(-1), { opacity: 0.5 }), capa('Guijarros', claro, guijarros, { opacity: 0.85 })];
  }
  if (tipo === 'tren') {
    const { k, paso, punto } = pasos(eje, ancho > 8 ? 3.125 : ancho > 5 ? 2.5 : 2), riel = a * 0.52, g = Math.max(0.16, ancho * 0.042), w = Math.max(0.4, ancho * 0.11);
    const durmientes = Array.from({ length: k }, (_, j) => { const [x, y, t] = punto(paso * (j + 0.5)), c = Math.cos(t), s = Math.sin(t), l = a * 0.86, e = (u: number, v: number): Pt => [x + c * u - s * v, y + s * u + c * v]; return poly([e(-w, -l), e(w, -l), e(w, l), e(-w, l)]); }).join('');
    return [capa('Camino', PIEDRA, banda(a, -a)), capa('Durmientes', MADERA, durmientes), capa('Sombra de los rieles', tierra, [1, -1].map((s) => banda(s * riel + g * 1.5, s * riel - g * 1.5)).join('')), capa('Rieles', claro, [1, -1].map((s) => banda(s * riel + g * 0.7, s * riel - g * 0.7)).join(''))];
  }
  // piedras de camino inca, en hileras trabadas
  const hileras = ancho > 8 ? 4 : ancho > 5 ? 3 : 2, alto = (ancho * 0.9) / hileras, r = azar(23), { k, paso, punto } = pasos(eje, alto * 1.5);
  const losas = Array.from({ length: hileras }, (_, f) => Array.from({ length: k + (f % 2) }, (_, j) => {
    const medio = paso * (j + (f % 2 ? 0 : 0.5)), d = -ancho * 0.45 + alto * (f + 0.5), u = paso * (0.42 + r() * 0.04), v = alto * (0.4 + r() * 0.05), e = (x: number, y: number): Pt => { const [px, py] = punto(Math.min(Math.max(medio + x, -2), k * paso + 2), d + y); return [px, py]; };
    return poly(suave([e(-u, -v * 0.6), e(-u * 0.6, -v), e(u * 0.7, -v * 0.95), e(u, -v * 0.4), e(u * 0.95, v * 0.7), e(u * 0.4, v), e(-u * 0.7, v * 0.95), e(-u, v * 0.5)], k > 14 ? 1 : 2));
  }));
  return [capa('Camino', MADERA, banda(a, -a)), capa('Losas', PIEDRA, losas.filter((_, f) => f % 2 === 0).flat().join('')), capa('Losas claras', claro, losas.filter((_, f) => f % 2).flat().join(''), { opacity: 0.92 })];
}
