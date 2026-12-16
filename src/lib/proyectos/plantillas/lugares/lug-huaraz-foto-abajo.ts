// Huaraz, foto con marco (abajo). El dibujo del marco está en `_chavin`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_chavin';
import { NOMBRE } from './_marco';

export default { order: 18, id: 'lug-huaraz-foto-abajo', name: `Huaraz, ${NOMBRE.abajo}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('abajo') } satisfies Template;
