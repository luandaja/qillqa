import { claro, fondoCerca, fondoLejos } from '../_coleccion';
import { poly, type Pt } from '../_trazos';
import { linea, lugar } from './_lugar';

/** El colibrí de la pampa, de una sola línea: pico, ala, cola en abanico y el ala de abajo. */
const dedo = (x: number, y: number, dx: number, dy: number, w: number): Pt[] => [[x, y], [x + dx, y + dy], [x + dx - w, y + dy], [x - w, y]];
const ARRIBA: Pt[] = [
  [21, -0.2], [8.4, -0.5], [7, -1.7], [4.8, -1.7], [3.6, -1],
  ...[0, 1, 2, 3, 4].flatMap((i) => dedo(3 - i * 1.45, -1, 0.4 - i * 1.15, -7.6 + i * 0.75, 0.85)),
  [-5.4, -0.9],
  ...[0, 1, 2].flatMap((i): Pt[] => [[-7, -0.9 + i * 0.3], [-17 + i * 0.3, -4.6 + i * 1.75], [-17.4 + i * 0.3, -3.7 + i * 1.75], [-7.4, -0.65 + i * 0.3]]),
];
const ABAJO = [...ARRIBA].reverse().map(([x, y]): Pt => [x, -y]);
const COLIBRI = poly([...ARRIBA, ...ABAJO].map(([x, y]): Pt => [x * 1.02 - 1.6, y * 0.98 - 1.2 - x * 0.12]));

export default lugar({
  id: 'nazca', order: 2, nombre: 'Nazca', dato: 'Las líneas, 520 m', tono: 5,
  dibujo: () => [
    fondoLejos([[-20, -8], [-13, -13], [-6, -11], [2, -15], [9, -12], [16, -13.6], [21, -7]]),
    fondoCerca([[-21, -2], [-16, -10.6], [-9, -12], [10, -12], [17, -10.4], [21, -2]]),
    linea('Colibrí', claro, 0.62, COLIBRI),
  ],
});
