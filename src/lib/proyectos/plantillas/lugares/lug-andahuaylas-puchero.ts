// Andahuaylas, gastronomía: el puchero del carnaval. La resolución sobre el warakanakuy de Cupisa (San Jerónimo, Andahuaylas) cuenta el
// almuerzo de ese día: caldo de res o cordero con mote, papa, habas, zanahoria y col. Olla de barro enrollada en trenzas; la col, la
// carne, la papa y la zanahoria son trenzas cortas, y el mote, paychas chicas de lana cruda.
import { bg, type Template } from '../../../botones/templates/kit';
import { LANA, telar, type Trenza } from './_waraka';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';

const { rojo, guinda, cruda, negra, palo, amarillo, verde, naranja, tierra, castana, musgo, tierno, tostada, marino } = LANA;

export default { order: 4, id: 'lug-andahuaylas-puchero', name: 'Andahuaylas, el puchero de carnaval', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const t = telar();
    t.trenzas('Asas', [{ e: [[-13, -1.6], [-18.4, -2], [-18.6, 3], [-14, 4.4]], w: 2.2, c: [tierra, castana] }, { e: [[13, -1.6], [18.4, -2], [18.6, 3], [14, 4.4]], w: 2.2, c: [tierra, castana] }]);
    t.masa('Boca', negra, [contorno([[-13, -4.6], [0, -8.6], [13, -4.6], [0, 0]], false, 6)]);
    // col: hojas en abanico; las de adentro, más claras
    const penca = (x: number, y: number, g: number, l: number, c: string[]): Trenza => { const a = (g * Math.PI) / 180, u = Math.cos(a), v = Math.sin(a), q = u > 0 ? 1 : -1; return { e: [[x, y], [x + u * l * 0.5 + q * 0.6, y + v * l * 0.5 - 0.6], [x + u * l, y + v * l]], w: (s) => 2 + 1.7 * Math.sin(s * 2.6), c }; }, H = [verde, tierno, verde], I = [tierno, cruda, tierno];
    t.trenzas('Col, hojas de afuera', [penca(-7, -4, -160, 8.6, H), penca(-6.4, -5, -108, 8.8, H), penca(7.4, -4, -20, 8.6, H), penca(8, -5, -66, 8.4, H)], musgo);
    t.trenzas('Col, hojas de adentro', [penca(-6.6, -4, -133, 8.6, I), penca(7.4, -4, -42, 8.4, I)], musgo);
    t.trenzas('Carne', [{ e: [[-4.6, -4], [-4.2, -8.6], [-2.4, -12.4]], w: (u) => 4.4 - 0.6 * u, c: ['#9c3a2c', '#c46a4a', '#9c3a2c'] }, { e: [[0.2, -4], [0.4, -8], [1.4, -11.4]], w: 4, c: ['#9c3a2c', palo, '#9c3a2c'] }], '#3b1414');
    t.trenzas('Zanahoria', [{ e: [[3, -3.4], [5, -8], [7, -13.8]], w: (u) => 3.4 - 1.5 * u, c: [naranja, amarillo, naranja] }], guinda);
    t.trenzas('Papas', [{ e: [[-9.6, -3.8], [-6.4, -5.2], [-2.6, -4]], w: (u) => 2.4 + 2.2 * Math.sin(u * 3.14), c: [tostada, cruda] }, { e: [[2.8, -3.4], [6.2, -4.8], [10, -3.8]], w: (u) => 2.2 + 2 * Math.sin(u * 3.14), c: [tostada, cruda] }], castana);
    t.trenzas('Habas', [{ e: [[-2.4, -6.8], [-0.4, -7.8], [1.6, -7]], w: 1.7, c: [tierno, verde] }], musgo);
    t.paychas('Mote', [[-11, -4.8, 1.2], [-1, -4.4, 1.3], [1.2, -5.6, 1.1], [0.8, -2.8, 1.2], [-4.6, -2.4, 1.2], [5.2, -2, 1.2], [11, -4.4, 1.1], [1.4, -8, 1.1]], tostada, cruda);
    const panza = (y: number, x: number, comba: number): Nodo[] => [[-x, y - comba * 0.5], [-x * 0.6, y + comba * 0.5], [0, y + comba], [x * 0.6, y + comba * 0.5], [x, y - comba * 0.5]], B = [[naranja, tierra, naranja], [tierra, castana, tierra], [tierra, naranja, tierra], [castana, tierra, castana], [castana, tierra, castana]];
    const filas: [number, number, number][] = [[-2.6, 13.6, 2.6], [0.9, 16.2, 2.6], [4.2, 16.6, 2.3], [7.3, 15.4, 1.9], [10, 12.2, 1.3]];
    t.masa('Olla, hondo', '#3b2018', [contorno([[-13, -2.6], [-15.4, 2], [-14.6, 6], [-11, 10.4], [0, 11.4], [11, 10.4], [14.6, 6], [15.4, 2], [13, -2.6], [0, 0]] as Nodo[], false, 4) as Pt[]]);
    t.trenzas('Olla', filas.map(([y, x, c], i) => ({ e: i ? panza(y, x, c) : [[-13.4, -3.4], [-8, -1], [0, 0.2], [8, -1], [13.4, -3.4]] as Nodo[], w: [3.6, 3.4, 3.3, 3, 2.6][i], c: B[i] })), '#3b2018');
    t.ruedo(13.6, guinda, [[rojo, 0.55], [amarillo, 0.55], [verde, 0.55]]).nombre(16.7, amarillo, naranja, false);
    return { bg: bg({ a: '#4fb8c6' }), layers: [...t.capas(), ...pie('Puchero de carnaval', marino)] };
  } } satisfies Template;
