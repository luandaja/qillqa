// La huella y el hueso de las mascotas, y la trama que los riega ralos alrededor del motivo de un botón.
import type { Dibujo } from '../_cara';

// trazos con solo pares de coordenadas absolutas, para poder girarlos
export const HUELLA: Dibujo = ['M0 1C7 1 11 6 15 12C19 18 25 21 24 27C23 32 17 33 12 31C8 30 4 29 0 29C-4 29-8 30-12 31C-17 33-23 32-24 27C-25 21-19 18-15 12C-11 6-7 1 0 1ZM-28-19C-20-23-12-7-20-3C-28 1-36-15-28-19ZM-10-32C-1-33 2-13-8-12C-17-11-20-31-10-32ZM10-32C20-31 17-11 8-12C-2-13 1-33 10-32ZM28-19C36-15 28 1 20-3C12-7 20-23 28-19Z', [63, 65]];
export const HUESO: Dibujo = ['M-35-8L35-8C35-19 54-21 54-9C54-5 52-2 49 0C52 2 54 5 54 9C54 21 35 19 35 8L-35 8C-35 19-54 21-54 9C-54 5-52 2-49 0C-52-2-54-5-54-9C-54-21-35-19-35-8Z', [109, 35]];

/** El trazo girado `deg` grados y llevado a x, y (mm); sale en veinteavos de mm. */
function poner(d: string, [x, y, deg]: number[], k: number) {
  const a = (deg * Math.PI) / 180, c = Math.cos(a) * k, s = Math.sin(a) * k;
  return d.replace(/(-?\d+) ?(-?\d+)/g, (_, p, q) => ` ${Math.round(x * 20 + p * c - q * s)} ${Math.round(y * 20 + p * s + q * c)}`);
}

const HUELLAS = [[-13, -23.5, -20], [13, -24.5, 25], [-25.5, -3, -40], [25.5, -9, 30], [-17, 22.5, 200], [8, 25, 15], [25, 24, -30], [-25, -24, 20]];
const HUESOS = [[0, -26, 70], [-22, -14, 130], [22, -18, 40], [-25.5, 9, 75], [25.5, 5, 110], [-5, 25, 20], [18, 20.5, 140], [-25, 24.5, 45], [25, -26, 0]];

/** Va a 80 × 80 mm: `drawing(...TRAMA, { w: 80, h: 80 })`. */
export const TRAMA: Dibujo = [
  [...HUELLAS.map((p) => poner(HUELLA[0], p, 1.3)), ...HUESOS.map((p) => poner(HUESO[0], p, 0.85))].join(''),
  [1600, 1600],
];
