// Nazca, foto con marco (derecha). El dibujo del marco está en `_pampa`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_pampa';
import { NOMBRE } from './_marco';

export default { order: 3, id: 'lug-nazca-foto-derecha', name: `Nazca, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
