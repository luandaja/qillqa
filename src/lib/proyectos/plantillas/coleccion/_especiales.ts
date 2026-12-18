// Los paisajes especiales de «Viaje a tu medida»: un volcán, un abra, las líneas de Nazca, cinco puentes… Son los dibujos de los imanes de
// ruta («La ruta que sigue»), corridos para que calcen con el camino de esta plantilla: se dibujan en un solo sitio y aquí se acomodan.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { shape } from '../../../botones/templates/kit';
import { cerca, cielo, claro, lejos, tierra } from '../_coleccion';
import type { Pt } from '../_trazos';
import { VIAS, type Via } from '../../vias';
import { apacheta } from './_abra';
import { AGUA, FIERRO, MONTE, OXIDO, SELVA, VERDE, algarrobo, arcoDeRoca, bote, caja, capa, cardones, corona, dosel, follaje, helecho, hitos, ichu, manada, mirador, parihuanas, risco, tolas, tubular } from './_biomas';
import { ALTURA, NIEBLA } from './_flora';
import type { Bioma, En } from './_orilla';
import type { Paisaje } from './_paisaje';
import { CRUCE } from './_pista';
import { paisaje as abra } from './col-ruta-abra';
import { paisaje as arco } from './col-ruta-arco';
import { paisaje as canon } from './col-ruta-canon';
import { paisaje as paracas } from './col-ruta-costa';
import { paisaje as curvas } from './col-ruta-curvas';
import { paisaje as fierro } from './col-ruta-fierro';
import { paisaje as puenteIchu } from './col-ruta-ichu';
import { paisaje as colgante } from './col-ruta-lago';
import { paisaje as nazca } from './col-ruta-nazca';
import { paisaje as nubes } from './col-ruta-nubes';
import { paisaje as oasis } from './col-ruta-oasis';
import { paisaje as piedra } from './col-ruta-piedra';
import { paisaje as altiplano } from './col-ruta-recta';
import { paisaje as seco } from './col-ruta-seco';

/** En los imanes de ruta la pista cruza más arriba: todo baja lo que baja ella. `HORIZONTE` es donde el suelo llega a los lados. */
const BAJA = CRUCE - 9, HORIZONTE = -1;
/** Corre y achica un dibujo; `alto` lo aplasta sin mover lo que está a la altura `y0`. */
const mover = (layers: Layer[], { dx = 0, dy = BAJA, k = 1, alto = k, y0 = HORIZONTE }: { dx?: number; dy?: number; k?: number; alto?: number; y0?: number } = {}): Layer[] =>
  layers.map((l) => (l.type === 'shape' ? { ...l, x: l.x * k + dx, y: y0 + (l.y - y0) * alto + dy, w: l.w * k, h: l.h * alto } satisfies ShapeLayer : l));
const solo = (layers: Layer[], ...names: string[]) => layers.filter((l) => names.includes(l.name));
const sin = (layers: Layer[], ...names: string[]) => layers.filter((l) => !names.includes(l.name));
const sube = (via: Via) => (VIAS[via].lados as readonly string[]).includes('arr');
const recta = (via: Via) => via === 'izq-der';
/** Si el camino sube por la derecha, lo principal se corre para que no lo tape. */
const lado = (via: Via) => (sube(via) ? -5 : 0);

/** El camino no pasa por abajo a la izquierda. */
const libre = (via: Via) => !(VIAS[via].lados as readonly string[]).includes('izq');
const matas = () => capa('Pasto del campo', cerca, [...ichu(-20.4, 17, 3.6, 41), ...ichu(-12.6, 19.6, 3, 43), ...ichu(-5, 16.6, 2.6, 45), ...ichu(3.4, 19, 3.2, 47)]);

