// Abancay, gastronomía: el tallarín hecho en casa. El INEI lo describe para Apurímac servido con estofado de gallina, kapchi de chuño o
// rocoto relleno, y queso rallado. Aquí el plato es la piedra: los fideos son andenes de surcos largos, el jugo del estofado se
// junta en una poza y baja por canales, y el rocoto relleno es un cerro aparte con su tapa.
import { bg } from '../../../botones/templates/kit';
import { achica } from './_bordado';
import { BARRO, CANTO, cinta, maqueta, MIGA, MONTE, PISO, ruedo, SUELO, terreno, union } from './_sayhuite';
import type { Nodo } from './_dibujo';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 3, id: 'lug-abancay-tallarin', name: 'Abancay, el tallarín de casa', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const suelo = maqueta(), m = maqueta(), F = { piso: '#eec25c', muro: MIGA, paso: 0, canto: '#f9e2a0', filo: 0.3 }, S = '#b98228';
    suelo.surcos(SUELO.ichu[1], [[[6, -22], [14, -20.4], [20.6, -16.4], [24, -11.6]], [[-24.4, -10.4], [-22, -8], [-20.2, -5]]]);
    m.masa('Sombra del plato', SUELO.ichu[1], [ruedo(0.9, 4, 21.2, 11.4, 40)]);
    m.anden('Plato', [ruedo(0, -2.2, 21.6, 13, 44)], { piso: PISO.teja, h: 3, muro: BARRO, paso: 3 });
    m.masa('Fondo del plato', BARRO[1], [ruedo(0, -1.6, 18.8, 10.8, 40)]);
    // fideos: cintas de terreno, con sus surcos, que se montan unas sobre otras
    const fideo = (n: string, h: number, ejes: Nodo[][]) => { const c = ejes.map((e) => cinta(e, 1.5)); m.anden(n, c.map((x) => x.f), { ...F, h }).raya(`${n}, surcos`, S, 0.26, c.flatMap((x) => x.s)); };
    m.masa('Fideos, hondo', MIGA[1], [terreno([[-15.6, -1], [-12, -7.6], [0, -10], [12, -7.8], [15.8, -1], [11, 5], [0, 7], [-11, 5]], 5)]);
    fideo('Fideos de atrás', 1.2, [[[-14.6, 3.4], [-15.6, -2.4], [-11, -7.6], [-2, -10], [8, -9], [14.4, -4.4], [15, 2]]]);
    fideo('Fideos de los lados', 1.2, [[[-4, -9.4], [-11, -5.8], [-12.6, -0.4], [-8, 3.6], [1, 4], [9, 2]], [[13.8, -4], [14, 1.4], [8.4, 5], [1, 5.4]]]);
    fideo('Fideos de adelante', 1.3, [[[-15, -0.4], [-12, 4.6], [-4, 6.9], [5, 6.8], [12.6, 4.4], [15.4, 0]], [[-9, -4], [-7.4, 0.4], [-1, 2.2], [6.4, 0.6], [9, -3]]]);
    fideo('Fideo suelto', 1.1, [[[-13, 1.6], [-8.4, 4.8], [-2.4, 2.6], [0.6, 5.6], [6.4, 6.4]]]);
    // estofado: presa de gallina en su jugo, con zanahoria y alverjas
    m.anden('Jugo', [terreno([[-11.4, -5], [-9, -9.4], [-2, -11], [4.4, -8.4], [4.6, -4], [0, -0.6], [-6, -0.8]], 5)], { piso: '#9c2f1c', h: 1, muro: MIGA, paso: 0 });
    const presa = terreno([[-9.6, -3.6], [-9.4, -5.8], [-6.2, -7.2], [-3.4, -10.6], [0.8, -11.4], [3.6, -8.8], [2.8, -5.4], [-1, -3.6], [-5, -3.4], [-7.6, -2.4]], 5), presa2 = terreno([[-5, -7.6], [-2.8, -10.8], [0.4, -11.6], [2, -9.8], [0.6, -7.6], [-2.4, -6.8]], 5);
    m.anden('Presa de gallina', [presa], { piso: '#b5682f', h: 1.7, muro: BARRO, junta: false }).anden('Presa, andén de arriba', [presa2], { piso: '#d08a45', h: 1, muro: BARRO, paso: 0 });
    m.anden('Zanahoria', [ruedo(-1.6, -1.4, 1.7, 1.1, 14), ruedo(3, -2.8, 1.5, 1, 14)], { piso: '#e5812c', h: 0.7, muro: BARRO, paso: 0, filo: 0.28 });
    m.masa('Alverjas', PISO.pasto, [ruedo(-5.2, -0.8, 0.75, 0.65, 9), ruedo(0.8, -1.4, 0.75, 0.65, 9), ruedo(-10, -7, 0.75, 0.65, 9), ruedo(4.4, -6, 0.75, 0.65, 9)]);
    // rocoto relleno: cerro rojo con su tapa y el queso que chorrea
    const r = terreno([[5, -3], [7, -6.4], [11, -7.2], [15, -5.6], [16.6, -1.8], [14.4, 1], [10, 1.8], [6.4, 0.6]], 5), tapa = terreno([[6.8, -7.4], [9, -9.6], [12.4, -9.4], [14.8, -7.4], [13.4, -5.6], [10.6, -5], [8, -5.6]], 5);
    m.anden('Rocoto', [r], { piso: '#c3341f', h: 2.6, muro: ['#9c2416', '#701a10', '#4b1f15'], junta: false });
    m.masa('Queso', CANTO, [terreno([[6.4, -5.4], [9, -6.4], [13, -6.2], [15.4, -4.4], [14.8, -1.6], [13.6, 0.2], [12.8, -2], [11, -2.2], [10.2, 1.2], [9, -1.8], [7.4, -2.4]], 4)]);
    m.anden('Rocoto, tapa', [tapa], { piso: '#d8452a', h: 1.6, muro: ['#9c2416', '#701a10', '#4b1f15'], paso: 0 });
    m.raya('Rabito', MONTE[0], 1, [[[10.8, -7.6], [11.2, -10], [12.6, -11.4]]]);
    return { bg: bg({ a: SUELO.ichu[0] }), layers: [...suelo.capas(), ...achica(m.capas(), 0.86, 0, -2.6), ...union(), ...pie('Tallarín de casa', '#4b1f15')] };
  } });
