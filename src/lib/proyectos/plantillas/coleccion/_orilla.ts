// Biomas para una ruta cualquiera: la orilla de la carretera sin nada que sea de un solo lugar. Sirven cuando un sitio no tiene dibujo
// propio. Cada uno sale de dos formas: con la foto de la persona llenando el cielo, o solo el paisaje con los kilómetros.
// El terreno llega a los lados a y = 4, debajo de la pista: cualquiera calza con cualquiera, y con los demás imanes de ruta.
import type { Layer } from '../../../botones/model';
import { bg, shape, text, type Made, type Template } from '../../../botones/templates/kit';
import { slot } from '../../../botones/templates/fotos/_comun';
import { RECTA, VIAS, type Via } from '../../vias';
import { carretera, cerca, cielo, claro, filos, lejos, tierra } from '../_coleccion';
import { apacheta } from './_abra';
import { AGUA, BRUMA, LUZ, MONTE, SELVA, VERDE, capa, cardon, corona, dosel, follaje, helecho, hitos, ichu, nevado, nube, palmeras, parihuanas, perfil, suave, vicuna, type Pt } from './_biomas';
import { TRAZOS } from './_paisaje';

interface Bioma {
  name: string; km: string;
  /** Lo que asoma detrás de la pista, por delante de la foto. */
  borde: () => Layer[];
  /** Entre la pista y el borde de abajo. Si la pista baja, tapa de x = 7 a x = 17: lo que importa va a la izquierda. */
  pie: () => Layer[];
  suelo: string;
  /** Donde la pista no cruza por la izquierda queda campo libre: esto lo puebla. */
  campo: () => Layer[];
  /** El fondo, cuando no hay foto. */
  fondo: () => Layer[];
}
/** Un perfil que en los lados queda debajo de la pista. */
const loma = (...p: readonly Pt[]): Pt[] => {
  const y = perfil([[-25, 4], ...p, [25, 4]]);
  return [...Array.from({ length: 129 }, (_, i): Pt => [-32 + i / 2, y(-32 + i / 2)]), [32, 15], [-32, 15]];
};
const arboleda = (p: readonly Pt[], s: number, alto: number) => dosel(perfil([[-25, 4], ...p, [25, 4]]), s, alto, 15);
const cerros = (color: string, opacity = 1) => capa('Cerros', color, [loma([-21, -1.4], [-14, -5.6], [-8, -3.4], [-2, -4.6], [5, -1.4], [12, -6.8], [18, -3.6], [22, 0])], { opacity });
/** Matas de hojas claras, cada una en su capa: juntas serían un trazo muy largo. */
const hojas = (...m: readonly (readonly [x: number, y: number, largo: number, semilla: number])[]) => m.map(([x, y, l, s]) => capa('Helecho de adelante', LUZ, corona(x, y, l, s, l * 0.29)));
const ola = (y: number, a: number, b: number) => `M${a} ${y}Q${(a * 3 + b) / 4} ${y - 0.9} ${(a + b) / 2} ${y - 0.15}T${b} ${y}Q${(a + b * 3) / 4} ${y + 0.7} ${(a + b) / 2} ${y + 0.1}T${a} ${y}Z`;

