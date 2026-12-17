// Virgen del Carmen: la comparsa o el personaje que no está dibujado, con tu foto. Lleva el terciopelo y las uniones de las danzas;
// el nombre se escribe al sumarla a la colección.
import { retrato } from './_paucartambo';
import type { Template } from '../../../botones/templates/kit';

export default { order: 16, id: 'vir-danza-foto', name: 'Paucartambo: otra danza, con tu foto', style: 'Colección', occasion: 'Virgen del Carmen', fits: ['square'], make: retrato } satisfies Template;
