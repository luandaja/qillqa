// Huánuco, tu foto: la misma greca y el mismo zócalo de los dibujos, con la foto en el sitio del dibujo.
import { bg, type Template } from '../../../botones/templates/kit';
import { slot } from '../../../botones/templates/fotos/_comun';
import { BARRO as B, POLVO as P, union } from './_kotosh';
import { pie } from './_pie';

export default { order: 21, id: 'lug-huanuco-foto', name: 'Huánuco, tu foto', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: B.negro }), layers: [slot(-29, -29, 29, 13), ...union(), ...pie('Aquí estuve', P.blanco, { cantonera: B.negro, filo: P.blanco })] }) } satisfies Template;
