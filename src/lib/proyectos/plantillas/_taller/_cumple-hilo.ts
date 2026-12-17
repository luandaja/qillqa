// Bordado a mano con lana: cada forma se rellena con puntadas largas y cortas en una dirección, sobre su propia sombra.
import { azar, type Layer, type Pt } from './_b';
import { acolchado, hebras } from '../lugares/_bordado';
import { contorno, type Nodo } from '../lugares/_dibujo';
export type Tono = readonly [sombra: string, hilo: string, luz?: string];
export interface Parche { p: readonly Nodo[]; g: number }
export const parche = (p: readonly Nodo[], g: number): Parche => ({ p, g });
/** `g` = dirección de la puntada en grados. */
export const bordado = (nombre: string, ps: readonly Parche[], [sombra, hilo, luz]: Tono, paso = 0.46, largo = 2.6, semilla = 5): Layer[] => { const r = azar(semilla), a: Pt[][] = [], b: Pt[][] = [], fs = ps.map(({ p }) => contorno(p, false, 5));
  ps.forEach(({ g }, j) => { const f = fs[j], c = Math.cos(g * Math.PI / 180), s = Math.sin(g * Math.PI / 180), q = f.map(([x, y]): Pt => [x * c + y * s, y * c - x * s]), ys = q.map((v) => v[1]), y0 = Math.min(...ys), y1 = Math.max(...ys); let fila = 0;
    for (let y = y0 + paso / 2; y < y1; y += paso, fila++) { const xs: number[] = []; q.forEach(([x, v], i) => { const [u, w] = q[(i + 1) % q.length]; if (v > y !== w > y) xs.push(x + (u - x) * (y - v) / (w - v)); }); xs.sort((m, n) => m - n);
      for (let i = 0; i + 1 < xs.length; i += 2) { const A = xs[i] - r(0, 0.16), B = xs[i + 1] + r(0, 0.16), L = B - A; if (L < 0.25) continue; const k = Math.max(1, Math.round(L / largo)), cortes = Array.from({ length: k + 1 }, (_, m) => m === 0 ? A : m === k ? B : A + L * (m + (fila % 2 ? 0.3 : -0.3) * (k > 1 ? 1 : 0)) / k);
        for (let m = 0; m < k; m++) { const t = (fila + m) % 2 ? [cortes[m], cortes[m + 1] - 0.12] : [cortes[m + 1] - 0.12, cortes[m]], l = t.map((x): Pt => [x * c - y * s, x * s + y * c]); (luz && r() < 0.24 ? b : a).push(l); } } } });
  return [...acolchado(`${nombre}, sombra`, sombra, fs), ...hebras(`${nombre}, puntada`, hilo, paso * 0.78, a), ...(luz && b.length ? hebras(`${nombre}, puntada clara`, luz, paso * 0.78, b) : [])]; };
