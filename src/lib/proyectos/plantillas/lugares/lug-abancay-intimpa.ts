// Abancay, flora: la intimpa (Podocarpus glomeratus), el «árbol del sol» del Santuario Nacional de Ampay. Visto en fotos de iNaturalist
// tomadas en Apurímac: tronco corto y grueso que se parte bajo en brazos largos y torcidos, copa rala más alta que ancha, con cielo
// y ramas a la vista, y hojas angostas en punta, apretadas a lo largo de ramillas que miran hacia arriba y afuera. Nada de copas
// redondas: la silueta la hacen las ramillas, talladas en relieve como el resto de la maqueta (grueso en sombra abajo a la derecha);
// el tronco es muro de barro, con sus hiladas.
import { bg } from '../../../botones/templates/kit';
import { BARRO, maqueta, PISO, SUELO, terreno, union } from './_sayhuite';
import { achica, pasos } from './_bordado';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

/** Brazo que se adelgaza: el cuerpo y su lado en sombra. */
const brazo = (eje: readonly Nodo[], a: number, b: number): [Pt[], Pt[]] => {
  const q = pasos(contorno(eje, true, 6), 1.1), w = (t: number) => (a + (b - a) * Math.pow(t, 0.75)) / 2, va = (f: number): Pt[] => q.map(({ x, y, nx, ny, t }) => [x + nx * w(t) * f, y + ny * w(t) * f]);
  return [[...va(1), ...va(-1).reverse()], [...va(1), ...va(0.15).reverse()]];
};
/** Ramilla de una pieza: un eje que se curva hacia arriba y hojas angostas en punta a los dos lados, cortas al nacer y abiertas. */
const ramilla = (x: number, y: number, g: number, largo: number, l: number): Pt[] => {
  const k = Math.max(3, Math.round(largo / 0.98)), iz: Pt[] = [], de: Pt[] = [], d = largo / k, giro = Math.sin(-Math.PI / 2 - g) * 0.055; let a = g, u = x, v = y;
  for (let i = 0; i < k; i++) { const t = i / k, abre = 0.92 - 0.42 * t, m = l * (0.62 + 0.5 * Math.sin(0.5 + t * 2.2)), c = Math.cos(a), s = Math.sin(a);
    iz.push([u + s * 0.2, v - c * 0.2], [u + Math.cos(a - abre) * m, v + Math.sin(a - abre) * m]); de.push([u - s * 0.2, v + c * 0.2], [u + c * d * 0.5 + Math.cos(a + abre) * m, v + s * d * 0.5 + Math.sin(a + abre) * m]); u += c * d; v += s * d; a += giro; }
  const n = (q: number): Pt => [u + Math.cos(a + q) * 0.42, v + Math.sin(a + q) * 0.42], h = (q: number): Pt => [u + Math.cos(a + q) * l * 0.85, v + Math.sin(a + q) * l * 0.85];
  return [...iz, n(-0.6), h(-0.3), n(-0.15), h(0.02), n(0.2), h(0.34), n(0.6), ...de.reverse()];
};
/** Mechón: ramillas en abanico desde la punta de una rama. `g` hacia dónde mira, `abre` cuánto, en grados. */
type Mechon = readonly [x: number, y: number, g: number, abre: number, k: number, largo: number];

