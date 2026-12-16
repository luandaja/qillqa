// Abancay, fauna: el cola-espina de Apurímac (Synallaxis courseni), que solo vive en las laderas del valle del Apurímac y es el ave
// bandera del Santuario Nacional de Ampay. Gris entero, con la corona y el ala rojizas, y la cola tan larga como el cuerpo, de plumas
// en punta. Aquí es un cerro de andenes parado en una lomita sembrada: el ojo es una poza, el plumaje va sembrado y la cola son escaleras.
import { bg } from '../../../botones/templates/kit';
import { achica } from './_bordado';
import { BARRO, CANTO, maqueta, PISO, PIZARRA, sube, SUELO, terreno, union } from './_sayhuite';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

/** Ave rechoncha y baja, de cabeza metida en los hombros; se dibuja de perfil y se lleva a su sitio. */
const lleva = (f: readonly Nodo[]): Nodo[] => f.map(([x, y, q]): Nodo => q ? [x * 0.94 + 4, y * 0.98 + 0.2, 1] : [x * 0.94 + 4, y * 0.98 + 0.2]);
const CUERPO = lleva([[13.8, -6.4], [12.8, -9.8], [9.4, -12.2], [5, -12], [0.6, -10], [-4.4, -7.4], [-8.4, -4.4], [-9, -1.8], [-6, 2.6], [-0.6, 5.8], [5.4, 6.2], [10.8, 3.4], [13.6, -1.4]]);
const CORONA = lleva([[13.2, -9.4], [9.6, -12.4], [5, -12.3], [1, -10.4, 1], [4.4, -9], [9, -9]]);
const ALA = lleva([[6.6, -3.6], [4.4, -6.4], [-0.6, -6], [-6, -3.8], [-11.6, -2, 1], [-5.4, 0.8], [0.6, 1.8], [5.2, 0.2]]);
const ALA2 = lleva([[5.6, -4], [3.8, -6.2], [-0.2, -5.8], [-4.4, -3.6, 1], [0, -1.6], [4.2, -1.6]]);

/** Pluma de la cola: nace angosta, se abre y acaba en punta; el raquis va cortado en gradas. `c` = cuánto se arquea. */
const pluma = (x: number, y: number, u: number, v: number, w: number, k: number, c: number) => { const l = Math.hypot(u - x, v - y), nx = -(v - y) / l, ny = (u - x) / l, g = (t: number) => w * (0.62 + 0.5 * Math.sin(Math.min(1, t * 1.15) * 2.4)) * (t > 0.6 ? Math.sqrt(Math.max(0, (1 - t) / 0.4)) : 1), p = (t: number, s: number): Pt => { const d = g(t) * s + c * 4 * t * (1 - t); return [x + (u - x) * t + nx * d, y + (v - y) * t + ny * d]; }, T = [0, 0.2, 0.4, 0.6, 0.75, 0.88, 0.96];
  return { f: [...T.map((t) => p(t, 1)), p(1, 0), ...[...T].reverse().map((t) => p(t, -1))], g: Array.from({ length: k }, (_, i): Pt[] => { const t = 0.06 + (0.8 * i) / k, e = 0.4 / k; return [p(t, 0.72), p(t, -0.72), p(t + e, -0.72), p(t + e, 0.72)]; }) }; };

