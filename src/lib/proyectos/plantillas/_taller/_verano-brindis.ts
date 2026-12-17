import { boton, cada, caja, curva, lleva, linea, ov, pincelada, pon, text, type Layer, type Nodo } from './_b';
// Los compadres brindan: en cada botón, una mano y su caporal de chicha. El vaso llega justo al borde, así chocan al juntarlos.
const VIDRIO = '#cfe6df', CHICHA = '#e9a63a', CH2 = '#f3c467', ESP = '#fbeed2';
/** Vaso caporal: alto, boca ancha, fondo grueso. Su costado pasa por (29, 0), donde se tocan dos botones redondos. */
/** Puntos del vaso: `u` a lo ancho (-1 a 1), `v` a lo alto (0 boca, 1 base). */
const H = 38, BOCA = 12.2, BASE = 8.6, OX = 18.3;
const g = (u: number, v: number): Nodo => { const w = BOCA + (BASE - BOCA) * v; return [OX + u * w, -13 + v * H]; };
const es = (p: Nodo): Nodo => [p[0], p[1], 1];
export const brindis = (fondo: string, camisa: string, camisa2: string, piel: string, sombra: string, luz: string, una: string, espejo: boolean, letra: Layer[]) => (s: any) => {
  const m = (d: Nodo[]) => curva(espejo ? d.map(([x, y, e]): Nodo => e ? [-x, y, 1] : [-x, y]) : d), p = (d: [number, number, number][]) => pincelada(espejo ? d.map(([x, y, w]): [number, number, number] => [-x, y, w]) : d), X = (x: number) => espejo ? -x : x;
  return boton(s, fondo, () => [
    ...letra,
    // brazo y puño de la camisa, desde abajo a la izquierda
    pon('Manga', camisa, m([[-40, 22, 1], [-18, 10, 1], [-9, 26, 1], [-26, 42, 1], [-44, 42, 1]])), pon('Puño', camisa2, m([[-20.6, 10.6, 1], [-15.4, 7.6, 1], [-5.6, 24.4, 1], [-10.4, 27.8, 1]])),
    // palma, detrás del vaso
    pon('Mano, palma', sombra, m([[-16, 10.4, 1], [-10, 4], [-3, -2.4], [4, -5.4], [9, -4], [10, 8], [8, 19], [2, 22.6], [-7, 23.4, 1]])),
    // vaso
    pon('Vaso', VIDRIO, m([es(g(-1, 0)), es(g(1, 0)), es(g(1, 1)), g(0.6, 1.035), g(-0.6, 1.035), es(g(-1, 1))])),
    pon('Chicha', CHICHA, m([es(g(-0.9, 0.2)), es(g(0.9, 0.2)), es(g(0.86, 0.92)), g(0, 0.95), es(g(-0.86, 0.92))])),
    pon('Chicha, luz', CH2, m([es(g(0.34, 0.2)), es(g(0.72, 0.2)), es(g(0.68, 0.9)), es(g(0.34, 0.92))])),
    pon('Espuma', ESP, m([es(g(-0.92, 0.13)), g(-0.5, 0.1), g(0, 0.13), g(0.5, 0.1), es(g(0.92, 0.13)), g(0.9, 0.22), g(0.6, 0.25), g(0.3, 0.21), g(0, 0.26), g(-0.4, 0.22), g(-0.7, 0.26), g(-0.91, 0.21)])),
    linea('Filo del vaso', '#ffffff', 0.7, m([es(g(-0.97, 0.02)), es(g(0.97, 0.02))])),
    // dedos que rodean el vaso y pulgar adelante
    pon('Dedos', piel, [[-5.2, 0], [1, 1], [7.2, 1], [13, 0.2]].map(([y, d], i) => m([[2.6, y + 1.4], [7, y - 0.6], [13, y - 1.2], [18.6 + d, y - 0.6], [21.4 + d - i * 0.5, y + 1.8], [20.6 + d - i * 0.5, y + 4.4], [16, y + 5.2], [9, y + 5], [3, y + 6]]))),
    pon('Dedos, sombra', sombra, [[-5.2, 0], [1, 1], [7.2, 1]].map(([y, d]) => p([[4, y + 5.8, 0.5], [11, y + 5.6, 0.9], [18.4 + d, y + 5.2, 0.3]]))),
    pon('Uñas', una, [[-5.2, 0], [1, 1], [7.2, 1], [13, 0.2]].map(([y, d], i) => m([[18.2 + d - i * 0.5, y + 0.4], [20.6 + d - i * 0.5, y + 0.9], [20.8 + d - i * 0.5, y + 2.9], [18.4 + d - i * 0.5, y + 3.2], [17.6 + d - i * 0.5, y + 1.8]]))),
    pon('Mano', piel, m([[-16, 10.4, 1], [-11, 4.4], [-6, -2.6], [-1.6, -8.6], [2.4, -12.4], [5.6, -12.2], [6, -8.6], [4, -3.4], [4.4, 1.4], [5.6, 8], [5, 15], [1.8, 20.6], [-7, 23.6, 1]])),
    pon('Mano, luz', luz, [p([[-1.2, -7.4, 0.4], [1.4, -10.2, 1.6], [4, -11.2, 0.6]]), p([[-10.6, 6.4, 0.3], [-6.6, 0.6, 1.7], [-3, -4.6, 0.3]])]),
    pon('Mano, sombra', sombra, [p([[4.2, -2.6, 0.2], [2.4, 2.4, 0.9], [2.6, 7.4, 0.2]]), p([[-12.4, 12.6, 0.2], [-8, 17.4, 0.8], [-6.6, 22, 0.3]])]),
  ] as Layer[]);
};
