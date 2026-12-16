// Lo que comparten los imanes con puente. La pista es el tablero: va derecha, de lado a lado o de arriba abajo.
import type { Layer } from '../../../botones/model';
import type { Via } from '../../vias';
import { cerca, claro, lejos, tierra, VIA } from '../_coleccion';
import { AGUA, caja, capa, linea, suave } from './_biomas';
import type { Adorno, Paisaje } from './_paisaje';

/** Un tablero no dobla: estos recorridos no se ofrecen. */
export const SIN_CURVAS: readonly Via[] = ['izq-aba', 'aba-der', 'izq-arr', 'arr-der'];
export const RECTOS: NonNullable<Paisaje['trazos']> = { 'arr-aba': [[VIA.x, -25], [VIA.x, -8], [VIA.x, 8], [VIA.x, 25]] };
/** Los bordes del tablero visto desde arriba, y hasta dónde va sobre el agua. */
export const BORDE = { izq: VIA.x - VIA.ancho / 2, der: VIA.x + VIA.ancho / 2, desde: -8, hasta: 11 };

/** El río cruza el imán de lado a lado y pasa por debajo del tablero. */
export const rioDesdeArriba = (orilla: string = cerca, agua: string = AGUA): Layer[] => [
  capa('Orillas', orilla, [suave([[-36, -7], [-20, -5.8], [-8, -7.4], [4, -6.2], [18, -7.4], [36, -6], [36, 12], [18, 10.6], [3, 12], [-10, 10.6], [-22, 12], [-36, 11]])]),
  capa('Río', agua, [suave([[-36, -4.6], [-20, -3.6], [-8, -5], [4, -3.8], [18, -5], [36, -3.8], [36, 9.4], [18, 8.4], [3, 9.6], [-10, 8.4], [-22, 9.6], [-36, 8.8]])]),
  capa('Corriente', claro, [[-22, -1, 8], [-9, 1.4, 10], [-19, 4.4, 9], [-4, 6.4, 7], [18.4, 0.4, 5], [19, 5.2, 4]].map(([x, y, w]) => suave([[x, y], [x + w / 3, y - 0.45], [x + w, y - 0.1], [x + w / 2, y + 0.3]])), { opacity: 0.7 }),
];
/** Barandas a los dos lados del tablero, vistas desde arriba. */
export const barandas = (color: string, ancho = 1): Layer => {
  const { izq, der, desde, hasta } = BORDE;
  return capa('Barandas', color, [caja(izq - ancho, desde, ancho, hasta - desde), caja(der, desde, ancho, hasta - desde)]);
};
/** Los tirantes que cruzan sobre la pista, en X, entre travesaños. */
export const tirantes = (color: string, pasos: number, w: number): Layer => {
  const { izq, der, desde, hasta } = BORDE, alto = (hasta - desde) / pasos;
  return capa('Tirantes', color, Array.from({ length: pasos + 1 }, (_, i) => caja(izq - 1, desde + alto * i - w / 2, der - izq + 2, w)).concat(
    Array.from({ length: pasos }, (_, i) => i).filter((i) => i % 2 === 0).flatMap((i) => [linea(w * 0.7, [izq, desde + alto * i], [der, desde + alto * (i + 1)]), linea(w * 0.7, [der, desde + alto * i], [izq, desde + alto * (i + 1)])])));
};
export const roca: Adorno = (x, y, k) => [
  capa('Piedras del río', lejos, [suave([[x - 3 * k, y], [x - 2.4 * k, y - 1.5 * k], [x - 0.6 * k, y - 2.1 * k], [x + 1.4 * k, y - 1.5 * k], [x + 2.6 * k, y]]), suave([[x + 2 * k, y + 0.3 * k], [x + 2.8 * k, y - 0.9 * k], [x + 4.2 * k, y - 0.7 * k], [x + 4.6 * k, y + 0.3 * k]])]),
  capa('Sombra de las piedras', tierra, [suave([[x - 3 * k, y], [x + 2.6 * k, y], [x + 1.4 * k, y + 0.4 * k], [x - 2 * k, y + 0.4 * k]])], { opacity: 0.4 }),
];
