// Andahuaylas, turismo: la laguna de Pacucha. En la foto: lomas bajas y pardas al fondo, sin nevado, agua de un azul fuerte y una
// franja de totora en la orilla. Cada loma es un haz de trenzas que sigue la ladera, el agua va en trenzas echadas y la totora, parada.
import { bg, type Template } from '../../../botones/templates/kit';
import { LANA, telar, type Trenza } from './_waraka';
import { azar, type Nodo } from './_dibujo';
import { pie } from './_pie';

const { rojo, guinda, fucsia, cruda, celeste, azul, marino, amarillo, verde, tierra, castana, musgo, tierno } = LANA;

export default { order: 4, id: 'lug-andahuaylas-pacucha', name: 'Andahuaylas, la laguna de Pacucha', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const t = telar(), haz = (e: readonly Nodo[], k: number, baja: number, w: number, cs: string[][], cierra = 0): Trenza[] => Array.from({ length: k }, (_, i) => ({ e: e.map(([x, y]): Nodo => [x, y + i * baja * (1 - cierra * ((x + 29) / 58))]), w, c: cs[i % cs.length] }));
    t.trenzas('Loma de atrás', haz([[-14, -7], [-4, -6.6], [6, -10], [14, -7.8], [21, -7.4], [30, -4]], 3, 4.1, 4.2, [[musgo, verde, musgo], [musgo, verde, verde], [verde, musgo, verde]]), '#123524');
    t.masa('Loma, hondo', '#3b2018', [[[-29, -12], [-22, -12], [-14, -8], [-4, -2], [8, 1], [20, 3], [-29, 4]]]);
    t.trenzas('Loma de adelante', haz([[-30, -11.6], [-23, -13.6], [-14, -9.4], [-5, -3.6], [5, -0.6], [18, 1.4]], 4, 4.6, 4.5, [[tierra, castana, tierra], [tierra, '#c98747', tierra], [castana, tierra, tierra]], 0.35), '#3b2018');
    t.masa('Agua, hondo', marino, [[[-29, 2.2], [-10, 1.6], [12, 2.2], [29, 1.6], [29, 14], [-29, 14]]]);
    t.trenzas('Agua', haz([[-30, 4], [-12, 3.4], [8, 4.2], [30, 3.6]], 3, 3.7, 3.4, [[azul, celeste, azul], [azul, azul, celeste], [celeste, azul, azul]]), marino);
    t.paychas('Árboles de la orilla', [[15.4, 0.6, 1.9], [19, -0.4, 2.4], [22.8, 0.5, 1.9]], musgo, tierno);
    const r = azar(9), mata = (x: number, k: number, d: number): Trenza[] => Array.from({ length: k }, (_, i) => { const u = x + i * d, h = r(7, 11), c = r(-1.6, 1.6); return { e: [[u, 14.6], [u + c * 0.3, 14.6 - h * 0.55], [u + c, 14.6 - h]], w: (s: number) => 1.9 - 0.9 * s, c: i % 2 ? [tierno, amarillo] : [verde, tierno], paso: 1.05 }; });
    t.trenzas('Totora', [...mata(-23.2, 5, 2.4), ...mata(14.6, 4, 2.5)], musgo);
    t.ruedo(13.6, fucsia, [[rojo, 0.55], [amarillo, 0.55], [verde, 0.55]]).nombre(16.7, cruda, guinda, false);
    return { bg: bg({ a: amarillo }), layers: [...t.capas(), ...pie('Laguna de Pacucha', guinda, { esquina: 'arriba-derecha', corre: -4 })] };
  } } satisfies Template;
