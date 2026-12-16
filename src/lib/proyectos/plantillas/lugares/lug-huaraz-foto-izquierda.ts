// Huaraz, foto con marco (izquierda). El dibujo del marco está en `_chavin`.
import type { Template } from '../../../botones/templates/kit';
import { conFoto } from './_chavin';
import { NOMBRE } from './_marco';

export default { order: 18, id: 'lug-huaraz-foto-izquierda', name: `Huaraz, ${NOMBRE.izquierda}`, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => conFoto('izquierda') } satisfies Template;
