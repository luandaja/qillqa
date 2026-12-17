// Venecia, foto con marco (derecha). El dibujo del marco está en `_murrina`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_murrina';
import { NOMBRE } from './_marco';

export default { order: 5, id: 'lug-venecia-foto-derecha', name: `Venecia, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
