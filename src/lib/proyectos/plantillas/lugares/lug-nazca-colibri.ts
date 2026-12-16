// Nazca, turismo: el colibrí, calcado de la foto aérea. Una sola línea: pico larguísimo, tres dedos por ala, patas de tres
// deditos y cinco plumas de cola. Va en diagonal, con las rectas que cruzan la pampa.
import { bg, type Template } from '../../../botones/templates/kit';
import { contorno, trazo, type Nodo, type Pt } from './_dibujo';
import { caidas, geoglifo, mover, PAMPA, pampa, pulso } from './_pampa';
import { letrasPampa } from './_letras';
import { pie } from './_pie';

// puntos tomados de la foto, en píxeles
const FOTO: Nodo[] = [[133, 283, 1], [395, 267, 1], [408, 258], [425, 257], [440, 259, 1], [404, 155], [409, 148], [414, 153], [450, 253, 1], [436, 184], [444, 177], [452, 182], [474, 247, 1], [468, 201], [474, 194], [481, 199], [493, 245, 1], [505, 243, 1],
  [508, 213], [512, 208], [516, 211], [513, 233], [516, 235], [520, 211], [524, 208], [528, 211], [524, 233], [527, 235], [533, 211], [538, 208], [543, 211], [539, 231], [525, 245, 1], [549, 245, 1],
  [612, 233], [617, 236], [613, 240], [551, 252, 1], [650, 238], [655, 241], [651, 245], [552, 263, 1], [735, 234], [740, 238], [735, 241], [552, 274, 1], [660, 259], [665, 262], [661, 266], [553, 283, 1], [623, 274], [628, 278], [624, 282], [553, 292, 1],
  [530, 296, 1], [550, 303], [554, 308], [549, 311], [536, 306], [534, 309], [546, 316], [547, 321], [541, 322], [530, 314], [528, 317], [534, 326], [532, 332], [526, 332], [514, 322], [507, 294, 1], [489, 294, 1], [489, 336], [485, 341], [481, 337], [479, 288, 1], [471, 288, 1], [472, 369], [468, 374], [464, 369], [464, 288, 1], [457, 288, 1], [459, 407], [455, 412], [452, 407], [448, 287, 1], [425, 283], [408, 279], [397, 274, 1], [133, 292, 1]];
const ave = mover(FOTO.map(([x, y, e]): Nodo => e ? [x - 432, y - 270, 1] : [x - 432, y - 270]), -1, -0.2, -42, 0.093);

export default { order: 2, id: 'lug-nazca-colibri', name: 'Nazca, el colibrí', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: PAMPA.piedra }), layers: [
    ...pampa(1939),
    trazo('Rectas de la pampa', PAMPA.clara, 0.5, pulso([[-30, 4, 1], [-4, 30, 1]], 3), pulso([[-30, 8.4, 1], [-8.6, 30, 1]], 4), pulso([[-30, 1, 1], [0, 30, 1]], 8)), trazo('Recta larga', PAMPA.polvo, 1.4, pulso([[-30, -21, 1], [30, -2, 1]], 5), pulso([[2, -30, 1], [30, 22, 1]], 6)),
    ...geoglifo('Colibrí', 0.36, pulso(ave, 11, 0.05, 4)),
    caidas(5, contorno(ave, true, 4) as Pt[], 80),
    ...letrasPampa('NAZCA', 6.6, 17.4, 4.6),
    ...pie('Geoglifo del colibrí', PAMPA.suelo),
  ] }) } satisfies Template;
