// Cajamarca, tu foto: las mismas espirales y el mismo zócalo de los dibujos, con la foto en el sitio del dibujo.
import { bg, type Template } from '../../../botones/templates/kit';
import { slot } from '../../../botones/templates/fotos/_comun';
import { LOZA, union } from './_cursivo';
import { pie } from './_pie';

export default { order: 20, id: 'lug-cajamarca-foto', name: 'Cajamarca, tu foto', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: LOZA.caolin }), layers: [slot(-29, -29, 29, 13), ...union(), ...pie('Aquí estuve', LOZA.negro, { esquina: 'arriba-derecha', cantonera: LOZA.caolin, filo: LOZA.negro })] }) } satisfies Template;
