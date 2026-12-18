// Los biomas del Perú para una ruta cualquiera. Cada uno sale de dos formas: con la foto de la persona, y como parada, con el nombre del
// lugar sobre su paisaje. No llevan nada que sea de un solo sitio: sirven cuando un lugar no tiene dibujo propio. Qué crece en cada uno
// y de dónde sale, en docs/v2/biomas.md. La pista es la angosta y va pegada al borde: en todos los recorridos la foto queda libre.
import type { Layer } from '../../../botones/model';
import { bg, shape, text, type Made, type Template } from '../../../botones/templates/kit';
import { slot } from '../../../botones/templates/fotos/_comun';
import { RECTA, VIAS, type Via } from '../../vias';
import { carretera, cerca, cielo, claro, curva, dato, filos, lejos, tierra, VIA_FINA } from '../_coleccion';
import { algarrobo, AGUA, BARRO, BRUMA, LUZ, MONTE, PAJA, PIEDRA, ROJA, ROSA, SELVA, VERDE, capa, corona, dosel, follaje, helecho, hitos, ichu, nevado, nube, palmeras, parihuanas, perfil, suave, vicuna, type Pt } from './_biomas';
import { ALTURA, GUALDA, LANA, NIEBLA, TOTORA, aguaje, amancaes, balsa, candelabro, cantuta, ceibo, cetico, cojines, heliconia, lanudo, maguey, mangle, melon, molle, pelicano, puya, quenual, retama, totora, tunki, victorias } from './_flora';

interface Bioma {
  name: string; cielo: string; suelo: string;
  /** El lugar de muestra de la parada. */
  dice: readonly [lugar: string, km: string, altura: string];
  /** Detrás, cuando no hay foto: va de y = -2 hasta el suelo. */
  fondo: () => Layer[];
  /** Detrás de la pista. Con foto, `k` = 1: lo alto va a la izquierda y el medio queda bajo. En la parada todo es más grande. */
  borde: (k: number) => Layer[];
  /** Entre la pista y el borde de abajo: 6 mm. Si la pista baja, tapa de x = 14 a x = 19. */
  pie: () => Layer[];
  /** La loma del suelo, si no es la de siempre. */
  loma?: readonly Pt[];
}

/** El suelo llega a los lados debajo de la pista: cualquiera calza con cualquiera. */
const loma = (p: readonly Pt[], lado = VIA_FINA.y, piso = 34): Pt[] => {
  const y = perfil([[-25, lado], ...p, [25, lado]]);
  return [...Array.from({ length: 129 }, (_, i): Pt => [-32 + i / 2, y(-32 + i / 2)]), [32, piso], [-32, piso]];
};
/** Un cerro de fondo, con arboleda o sin ella. */
const cerro = (name: string, color: string, p: readonly Pt[], lado = 8, o = {}) => capa(name, color, [loma(p, lado, 18)], o);
const arboleda = (name: string, color: string, p: readonly Pt[], s: number, alto = 1.4, lado = 8, o = {}) => capa(name, color, [dosel(perfil([[-25, lado], ...p, [25, lado]]), s, alto, 18)], o);
const agua = (name: string, p: readonly Pt[], color: string = AGUA) => capa(name, color, [suave(p)]);
const brillos = (name: string, ...b: readonly (readonly [x: number, y: number, l: number])[]) => capa(name, claro, b.map(([x, y, l]) => `M${x} ${y}h${l}v0.35h${-l}Z`).join(''));
/** Matas de hojas, cada una en su capa: juntas serían un trazo muy largo. */
const hojas = (...m: readonly (readonly [x: number, y: number, largo: number, semilla: number])[]) => m.map(([x, y, l, s]) => capa('Helecho de adelante', LUZ, corona(x, y, l, s, l * 0.29)));
const piedras = (name: string, color: string, ...p: readonly (readonly [x: number, y: number, w: number])[]) => capa(name, color, p.map(([x, y, w]) => suave([[x - w, y], [x - w * 0.8, y - w * 0.7], [x - w * 0.1, y - w], [x + w * 0.7, y - w * 0.75], [x + w, y - w * 0.1], [x + w * 0.5, y + w * 0.12], [x - w * 0.5, y + w * 0.12]])));
/** Rosetas de tillandsia: viven sobre la arena, sin raíz, de la neblina. */
const rosetas = (...p: readonly (readonly [number, number, number])[]) => capa('Tillandsias', LUZ, p.flatMap(([x, y, h]) => ichu(x, y, h, Math.round(h * 10) + 3, 9)));
const MAR: readonly Pt[] = [[-34, 21.4], [-20, 20.4], [-8, 21.5], [4, 20.6], [16, 21.6], [34, 20.8], [34, 34], [-34, 34]];

