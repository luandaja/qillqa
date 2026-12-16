// Abancay, turismo: la piedra de Saywite (Sayhuite), en Curahuasi. Bloque suelto de granito, ovalado, con el costado liso y toda la cara
// de arriba labrada: en las fotos se cuentan cinco o más agujeros de desagüe en el borde, una escalera larga, recintos en U, pozas y
// cuatro felinos echados a los que les falta la cabeza. El dibujo ordena ese paisaje; no es un calco de cada figura.
import { bg } from '../../../botones/templates/kit';
import { achica } from './_bordado';
import { CANTO, maqueta, PIEDRA, PISO, poner, ruedo, SUELO, terreno, union } from './_sayhuite';
import type { Nodo } from './_dibujo';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

/** Felino echado de costado, sin cabeza, como quedó: lomo, anca, patas recogidas y cola. */
const FELINO: Nodo[] = [[4.4, -1.1, 1], [3.6, -2.4], [1.6, -2.5], [-0.8, -2], [-3, -2.5], [-4.3, -1.2], [-4.1, 0.5], [-5.2, 0.7], [-5.5, -0.8, 1], [-6.3, -0.6, 1], [-6, 1.5], [-4, 1.8], [-1.6, 1.7], [-1.4, 0.7], [1, 0.7], [1.6, 1.7], [5.2, 1.7], [5.3, 0.8, 1], [3.6, 0.5]];
const RANA: Nodo[] = [[0, -2], [1.3, -1.2], [1.3, -0.1], [2.8, -0.9], [3, 0.6], [1.8, 1], [2.5, 2], [1, 1.5], [0, 1.2], [-1, 1.5], [-2.5, 2], [-1.8, 1], [-3, 0.6], [-2.8, -0.9], [-1.3, -0.1], [-1.3, -1.2]];

