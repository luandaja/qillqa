// Venecia, foto con marco (abajo). El dibujo del marco está en `_murrina`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_murrina';
import { NOMBRE } from './_marco';

export default { order: 5, id: 'lug-venecia-foto-abajo', name: `Venecia, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
