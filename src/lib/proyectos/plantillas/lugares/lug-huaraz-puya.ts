// Huaraz, flora: la puya de Raimondi (Puya raimondii). Se levanta como el tocado de la Estela Raimondi, que lleva el nombre del mismo
// naturalista: pisos iguales, uno sobre otro, en cintas que suben en V y terminan enroscadas, con los tres pétalos blancos de cada flor al
// medio. Las hojas de la roseta se tallan como colmillos, en tres coronas. Una sola espiga, recta y sin ramas; abajo, la falda parda de hojas viejas. Detrás, otras del mismo rodal.
import { bg } from '../../../botones/templates/kit';
import { aligera, capa, disco, losa, MINERAL as Q, PIEDRA as P, poly, pon, campo, talla, trazo, union, trozo, type Nodo } from './_chavin';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

/** Hoja: espada tiesa, de base ancha, con la punta hacia `g` (0 = arriba). */
const espada = (g: number, l: number, w: number): Nodo[] => pon([[-w * 0.6, 0, 1], [-w, -l * 0.4], [0, -l, 1], [w, -l * 0.4], [w * 0.6, 0, 1]], 0, 0, g);
const rad = (k: number, a: number, b: number) => Array.from({ length: k }, (_, i) => a + ((b - a) * i) / (k - 1));
const CY = 11.4, corona = (gs: number[], l: number, w: number) => gs.map((g) => poly(losa(pon(espada(g, l, w), 0, CY), 3)));
const venas = (gs: number[], a: number, b: number) => gs.map((g) => trozo(pon([[0, -a, 1], [0, -b, 1]], 0, CY, g)));
const ATRAS = rad(17, -100, 100), MEDIO = rad(12, -94, 94), FRENTE = rad(9, -92, 92);
// falda: las hojas viejas no se caen, cuelgan pegadas al pie
const FALDA = Array.from({ length: 15 }, (_, i) => i - 7).map((i): Nodo[] => { const x = i * 1.15, X = i * 1.5, f = 15.9 - Math.abs(i) * 0.22; return [[x - 0.8, 11, 1], [x - 0.75 + (X - x) * 0.4, 13.6], [X, f, 1], [x + 0.75 + (X - x) * 0.4, 13.6], [x + 0.8, 11, 1]]; }), falda = (r: number) => FALDA.filter((_, i) => i % 2 === r).map((f) => poly(losa(f)));

// pisos de la espiga, de abajo hacia arriba: cada vez más angostos y más juntos
const PISOS = Array.from({ length: 7 }, (_, i) => ({ y: 1.6 - i * 3.5 + i * i * 0.09, s: 1.12 - i * 0.07 }));
const cinta = ({ y, s }: { y: number; s: number }, m: number): Nodo[] => [[m * 0.5 * s, y + 1.9 * s], [m * 1.9 * s, y + 1.1 * s], [m * 3.2 * s, y - 0.5 * s], [m * 4.1 * s, y - 1.9 * s]];
const ROSCA = PISOS.flatMap(({ y, s }) => [-1, 1].map((m) => ({ x: m * 4.35 * s, y: y - 2.1 * s, s, m })));
const espiral = ({ x, y, s, m }: (typeof ROSCA)[number]) => trozo(([[0.75, 0.75], [1, -0.35], [0.1, -0.95], [-0.75, -0.35], [-0.45, 0.4], [0.15, 0.25]] as Nodo[]).map(([u, v]): Nodo => [x - m * u * s * 0.92, y + v * s * 0.92]), 4);
const petalos = PISOS.map(({ y, s }) => [-64, 0, 64].map((g) => poly(losa(pon([[0, 0.4, 1], [-0.95, -0.9], [0, -2.5, 1], [0.95, -0.9]], 0, y + 0.5 * s, g, s * 1.22), 3))));
const TALLO = poly(losa([[-2.6, 4, 1], [-2.6, -8], [-1.5, -18], [0, -22.8], [1.5, -18], [2.6, -8], [2.6, 4, 1]]));
// las del fondo: la misma planta, en un solo tono
const LEJOS = [[-13.4, 1.6, 0.42], [13.4, 1.6, 0.42]], LADERA: Nodo[] = [[-29, 4.6], [-22, 3.8], [-13, 3], [0, 4.4], [13, 3], [22, 3.8], [29, 4.6]];
const fondo = LEJOS.flatMap(([x, y, k]) => [poly(losa(pon([[-3, 4, 1], [-3.4, -4], [-2.8, -13], [-1.7, -18.4], [0, -20.4], [1.7, -18.4], [2.8, -13], [3.4, -4], [3, 4, 1]], x, y, 0, k))), ...rad(13, -110, 110).map((g) => poly(losa(pon(espada(g, 12.6, 1.6), x, y + 4, 0, k), 3)))]);
const fondoVetas = LEJOS.flatMap(([x, y, k]) => [0, 1, 2, 3, 4].map((i) => trozo(pon([[-2.9 + i * 0.28, -5 - i * 2.9], [0, -2.9 - i * 2.9], [2.9 - i * 0.28, -5 - i * 2.9]], x, y, 0, k), 4)));