export const BIOMAS = {
  costa: {
    name: 'costa', cielo, suelo: lejos, dice: ['LIMA', '0 km', '150 m'], loma: [[-16, 13.6], [-6, 14.8], [6, 13.4], [17, 14.6]],
    fondo: () => [
      agua('Mar', [[-34, 4], [-12, 4], [12, 4], [34, 4], [34, 20], [-34, 20]]), brillos('Brillo del mar', [-20, 6, 5], [-3, 7.6, 4], [12, 9, 6]),
      capa('Isla', cerca, [suave([[-2, 4.3], [0, 1.4], [3, -0.8], [6.4, 0.4], [9, -1.6], [13, 1], [17, 2.6], [20, 4.3], [9, 4.7]])]), capa('Guano', claro, [suave([[0.9, 1.1], [3, -0.8], [5, 0.1], [4, 0.8], [2.6, 0.5]]), suave([[7.2, 0], [9, -1.6], [12, 0.4], [10.4, 0.9], [9, 0.3]])]),
    ],
    borde: (k) => [
      capa('Sombra de la duna', cerca, [suave([[-16, 13.7], [-12, 14.2], [-6, 15], [-1, 17.4], [-14, 17.4], [-15.4, 15.4]]), suave([[6, 13.5], [10, 14], [15, 14.8], [17, 17.4], [7, 17.4], [7, 15]])], { opacity: 0.4 }),
      ...pelicano(-18.4, 13.9, 1.1 * k), ...hitos([1.6, 11.4], 14.9, claro, tierra), rosetas([21.6, 15, 2 * k]),
    ],
    pie: () => [capa('Espuma', claro, [suave(MAR.map(([x, y]): Pt => [x, y > 30 ? y : y - 0.8]))]), agua('Orilla del mar', MAR), brillos('Olas', [-21, 23, 5], [-4, 23.6, 4], [7, 22.6, 4])],
  },
  lomas: {
    name: 'lomas', cielo: NIEBLA, suelo: VERDE, dice: ['LACHAY', '105 km', '300 m'], loma: [[-15, 13.2], [-4, 14.6], [7, 13.4], [18, 14.8]],
    fondo: () => [
      cerro('Loma del fondo', BRUMA, [[-16, -1], [-6, 3], [5, -2.6], [15, 2]]), capa('Neblina alta', claro, [nube(-9, 3.6, 24, 3.4, 21), nube(14, 1.4, 18, 2.6, 27)], { opacity: 0.85 }),
      cerro('Loma verde', LUZ, [[-18, 8.4], [-8, 5.4], [3, 9.6], [13, 6], [20, 8]], 10), piedras('Rocas de la loma', PIEDRA, [-9, 9, 1.2], [-6.4, 10.2, 0.8], [14, 9, 1]),
    ],
    borde: (k) => [piedras('Rocas', PIEDRA, [-12.4, 15.2, 1.5 * k], [12, 15.4, 1.1 * k]), ...amancaes(-17.8, 15.6, k), capa('Pasto de la loma', LUZ, [...ichu(-2, 15.2, 2 * k, 5, 9), ...ichu(5.4, 15, 1.7 * k, 7, 9)]), ...amancaes(21.4, 15.8, 0.66 * k, 9)],
    pie: () => [capa('Hierba de adelante', MONTE, [...ichu(-21, 25.4, 4.4, 21), ...ichu(-9, 25.4, 3.6, 23), ...ichu(10, 25.4, 3.8, 25), ...ichu(22.4, 25.4, 4.4, 27)]), capa('Florcitas', GUALDA, [[-16, 22.6], [-13.4, 23.6], [-3.4, 22.8], [0.6, 23.8], [5, 22.6]].map(([x, y]) => `M${x - 0.42} ${y}a0.42 0.42 0 1 1 0.84 0a0.42 0.42 0 1 1 -0.84 0Z`).join(''))],
  },
  cactus: {
    name: 'valle de cactus', cielo, suelo: lejos, dice: ['SANTA ROSA', '63 km', '940 m'], loma: [[-17, 14.4], [-7, 13.6], [5, 14.8], [16, 13.8]],
    fondo: () => [
      capa('Cerros', cerca, [loma([[-21, 1], [-17, -3.4], [-12.6, 2], [-9, 4.6], [-3, 9.8], [4, 8.4], [10, 2.4], [14, -0.6], [18, -4], [22, 0.6]], 2, 18)], { opacity: 0.62 }),
      capa('Cerro pedregoso', BARRO, [loma([[-20, 8.6], [-14, 6.4], [-5, 11.6], [5, 12], [14, 7], [21, 8.6]], 9, 18)], { opacity: 0.7 }), capa('Vegas del río', VERDE, follaje(-3.4, 12.4, 4, 1.2, 33) + follaje(3.4, 12.8, 3, 1, 35)),
    ],
    borde: (k) => [piedras('Piedras', cerca, [-11, 15.2, 1 * k], [-9.2, 15.5, 0.6 * k], [3.2, 15.4, 0.8 * k], [17.6, 15.4, 0.9 * k]), ...candelabro(-17.4, 15.4, 0.98 * k), ...melon(-6.2, 15.6, 0.78 * k), ...lanudo(10.4, 15.6, 0.72 * k), ...candelabro(21.8, 15.6, 0.56 * k, -1)],
    pie: () => [piedras('Piedras de adelante', cerca, [-20, 23.8, 1.7], [-16.8, 24.4, 1], [-5, 23, 0.9], [8.6, 24.2, 1.4], [22.6, 23.4, 1.2]), ...melon(-10.6, 23.6, 1), piedras('Piedritas', BARRO, [-1.6, 21.6, 0.5], [3.4, 22.6, 0.6], [12, 21.4, 0.5], [-14, 21.2, 0.5])],
  },
  seco: {
    name: 'bosque seco', cielo, suelo: PAJA, dice: ['PIURA', '973 km', '30 m'], loma: [[-15, 14], [-3, 14.8], [8, 13.8], [18, 14.6]],
    fondo: () => [cerro('Cerros de Amotape', lejos, [[-18, 2.6], [-9, 5], [0, 1.4], [9, 4.4], [17, 0.6]], 5, { opacity: 0.8 }), arboleda('Algarrobal', MONTE, [[-14, 10], [0, 10.6], [13, 9.6]], 33, 1.5, 10.4)],
    borde: (k) => [...ceibo(-16.6, 15.4, 0.98 * k), capa('Pasto seco', BARRO, [...ichu(-7.6, 15.4, 2 * k, 3, 9), ...ichu(1.4, 15.4, 1.7 * k, 5, 9), ...ichu(6, 15.2, 1.4 * k, 9, 9)]), ...algarrobo(20, 15.8, 0.6 * k, -1)],
    pie: () => [capa('Hojarasca', BARRO, [...ichu(-20.6, 25.2, 3.4, 11), ...ichu(-6, 25.2, 2.8, 13), ...ichu(11, 25.4, 3, 15), ...ichu(22.6, 25.2, 3.4, 17)]), capa('Vainas de algarrobo', lejos, [[-15, 22.4], [-11.6, 23.6], [0.6, 22.6], [5, 23.8]].map(([x, y]) => suave([[x - 1.3, y + 0.3], [x - 0.4, y - 0.3], [x + 0.8, y - 0.2], [x + 1.4, y + 0.4], [x + 0.6, y + 0.2], [x - 0.4, y + 0.2]])))],
  },
  manglar: {
    name: 'manglar', cielo, suelo: BARRO, dice: ['TUMBES', '1271 km', '6 m'], loma: [[-14, 14.6], [0, 15.2], [13, 14.6]],
    fondo: () => [arboleda('Manglar del fondo', BRUMA, [[-12, 1.4], [2, 2.6], [14, 1]], 31, 1.6, 2.4), arboleda('Orilla del estero', MONTE, [[-16, 4.6], [-6, 6.4], [6, 6.6], [16, 4.8]], 37, 1.5, 4.8), agua('Estero', [[-34, 8.4], [-12, 8.2], [12, 8.5], [34, 8.2], [34, 20], [-34, 20]]), brillos('Brillo del estero', [-8, 10, 5], [3, 11.8, 6], [14, 10.2, 4])],
    borde: (k) => [...mangle(-17.4, 15.6, 0.98 * k), ...mangle(20.6, 15.8, 0.6 * k, 9)],
    pie: () => [agua('Agua del manglar', [[-34, 21], [-18, 20.4], [-4, 21.2], [10, 20.5], [34, 21.2], [34, 34], [-34, 34]]), brillos('Brillos', [-20, 22.6, 4], [-6, 23.4, 5], [7, 22.4, 4]), capa('Raíces que respiran', SELVA, [-22.4, -15.4, -13.8, -10.8, 1.4, 2.8, 12.2, 20.6, 22].map((x, i) => `M${x - 0.18} 21.8L${x} ${20 - (i % 3) * 0.4}L${x + 0.18} 21.8Z`).join(''))],
  },
  valle: {
    name: 'valle de flores', cielo: ALTURA, suelo: LUZ, dice: ['TARMA', '350 km', '3050 m'], loma: [[-16, 14.2], [-5, 14.8], [6, 14], [17, 14.8]],
    fondo: () => [
      cerro('Cerros', BRUMA, [[-18, -1.6], [-9, 2.6], [1, -2.4], [11, 2], [19, -0.8]], 1.4), cerro('Ladera', MONTE, [[-18, 7], [-9, 4], [3, 7.2], [13, 4.6], [20, 6.6]], 6),
      ...([['Chacra de claveles', ROSA, [[-20, 8.6], [-9.6, 6.2], [-7, 8.8], [-17.4, 11.4]]], ['Chacra de retamas', GUALDA, [[-8.6, 6.1], [-1.4, 7], [0.2, 9.2], [-6, 8.5]]], ['Chacra roja', ROJA, [[-8.6, 9.2], [0.8, 9.8], [2.4, 12.2], [-5.8, 11.9]]], ['Chacra blanca', LANA, [[-5, 12.5], [3.4, 12.8], [5, 15.4], [-2.4, 15.4]]], ['Chacra morada', cerca, [[6, 8.6], [14, 6.4], [17.4, 8.8], [9.6, 11.2]]], ['Chacra tierna', PAJA, [[10.4, 11.8], [18.2, 9.4], [22.6, 12], [14, 14.4]]]] as const).map(([n, c, p]) => capa(n, c, [p as readonly Pt[]])),
      capa('Surcos', VERDE, [0.2, 0.4, 0.6, 0.8].flatMap((t) => ([[[-20, 8.6], [-9.6, 6.2], [-7, 8.8], [-17.4, 11.4]], [[-8.6, 9.2], [0.8, 9.8], [2.4, 12.2], [-5.8, 11.9]], [[6, 8.6], [14, 6.4], [17.4, 8.8], [9.6, 11.2]], [[10.4, 11.8], [18.2, 9.4], [22.6, 12], [14, 14.4]]] as Pt[][]).map(([a, b, c, d]): Pt[] => { const p = (u: Pt, v: Pt): Pt => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t], [x, y] = p(a, d), [z, w] = p(b, c); return [[x, y - 0.12], [z, w - 0.12], [z, w + 0.12], [x, y + 0.12]]; }))),
    ],
    borde: (k) => [...molle(-17.6, 15.6, 0.98 * k), ...retama(-8, 15.4, 0.86 * k), ...retama(4.6, 15.2, 0.66 * k, 5), ...maguey(20.6, 15.6, 0.72 * k)],
    pie: () => [
      ...([[-34, 34, 19.8, 1.5, ROSA, 3], [-34, 34, 21.9, 1.6, GUALDA, 5], [-34, 34, 24.1, 2, ROJA, 7]] as const).flatMap(([, , y, h, c, s]) => [capa('Surco', MONTE, [loma([[0, y]], y, y + h)]), capa('Hilera de flores', c, Array.from({ length: 34 }, (_, i) => { const x = -25 + i * 1.5 + (s % 4) * 0.3, r = 0.44 + ((i * s) % 5) * 0.07, v = y + 0.3 + ((i * s) % 3) * 0.2; return `M${(x - r).toFixed(2)} ${v.toFixed(2)}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`; }).join(''))]),
    ],
  },
  andenes: {
    name: 'andenes', cielo: ALTURA, suelo: VERDE, dice: ['CANTA', '105 km', '2850 m'], loma: [[-15, 14.2], [-4, 14.8], [8, 14], [18, 14.8]],
    fondo: () => [
      cerro('Cerros', BRUMA, [[-20, 1.6], [-12, -2.4], [-3, 2.4], [6, 0.4], [15, -3], [21, 0]], 1),
      ...[0, 1, 2, 3, 4, 5].flatMap((i) => { const p: Pt[] = [[-18, 6.6 + i * 1.5], [-8, 2.4 + i * 1.9], [2, 5.4 + i * 1.6], [11, 1.8 + i * 2], [20, 5.4 + i * 1.6]]; return [cerro(`Muro de andén ${i + 1}`, PIEDRA, p, 6 + i * 1.5), cerro(`Andén ${i + 1}`, ([MONTE, VERDE, LUZ, PAJA, VERDE, LUZ] as const)[i], p.map(([x, y]): Pt => [x, y + 0.6]), 6.6 + i * 1.5)]; }),
    ],
    borde: (k) => [...maguey(-17, 15.4, 0.98 * k), ...cantuta(-8.4, 15.2, 0.74 * k), ...retama(5.6, 15.2, 0.6 * k, 5), ...cantuta(20.4, 15.4, 0.82 * k)],
    pie: () => [capa('Muro de piedra', PIEDRA, [0, 1].flatMap((f) => Array.from({ length: 19 }, (_, i) => { const x = -27 + i * 3 + f * 1.4, w = 1.1 + ((i * 7 + f) % 4) * 0.08, y = 21.6 + f * 1.9; return suave([[x - w, y + 0.6], [x - w, y - 0.5], [x - 0.3, y - 0.8], [x + w, y - 0.55], [x + w + 0.05, y + 0.5], [x, y + 0.78]], 2); }))), capa('Maíz tierno', LUZ, Array.from({ length: 9 }, (_, i) => ichu(-24 + i * 6, 25.6, 1.9, i + 60, 7)).flat())],
  },
  puna: {
    name: 'puna', cielo: ALTURA, suelo: PAJA, dice: ['JUNÍN', '230 km', '4100 m'], loma: [[-16, 14.2], [-4, 14.8], [8, 14.2], [18, 14.8]],
    fondo: () => [cerro('Cerros', BRUMA, [[-18, 3.4], [-10, 1], [0, 4.6], [10, 1.6], [19, 4]], 4.4), cerro('Pampa', BARRO, [[-12, 8.4], [2, 7.4], [14, 8.8]], 8.4, { opacity: 0.62 }), capa('Ichu de la pampa', BARRO, [-21, -14, -9, -2, 4, 11, 17].flatMap((x, i) => ichu(x, 11 + (i % 3), 2.2, i + 3, 9)))],
    borde: (k) => {
      const v = [vicuna(6, 14.6, 0.34 * k, 1), vicuna(14.6, 14.7, 0.25 * k, -1)];
      return [...puya(-17.6, 15.6, 0.98 * k), capa('Ichu', BARRO, [...ichu(-10.8, 15.4, 2.6 * k, 5), ...ichu(-5.4, 15.2, 2 * k, 8, 11), ...ichu(17.4, 15.6, 2 * k, 14, 11), ...ichu(22.4, 15.6, 2.8 * k, 17)]), capa('Vicuñas, patas de atrás', tierra, v.flatMap((x) => x.atras)), capa('Vicuñas', lejos, v.flatMap((x) => x.cuerpo)), capa('Vicuñas, pecho', claro, v.flatMap((x) => x.blanco))];
    },
    pie: () => [capa('Ichu de adelante', BARRO, [...ichu(-20.6, 25.4, 5, 21, 17), ...ichu(-14.6, 25.4, 3.6, 22), ...ichu(-2.4, 25.4, 4.2, 27, 17), ...ichu(3.6, 25.4, 3.2, 25), ...ichu(10.4, 25.4, 4.2, 29), ...ichu(22, 25.4, 5, 31, 17)]), capa('Espigas', claro, [...ichu(-19.8, 25.4, 4.6, 41, 5), ...ichu(-1.8, 25.4, 3.9, 43, 5), ...ichu(21.4, 25.2, 4.6, 47, 5)])],
  },
  laguna: {
    name: 'laguna de altura', cielo: ALTURA, suelo: VERDE, dice: ['LA VIUDA', '150 km', '4690 m'], loma: [[-14, 14.6], [0, 15], [14, 14.4]],
    fondo: () => [...nevado(-11, 6.4, 0.94), ...nevado(13, 6.6, 0.74), cerro('Morrena', BRUMA, [[-16, 7.4], [-6, 5.8], [4, 7.6], [15, 6.2]], 7), agua('Laguna', [[-34, 9.6], [-12, 9.2], [12, 9.7], [34, 9.3], [34, 20], [-34, 20]]), brillos('Brillo de la laguna', [-18, 11, 6], [-2, 12.4, 5], [11, 11.2, 6])],
    borde: (k) => [...cojines([[-19.6, 15.4, 3.6 * k], [-12.4, 15.8, 2.6 * k], [13, 15.8, 2.4 * k], [20.4, 15.4, 3.4 * k]]), capa('Ichu', BARRO, [...ichu(-22.6, 14.6, 3 * k, 5), ...ichu(22.6, 14.8, 2.4 * k, 7, 11)]), ...parihuanas(-12.4, 15.4, 0.62 * k)],
    pie: () => [agua('Pozas', [[-34, 20.4], [-16, 20], [0, 20.5], [16, 20], [34, 20.4], [34, 34], [-34, 34]]), ...cojines([[-21, 22.6, 4], [-11.4, 24.4, 4.4], [-2.4, 22.4, 3.2], [6.6, 24.6, 4.2], [12.8, 22, 2], [22.6, 23.6, 3.6]])],
  },
  quenual: {
    name: 'bosque de queñuales', cielo: ALTURA, suelo: LUZ, dice: ['LLANGANUCO', '480 km', '3850 m'], loma: [[-15, 14], [-3, 14.8], [9, 14], [18, 14.8]],
    fondo: () => [...nevado(8, 6.4, 1.16), cerro('Ladera', BRUMA, [[-20, 0], [-14, 2.6], [-4, 7.4], [8, 6.6], [18, 5]], 1), arboleda('Queñuales del fondo', VERDE, [[-18, 9.6], [-9, 10.6], [2, 12.2], [12, 11.8], [20, 11]], 41, 1.3, 10)],
    borde: (k) => [piedras('Rocas', PIEDRA, [-10.4, 15.4, 1.2 * k], [3.6, 15.4, 0.8 * k]), ...quenual(-17, 15.6, 0.98 * k), ...quenual(20.4, 15.8, 0.62 * k, -1), capa('Ichu', BARRO, [...ichu(-5.8, 15.2, 2 * k, 9, 11), ...ichu(8.8, 15.2, 1.8 * k, 11, 11)])],
    pie: () => [piedras('Rocas de adelante', PIEDRA, [-20.6, 24.4, 2.4], [-16.4, 24.8, 1.3], [4.8, 24.6, 1.9], [22.4, 24.2, 1.8]), capa('Musgo', MONTE, follaje(-11, 24.4, 2.4, 1.2, 43) + follaje(-2.2, 24.6, 2.6, 1.1, 45) + follaje(11, 24.4, 2.2, 1.1, 47))],
  },
  nevado: {
    name: 'nevados', cielo: ALTURA, suelo: BRUMA, dice: ['TICLIO', '132 km', '4818 m'], loma: [[-15, 14.4], [-2, 14.8], [10, 14.2], [18, 14.8]],
    fondo: () => [...nevado(-13, 10, 1.12), ...nevado(15, 10.4, 1.26), ...nevado(1, 11.4, 0.92), cerro('Morrena', lejos, [[-16, 11], [-4, 12.4], [8, 11.4], [18, 12.2]], 11, { opacity: 0.7 })],
    borde: (k) => [...(k > 1 ? [] : [...nevado(-15.6, 14.6, 0.74), ...nevado(20.4, 15, 0.46)]), piedras('Pedregal', PIEDRA, [-7.6, 15.2, 1 * k], [-5.6, 15.5, 0.6 * k], [4, 15.2, 0.8 * k], [9.6, 15.4, 1.1 * k]), capa('Ichu', BARRO, [...ichu(-21.8, 15.6, 1.9 * k, 5, 11), ...ichu(0.4, 15.2, 1.6 * k, 8, 11), ...ichu(22.6, 15.8, 1.8 * k, 9, 11)])],
    pie: () => [capa('Nieve', claro, [suave([[-26, 22.6], [-21, 20.8], [-14, 21.4], [-9, 22.8], [-14, 23.8], [-22, 23.8]]), suave([[-1, 23.8], [3, 22.2], [9, 22], [13, 23.2], [8, 24.4], [2, 24.6]])]), piedras('Piedras', tierra, [-6.4, 23.6, 1], [-4.4, 24.4, 0.6], [22, 23, 1.2], [-18, 24.8, 0.8]), piedras('Piedras claras', PIEDRA, [-8.4, 21.4, 0.7], [0, 21.4, 0.6], [12.6, 21.2, 0.7])],
  },
  nubes: {
    name: 'bosque de nubes', cielo: NIEBLA, suelo: MONTE, dice: ['OXAPAMPA', '498 km', '1814 m'], loma: [[-14, 14.4], [0, 15], [13, 14.2]],
    fondo: () => [
      arboleda('Cerro del fondo', BRUMA, [[-18, -1.8], [-9, 2], [2, -2.6], [12, 1.4], [20, -1]], 11, 1), capa('Nubes', claro, [nube(-11, 4.8, 26, 3, 21), nube(14, 3.4, 20, 2.6, 27)], { opacity: 0.94 }),
      arboleda('Monte', VERDE, [[-18, 6], [-7, 8.6], [4, 6.2], [15, 8.4]], 29, 1.4), capa('Neblina', claro, [nube(3, 11.2, 30, 2.2, 33)], { opacity: 0.85 }), arboleda('Copas', MONTE, [[-12, 12.6], [2, 13.2], [14, 12.4]], 35, 1.3, 13),
    ],
    borde: (k) => [...helecho(-18.6, 15.8, 0.92 * k), ...(k > 1 ? tunki(8.4, 10.8, 1, -1) : tunki(-10.4, 12.8, 0.76, 1)), ...helecho(21.6, 15.8, 0.56 * k), capa('Bromelias', ROJA, [...ichu(-13.6, 15.4, 1.7 * k, 5, 9), ...ichu(13.4, 15.4, 1.5 * k, 9, 9)])],
    pie: () => [capa('Copas de adelante', SELVA, [dosel(() => 21.8, 33, 1.4, 34)]), ...hojas([-19.6, 24.6, 4, 23], [-6, 25, 3.4, 25], [8, 25, 3.4, 26], [22, 24.6, 3.6, 27]), capa('Orquídeas', ROSA, [[-13.4, 23.2], [-12.2, 23.9], [1, 23.2], [2.2, 23.8]].flatMap(([x, y]) => [0, 72, 144, 216, 288].map((g) => { const a = (g * Math.PI) / 180, u = x + Math.cos(a) * 0.36, v = y + Math.sin(a) * 0.36; return `M${(u - 0.3).toFixed(2)} ${v.toFixed(2)}a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0Z`; })).join(''))],
  },
  selva: {
    name: 'selva alta', cielo, suelo: VERDE, dice: ['PRUSIA', '574 km', '800 m'], loma: [[-14, 14.4], [0, 15], [13, 14.2]],
    fondo: () => [
      arboleda('Cerro del fondo', BRUMA, [[-20, -1.4], [-12, -0.2], [-3, 7.4], [4, 7.8], [13, -1], [20, -2.6]], 11, 1, -1), arboleda('Ladera', MONTE, [[-18, 4], [-8, 8], [0, 11], [8, 8.4], [18, 4.4]], 19, 1.4, 4),
      agua('Río', [[-1.2, 8.6], [0.6, 8.6], [1.4, 10], [0.6, 11.6], [4.6, 14], [10, 18], [-9, 18], [-4, 14], [-1, 11.4], [-0.4, 10]]), brillos('Brillo del río', [-1.6, 13, 2.4], [0.8, 14.4, 3]),
    ],
    borde: (k) => [...cetico(-17.6, 15.8, 0.98 * k), ...heliconia(-7.6, 15, 0.84 * k), ...palmeras(22.4, 15.8, 0.72 * k)],
    pie: () => [agua('Río de adelante', [[-34, 20.8], [-18, 20.2], [-2, 21], [12, 20.3], [34, 20.9], [34, 34], [-34, 34]]), brillos('Corriente', [-22, 22, 4], [-3, 22.4, 5], [9, 21.8, 3.4]), piedras('Piedras del río', PIEDRA, [-14, 23.6, 1.8], [-10.8, 24.2, 1.1], [4.6, 24.2, 1.6], [22.4, 23.4, 1.6]), ...hojas([-21, 25.4, 3.4, 53], [10.8, 25.8, 3, 55])],
  },
  aguajal: {
    name: 'selva baja', cielo, suelo: MONTE, dice: ['NAUTA', '100 km', '110 m'], loma: [[-14, 14.6], [0, 15], [14, 14.6]],
    fondo: () => [arboleda('Monte lejano', BRUMA, [[-12, 1.2], [3, 2.2], [15, 1]], 11, 1.6, 1.6), arboleda('Orilla del río', MONTE, [[-14, 4.8], [2, 5.8], [15, 4.6]], 19, 1.6, 5), agua('Río', [[-34, 8], [-12, 7.8], [12, 8.2], [34, 7.8], [34, 20], [-34, 20]]), brillos('Brillo del río', [-14, 10, 6], [2, 11.6, 6], [14, 9.6, 5])],
    borde: (k) => [...aguaje(-18.4, 15.8, 0.94 * k), ...aguaje(-12.6, 15.8, 0.62 * k, 17), capa('Matorral', MONTE, follaje(-5.6, 15.2, 2.6, 1.1 * k, 23) + follaje(6, 15.2, 2.8, 1.1 * k, 25)), ...aguaje(21.6, 15.8, 0.66 * k, 19)],
    pie: () => [agua('Cocha', [[-34, 20.6], [-16, 20.1], [0, 20.8], [16, 20.2], [34, 20.7], [34, 34], [-34, 34]]), ...victorias([[-19, 22.8, 3.2], [-11.4, 23.9, 2.5], [-2, 22.4, 2.4], [6.6, 23.8, 3.2], [22.6, 22.8, 2.6]]), capa('Flor de la victoria', claro, [-174, -142, -110, -90, -70, -38, -6].map((g) => { const a = (g * Math.PI) / 180; return suave([[-6.6, 22.4], [-6.6 + Math.cos(a - 0.25) * 0.8, 22.4 + Math.sin(a - 0.25) * 0.8], [-6.6 + Math.cos(a) * 1.3, 22.4 + Math.sin(a) * 1.3], [-6.6 + Math.cos(a + 0.25) * 0.8, 22.4 + Math.sin(a + 0.25) * 0.8]], 3); }))],
  },
  totoral: {
    name: 'totoral', cielo: ALTURA, suelo: TOTORA, dice: ['PUNO', '1300 km', '3827 m'], loma: [[-14, 14.8], [0, 15.2], [14, 14.8]],
    fondo: () => [...nevado(10, 4.6, 0.7), ...nevado(-6, 4.8, 0.5), cerro('Cerros', lejos, [[-20, 3], [-12, 1.8], [-2, 4.4], [10, 3.4], [18, 4.2]], 4.4, { opacity: 0.8 }), agua('Lago', [[-34, 5.6], [-12, 5.4], [12, 5.7], [34, 5.5], [34, 20], [-34, 20]]), brillos('Brillo del lago', [-12, 7.4, 6], [4, 8.8, 5], [-2, 11.6, 4]), ...balsa(8, 12, 1.06)],
    borde: (k) => [...totora(-18.4, 15.8, 1.04 * k, 3, 6.4), ...totora(21.4, 15.8, 0.66 * k, 7, 5)],
    pie: () => [agua('Orilla del lago', [[-34, 20.7], [-16, 20.2], [0, 20.9], [16, 20.3], [34, 20.8], [34, 34], [-34, 34]]), brillos('Reflejos', [-17, 22, 4], [8, 22.2, 4]), ...totora(-22, 25.6, 0.72, 11, 4), ...balsa(-5.6, 23.7, 0.8), ...totora(5.6, 25.8, 0.5, 13, 4), ...totora(22.6, 25.6, 0.66, 15, 4)],
  },
} satisfies Record<string, Bioma>;
export type BiomaId = keyof typeof BIOMAS;

