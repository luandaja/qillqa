// Nazca, turismo: el colibrí, calcado de la foto aérea. Una sola línea: pico larguísimo, tres dedos por ala, patas de tres
// deditos y cinco plumas de cola. Va en diagonal, con las rectas que cruzan la pampa.
import { bg } from '../../../botones/templates/kit';
import { capa, poly, type Nodo } from './_dibujo';
import { ENGOBE as E, geoglifo, motas, mover, pulso, union } from './_pampa';
import { aligera } from './_friso';
import { pie } from './_pie';
import { enRedondo } from './_redondo';
import { COLIBRI as FOTO } from './_colibri';

const ave = mover(FOTO.map(([x, y, e]): Nodo => e ? [x - 432, y - 270, 1] : [x - 432, y - 270]), 1.7, -4.7, -35, 0.0765);

export default enRedondo({ order: 2, id: 'lug-nazca-colibri', name: 'Nazca, el colibrí', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: E.guinda }), layers: aligera([
    capa('Rectas de la pampa', '#6e3130', poly([[-29, -15], [29, 6], [29, 9.4], [-29, -13]]), poly([[3, -29], [9, -29], [29, 4], [29, 8]])), motas(1939, '#7a3d38'),
    ...geoglifo('Colibrí', 0.42, E.naranja, pulso(ave, 11, 0.04, 4)),
    ...union(), ...pie('Geoglifo del colibrí', E.crema),
  ]) }) }, { k: 0.84 });