/** Un lugar dibujado de frente: el camino le pasa por delante. `foto` es lo que queda de él al pie de una foto. */
const escena = (p: Paisaje, o: { name: string; cielo?: string; suelo?: string; alto?: number; mas?: () => Layer[]; /** Lo que hay adelante si el camino no pasa por abajo: ahí queda suelo libre. */ campo?: () => Layer[]; /** Lo que taparía un camino que sube. */ estorba?: string[]; foto: () => Layer[]; pie?: () => Layer[] }): Bioma => ({
  name: o.name, cielo: o.cielo ?? cielo, suelo: o.suelo ?? lejos,
  fondo: ({ via }) => [...sin(mover(p.fondo(), { alto: o.alto, dx: lado(via) }), ...(sube(via) ? o.estorba ?? [] : [])), ...mover(o.mas?.() ?? [], { dy: 0, dx: lado(via) }), ...(sube(via) ? [capa('Suelo del costado', o.suelo ?? lejos, [caja(19.4, HORIZONTE + BAJA, 13, 14)])] : [])],
  borde: (_, { foto }) => (foto ? o.foto() : []),
  pie: ({ via }) => [...(libre(via) ? (o.campo ?? (() => [matas()]))() : []), ...(o.pie?.() ?? mover(p.frente?.() ?? []))],
});

/**
 * Un puente: de lado a lado, el camino es su tablero. En los demás recorridos cruza al fondo, con su propio tablero, y el camino pasa
 * delante. Con foto, se aplasta para que no tape a nadie.
 */
const puente = (p: Paisaje, o: { name: string; cielo?: string; suelo: string; color: string; partes: string[]; pilares: string; campo: () => Layer[]; pie: () => Layer[] }): Bioma => {
  const tablero = ({ a }: En) => [capa('Baranda', o.color, [caja(-32, CRUCE - a - 0.6, 64, 0.6), caja(-32, CRUCE + a, 64, 0.9)])];
  const partes = () => solo(p.fondo(), ...o.partes), pilares = () => solo(p.fondo(), o.pilares);
  // su tablero de siempre va de y = 4 a y = 14
  const chico = (x: number, y: number, k: number): Layer[] => [...mover(pilares(), { dx: x, dy: y - 13 * k, k, y0: 0 }), ...mover(partes(), { dx: x, dy: y - 4 * k, k, y0: 0 }), shape('rect', 64, { name: 'Tablero del puente', h: 2.4 * k, y: y + 1.2 * k, fill: tierra }), shape('rect', 64, { name: 'Baranda del puente', h: 0.7 * k, y, fill: o.color })];
  return {
    name: o.name, cielo: o.cielo ?? cielo, suelo: o.suelo, fijo: true,
    fondo: (en) => [...mover(sin(p.fondo(), ...o.partes, o.pilares)), ...(recta(en.via) ? mover(partes(), { dy: CRUCE - en.a - 4, y0: 0 }) : chico(sube(en.via) ? -6 : -3, 10.4, 0.66))],
    borde: (_, en) => (!en.foto ? [] : recta(en.via) ? mover(partes(), { dy: CRUCE - en.a - 4, y0: 4, alto: 0.5 })
      : [capa('Tablero del puente', tierra, [caja(-27, 13.6, 26, 1)]), ...mover(partes(), { dx: -14, dy: 13.8 - 4 * 0.5, k: 0.5, y0: 0 }), capa('Baranda del puente', o.color, [caja(-27, 13.4, 26, 0.5)])]),
    pie: (en) => [...(recta(en.via) ? mover(pilares(), { dy: CRUCE - 8.6, y0: 0 }) : []), ...(libre(en.via) ? o.campo() : []), ...o.pie()],
    encima: (en) => (recta(en.via) ? tablero(en) : []),
  };
};

const pasto = (...m: readonly (readonly [x: number, y: number, h: number, semilla: number])[]) => capa('Pasto de adelante', cerca, m.flatMap(([x, y, h, s]) => ichu(x, y, h, s)));
const agua = (pts: readonly Pt[]) => capa('Agua de adelante', AGUA, [pts]);

