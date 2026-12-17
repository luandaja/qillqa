// Corpus Christi: la imagen que no está dibujada, con tu foto. Lleva las uniones y la cartela de los santos; el nombre y la parroquia
// se escriben al sumarla a la colección.
import { retrato } from './_corpus';
import type { Template } from '../../../botones/templates/kit';

export default { order: 16, id: 'cor-santo-foto', name: 'Corpus: otra imagen, con tu foto', style: 'Colección', occasion: 'Corpus Christi', fits: ['square'], make: retrato } satisfies Template;
