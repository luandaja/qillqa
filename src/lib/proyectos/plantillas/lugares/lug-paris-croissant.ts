// París, gastronomía: el croissant, de masa hojaldrada con levadura (Wikipedia, «Croissant (viennoiserie)»). Visto de arriba, en media luna:
// siete vueltas de masa, la del medio más gorda y encima de las otras, y las puntas finas que se doblan hacia abajo.
// En vitral cada vuelta es un pedazo de vidrio (amarillo o ámbar, alternados) con su plomo, y la veta del hojaldre va pintada en grisalla; las
// puntas, dos pedazos ámbar que se afinan y se doblan. Sobre el enrejado azul; el pie va arriba a la derecha, en un vidrio liso.
import { bg } from '../../../botones/templates/kit';
import { contorno, type Pt } from './_dibujo';
import { obra, tallo, union, V } from './_vitral';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

/** El lomo de la media luna: centro de la curva, radio, y cuánto mide de grueso a cada lado según el ángulo. */
const CX = 0, CY = 15.6, R = 19.6, Y = -1, K = 0.88, MEDIO = -1.6;
const grueso = (g: number) => 8 * Math.cos(Math.min(1.5, Math.abs(g) * 1.18)) ** 0.75 + 0.7;
const en = (g: number, d: number): Pt => { const a = (g * Math.PI) / 180; return [(CX + Math.sin(a) * (R + d)) * K, MEDIO + (CY + Y - Math.cos(a) * (R + d) - MEDIO) * K]; };
/** Una vuelta de masa entre los ángulos `a` y `b`: los costados se abomban hacia la punta, que es donde monta sobre la vecina. */
const vuelta = (a: number, b: number): Pt[] => {
  const ga = (a * Math.PI) / 180, gb = (b * Math.PI) / 180, m = (a + b) / 2, s = Math.sign(m) || 1, ha = grueso(ga), hb = grueso(gb), hm = grueso((m * Math.PI) / 180);
  const lejos = s > 0 ? b : a, cerca = s > 0 ? a : b, hl = s > 0 ? hb : ha, hc = s > 0 ? ha : hb, sale = s * 1.6;
  return contorno([en(cerca, hc), en(m, hm + 0.9), en(lejos, hl), en(lejos + sale, hl * 0.2), en(lejos, -hl), en(m, -hm - 0.5), en(cerca, -hc), en(cerca + sale * 0.4, 0)].map(([x, y]) => [x, y] as const), false, 5);
};

export default enRedondo({ order: 31, id: 'lug-paris-croissant', name: 'París, el croissant', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const o = obra(), cortes = [-58, -42, -26, -9, 9, 26, 42, 58];
    o.enrejado(V.rojo);
    // las puntas: se afinan y se doblan hacia abajo
    for (const s of [-1, 1]) o.vidrio('Puntas', V.ambar, tallo([en(s * 52, 0), en(s * 62, 0.2), en(s * 70, -0.4), en(s * 76, -1.8)], 3.8 * K, 0.5));
    // las vueltas, de las puntas al medio: cada una monta sobre la que sigue hacia afuera
    for (const i of [0, 6, 1, 5, 2, 4, 3]) {
      const a = cortes[i], b = cortes[i + 1], clara = (i + 1) % 2 === 1;
      o.vidrio(clara ? 'Vueltas amarillas' : 'Vueltas ámbar', clara ? V.amarillo : V.ambar, vuelta(a, b));
      // la veta del hojaldre, paralela al costado de afuera
      const m = (a + b) / 2, s = Math.sign(m) || 1, h = grueso((m * Math.PI) / 180) * 0.62, lejos = s > 0 ? b : a;
      o.grisalla('Vetas', 0.34, contorno([en(m, h), en(lejos - s * 3, h * 0.45), en(lejos - s * 2.2, 0), en(lejos - s * 3, -h * 0.45), en(m, -h)], true, 5));
    }
    return { bg: bg({ a: V.azul }), layers: [...o.capas(), ...union(), ...pie('Croissant', V.blanco, { esquina: 'arriba-derecha', cantonera: V.azul, filo: V.plomo })] };
  } });