/** La boca del túnel y el peñón que el camino atraviesa: solo si va de lado a lado. */
const tunel = ({ a, via }: En): Layer[] => {
  if (!recta(via)) return [];
  const y = CRUCE, boca = (x: number, s: 1 | -1, g: number): Pt[] => Array.from({ length: 21 }, (_, i): Pt => { const t = Math.PI * (i / 20); return [x + s * (Math.sin(t) * (1.5 + g)), y + a + 0.5 - (1 - Math.cos(t)) * (a + 0.9 + g / 2)]; });
  return [
    capa('Peñón', cerca, [[[4.6, 26], [5.6, y + a + 1.4], [6.6, y + a], [6.6, y - a], [6, y - a - 1], [7.4, y - a - 2.8], [9, y - a - 3.2], [10.4, y - a - 5.4], [12.6, y - a - 6], [14.4, y - a - 4.6], [16.6, y - a - 5], [18.4, y - a - 2.8], [20.6, y - a - 2.2], [21.6, y - a - 0.8], [21.2, y - a], [21.2, y + a], [22.4, y + a + 1.6], [23, 26]]]),
    capa('Luz del peñón', lejos, [[[7.4, y - a - 2.8], [9, y - a - 3.2], [10.4, y - a - 5.4], [12.6, y - a - 6], [11.6, y - a - 3], [12.2, y - a], [10.8, y + 1], [10.6, y - a - 1], [9, y - a - 1.8]], [[14.4, y - a - 4.6], [16.6, y - a - 5], [16.2, y - a - 2], [17.2, y], [16, y + a], [15.6, y - 0.6], [14.6, y - a - 1.4]], [[11.6, y + a - 0.6], [13, y + a + 1.4], [12.4, 26], [10.6, 26]]], { opacity: 0.75 }),
    capa('Borde del túnel', claro, [boca(6.5, 1, 0.6), boca(21.3, -1, 0.6)]), capa('Túnel', tierra, [boca(6.4, 1, 0), boca(21.4, -1, 0)]),
  ];
};

