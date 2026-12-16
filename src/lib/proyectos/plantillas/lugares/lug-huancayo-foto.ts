// Huancayo, tu foto: la misma flor burilada y la misma franja quemada de los dibujos, con la foto en el sitio del dibujo.
import { bg, type Template } from '../../../botones/templates/kit';
import { slot } from '../../../botones/templates/fotos/_comun';
import { FUEGO as F, union } from './_mate';
import { pie } from './_pie';

export default { order: 19, id: 'lug-huancayo-foto', name: 'Huancayo, tu foto', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: F.miel }), layers: [slot(-29, -29, 29, 13), ...union(), ...pie('Aquí estuve', F.crema, { cantonera: F.negro, filo: F.crema })] }) } satisfies Template;