export const BIOMAS = {
  costa: {
    name: 'costa', km: '130 km', suelo: lejos,
    borde: () => [
      capa('Duna', lejos, [loma([-18, 1.6], [-10, -0.6], [-1, 2.6], [8, 1.8], [16, -1.6], [21, 1.6])]),
      capa('Sombra de la duna', cerca, [suave([[-10, -0.5], [-6.4, 1], [-1, 2.8], [3, 4.6], [-4, 4.6], [-8.4, 2.6]]), suave([[16, -1.5], [19, 0.4], [22, 2.4], [24, 4.4], [17.4, 4.6], [17, 1.6]])], { opacity: 0.42 }),
      ...hitos([-21.6, -13.4, 2.6, 21], 4.4, claro, tierra),
    ],
    pie: () => [
      capa('Espuma', claro, [suave([[-34, 17], [-22, 16.2], [-12, 17.2], [-2, 16.4], [8, 17.4], [18, 16.5], [34, 17.2], [34, 34], [-34, 34]])]),
      capa('Mar', AGUA, [suave([[-34, 18], [-22, 17.2], [-12, 18.3], [-2, 17.4], [8, 18.5], [18, 17.5], [34, 18.2], [34, 34], [-34, 34]])]),
      capa('Olas', claro, [[19.8, -23, -18], [21.6, -5, 0.6], [23.2, -20, -14], [20.2, 17.6, 22.4], [23, 1, 5.6]].map(([y, a, b]) => ola(y, a, b)).join('')),
      ...parihuanas(-12.6, 22.4, 0.72),
    ],
    campo: () => [capa('Ondas de la arena', cerca, 'M-24 8.4C-18 7 -12 9.4 -5 8V8.5C-12 9.9 -18 7.6 -24 9ZM-20 12C-14 10.8 -8 13 0 11.8V12.3C-8 13.5 -14 11.4 -20 12.6Z', { opacity: 0.45 })],
    fondo: () => [cerros(cerca, 0.55)],
  },
  valle: {
    name: 'valle seco', km: '105 km', suelo: lejos,
    borde: () => {
      const a = cardon(-19, 4.6, 11.4), b = cardon(20.8, 4.6, 6.6, -1);
      return [
        capa('Loma', cerca, [loma([-19, 1.6], [-10, 2.6], [0, 1], [9, 2.8], [18, 1.2])]), capa('Campo', lejos, [loma([-18, 3], [-8, 3.6], [2, 2.6], [12, 3.8], [19, 2.8])]),
        capa('Cardones', MONTE, [...a.planta, ...b.planta]), capa('Costillas de los cardones', VERDE, [...a.costillas, ...b.costillas]),
        capa('Tolas', MONTE, follaje(-9.6, 3.4, 2.4, 1.6, 7) + follaje(-5.6, 3.8, 1.6, 1.1, 11) + follaje(3.4, 3, 1.7, 1.2, 13)), capa('Luz en las tolas', VERDE, follaje(-9.6, 3.4, 2.4, 1.6, 27, true) + follaje(3.4, 3, 1.7, 1.2, 29, true)),
      ];
    },
    pie: () => [
      capa('Surcos', cerca, 'M-32 17.6C-20 16 -8 18.4 4 17.2S24 16.4 32 17.4V18C24 17 16 17 4 17.8S-20 16.8 -32 18.2ZM-32 20.8C-18 19.4 -6 21.6 6 20.4S24 19.8 32 20.6V21.2C24 20.4 18 20.4 6 21S-18 20.2 -32 21.4Z', { opacity: 0.5 }),
      capa('Tolas de adelante', MONTE, follaje(-13.4, 22.6, 3.6, 2.5, 17) + follaje(-19, 23.4, 2.4, 1.7, 19) + follaje(21.4, 23, 2.6, 1.9, 21)), capa('Luz de adelante', VERDE, follaje(-13.4, 22.6, 3.6, 2.5, 31, true) + follaje(21.4, 23, 2.6, 1.9, 33, true)),
      capa('Pasto', cerca, [...ichu(-5.6, 24.6, 4.4, 35, 17), ...ichu(-1, 25, 3, 37), ...ichu(4.4, 25, 3.6, 39)]),
    ],
    campo: () => { const c = cardon(-5.4, 14.6, 6.4); return [capa('Cardón del campo', MONTE, c.planta), capa('Costillas del campo', VERDE, c.costillas), capa('Tolas del campo', MONTE, follaje(-14.6, 11.4, 2.6, 1.8, 47)), capa('Pasto del campo', cerca, [...ichu(-20.4, 13.6, 3, 49), ...ichu(0.6, 12.6, 2.6, 51)])]; },
    fondo: () => [cerros(lejos, 0.75)],
  },
  puna: {
    name: 'puna', km: '389 km', suelo: lejos,
    borde: () => {
      const v = [vicuna(-17.6, 3.2, 0.5, 1), vicuna(-9.2, 3, 0.38, -1)];
      return [
        capa('Pampa', lejos, [loma([-18, 2.4], [-6, 1.8], [6, 2.8], [17, 1.8])]),
        capa('Ichu', cerca, [...ichu(-22.8, 4.4, 4.2, 5), ...ichu(-4.6, 4, 3.2, 8), ...ichu(-1.6, 4.2, 4.4, 9, 17), ...ichu(3.4, 4.2, 2.8, 14), ...ichu(19.4, 4, 3.6, 17), ...ichu(22.8, 4.4, 4.8, 19, 17)]),
        capa('Vicuñas, patas de atrás', tierra, v.flatMap((x) => x.atras)), capa('Vicuñas', cerca, v.flatMap((x) => x.cuerpo)), capa('Vicuñas, pecho', claro, v.flatMap((x) => x.blanco)),
      ];
    },
    pie: () => [
      capa('Laguna', AGUA, [suave([[-34, 18], [-22, 17], [-12, 17.6], [-5, 18.8], [2, 19], [-1, 20.4], [-10, 21.2], [-21, 20.8], [-34, 21.4]])]), capa('Brillo de la laguna', claro, 'M-21 18.5h8v0.4h-8ZM-9 19.6h5v0.35h-5ZM-18 20h4v0.35h-4Z'),
      capa('Ichu de adelante', cerca, [...ichu(-19.4, 25.4, 5.4, 21, 19), ...ichu(-13.6, 25.4, 3.8, 22), ...ichu(-2, 25.2, 4.2, 27, 17), ...ichu(3.4, 25.4, 5.2, 25, 19), ...ichu(21, 25.2, 6, 31, 19)]),
      capa('Espigas', claro, [...ichu(-18.6, 25.4, 5, 41, 5), ...ichu(4, 25.4, 4.8, 43, 5), ...ichu(20.6, 25.2, 5.4, 47, 5)]),
    ],
    campo: () => [capa('Ichu del campo', cerca, [...ichu(-20, 12.4, 4, 51, 17), ...ichu(-12.6, 14.4, 3.2, 53), ...ichu(-5.4, 11.4, 4.2, 55, 17), ...ichu(0.8, 15, 3.2, 57)]), capa('Espigas del campo', claro, [...ichu(-19.4, 12.4, 3.6, 59, 5), ...ichu(-5, 11.4, 3.8, 61, 5)])],
    fondo: () => [cerros(cerca, 0.5)],
  },
  nevado: {
    name: 'nevados', km: '4700 m', suelo: lejos,
    borde: () => [
      ...nevado(-13.4, 3.6, 1.14), ...nevado(16.4, 3.8, 0.86),
      capa('Falda', lejos, [loma([-19, 3], [-9, 2.6], [1, 1.8], [10, 2.8], [19, 2.8])]),
      capa('Ichu', cerca, [...ichu(-22.6, 4.4, 2.8, 5), ...ichu(-1.4, 3.6, 2.8, 8), ...ichu(2.6, 3.8, 2.2, 9), ...ichu(22.6, 4.4, 3, 17)]),
    ],
    pie: () => [
      capa('Talud', cerca, [suave([[-34, 20], [-22, 18.4], [-10, 20.6], [0, 19.4], [10, 21.2], [22, 19], [34, 20.4], [34, 34], [-34, 34]])], { opacity: 0.45 }),
      ...apacheta(-12, 24.6, 0.86), capa('Ichu de adelante', cerca, [...ichu(-21, 25.2, 4.6, 21, 17), ...ichu(-3.6, 25, 3.8, 27), ...ichu(1.8, 25.4, 4.8, 25, 17), ...ichu(21.4, 25.2, 5, 31, 17)]),
    ],
    campo: () => [...apacheta(-3.4, 13.4, 0.5), capa('Ichu del campo', cerca, [...ichu(-20, 12, 3.4, 51, 17), ...ichu(-12.4, 10, 2.8, 53), ...ichu(-8.6, 15, 3.4, 55)])],
    fondo: () => [cerros(cerca, 0.5)],
  },
  nubes: {
    name: 'bosque de nubes', km: '202 km', suelo: MONTE,
    borde: () => [
      capa('Cerro', VERDE, [arboleda([[-20, 0], [-13, -3.2], [-5, 0.6], [3, 1.6], [11, -2.4], [17, -3.6], [22, 0.6]], 17, 1.2)]),
      capa('Neblina', claro, [nube(-12, 2.2, 22, 2.8, 21), nube(15, 1.6, 17, 2.4, 27)], { opacity: 0.9 }),
      capa('Monte', MONTE, [arboleda([[-14, 2.4], [0, 3.4], [12, 2.8]], 29, 1.5)]),
      ...helecho(-19.6, 5, 0.94), ...helecho(21.4, 5, 0.7),
    ],
    pie: () => [
      capa('Copas', SELVA, [dosel(() => 18.4, 33, 1.7, 34)]), capa('Copas al sol', MONTE, follaje(-9, 22.4, 4.4, 2, 43) + follaje(3, 24, 3.6, 1.7, 45)),
      ...hojas([-18.6, 23.6, 4.8, 23], [-2.6, 24.4, 3.8, 25], [20.8, 23.8, 4.2, 27]),
    ],
    campo: () => [capa('Copas del campo', SELVA, follaje(-18, 10.6, 4.6, 2.2, 47) + follaje(-4, 13.4, 4, 2, 49)), ...hojas([-11.4, 12.4, 4, 51])],
    fondo: () => [capa('Cerro del fondo', BRUMA, [arboleda([[-20, -5], [-14, -8], [-7, -4], [0, -3.4], [8, -7], [16, -11.4], [21, -6]], 11, 0.8)])],
  },
  selva: {
    name: 'selva y río', km: '463 km', suelo: MONTE,
    borde: () => [
      capa('Orilla lejana', VERDE, [arboleda([[-18, 0.6], [-8, 1.4], [2, 0.4], [12, 1.4], [20, 0.4]], 13, 1.6)]), capa('Monte', MONTE, [arboleda([[-14, 2.6], [0, 3.2], [13, 2.6]], 19, 1.5)]),
      ...palmeras(-16, 5, 1.08), ...palmeras(22.6, 5, 0.78),
    ],
    pie: () => [
      capa('Río', AGUA, [suave([[-34, 17.4], [-20, 16.8], [-6, 17.6], [8, 16.9], [22, 17.5], [34, 17], [34, 23], [20, 23.4], [6, 22.8], [-8, 23.4], [-22, 22.8], [-34, 23.2]])]), capa('Corriente', claro, 'M-23 18.6h5v0.35h-5ZM0 18.8h4.6v0.35H0ZM18 20.6h5v0.35h-5ZM-2 21.6h4v0.35h-4Z'),
      capa('Piedras del río', claro, [suave([[-14.6, 20.6], [-13.6, 19.2], [-11.6, 19], [-10.2, 20.2], [-10.8, 20.9], [-13.6, 21]]), suave([[-9.4, 21.2], [-8.6, 20.3], [-7, 20.4], [-6.4, 21.2], [-7.6, 21.6]]), suave([[20.4, 19.6], [21.4, 18.6], [23, 18.8], [23.6, 19.8], [22, 20.1]])]),
      capa('Matorral', SELVA, [dosel(() => 23.4, 37, 1.4, 34)]), ...hojas([-19.6, 24, 4.4, 53], [1.4, 24.8, 3.6, 55]),
    ],
    campo: () => [capa('Copas del campo', VERDE, follaje(-17.4, 10.4, 4.2, 2, 57) + follaje(-5, 12.6, 4.6, 2.2, 59), { opacity: 0.75 }), ...helecho(-11, 15.6, 0.6)],
    fondo: () => [capa('Monte lejano', BRUMA, [arboleda([[-20, -2.6], [-10, -3.8], [0, -2.8], [10, -4.2], [20, -2.6]], 11, 1.1)])],
  },
} satisfies Record<string, Bioma>;
export type BiomaId = keyof typeof BIOMAS;

