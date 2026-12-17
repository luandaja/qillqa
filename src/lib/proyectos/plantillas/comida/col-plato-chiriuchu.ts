import type { Template } from '../../../botones/templates/kit';
import { probado } from './_plato';
import { PLATO } from './_chiriuchu';
// el chiriuchu es el plato del Corpus: su imán de «Platos probados» sale también ahí
const t: Template = { ...probado(PLATO, 62), also: ['Corpus Christi'] };
export default t;
