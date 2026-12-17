import { boton, cada, caja, curva, linea, n, ov, pincelada, pon, redonda, text, type Layer, type Nodo } from '../_taller/_b';
import { rayas } from '../_taller/_estudio-grabado';
// heráldica de obra, a dos tintas: el casco de cimera, el nivel de faja y la plomada cayendo a plomo al centro
const G = '#7a1830', C = '#f8ecd2';
const ESC: Nodo[] = [[-18.6, -7.6, 1], [18.6, -7.6, 1], [18.8, 4], [16, 15], [9, 22.4], [0, 27.4, 1], [-9, 22.4], [-16, 15], [-18.8, 4]];
const DOMO: Nodo[] = [[-13.4, -10.6, 1], [-13.2, -16], [-9.4, -22.2], [-3.6, -25.2], [3.6, -25.2], [9.4, -22.2], [13.2, -16], [13.4, -10.6, 1], [0, -8.8]], ALA: Nodo[] = [[-16.8, -9.4, 1], [-14.2, -11.8], [0, -10], [14.2, -11.8], [16.8, -9.4, 1], [10, -6.9], [0, -6.2], [-10, -6.9]];
const SOMBRA: Nodo[] = [[4.2, -10, 1], [13.1, -11, 1], [13, -16], [9.4, -22.2], [4.4, -24.8, 1], [7, -19], [7.6, -14]], NERVIO: Nodo[] = [[-2.5, -9.6, 1], [-2.8, -18], [-2.2, -26], [0, -26.8], [2.2, -26], [2.8, -18], [2.5, -9.6, 1]];
const BOB: Nodo[] = [[-4.4, 12.2, 1], [4.4, 12.2, 1], [4.5, 15], [2.7, 19.4], [0, 25.2, 1], [-2.7, 19.4], [-4.5, 15]];
export default { order: 42, id: 'fiesta-vec-escudo-grad-2', name: 'Escudo de la facultad (casco)', style: 'Ilustrado', occasion: 'Graduación',
  make: (s: any) => boton(s, G, () => [
    pon('Escudo', C, curva(ESC)), linea('Escudo, filete', G, 0.5, curva(ESC.map(([x, y, e]): Nodo => { const q = [x * 0.93, 8 + (y - 8) * 0.93] as const; return e ? [...q, 1] : q; }))),
    linea('Campo rayado', G, 0.26, rayas(ESC.map(([x, y, e]): Nodo => { const q = [x * 0.89, 8 + (y - 8) * 0.89] as const; return e ? [...q, 1] : q; }), 90, 1.06, [[[-5.8, 10.6, 1], [5.8, 10.6, 1], [5.9, 15], [4, 20], [0, 28, 1], [-4, 20], [-5.9, 15]]])),
    // plomada
    linea('Cordel', G, 0.7, 'M0 -7V10'), pon('Plomada', G, [curva(BOB), redonda(-2.1, 9, 4.2, 3.6, 0.6)]), pon('Plomada, brillo', C, [curva([[-3.2, 13.3], [-2, 13.2], [-1.6, 16.6], [-1, 20.4, 1], [-2.5, 17]]), caja(-1.3, 9.7, 0.5, 2.2), caja(-0.25, 9.7, 0.5, 2.2), caja(0.8, 9.7, 0.5, 2.2)]),
    // nivel
    pon('Nivel, silueta', C, redonda(-24.6, -4.2, 49.2, 13, 1.4)), pon('Nivel', G, redonda(-23.8, -3.4, 47.6, 11.4, 0.9)), pon('Nivel, cara', C, redonda(-21.6, 0.5, 43.2, 5.9, 0.5)), pon('Nivel, ventana', C, redonda(-5.6, -2.8, 11.2, 2.7, 1.3)), pon('Burbuja', G, ov(0, -1.45, 1.35, 0.8)), linea('Marcas de la burbuja', G, 0.35, 'M-2.1 -2.8V-0.1M2.1 -2.8V-0.1'), pon('Nivel, tapas', C, [caja(-23, -2.6, 0.6, 9.8), caja(22.4, -2.6, 0.6, 9.8)]),
    text('INGENIERÍA 2026', { name: 'Carrera y año', font: 'Fraunces Variable', weight: 900, size: 4.15, color: G, y: 3.5, maxW: 40.4 }),
    // casco
    pon('Casco, silueta', G, [curva(DOMO.map(([x, y, e]): Nodo => { const q = [x * 1.07, -16 + (y + 16) * 1.08] as const; return e ? [...q, 1] : q; })), curva(ALA.map(([x, y, e]): Nodo => { const q = [x * 1.05, -9 + (y + 9) * 1.4] as const; return e ? [...q, 1] : q; }))]), pon('Casco', C, curva(DOMO)), linea('Casco, sombra', G, 0.34, rayas(SOMBRA, -62, 0.82)), linea('Casco, contraluz', G, 0.26, rayas([[-13, -11.2, 1], [-12.9, -16], [-9.8, -21.2], [-10.6, -16], [-10.4, -10.8, 1]], -62, 0.95)),
    pon('Casco, nervio', C, curva(NERVIO)), linea('Casco, filos', G, 0.5, ['M-2.5 -9.4C-3 -16 -2.8 -22 -2.2 -25.4', 'M2.5 -9.4C3 -16 2.8 -22 2.2 -25.4', 'M-6.8 -10.4C-7.6 -16 -7.2 -20.4 -5.8 -23', 'M6.8 -10.4C7.6 -16 7.2 -20.4 5.8 -23']), linea('Casco, nervio en sombra', G, 0.26, rayas([[0.9, -9.6, 1], [2.3, -9.6, 1], [2.5, -18], [1.9, -25], [1, -25.6, 1]], 0, 0.8)),
    pon('Casco, ala', C, curva(ALA)), linea('Casco, ala, filo', G, 0.5, 'M-13.6 -10.4C-8 -8.6 8 -8.6 13.6 -10.4'),
  ] as Layer[]) };