const campo = (color: string) => shape('rect', 64, { name: 'Suelo', h: 24, y: 21, fill: color });
/** Cada capa con su nombre, también si un adorno repite el de otro. */
const nombres = (layers: Layer[]): Layer[] => {
  const veces = new Map<string, number>();
  return layers.map((l) => { const n = (veces.get(l.name) ?? 0) + 1; veces.set(l.name, n); return n > 1 ? { ...l, name: `${l.name} ${n}` } : l; });
};
/** Con cada recorrido, sobre el mismo paisaje. */
export const enRuta = (armar: (pista: Layer[], via: Via) => Made) => {
  const via = (v: Via) => () => { const m = armar([...carretera(TRAZOS[v]), filos(TRAZOS[v])], v); return { ...m, layers: nombres(m.layers) }; };
  return { make: via(RECTA), vias: Object.fromEntries((Object.keys(VIAS) as Via[]).filter((v) => v !== RECTA).map((v) => [v, via(v)])) };
};
export const comun: Pick<Template, 'style' | 'occasion' | 'fits'> = { style: 'Colección', occasion: 'Viajes', fits: ['square'] };
const terreno = (b: Bioma, via: Via) => [...b.borde(), campo(b.suelo), ...(VIAS[via].lados[0] === 'izq' ? [] : b.campo()), ...b.pie()];

/** La foto llena el cielo y el bioma le hace de orilla. Sin nombre: se entiende por la foto y por las piezas de al lado. */
export function rutaConFoto(id: BiomaId): Template {
  const b: Bioma = BIOMAS[id];
  return { ...comun, order: 7, id: `col-ruta-foto-${id}`, name: `Ruta con tu foto: ${b.name}`, ...enRuta((pista, via) => ({ bg: bg({ a: cielo }), layers: [slot(-32, -32, 32, 10), ...terreno(b, via), ...pista] })) };
}
/** Solo el paisaje, con los kilómetros en el cielo. */
export function rutaSinNombre(id: BiomaId): Template {
  const b: Bioma = BIOMAS[id];
  return {
    ...comun, order: 8, id: `col-ruta-bioma-${id}`, name: `Ruta sin nombre: ${b.name}`,
    ...enRuta((pista, via) => ({ bg: bg({ a: cielo }), layers: [...b.fondo(), ...terreno(b, via), ...pista, text(b.km, { name: 'Distancia', font: 'Anton', size: 8.4, color: tierra, x: -8, y: -15.4, maxW: 28 })] })),
  };
}
