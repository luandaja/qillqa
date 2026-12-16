// Nazca, flora: el geoglifo del Árbol, que suele leerse como huarango, calcado de la foto aérea: tronco en cuña, raíces como dedos
// y ramas de línea doble que ondean.
import { bg, type Template } from '../../../botones/templates/kit';
import { contorno, trazo, type Nodo, type Pt } from './_dibujo';
import { caidas, geoglifo, mover, PAMPA, pampa, pulso } from './_pampa';
import { letrasPampa } from './_letras';
import { pie } from './_pie';

const px = (pts: readonly Nodo[]) => mover(pts.map(([x, y, e]): Nodo => e ? [x - 350, y - 300, 1] : [x - 350, y - 300]), 0.3, -3, 0, 0.079);
const ejeX = (pts: readonly Nodo[], s: number): Nodo[] => pts.map(([x, y, e]): Nodo => e ? [346 + (346 - x) * s, y, 1] : [346 + (346 - x) * s, y]);
const tronco: Nodo[] = [[312, 412, 1], [341, 219], [347, 211], [354, 219], [381, 412, 1]];
const raices: Nodo[] = [[308, 420, 1], [252, 500], [252, 513], [262, 514], [318, 432, 1], [294, 512], [299, 523], [308, 517], [331, 434, 1], [328, 518], [337, 528], [346, 518], [346, 434, 1], [362, 520], [371, 526], [377, 515], [360, 434, 1], [402, 512], [412, 514], [413, 503], [384, 420, 1]];
const ramas: Nodo[][] = [
  [[306, 398, 1], [300, 381], [246, 382], [230, 355], [186, 356], [134, 376], [98, 360], [56, 364], [50, 354], [70, 340], [110, 337], [134, 354], [188, 338], [186, 328], [146, 327], [130, 300], [112, 293], [117, 284], [154, 284], [167, 306], [242, 318], [262, 346], [308, 350], [318, 330, 1]],
  [[322, 312, 1], [264, 298], [244, 268], [160, 270], [134, 258], [104, 256], [102, 242], [112, 236], [146, 236], [170, 248], [254, 244], [276, 274], [325, 288, 1]],
  [[328, 272, 1], [292, 246], [276, 214], [236, 204], [218, 178], [188, 170], [176, 148], [188, 138], [204, 156], [236, 164], [254, 186], [292, 196], [306, 222], [334, 240, 1]],
  [[338, 222, 1], [322, 190], [330, 168], [312, 140], [318, 116], [304, 92], [314, 80], [328, 92], [338, 120], [334, 142], [350, 166], [344, 196, 1]],
];
const todo = [tronco, raices, ...ramas, ejeX(ramas[0], 0.96).map(([x, y, e], i): Nodo => e ? [x, y, 1] : [x, y + (i % 2 ? -5 : 4)]), ejeX(ramas[1], 1.05), ejeX(ramas[2], 0.94).map(([x, y, e]): Nodo => e ? [x, y, 1] : [x + 4, y + 6]), ejeX(ramas[3], 1).map(([x, y, e]): Nodo => e ? [x, y, 1] : [x + (212 - y) * 0.34, y + 6])].map(px);

export default { order: 2, id: 'lug-nazca-arbol', name: 'Nazca, el huarango', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: PAMPA.piedra }), layers: [
    ...pampa(1971),
    trazo('Rectas de la pampa', PAMPA.polvo, 1.5, pulso([[-30, 12, 1], [30, 3, 1]], 3), pulso([[-30, -22, 1], [30, 20, 1]], 4)),
    ...geoglifo('Árbol', 0.44, ...todo.map((t, i) => pulso(t, 20 + i, 0.06, 4))),
    caidas(9, todo.flatMap((t) => contorno(t, true, 3)) as Pt[], 110),
    ...letrasPampa('NAZCA', 0, 18, 4.4),
    ...pie('Geoglifo del árbol', PAMPA.suelo),
  ] }) } satisfies Template;
