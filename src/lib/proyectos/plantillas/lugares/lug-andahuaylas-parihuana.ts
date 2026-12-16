// Andahuaylas, fauna: la parihuana o flamenco chileno (Phoenicopterus chilensis), que llega a la laguna de Pacucha según la guía de
// aves acuáticas del Field Museum. Cuerpo rosado pálido, ala con plumas rojas, pico blanquecino de punta negra y patas grises con la
// rodilla rosada. Aquí el cuello es una sola waraka y la rodilla, una paycha.
import { bg, type Template } from '../../../botones/templates/kit';
import { LANA, telar } from './_waraka';
import { contorno } from './_dibujo';
import { pie } from './_pie';

const { palo, rosa, rojo, guinda, fucsia, cruda, negra, celeste, azul, marino, amarillo, verde, naranja } = LANA;

export default { order: 4, id: 'lug-andahuaylas-parihuana', name: 'Andahuaylas, la parihuana', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const t = telar();
    t.raya('Patas', '#5f6672', 0.95, [[[4, 1], [3, 7], [3.6, 13]], [[8.6, 1], [9, 7], [10, 13]]]);
    t.trenzas('Agua', [{ e: [[-29, 12.2], [-10, 11.9], [10, 12.4], [29, 12]], w: 3.1, c: [azul, celeste, azul] }], marino);
    t.paychas('Rodillas', [[3, 7, 1.15], [9, 7, 1.15]], rojo, rosa);
    const d = (u: number) => (s: number) => u * Math.min(1, 1.15 - 0.7 * s), C = [palo, rosa, palo];
    t.masa('Cuerpo, hondo', guinda, [contorno([[-2, -0.6], [2, -6.4], [8, -8], [14, -5], [18, -0.6], [8, 3], [2, 2.4]], false, 4)]);
    t.trenzas('Cuerpo', [
      { e: [[-2.6, -0.8], [0.6, -6.6], [6, -9.2], [12.4, -7], [19.4, -0.8]], w: d(3.3), c: C },
      { e: [[-1.8, 1.4], [3, 3.2], [9, 2.6], [14, 1.2], [19, 1.6]], w: d(3.1), c: C },
    ], guinda);
    t.trenzas('Ala', [
      { e: [[0.4, -1.8], [4, -5.6], [9, -5.4], [14, -2.6], [20, 2.8]], w: d(3), c: [rosa, fucsia, rosa] },
      { e: [[1, -0.2], [4.6, -2.2], [9, -1.8], [13.4, 0.4], [18.4, 5.2]], w: d(3), c: [rojo, fucsia, rojo] },
    ], guinda);
    t.trenzas('Cuello', [{ e: [[2.8, -0.8], [-3.4, 1.4], [-8.6, -1], [-8.8, -6.4], [-4.6, -10.8], [-4.4, -15.8], [-8.4, -18.2], [-12, -16.4]], w: (s) => 3.5 - 0.8 * s, c: C }], guinda);
    t.trenzas('Punta del pico', [{ e: [[-15.4, -13.4], [-15.4, -11], [-13.8, -8.6]], w: (s) => 2 - 0.9 * s, c: ['#55484f'] }], negra);
    t.trenzas('Pico', [{ e: [[-11.4, -17], [-14, -15.2], [-15.5, -12.2]], w: (s) => 2.5 - 0.5 * s, c: [cruda, rosa] }], guinda);
    t.masa('Ojo', negra, [contorno([[-10.5, -17.2], [-9.7, -17.9], [-8.9, -17.2], [-9.7, -16.5]], false, 2)]);
    t.ruedo(13.6, guinda, [[rojo, 0.55], [amarillo, 0.55], [verde, 0.55]]).nombre(16.7, amarillo, naranja, false);
    return { bg: bg({ a: '#3c9a5c' }), layers: [...t.capas(), ...pie('Parihuana de Pacucha', cruda, { esquina: 'arriba-derecha' })] };
  } } satisfies Template;