export const ESPECIALES = {
  altiplano: escena(altiplano, { name: 'altiplano con vicuñas', cielo: ALTURA, foto: () => [pasto([-22, 15.4, 4.4, 5], [21.6, 15.4, 3.8, 17]), ...manada(-17, 15.2, 0.62)] }),
  abra: escena(abra, { name: 'abra', cielo: ALTURA, alto: 0.78, mas: () => [...apacheta(0, 13.6, 0.72)], foto: () => [...apacheta(-17.6, 15.2, 0.7), pasto([-11.4, 15.4, 3, 9], [21.4, 15.4, 3.4, 17])], pie: () => [pasto([-20.8, 25.5, 4, 5], [-9.4, 25.3, 3, 9], [8.8, 25.3, 3.4, 13], [20.8, 25.5, 4, 17])] }),
  volcan: escena(curvas, { name: 'volcán', alto: 0.72, campo: () => [...tolas(-14, 18.4, 0.9), matas()], foto: () => [...cardones(-17.8, 15.6, 0.86), ...tolas(21, 15.6, 0.8)] }),
  canon: { ...escena(canon, { name: 'cañón y túnel', alto: 0.66, mas: () => mover(solo(canon.esquina!(), 'Estratos', 'Luz en la roca', 'Derrumbe'), { alto: 0.66 }), foto: () => risco(-17.6, 15.4, 0.62), pie: () => mover(solo(canon.esquina!(), 'Piedras')) }), encima: tunel },
  oasis: escena(oasis, { name: 'oasis y dunas', campo: () => [], mas: () => tubular(-17.4, 14.2, 0.74), foto: () => [...tubular(-16.6, 15, 1), ...solo(mover(oasis.fondo(), { k: 0.5, dx: 19, dy: 14.6, y0: 0 }), 'Palmeras, troncos', 'Palmeras')], pie: () => mover(oasis.esquina!()) }),
  nazca: escena(nazca, { name: 'líneas de Nazca', estorba: ['Mirador', 'Techo del mirador'], campo: () => mover(solo(nazca.frente!(), 'Líneas de adelante'), { dy: 2.4 }), foto: () => [...mirador(-18, 15.4, 0.8), ...hitos([-7, 21.4], 15, claro, tierra)] }),
  paracas: escena(paracas, { name: 'Paracas', campo: () => parihuanas(-12, 20, 0.6), mas: () => parihuanas(13.6, 14.4, 0.6), foto: () => [...arcoDeRoca(-17.4, 15.4, 0.8), ...parihuanas(18.4, 15.4, 0.5)], pie: () => [...mover(solo(paracas.frente!(), 'Arena roja'))] }),
  algarrobos: escena(seco, { name: 'algarrobos', alto: 0.82, foto: () => [...algarrobo(-17, 15.6, 0.64, 1), pasto([21.4, 15.4, 3.4, 15])] }),
  catarata: escena(nubes, { name: 'catarata en el bosque', cielo: NIEBLA, suelo: MONTE, alto: 0.88, campo: () => [...helecho(-12.4, 20, 0.5), capa('Helechos del campo', VERDE, corona(-2, 18.4, 3, 33, 0.9))], foto: () => [...helecho(-18, 15.8, 0.7), ...helecho(21.8, 15.8, 0.46)], pie: () => [capa('Helechos de adelante', VERDE, [...corona(-20.8, 24.8, 3.2, 23, 1), ...corona(10.4, 25, 2.8, 25, 0.9)]), capa('Matorral', SELVA, [dosel(() => 24.4, 37, 1.4, 34)])] }),
  colgante: puente(colgante, { name: 'puente colgante', suelo: AGUA, color: OXIDO, partes: ['Cables', 'Torres'], pilares: 'Pilares', campo: () => bote(-8, 18.4, 0.8), pie: () => [capa('Orilla de adelante', SELVA, [dosel(() => 24.6, 31, 1.5, 34)])] }),
  arco: puente(arco, { name: 'puente de arco', cielo: ALTURA, suelo: AGUA, color: OXIDO, partes: ['Péndolas', 'Arco'], pilares: 'Estribos', campo: () => [capa('Corriente del río', claro, [caja(-18, 16, 9, 0.35), caja(-6, 18.4, 11, 0.35), caja(-14, 20.6, 7, 0.35)], { opacity: 0.8 })], pie: () => [capa('Matas de la orilla', MONTE, follaje(-19, 24.8, 4, 1.3, 17) + follaje(20, 24.8, 4, 1.3, 19)), capa('Luz en las matas', VERDE, follaje(-19, 24.8, 4, 1.3, 27, true) + follaje(20, 24.8, 4, 1.3, 29, true))] }),
  fierro: puente(fierro, { name: 'puente de fierro', suelo: lejos, color: FIERRO, partes: ['Cercha del otro lado', 'Cercha'], pilares: 'Pilares', campo: () => [capa('Matas del valle', VERDE, [...ichu(-18, 17.4, 3.6, 41), ...ichu(-8, 19, 3, 43), ...ichu(2, 17, 2.8, 45)])], pie: () => [agua([[-13, 21.6], [-5, 22.2], [8, 21.8], [17, 21.4], [20, 34], [-16, 34]]), capa('Caña brava', VERDE, [...ichu(-21, 25.5, 4, 5, 17), ...ichu(21.6, 25.5, 3.8, 9, 17)])] }),
  piedra: escena(piedra, { name: 'puente de piedra', cielo: ALTURA, foto: () => mover(solo(piedra.fondo(), 'Puente de piedra', 'Ojos del puente', 'Agua bajo los ojos', 'Dovelas', 'Juntas', 'Tajamares', 'Sombra de los tajamares'), { k: 0.48, dx: -13.4, dy: 12.6, y0: 0 }) }),
  soga: escena(puenteIchu, { name: 'puente de ichu', cielo: ALTURA, foto: () => mover(solo(puenteIchu.fondo(), 'Malla de soga', 'Sogas', 'Trenzado', 'Estribos', 'Piedras de los estribos'), { k: 0.5, dx: -13, dy: 13.2, y0: 0 }) }),
} satisfies Record<string, Bioma>;