/* ---------- la pieza ---------- */

const { x: X, y: Y, ancho: ANCHO } = VIA_FINA;
/** El eje de la pista: derecho por el borde, y dobla en la esquina de abajo a la derecha. */
export const EJES: Record<Via, readonly Pt[]> = {
  'izq-der': [[-25, Y], [-10, Y], [10, Y], [25, Y]],
  'arr-aba': [[X, -25], [X, -10], [X, 10], [X, 25]],
  'izq-aba': curva([-25, Y], [[-14, Y], [-2, Y], [8.6, Y]], [[13.4, Y], [X, 19.8], [X, 25]]),
  'aba-der': curva([X, 25], [[X, 20], [20, Y], [25, Y]]),
  'izq-arr': curva([-25, Y], [[-14, Y], [-4, Y], [7, Y]], [[13, Y], [X, 13], [X, 7]], [[X, -4], [X, -14], [X, -25]]),
  'arr-der': curva([X, -25], [[X, -12], [X, -2], [X, 8]], [[X, 13.4], [19.8, Y], [25, Y]]),
};
/** Dónde cae la marca de la parada: sobre la pista, sin pisar el borde. */
const MARCA: Record<Via, Pt> = { 'izq-der': [0, Y], 'arr-aba': [X, 0], 'izq-aba': [0, Y], 'aba-der': [X + 1.6, Y + 2.5], 'izq-arr': [0, Y], 'arr-der': [X, 0] };
export const marca = (via: Via): Layer[] => {
  const [x, y] = MARCA[via];
  return [shape('circle', 5.6, { name: 'Parada', x, y, fill: claro }), shape('circle', 3.6, { name: 'Parada, centro', x, y, fill: ROJA })];
};
/** Cada capa con su nombre, también si un adorno repite el de otro. */
const nombres = (layers: Layer[]): Layer[] => {
  const veces = new Map<string, number>();
  return layers.map((l) => { const n = (veces.get(l.name) ?? 0) + 1; veces.set(l.name, n); return n > 1 ? { ...l, name: `${l.name} ${n}` } : l; });
};
/** Con cada recorrido, sobre el mismo paisaje. */
export const enRuta = (armar: (pista: Layer[], via: Via) => Made) => {
  const via = (v: Via) => () => { const m = armar([...carretera(EJES[v], ANCHO), filos(EJES[v], ANCHO)], v); return { ...m, layers: nombres(m.layers) }; };
  return { make: via(RECTA), vias: Object.fromEntries((Object.keys(VIAS) as Via[]).filter((v) => v !== RECTA).map((v) => [v, via(v)])) };
};
export const comun: Pick<Template, 'style' | 'occasion' | 'fits'> = { style: 'Colección', occasion: 'Viajes', fits: ['square'] };
const SUELO: readonly Pt[] = [[-15, 14.2], [0, 14.8], [14, 14.2]];
const suelo = (b: Bioma) => capa('Suelo', b.suelo, [loma(b.loma ?? SUELO)]);

