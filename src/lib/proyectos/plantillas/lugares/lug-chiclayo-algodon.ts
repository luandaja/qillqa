// Chiclayo, flora: el algodón nativo (Gossypium barbadense) de Mórrope, Pacora, Monsefú e Íllimo, con quince colores naturales, del blanco a
// los pardos (Andina). Visto en fotos (Commons, Starr-110215-1299): el copo abierto cuelga en tres mechones bajo sus brácteas secas; la hoja
// lleva tres lóbulos largos en punta; la flor, cinco pétalos con mancha roja al pie. Armado como joya de taller lambayecano: una
// planta de lámina, simétrica, y de cada rama un colgante.
import type { Template } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { cinta, CONCHA, mete, fondo, mosaico, ORO, PARDO, RESINA, SPONDYLUS, taller, TURQUESA, union } from './_orfebre';
import { pie } from './_pie';
import { disco, figura, lleva } from './_sillar';

const LADO: Nodo[] = [[0, 0, 1], [-0.8, -1.7], [0.6, -3.6], [3, -5.4], [6.6, -7.8, 1], [6.8, -5], [6.2, -2.9, 1], [9, -2.6], [11.4, -1.5]];
const HOJA: Nodo[] = [...LADO, [14.6, 0, 1], ...LADO.slice(1).reverse().map(([x, y, e]): Nodo => e ? [x, -y, 1] : [x, -y])];
const NERVIOS: Pt[][] = [[[0.8, 0], [12, 0]], [[1, -0.5], [5.7, -6.4]], [[1, 0.5], [5.7, 6.4]]];
/** Un mechón: gota de borde ondeado, como sale la fibra del casillero. */
const MECHON: Nodo[] = [[0, -3.2], [1.2, -2.7], [1.5, -1.5], [2, -0.6], [1.85, 0.7], [2.15, 1.7], [1.5, 2.8], [0.7, 3.2], [0, 3.8], [-0.7, 3.2], [-1.5, 2.8], [-2.15, 1.7], [-1.85, 0.7], [-2, -0.6], [-1.5, -1.5], [-1.2, -2.7]];
const CAPUCHA: Nodo[] = [[-0.6, -2.2, 1], [0.6, -2.2, 1], [1.4, -1.5], [3, -0.9], [4.5, 0.7, 1], [2.9, 0.5], [2.5, 2.2, 1], [1.2, 0.9], [0, 2.9, 1], [-1.2, 0.9], [-2.5, 2.2, 1], [-2.9, 0.5], [-4.5, 0.7, 1], [-3, -0.9], [-1.4, -1.5]];
const LADOS = [1, -1] as const;

