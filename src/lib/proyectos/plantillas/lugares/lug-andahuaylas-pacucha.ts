// Andahuaylas, turismo: la laguna de Pacucha. En la foto: lomas bajas y pardas al fondo, sin nevado, agua de un azul fuerte y una
// franja de totora en la orilla. Cada loma es un haz de trenzas que sigue la ladera, el agua va en trenzas echadas y la totora, parada.
import { bg } from '../../../botones/templates/kit';
import { achica } from './_bordado';
import { LANA, telar, type Trenza, union } from './_waraka';
import { azar, type Nodo } from './_dibujo';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const { guinda, celeste, azul, marino, amarillo, verde, tierra, castana, musgo, tierno } = LANA;

export default enRedondo({ order: 4, id: 'lug-andahuaylas-pacucha', name: 'Andahuaylas, la laguna de Pacucha', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const t = telar(), haz = (e: readonly Nodo[], k: number, baja: number, w: number, cs: string[][], paso: number, cierra = 0): Trenza[] => Array.from({ length: k }, (_, i) => ({ e: e.map(([x, y]): Nodo => [x, y + i * baja * (1 - cierra * ((x + 29) / 58))]), w, c: cs[i % cs.length], paso }));
    t.trenzas('Loma de atrás', haz([[-14, -7], [-4, -6.6], [6, -10], [14, -7.8], [21, -7.4], [30, -4]], 3, 4.4, 4.6, [[musgo, verde, musgo], [musgo, verde, verde], [verde, musgo, verde]], 1), '#123524');
    t.masa('Loma, hondo', '#3b2018', [[[-29, -12], [-22, -12], [-14, -8], [-4, -2], [8, 1], [20, 3], [-29, 4]]]);
    t.trenzas('Loma de adelante', haz([[-30, -11.6], [-23, -13.6], [-14, -9.4], [-5, -3.6], [5, -0.6], [18, 1.4]], 4, 4.6, 4.9, [[tierra, castana, tierra], [tierra, '#c98747', tierra], [castana, tierra, tierra]], 1, 0.35), '#3b2018');
    t.masa('Agua, hondo', marino, [[[-29, 2.2], [-10, 1.6], [12, 2.2], [29, 1.6], [29, 17], [-29, 17]]]);
    t.trenzas('Agua', haz([[-30, 4], [-12, 3.4], [8, 4.2], [30, 3.6]], 3, 3.9, 3.8, [[azul, celeste, azul], [azul, azul, celeste], [celeste, azul, azul]], 1.2), marino);
    t.paychas('Árboles de la orilla', [[11, 0.6, 1.9], [14.6, -0.4, 2.4], [18.4, 0.5, 1.9]], musgo, tierno);
    const r = azar(9), mata = (x: number, k: number, d: number): Trenza[] => Array.from({ length: k }, (_, i) => { const u = x + i * d, h = r(7, 11), c = r(-1.6, 1.6); return { e: [[u, 14.6], [u + c * 0.3, 14.6 - h * 0.55], [u + c, 14.6 - h]], w: (s: number) => 1.9 - 0.9 * s, c: i % 2 ? [tierno, amarillo] : [verde, tierno], paso: 1.05 }; });
    t.trenzas('Totora', [...mata(-17.4, 4, 2.4), ...mata(10.4, 3, 2.6)], musgo);
    return { bg: bg({ a: amarillo }), layers: [...achica(t.capas(), 0.92, 0, -1.2), ...union(), ...pie('Laguna de Pacucha', guinda, { esquina: 'arriba-derecha', corre: -4 })] };
  } });