/** El nombre del lugar y sus datos, en el cielo. Si la pista sube por la derecha, queda a su izquierda. */
export const letrero = ([lugar, km, altura]: Bioma['dice'], via: Via): Layer[] => {
  const sube = (VIAS[via].lados as readonly string[]).includes('arr'), maxW = sube ? 32 : 40, x = sube ? -4.4 : 0;
  return [
    text(lugar, { name: 'Lugar', font: 'Anton', size: 9.8, spacing: 0.3, color: tierra, x, y: -14.8, maxW }),
    dato(km, { name: 'Distancia', size: 3.7, color: tierra, align: 'right', x: x - 1.7, y: -7.4, maxW: 15 }), dato(altura, { name: 'Altura', size: 3.7, color: tierra, align: 'left', x: x + 1.7, y: -7.4, maxW: 15 }),
    shape('circle', 0.9, { name: 'Punto', x, y: -7.4, fill: ROJA }),
  ];
};

/** La foto lo llena todo; abajo, el bioma y la pista. Sin nombre: se entiende por la foto y por las paradas de al lado. */
export function rutaConFoto(id: BiomaId): Template {
  const b: Bioma = BIOMAS[id];
  return { ...comun, order: 7, id: `col-ruta-foto-${id}`, name: `Ruta con tu foto: ${b.name}`, ...enRuta((pista) => ({ bg: bg({ a: b.cielo }), layers: [slot(-32, -32, 32, 22), ...b.borde(1), suelo(b), ...b.pie(), ...pista] })) };
}
/** Una parada: el nombre del lugar, los kilómetros y la altura sobre su paisaje, con la marca en la pista. */
export function parada(id: BiomaId): Template {
  const b: Bioma = BIOMAS[id];
  return { ...comun, order: 8, id: `col-ruta-parada-${id}`, name: `Parada de ruta: ${b.name}`, ...enRuta((pista, via) => ({ bg: bg({ a: b.cielo }), layers: [...b.fondo(), ...b.borde(1.3), suelo(b), ...b.pie(), ...pista, ...marca(via), ...letrero(b.dice, via)] })) };
}