export default { order: 10, id: 'lug-chiclayo-algodon', name: 'Chiclayo, el algodón nativo', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const t = taller(53, 0.06);
    t.encaja(0.8, 0, -6);
    const rama = (...c: Nodo[]) => LADOS.map((m) => cinta(contorno(c.map(([x, y]): Nodo => [x * m, y]), true, 5), 1.3, 0.9));
    // planta: ramas en arco y tronco que se abre sobre una media luna, la misma hoja del tumi
    t.repuja('Ramas', [...rama([0, -6], [3.4, -10.4], [8.6, -13.6], [13, -19.6], [15.4, -17.6]), ...rama([0, 4.6], [4.4, 3.4], [9.4, 1.4], [13.6, -0.6], [15.2, 1.6])], { w: 0.36 });
    const tronco = figura([[-0.9, -10.6, 1], [0.9, -10.6, 1], [1, 0], [1.3, 8], [2.4, 11, 1], [9.6, 11, 1], [8.4, 13.6], [4.6, 15.3], [0, 15.8], [-4.6, 15.3], [-8.4, 13.6], [-9.6, 11, 1], [-2.4, 11, 1], [-1.3, 8], [-1, 0]], 4);
    t.lamina([tronco], 0.62); t.puntos([...Array.from({ length: 8 }, (_, i): Pt => [0, -7 + i * 2.2]), ...Array.from({ length: 11 }, (_, i): Pt => [-6.5 + i * 1.3, 12.1])], 0.27);
    t.engasta('Media luna, turquesas', [-3.6, 0, 3.6].map((x) => disco(x, x ? 13.7 : 14, 0.6, 10)), TURQUESA[2], { aro: 0.2 });
    // hojas: marco de lámina y turquesa adentro
    const H = LADOS.flatMap((m) => [[1.2, -3.6, -14, 0.92], [1.3, 7, 12, 0.58]].map(([x, y, g, s]) => ({ m, x: x * m, y, g: m > 0 ? g : 180 - g, s })));
    const hojas = H.map(({ x, y, g, s }) => figura(lleva(HOJA, x, y, g, s), 4));
    t.repuja('Hojas', hojas, { w: 0.4 }); t.echa('Hojas, junta', ORO[3], hojas.map((f) => mete(f, 0.55))); t.echa('Hojas, turquesa', TURQUESA[0], hojas.map((f) => mete(f, 0.68)));
    t.echa('Nervios', ORO[1], H.flatMap(({ x, y, g, s }) => NERVIOS.map((c) => cinta(lleva(c, x, y, g, s) as unknown as Pt[], 0.5, 0.25))));
    // copos: tres mechones de concha bajo la capucha de brácteas
    const COPOS = [[15.2, -12.6, 1.02, CONCHA, 'Copo blanco'], [15.4, 6, 0.98, PARDO, 'Copo pardo']] as const;
    for (const k of [[-1, 1], [0]]) for (const [X, Y, s, p, n] of COPOS) { const en = (m: number, d: number) => [X * m + d * 2.5 * s, Y + (d ? 0.4 : 1.4) * s, -d * 20, s] as const;
      t.engasta(n, LADOS.flatMap((m) => k.map((d) => figura(lleva(MECHON, ...en(m, d)), 2))), k.length > 1 ? p[1] : p[0], { aro: 0.26 });
      t.echa(`${n}, fibra`, p === PARDO ? '#7c4a28' : '#c9b592', LADOS.flatMap((m) => k.flatMap((d) => [[[-0.9, -0.6], [0, 0.1], [0.9, -0.6]], [[-1, 1.1], [0, 1.8], [1, 1.1]]].map((c) => cinta(contorno(lleva(c as unknown as Nodo[], ...en(m, d)), true, 3), 0.26))))); }
    t.repuja('Brácteas', COPOS.flatMap(([X, Y, s]) => LADOS.map((m) => figura(lleva(CAPUCHA, X * m, Y - 2.8 * s, 0, s), 3))), { w: 0.4 });
    // flor de frente, arriba, como el remate de una corona
    const FY = -14.9, PET: Nodo[] = [[0.5, 0, 1], [2, -2], [4.3, -2.9], [6, -1.9], [6.3, 0], [6, 1.9], [4.3, 2.9], [2, 2]], V = [0, 1, 2, 3, 4].map((i) => i * 72 - 90), petalos = V.map((g) => figura(lleva(PET, 0, FY, g), 4));
    t.lamina(petalos, 0.75, ORO, ORO[1]); t.echa('Mancha roja', SPONDYLUS[0], V.map((g) => figura(lleva([[0.8, 0, 1], [2, -1.05], [3.6, -0.6], [3.1, 0], [3.6, 0.6], [2, 1.05]], 0, FY, g), 2)));
    t.echa('Centro, aro', ORO[3], [disco(0, FY, 1.25, 14)]); t.echa('Centro', ORO[0], [disco(0, FY, 0.95, 12)]);
    // discos que penden de las ramas
    t.penden(LADOS.flatMap((m): Pt[] => [[m * 7.4, -12.6], [m * 8.6, 2]]), 0.95, 0.9);
    return { bg: fondo('cinabrio'), layers: [...mosaico('cinabrio'), ...t.capas(), ...union(), ...pie('Algodón nativo', ORO[0], { cantonera: RESINA, filo: ORO[1] })] };
  } } satisfies Template;