export default enRedondo({ order: 3, id: 'lug-abancay-intimpa', name: 'Abancay, la intimpa', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const suelo = maqueta(), m = maqueta(), r = azar(12);
    const mechones = (ms: readonly Mechon[]) => ms.flatMap(([x, y, g, abre, k, largo]) => Array.from({ length: k }, (_, i) => { const a = ((g + (k > 1 ? (i / (k - 1) - 0.5) * abre : 0)) * Math.PI) / 180 + r(-0.1, 0.1), e = r(0.2, 1); return ramilla(x + Math.cos(a) * e, y + Math.sin(a) * e, a, largo * r(0.82, 1.12), r(2.1, 2.5)); }));
    /** El árbol entero, más angosto que alto. */
    const alto = (fs: readonly (readonly Pt[])[]) => fs.map((f) => f.map(([x, y]): Pt => [x * 0.85, y]));
    const baja = (fs: readonly Pt[][], d: number) => fs.map((f) => f.map(([x, y]): Pt => [x + d * 0.5, y + d]));
    suelo.surcos(SUELO.ichu[1], [[[8, -22], [15, -20], [20.8, -16], [24, -11]], [[14, -16], [18.4, -12.6], [21.6, -8]], [[-24, -8], [-21, -5], [-18.8, -1.8]]]);
    // andén donde crece, con su muro
    m.anden('Andén', [terreno([[-19, 10.4], [-14, 8], [-4, 7], [6, 7], [15, 8.2], [19.4, 10.6], [14, 12.8], [4, 13.6], [-6, 13.6], [-15, 12.6]], 5)], { piso: PISO.pasto, h: 1.5, paso: 2.6, sombra: SUELO.ichu[1] });
    m.masa('Sombra del árbol', '#6c8a3c', [terreno([[-4, 11.8], [1, 10.4], [8, 9.4], [13, 9.2], [15.6, 10], [12, 11.2], [6, 12], [1, 12.7]], 5)]);
    m.mata('Ichu', '#6c8a3c', [contorno([[-16, 10.6], [-11, 10], [-7, 10.6]], true, 5), contorno([[-13, 12], [-9, 12.2], [-6, 12.8]], true, 5)], 1.7);
    m.masa('Follaje de atrás', '#3f5427', alto(mechones([[1.91, -11.4, -90, 220, 7, 5.2], [-5.57, -8.4, -120, 190, 5, 4.4], [7.31, -8.6, -50, 190, 6, 4.6], [4.87, -12.4, -40, 120, 4, 4.4], [-8.18, -0.6, -170, 160, 4, 3.6], [8.5, -1.8, -30, 170, 4, 3.6]])));
    // tronco corto que se parte bajo y sigue, torcido, dentro de la copa
    const bs = [
      brazo([[-1.2, 11.6], [-1, 9.2], [-2, 5.4], [-0.52, 1.4], [1.57, -3.4], [0.87, -8.4], [2.26, -13], [2.96, -17]], 5.4, 0.5), brazo([[-1.2, 7.2], [-4.6, 3.8], [-4.35, -0.6], [-6.26, -4.8], [-5.74, -10]], 3, 0.5),
      brazo([[-0.4, 2.4], [2.96, -0.2], [4.7, -4], [7.31, -6.6], [8, -10.6]], 2.4, 0.5), brazo([[-4.35, 1.2], [-6.61, 0.9], [-8.7, -0.8]], 1.3, 0.4), brazo([[4, -2], [6.44, -1.2], [9.05, -2.2]], 1.3, 0.4), brazo([[1.3, -5], [-1.22, -8], [-1.91, -12.4]], 1.2, 0.4), brazo([[1.57, -10], [4.35, -12.4], [5.39, -15.6]], 0.9, 0.4),
    ];
    m.masa('Tronco', BARRO[0], alto([terreno([[-7, 12.2, 1], [-4.4, 10.9], [-3.5, 8.6], [-3, 7, 1], [0.2, 7, 1], [1.2, 8.6], [2.8, 10.6], [5.8, 11.6, 1], [2.6, 11.7], [1.2, 12.3, 1], [-0.8, 11.9], [-2.8, 12.4, 1], [-4, 11.9]], 4), ...bs.map((b) => b[0])]));
    m.masa('Tronco en sombra', BARRO[1], alto([terreno([[-0.4, 8.6, 1], [0.6, 8, 1], [1.4, 9], [2.8, 10.6], [5.8, 11.6, 1], [2.6, 11.7], [1.2, 12.3, 1], [0.2, 11.2]], 4), ...bs.map((b) => b[1])]));
    m.raya('Corteza', BARRO[2], 0.24, alto([[[-3.6, 10], [-1.4, 10.6], [1.6, 9.9]], [[-3, 7.9], [-1, 8.4], [0.9, 7.9]], [[-3.4, 5.9], [-1.8, 6.4], [0.1, 5.9]], [[-2.4, 3.6], [0.4, 3.9]], [[-4.9, 3.6], [-3.9, 2.8]], [[-5, 1], [-3.7, 0.9]], [[1.6, 2.2], [1.2, 0.6]], [[3.5, 0.2], [2.5, -0.7]], [[-0.9, 0.8], [0.9, 0.6]], [[0.2, -1.8], [1.9, -1.6]], [[-2.1, 10.4], [-2, 8.2], [-1.6, 6.5]]]));
    // follaje de adelante: mechones de distinto tamaño, con su grueso en sombra, que dejan ver cielo y rama
    const medio = alto(mechones([[2.44, -13.6, -90, 210, 7, 5], [-5.57, -9, -115, 180, 5, 4.2], [-8.53, -0.6, -155, 190, 5, 3.8], [-1.91, -11.6, -115, 120, 3, 3.8], [7.83, -9.2, -65, 190, 6, 4.4], [8.8, -2, -35, 170, 5, 3.4], [0.7, -6.4, -75, 220, 5, 3.6], [5.22, -14.4, -45, 100, 3, 3.8]]));
    const luz = alto(mechones([[1.74, -14.4, -105, 110, 4, 4.2], [-6.09, -8.8, -135, 90, 3, 3.6], [-8, -1.2, -135, 90, 3, 3.2], [7.31, -9.6, -100, 100, 3, 3.8], [8.53, -2.4, -85, 90, 2, 3.2], [0.35, -6.4, -110, 100, 3, 3]]));
    m.masa('Follaje, grueso', '#344722', baja(medio, 0.9)).masa('Follaje', '#6f8f3d', medio).masa('Follaje a la luz, grueso', '#4b612d', baja(luz, 0.6)).masa('Follaje a la luz', PISO.tierno, luz);
    return { bg: bg({ a: SUELO.ichu[0] }), layers: [...suelo.capas(), ...achica(m.capas(), 0.88, 0, -1.8), ...union(), ...pie('Intimpa del Ampay', '#344722')] };
  } });
