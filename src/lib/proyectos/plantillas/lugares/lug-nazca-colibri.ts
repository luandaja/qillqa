// Nazca, turismo: el colibrí, calcado de la foto aérea. Una sola línea: pico larguísimo, tres dedos por ala, patas de tres
// deditos y cinco plumas de cola. Va en diagonal, con las rectas que cruzan la pampa.
import { bg } from '../../../botones/templates/kit';
import { capa, poly, type Nodo } from './_dibujo';
import { ENGOBE as E, geoglifo, motas, mover, pulso, union } from './_pampa';
import { aligera } from './_friso';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

// puntos tomados de la foto, en píxeles
const FOTO: Nodo[] = [[133, 283, 1], [395, 267, 1], [408, 258], [425, 257], [440, 259, 1], [404, 155], [409, 148], [414, 153], [450, 253, 1], [436, 184], [444, 177], [452, 182], [474, 247, 1], [468, 201], [474, 194], [481, 199], [493, 245, 1], [505, 243, 1],
  [508, 213], [512, 208], [516, 211], [513, 233], [516, 235], [520, 211], [524, 208], [528, 211], [524, 233], [527, 235], [533, 211], [538, 208], [543, 211], [539, 231], [525, 245, 1], [549, 245, 1],
  [612, 233], [617, 236], [613, 240], [551, 252, 1], [650, 238], [655, 241], [651, 245], [552, 263, 1], [735, 234], [740, 238], [735, 241], [552, 274, 1], [660, 259], [665, 262], [661, 266], [553, 283, 1], [623, 274], [628, 278], [624, 282], [553, 292, 1],
  [530, 296, 1], [550, 303], [554, 308], [549, 311], [536, 306], [534, 309], [546, 316], [547, 321], [541, 322], [530, 314], [528, 317], [534, 326], [532, 332], [526, 332], [514, 322], [507, 294, 1], [489, 294, 1], [489, 336], [485, 341], [481, 337], [479, 288, 1], [471, 288, 1], [472, 369], [468, 374], [464, 369], [464, 288, 1], [457, 288, 1], [459, 407], [455, 412], [452, 407], [448, 287, 1], [425, 283], [408, 279], [397, 274, 1], [133, 292, 1]];
const ave = mover(FOTO.map(([x, y, e]): Nodo => e ? [x - 432, y - 270, 1] : [x - 432, y - 270]), 1.7, -4.7, -35, 0.0765);

export default enRedondo({ order: 2, id: 'lug-nazca-colibri', name: 'Nazca, el colibrí', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: E.guinda }), layers: aligera([
    capa('Rectas de la pampa', '#6e3130', poly([[-29, -15], [29, 6], [29, 9.4], [-29, -13]]), poly([[3, -29], [9, -29], [29, 4], [29, 8]])), motas(1939, '#7a3d38'),
    ...geoglifo('Colibrí', 0.42, E.naranja, pulso(ave, 11, 0.04, 4)),
    ...union(), ...pie('Geoglifo del colibrí', E.crema),
  ]) }) }, { k: 0.84 });