export default enRedondo({ order: 3, id: 'lug-abancay-cola-espina', name: 'Abancay, el cola-espina de Apurímac', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const suelo = maqueta(), m = maqueta(), P = [pluma(-2, -2.6, -20.4, -4, 0.8, 13, 0.6), pluma(-2, -2, -19.4, -0.6, 0.8, 12, -0.3), pluma(-2, -3.6, -22.6, -10.6, 0.95, 17, 1.1), pluma(-2, -3, -23, -6.4, 0.95, 17, 0.8)], T = SUELO.teja[1];
    suelo.surcos(T, [[[6, -22], [10.6, -18.6], [14.6, -16.4], [17.6, -14]]]);
    // laderas de andenes: el cañón, a la derecha
    const bajo = [terreno([[11.4, -30, 1], [13.4, -25.4], [16.8, -22], [20.4, -19.6], [22.6, -15.4], [23.6, -10.6], [30, -7, 1], [30, -30, 1]])];
    suelo.anden('Ladera baja', bajo, { piso: PISO.tierno, h: 1.6, junta: false }).mata('Sembrío tierno', '#7d9440', [contorno([[13.6, -28], [15.8, -24.6], [19, -21.8], [22, -19], [24, -15], [25, -10.6]], true, 5)], 1.6);
    const alto = [terreno([[16, -30, 1], [18, -27], [21.6, -23.4], [24.8, -19.6], [25.8, -15], [30, -11, 1], [30, -30, 1]])];
    suelo.anden('Ladera alta', alto, { piso: PISO.pasto, h: 1.5, junta: false }).siembra('Sembrío maduro', '#4f6a2c', alto);
    // el cerrito en que se para
    m.anden('Cerrito', [terreno([[-13, 12.6], [-9, 10.2], [0, 9], [10, 8.8], [18, 10.2], [21.4, 12.6], [17, 15], [8, 16], [-2, 16], [-10, 15]], 5)], { piso: PISO.pasto, h: 1.6, paso: 2.8, sombra: T }).mata('Sembrío del cerrito', '#6c8a3c', [contorno([[-9, 12.4], [-5, 11.2], [0, 10.8]], true, 5), contorno([[-6, 14.2], [2, 14.6], [10, 14.4], [16, 13]], true, 5)], 1.7);
    const patas: Pt[][] = [[[4.4, 5.4], [3, 8.4], [4, 11]], [[9.4, 5.4], [8.4, 8.4], [9.4, 11]]], dedos = [4, 9.4].flatMap((x): Pt[][] => [[[x, 10.9], [x + 2.5, 11.3]], [[x, 10.9], [x + 1.6, 12.3]], [[x, 10.9], [x - 1.7, 11.6]]]);
    m.raya('Patas', '#3a4347', 0.75, [...patas, ...dedos]);
    m.anden('Cola', P.map((p) => p.f), { piso: '#8b979f', h: 1, muro: PIZARRA, sombra: T, paso: 0 });
    m.masa('Cola, gradas', '#3a434a', P.flatMap((p) => p.g));
    m.anden('Pico', [terreno([[16.2, -8.4, 1], [18.4, -7.6], [21, -5.9, 1], [18.4, -5.7], [16.2, -5.6, 1]], 2)], { piso: '#46515a', h: 0.6, muro: PIZARRA, paso: 0 });
    const c = terreno(CUERPO, 5), c2 = sube(c, 1.6, 1), c3 = sube(c2, 1.7, 0.9), libre = (x: number, y: number) => !(x > 2 && y < -7) && !(x < 11.4 && y < 2.6 && y > -8);
    m.anden('Cuerpo', [c], { piso: '#7d8a93', h: 1.8, muro: PIZARRA });
    m.anden('Cuerpo, segundo andén', [c2], { piso: PISO.ceniza, h: 1.2, muro: PIZARRA, paso: 0 }).siembra('Plumaje de abajo', '#5d6972', [c2], { donde: libre, w: 0.85 });
    m.anden('Cuerpo, tercer andén', [c3], { piso: PISO.humo, h: 1.1, muro: PIZARRA, paso: 0 }).siembra('Plumaje de arriba', '#75828a', [c3, sube(c3, 1.5, 0)], { donde: libre, w: 0.9 });
    m.anden('Corona', [terreno(CORONA, 5)], { piso: PISO.teja, h: 1.1, muro: BARRO, paso: 0 });
    const a1 = terreno(ALA, 5), a2 = terreno(ALA2, 5);
    m.anden('Ala', [a1], { piso: '#a8482a', h: 1.5, muro: BARRO }).siembra('Ala sembrada', '#7a2f1a', [a1], { w: 0.9, paso: 1.25, donde: (x, y) => y > -2.2 && x > -4 });
    m.anden('Ala, andén de arriba', [a2], { piso: PISO.teja, h: 1.2, muro: BARRO, paso: 0 });
    m.pozas('Ojo', [[13.4, -6.5, 1.05]]); m.masa('Pupila', '#12171a', [[[12.8, -6.4], [13.4, -7.1], [14, -6.4], [13.4, -5.8]]]);
    return { bg: bg({ a: SUELO.teja[0] }), layers: [...suelo.capas(), ...achica(m.capas(), 0.82, -0.7, -3), ...union(), ...pie('Cola-espina de Apurímac', CANTO, { corre: 1.5 })] };
  } });