export default enRedondo({ order: 17, id: 'lug-huaraz-puya', name: 'Huaraz, la puya de Raimondi', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => { const cintas = PISOS.flatMap((p) => [trozo(cinta(p, 1)), trozo(cinta(p, -1))]), hojas = (k: string, gs: number[], l: number, w: number, color: string) => [trazo(`${k}, filo`, P.caliza, 0.9, ...corona(gs, l, w)), capa(k, color, ...corona(gs, l, w))];
    return { bg: bg({ a: Q.crisocola }), layers: [...aligera([...campo('azul'),
      // la ladera, en cintas, con las puyas del fondo paradas en ella
      capa('Puyas del fondo', '#3d8a72', ...fondo), trazo('Puyas del fondo, pisos', Q.malaquita, 0.4, ...fondoVetas),
      trazo('Ladera, filo', P.caliza, 1.1, trozo(LADERA)), capa('Ladera', Q.malaquita, `${trozo(LADERA)}L29 14L-29 14Z`), trazo('Ladera, cintas', Q.malaquitaClara, 0.45, ...[1.7, 3.4].map((d) => trozo(LADERA.map(([x, y]): Nodo => [x, y + d])))),
    ]), ...talla(aligera([
      // la espiga
      trazo('Espiga, filo', P.caliza, 1.1, TALLO), capa('Espiga', Q.malaquitaClara, TALLO),
      trazo('Brácteas, filo', P.caliza, 2.5, ...cintas), capa('Roscas, filo', P.caliza, ...ROSCA.map((r) => disco(r.x, r.y, 1.32 * r.s + 0.42))),
      trazo('Brácteas', Q.malaquitaClara, 1.7, ...cintas), capa('Roscas', Q.malaquitaClara, ...ROSCA.map((r) => disco(r.x, r.y, 1.32 * r.s))), trazo('Espirales', P.caliza, 0.36, ...ROSCA.map(espiral)),
      trazo('Pétalos, filo', P.caliza, 0.7, ...petalos.flat()), capa('Pétalos', '#ffffff', ...petalos.flat()), capa('Estambres', Q.limonita, ...PISOS.map(({ y, s }) => disco(0, y + 0.2 * s, 0.75 * s))),
      // la roseta
      trazo('Hojas secas, filo', P.caliza, 0.8, ...falda(0), ...falda(1)), capa('Hojas secas', '#8f6b45', ...falda(0)), capa('Hojas secas de adelante', '#b8946a', ...falda(1)),
      ...hojas('Hojas de atrás', ATRAS, 12.4, 1.25, Q.malaquitaClara),
      ...hojas('Hojas del medio', MEDIO, 9.8, 1.4, P.granito), trazo('Venas del medio', P.caliza, 0.3, ...venas(MEDIO, 6.2, 8.2)),
      ...hojas('Hojas de adelante', FRENTE, 6.6, 1.3, Q.malaquitaClara), trazo('Venas de adelante', P.caliza, 0.3, ...venas(FRENTE, 3.6, 5.2)),
    ], 0.8), 0.8, -1.3), ...aligera(union()), ...pie('Puya de Raimondi', P.granito)] }; } });