export default enRedondo({ order: 3, id: 'lug-abancay-sayhuite', name: 'Abancay, la piedra de Sayhuite', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const suelo = maqueta(), m = maqueta(), en = (f: readonly Nodo[], x: number, y: number, s = 1, e = false, g = 0) => terreno(poner(f, x, y, g, s, e), 3), S = SUELO.teja[1];
    suelo.surcos(S, [[[5, -22], [13, -20], [20.4, -15.6], [24, -11]], [[7, -18.8], [13.6, -16.8], [19.2, -12.6], [23, -7.6]], [[-24.4, -10.6], [-21, -7.6], [-18.6, -4.2]]]);
    // la roca: panza lisa, más gorda a la izquierda, que se mete hacia el suelo
    m.masa('Sombra en el suelo', S, [terreno([[-15, 9], [-4, 13.2], [10, 12.6], [18, 6.6], [22.6, 4.6], [21, 9.4], [13.6, 14.4], [0, 15.8], [-11, 13.6]], 5)]);
    m.masa('Roca', PIEDRA[0], [terreno([[-21.6, -2.6], [-21.2, 1.6], [-18.6, 7], [-13, 11.6], [-5, 13.6], [6, 12.6], [15, 8.6], [20.4, 3], [21.8, -3.6], [10, -7], [-10, -7]], 5)]);
    m.masa('Roca en sombra', '#857763', [terreno([[21.8, -3.6], [20.4, 3], [15, 8.6], [6, 12.6], [-3, 13.6], [7, 9.6], [13.6, 4.6], [16.4, -1]], 5)]);
    // desagües del borde: el hueco y la mancha que dejó el agua
    const dx: [number, number, number][] = [[-18, 2.5, 3.6], [-13.4, 4, 5.6], [-8.6, 4.9, 4], [5.8, 4.8, 4.4], [11.4, 4.2, 5], [17.4, 2.2, 3.4]];
    m.masa('Manchas de agua', '#6d6153', dx.map(([x, y, l]) => terreno([[x - 0.55, y, 1], [x + 0.55, y, 1], [x + 0.8, y + l * 0.6], [x + 0.1, y + l], [x - 0.6, y + l * 0.7]], 3)));
    m.masa('Desagües', '#17414c', dx.map(([x, y]) => ruedo(x, y, 0.95, 0.8, 12)));
    // lo labrado: borde quebrado y andenes que suben hacia una cumbre corrida a la izquierda
    const b = terreno([[-21.6, -3], [-19, -7], [-15, -9.2], [-9, -10.6], [0, -11.6], [9, -11], [16, -9], [20.6, -6], [21.8, -3.4], [18.4, -0.6], [13, 1.4, 1], [12.4, 0.2, 1], [6.4, 2, 1], [6.2, 3.2, 1], [-4, 3.6], [-10, 3, 1], [-10.4, 1.8, 1], [-15.4, 0.8, 1], [-16, 1.4, 1], [-20, -0.8]], 4);
    m.anden('Borde', [b], { piso: PISO.roca, h: 1, paso: 0, sombra: '#857763' });
    m.anden('Andenes bajos', [terreno([[-18.4, -4.4], [-16, -8.6], [-10, -11.4], [-4.2, -12, 1], [-4.2, -0.6, 1], [-8, 0], [-13.4, -1.4]], 4), terreno([[3, -12.4, 1], [10, -11.6], [16.4, -9.2], [18.6, -5.6], [15.6, -3.2], [9.6, -1.4], [3, -0.6, 1]], 4)], { piso: PISO.tierno, h: 1.5, junta: false });
    m.anden('Andenes medios', [terreno([[-15.6, -8.4], [-12, -13], [-4.2, -14.4, 1], [-4.2, -4.8, 1], [-9, -4.6], [-13.4, -6]], 4), terreno([[3, -14.6, 1], [9, -13.6], [13.6, -11], [13, -8], [8, -6], [3, -5.4, 1]], 4)], { piso: PISO.pasto, h: 1.6, junta: false });
    const cumbre = terreno([[-11.6, -13.6], [-8.4, -17.4], [-2, -19], [4, -18], [8, -14.6], [6, -12], [2.4, -10.6, 1], [-4, -10.4, 1], [-9, -11.4]], 4);
    m.anden('Cumbre', [cumbre], { piso: PISO.ichu, h: 2.8 });
    m.gradas('Escalera', [{ x: -0.6, y: -10.6, w: 3, k: 13, paso: 0.98, abre: 0.5 }]);
    m.canal('Canales', [[[-2.4, -14.6], [-5.4, -14, 1], [-6.4, -10.6, 1], [-6.4, -6, 1], [-8.4, -3.4, 1], [-8.6, 4.4, 1]], [[2, -14.4], [5, -13.6, 1], [5.2, -9, 1], [8.8, -7, 1], [8.8, -2.6, 1], [5.8, 0, 1], [5.8, 4.4, 1]]], 0.75);
    m.pozas('Pozas', [[-0.4, -14.8, 1.9], [-13.6, -4, 1.2], [13.6, -6.6, 1.2]]);
    m.casas([[-7.6, -13.6, 0.7]]);
    const F = [en(FELINO, -14.2, 0.2, 0.72, true, 4), en(FELINO, 13.6, -0.6, 0.78, false, -10), en(FELINO, -10.2, -7.6, 0.56, false, -8), en(FELINO, 9.4, -10.2, 0.56, true, 8), en(RANA, 2.6, 1.6, 0.66)];
    m.anden('Felinos y rana', F, { piso: '#ece2cc', h: 0.9, muro: ['#5d5246', '#5d5246', '#5d5246'], paso: 0, canto: false });
    return { bg: bg({ a: SUELO.teja[0] }), layers: [...suelo.capas(), ...achica(m.capas(), 0.82, 0, -1.8), ...union(), ...pie('Piedra de Sayhuite', CANTO)] };
  } });
