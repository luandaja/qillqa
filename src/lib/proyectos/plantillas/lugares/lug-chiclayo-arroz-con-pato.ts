// Chiclayo, gastronomía: el arroz con pato a la chiclayana, que sale verde por el culantro (Andina, Día de la Gastronomía Lambayecana; la misma
// nota cuenta que el pato ya estaba en la mesa mochica y chimú). No va el plato servido: va lo que lo hace. El pato entero, en lámina, con el
// ojo y la quietud de la orfebrería sicán (mirada la cabeza de pato de oro del Museo Brüning); el ala engastada por hiladas, como las aves
// de las orejeras; bajo las patas, el arroz: plaquitas verdes en galones, como la banda del vaso sicán; y a los lados, el culantro.
import type { Template } from '../../../botones/templates/kit';
import type { Nodo, Pt } from './_dibujo';
import { cinta, COBRE, CONCHA, hilera, LAPIS, mete, fondo, mosaico, ORO, RESINA, rueda, SPONDYLUS, taller, TURQUESA, union, VERDE } from './_orfebre';
import { pie } from './_pie';
import { bloque, disco, figura, lleva } from './_sillar';

const SILUETA: Nodo[] = [[14.1, -18.2, 1], [13, -20.4], [10.4, -21.8], [7.4, -21.4], [5.2, -19.4], [4.8, -16.4], [5.6, -13.4], [5, -10.8], [2, -9.2], [-4, -8.6], [-10.6, -7.6], [-15.6, -7.8], [-20.6, -9, 1], [-20.2, -5.4, 1], [-21.6, -4, 1], [-18.6, -1.4, 1], [-18.8, 0.6, 1], [-14.4, 1.6], [-9.6, 4.4], [-3.4, 6], [3.4, 6], [9, 4.6], [13, 1.6], [14.8, -2.4], [14.2, -6.2], [12.4, -9.4], [12.2, -11.8], [13.6, -13.8, 1]];
const PICO: Nodo[] = [[13.4, -18.7, 1], [15.4, -17.7], [17.8, -16.9], [20.6, -16.6], [21.7, -15.4], [20.6, -14], [17.4, -13.6], [13.5, -12.9, 1]];

