// Huaraz, foto con marco (derecha). El dibujo del marco está en `_chavin`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_chavin';
import { NOMBRE } from './_marco';

export default { order: 18, id: 'lug-huaraz-foto-derecha', name: `Huaraz, ${NOMBRE.derecha}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('derecha') } satisfies Template;
