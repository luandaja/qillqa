// Venecia, foto con marco (arriba). El dibujo del marco está en `_murrina`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_murrina';
import { NOMBRE } from './_marco';

export default { order: 5, id: 'lug-venecia-foto-arriba', name: `Venecia, ${NOMBRE.arriba}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('arriba') } satisfies Template;