export default { order: 10, id: 'lug-chiclayo-arroz-con-pato', name: 'Chiclayo, el arroz con pato', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const t = taller(41, 0.056), cuerpo = figura(SILUETA, 4);
    t.encaja(0.86, 2, 3.2);
    // culantro: tallo de oro y hojas en abanico de tres lóbulos, en piedra verde
    const ABANICO: Nodo[] = [[0, 0, 1], [1.3, -1.5], [2.5, -1.9], [2.7, -0.95, 1], [3.8, -0.75], [3.8, 0.75], [2.7, 0.95, 1], [2.5, 1.9], [1.3, 1.5]];
    const ramo = (x: number, y: number, m: number, s: number) => { const n = (u: number, v: number): Pt => [x + u * m * s, y + v * s];
      t.echa('Culantro, tallos', ORO[1], [cinta([n(0, 0), n(0.3, -5), n(0, -9.4)], 0.6, 0.4), cinta([n(0.15, -2.2), n(1.4, -4), n(2.2, -5)], 0.45), cinta([n(0.2, -3.4), n(-1.2, -5.2), n(-2, -6)], 0.45)]);
      return [[0, -9, -90], [2.1, -4.8, -50], [-1.9, -5.8, -130]].map(([u, v, g]) => figura(lleva(ABANICO, ...n(u, v), m > 0 ? g : 180 - g, s * 0.95), 3)); };
    t.engasta('Culantro', [...ramo(18, 7.6, 1, 0.62), ...ramo(-17.8, 7.6, -1, 0.5)], VERDE[2], { aro: 0.26 });
    // patas palmeadas y pico, en cobre
    const pata = (x: number): Pt[] => figura([[x - 0.75, 4.6, 1], [x + 0.75, 4.6, 1], [x + 0.7, 7.2], [x + 2, 8], [x + 4.4, 8.4, 1], [x + 3.4, 8.9], [x + 4, 9.8, 1], [x + 2, 9.4], [x + 1.4, 10, 1], [x - 0.3, 9], [x - 2.2, 9.3, 1], [x - 0.9, 8], [x - 0.6, 7]], 2);
    t.repuja('Patas', [pata(-2.6), pata(5)], { p: COBRE, w: 0.4 }); t.lamina([figura(PICO, 4)], 0.6, COBRE);
    // el pato: una sola lámina, doble línea y puntos por todo el borde
    t.lamina([cuerpo], 1.05); t.puntos(hilera(mete(cuerpo, 1.75), 1.35).filter(([x, y]) => !(x > 11 && y < -13) && x > -15.5), 0.27);
    // cola: tres surcos que la abren en plumas
    t.surco('Cola', [[[-14.8, -5.2], [-18.9, -6.9]], [[-14.8, -3.6], [-19.6, -4.4]], [[-14.6, -1.9], [-17.4, -1.6]]], 0.3);
    // ala: hombro de turquesa, cobijas, espejo de concha y remeras de lapislázuli
    const ala = figura([[9.4, -2.6], [8.2, -5.6], [4.6, -7], [-1, -6.8], [-7, -5.8], [-14, -3.8, 1], [-9, 0.4], [-3, 3], [3, 3.8], [7.6, 2.2]], 5);
    t.echa('Ala, surco', ORO[3], [mete(ala, -0.28)]); t.echa('Ala, filo', ORO[0], [ala]); t.echa('Ala, campo', ORO[2], [mete(ala, 0.34)]);
    const teja = (x: number, y: number, l: number, w: number, g = 0): Pt[] => figura(lleva([[0, -w / 2, 1], [0, w / 2, 1], [-l * 0.6, w / 2], [-l, 0], [-l * 0.6, -w / 2]], x, y, g), 3);
    t.engasta('Ala, cobijas', [-4.35, -2.3, -0.25, 1.8].map((y, i) => teja(4 + [-0.2, 0.2, 0.2, -0.2][i], y, 2.6, 1.6)), TURQUESA[0], { aro: 0.24 });
    t.engasta('Ala, espejo', [-4.2, -2.3, -0.4, 1.4].map((y, i) => teja(0.5 - i * 0.05, y, 2.9, 1.5, [4, 1, -2, -6][i])), CONCHA[2], { aro: 0.24 });
    t.engasta('Ala, remeras', [[-3.1, -4.15, 7.4, 5], [-3.2, -2.5, 8.6, 1], [-3.2, -0.85, 6.6, -7], [-3.2, 0.75, 4.2, -17]].map(([x, y, l, g]) => teja(x, y, l, 1.15, -g)), LAPIS[0], { aro: 0.22 });
    t.engasta('Hombro', [disco(6.9, -1.5, 1.25, 18)], TURQUESA[2], { aro: 0.34 }); t.puntos(rueda(6.9, -1.5, 2.05, 14), 0.2);
    // cabeza: carúncula de spondylus y ojo almendrado
    t.echa('Pico, surco', COBRE[4], [cinta([[14.2, -14.9], [17.6, -14.9], [20.6, -15.2]], 0.3, 0.2)]); t.echa('Narina', COBRE[4], [disco(16.2, -16.5, 0.32, 8)]);
    t.engasta('Carúncula', [figura([[12.6, -18.7], [13.9, -18.9], [14.5, -17.2], [14.4, -15], [13.9, -13.2], [12.5, -13.4], [12.9, -15.6]], 3)], SPONDYLUS[0], { aro: 0.2 });
    t.ojo(9.6, -17, 1.35);
    // collar de turquesas con sus discos
    t.surco('Collar', [[[5.9, -12.3], [9, -11.3], [12, -12.1]], [[5.4, -10.1], [9, -8.7], [12.2, -9.5]]], 0.28);
    t.engasta('Collar, turquesas', [[6.9, -11], [8.9, -10.1], [11, -10.5]].map(([x, y]) => disco(x, y, 0.55, 10)), TURQUESA[2], { aro: 0.2 });
    // el arroz: plaquitas en galones, del filete del zócalo para arriba
    t.encaja(1); t.lamina([bloque(-29, 8.9, 29, 13)], 0.55, ORO, RESINA);
    const grano = (x: number, y: number, g: number): Pt[] => figura(lleva([[-0.95, 0.06], [-0.45, -0.37], [0.5, -0.34], [0.95, 0], [0.45, 0.37], [-0.5, 0.34]], x, y, g, 0.92), 1), G: Pt[][][] = [[], [], []];
    for (let i = 0; i < 33; i++) for (let j = 0; j < 2; j++) G[(i * 2 + j * 5 + (i % 4 === 0 ? 1 : 0)) % 3].push(grano(-25.6 + i * 1.6, 10.2 + j * 1.1, j % 2 ? -38 : 38));
    G.forEach((g, i) => t.echa(['Arroz', 'Arroz, plaquita oscura', 'Arroz, plaquita clara'][i], VERDE[i], g));
    return { bg: fondo('cinabrio'), layers: [...mosaico('cinabrio'), ...t.capas(), ...union(), ...pie('Arroz con pato', ORO[0], { cantonera: RESINA, filo: ORO[1] })] };
  } } satisfies Template;
