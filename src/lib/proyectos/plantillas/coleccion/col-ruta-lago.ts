import { claro, tierra } from '../_coleccion';
import { AGUA, bote, caja, capa, corona, dosel, MONTE, OXIDO, palmeras, perfil, rama, SELVA, VERDE, type Pt } from './_biomas';
import { imanDeRuta, type Paisaje } from './_paisaje';
import { BORDE, barandas, rioDesdeArriba, RECTOS, SIN_CURVAS } from './_puentes';

// la selva baja: el puente colgante de torres naranjas sobre el Madre de Dios, con la orilla de palmeras
const T = 14.5, ALTO = -8.2, cable = (x: number) => Math.abs(x) <= T ? ALTO + 9.6 * (1 - (x / T) ** 2) : ALTO + (Math.abs(x) - T) * ((3.4 - ALTO) / (25 - T));
const hilo = (from: number, to: number, w: number): Pt[] => rama(Array.from({ length: 41 }, (_, i) => { const x = from + ((to - from) * i) / 40; return [x, cable(x), w] as const; }));
const torre = (c: number): Pt[][] => [caja(c - 1.9, ALTO - 0.5, 0.95, 12.6), caja(c + 0.95, ALTO - 0.5, 0.95, 12.6), caja(c - 2.3, ALTO - 0.9, 4.6, 0.8),
  ...[0, 1, 2].flatMap((i) => { const y = ALTO + 0.4 + i * 3.8; return [rama([[c - 1.4, y, 0.42], [c + 1.4, y + 3.4, 0.42]]), rama([[c + 1.4, y, 0.42], [c - 1.4, y + 3.4, 0.42]]), caja(c - 1.6, y + 3.4, 3.2, 0.45)]; })];
const palmera = (x: number, y: number, alto: number) => rama([[x + 0.8, y, 0.8], [x + 0.2, y - alto * 0.5, 0.6], [x, y - alto, 0.5]]);
export const paisaje: Paisaje = {
  km: { size: 8, y: -13.2 }, cuneta: SELVA, sin: SIN_CURVAS, trazos: RECTOS,
  fondo: () => [
    capa('Monte lejano', VERDE, [dosel(perfil([[-25, -1], [-19, -3.4], [-10, -1.6], [0, -2.6], [9, -1.4], [18, -3.6], [25, -1]]), 5, 1.7)]),
    capa('Orilla', MONTE, [dosel(perfil([[-25, 1], [-14, 0.6], [0, 1.2], [12, 0.4], [25, 1]]), 23, 1.3)]),
    capa('Palmeras, troncos', SELVA, [palmera(-5.6, 2.6, 8.2), palmera(6.2, 2.6, 9.4), palmera(1.4, 2.6, 5)]), capa('Palmeras', SELVA, [...corona(-5.6, -5.6, 3.8, 7, 1.2), ...corona(1.4, -2.4, 3, 15, 1)]), capa('Palmera alta', SELVA, corona(6.2, -6.8, 4.2, 12, 1.3)),
    capa('Río', AGUA, 'M-32 2.4H32V34H-32Z'),
    capa('Reflejo', claro, 'M-21 2.9h7v0.3h-7ZM-6 3.3h9v0.3h-9ZM12 2.8h8v0.3h-8ZM-12 15.2h8v0.4h-8ZM-5 16.2h11v0.4h-11ZM10 15.4h6v0.4h-6Z', { opacity: 0.7 }),
    capa('Pilares', tierra, [caja(-T - 2.4, 13, 4.8, 6), caja(T - 2.4, 13, 4.8, 6)]),
    capa('Cables', tierra, [hilo(-25, -T, 0.5), hilo(-T, T, 0.5), hilo(T, 25, 0.5), ...Array.from({ length: 23 }, (_, i) => -22 + i * 2).filter((x) => Math.abs(Math.abs(x) - T) > 1 && cable(x) < 3).map((x) => caja(x - 0.11, cable(x), 0.22, 4 - cable(x)))]),
    capa('Torres', OXIDO, [...torre(-T), ...torre(T)]),
  ],
  frente: () => [capa('Baranda', OXIDO, [caja(-32, 3.5, 64, 0.5), caja(-32, 14, 64, 0.9)])],
  orilla: () => [capa('Orilla de adelante', SELVA, [dosel(() => 17.4, 31, 1.5, 22)])],
  plano: {
    suelo: MONTE, tinta: claro, relieve: () => rioDesdeArriba(SELVA), adornos: [(x, y, k) => bote(x, y - 4, k), () => [], palmeras, palmeras],
    // desde arriba: los cables a los lados y las dos torres que la pista atraviesa
    encima: () => [barandas(OXIDO, 0.7), capa('Torres', OXIDO, [-6, 8].flatMap((y) => [caja(BORDE.izq - 2, y, 14, 1.3), caja(BORDE.izq - 2.6, y - 0.7, 2.2, 2.7), caja(BORDE.der + 0.4, y - 0.7, 2.2, 2.7)]))],
  },
};
export default imanDeRuta({ order: 10, id: 'col-ruta-lago', name: 'puente colgante en la selva', datos: { km: '463 km', tramo: 'Cusco a Puerto Maldonado', fecha: 'abr 2027', numero: 'N.º 4' }, paisaje });
