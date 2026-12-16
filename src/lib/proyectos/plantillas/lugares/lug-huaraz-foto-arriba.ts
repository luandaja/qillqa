// Huaraz, foto con marco (arriba). El dibujo del marco está en `_chavin`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_chavin';
import { NOMBRE } from './_marco';

export default { order: 18, id: 'lug-huaraz-foto-arriba', name: `Huaraz, ${NOMBRE.arriba}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('arriba') } satisfies Template;
