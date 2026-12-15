// El nombre del lugar con el mismo trazo del dibujo: rayado en la pampa o pintado a pincel.
import type { Layer } from '../../../botones/model';
import { capa, type Nodo } from './_dibujo';
import { geoglifo, pincel, pulso } from './_pampa';

/** Cada letra en un cuadro de 0.8 × 1; la C gira como la cola del mono. */
const L: Record<string, Nodo[][]> = {
  N: [[[0, 1, 1], [0, 0, 1], [0.72, 1, 1], [0.72, 0, 1]]], A: [[[0, 1, 1], [0.4, 0, 1], [0.8, 1, 1]], [[0.17, 0.64, 1], [0.63, 0.64, 1]]], Z: [[[0.02, 0, 1], [0.74, 0, 1], [0, 1, 1], [0.76, 1, 1]]],
  C: [[[0.74, 0.16], [0.42, -0.01], [0.04, 0.26], [0.03, 0.72], [0.4, 1.01], [0.74, 0.84]]],
};
const trazos = (s: string, x0: number, y: number, h: number, paso: number) => [...s].flatMap((c, i) => L[c].map((t) => t.map(([a, b, e]): Nodo => e ? [x0 + i * paso + a * h, y + b * h, 1] : [x0 + i * paso + a * h, y + b * h])));
export const letrasPampa = (s: string, cx: number, y: number, h: number, paso = h * 1.12): Layer[] => geoglifo(s, 0.62, ...trazos(s, cx - ((s.length - 1) * paso + 0.8 * h) / 2, y, h, paso).map((t, i) => pulso(t, 40 + i, 0.05)));
export const letrasPincel = (s: string, cx: number, y: number, h: number, w: number, color: string, paso = h * 1.16): Layer => capa(s, color, ...trazos(s, cx - ((s.length - 1) * paso + 0.8 * h) / 2, y, h, paso).map((t, i) => pincel(t, w, 70 + i, false, 0.8)));
