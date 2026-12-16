// Arequipa, fauna: el cóndor del Colca (Vultur gryphus). Va de frente y con las alas abiertas, la postura del águila de dos cabezas que los
// canteros labraron en la portada de la Compañía, pero con sus señas: cresta carnosa y collar blanco de macho, panel blanco en el ala, siete dedos
// abiertos en la punta. Abajo, los andenes del cañón.
import { bg, type Template } from '../../../botones/templates/kit';
import { BLANCA, bloque, cartela, figura, lleva, losa, NEGRA, OCRE, ROJA, type Piedra } from './_sillar';
import { pie } from './_pie';
import type { Nodo, Pt } from './_dibujo';

/** La piedra negra, un tono más clara: para que la cresta se separe de la cabeza. */
const GRIS: Piedra = [NEGRA[0], NEGRA[0], NEGRA[1], NEGRA[3], NEGRA[4]];
/** Pluma de largo `l` y ancho `w`, desde el origen hacia abajo. */
const pluma = (l: number, w: number): Nodo[] => [[-w * 0.36, 0, 1], [w * 0.36, 0, 1], [w * 0.5, l * 0.5], [w * 0.46, l * 0.85], [0, l], [-w * 0.46, l * 0.85], [-w * 0.5, l * 0.5]];
const alas = (fs: readonly (readonly [x: number, y: number, g: number, l: number, w: number])[]) => [-1, 1].flatMap((s) => fs.map(([x, y, g, l, w]) => ({ f: figura(lleva(pluma(l, w), s * x, y, s * g), 2), n: lleva([[0, l * 0.3], [0, l * 0.86]], s * x, y, s * g) })));
// dedos: siete primarias en abanico desde la muñeca; después las secundarias blancas
const DEDOS = [[16.4, -14.8, -103, 4.6, 1.8], [16.7, -13.6, -90, 5, 1.85], [16.6, -12.4, -76, 5.6, 1.9], [16.2, -11.4, -62, 6.6, 2], [15.4, -10.4, -46, 8, 2.05], [14.2, -9.6, -32, 9.4, 2.1], [12.8, -9, -20, 10.2, 2.1]] as const;
const SECUNDARIAS = [[10.9, -8.2, -11, 9.8, 2.35], [9, -7.5, -7, 9.4, 2.35], [7.1, -6.8, -3, 9, 2.3], [5.3, -6, 0, 8.4, 1.9]] as const;

export default { order: 8, id: 'lug-arequipa-condor', name: 'Arequipa, el cóndor del Colca', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = losa('ocre', 77, 8, 1);
    // el cañón: andenes en escalera a los dos lados
    const gradas = [[15.4, 17, 5.4], [11.2, 12.4, 9.4], [6.6, 8, 13.4]] as const;
    const muro = (s: number, x: number, y: number, abajo: number): Pt[] => figura([[s * 30, y, 1], [s * (x + 6), y - 0.4, 1], [s * (x + 1.6), y + 0.6], [s * x, y + 2.2, 1], [s * x, abajo, 1], [s * 30, abajo, 1]], 3);
    l.talla('Andenes', gradas.flatMap(([a, b, y]) => [muro(-1, a, y, y + 3.8), muro(1, b, y + 0.7, y + 4.5)]), { cortes: [0.5], sombra: 0.5 });
    const lados = gradas.flatMap(([a, b, y]) => [[a, -1, y], [b, 1, y + 0.7]] as const);
    l.echa('Chacras', OCRE[3], lados.map(([x, q, v]) => figura([[q * 30, v + 1.4, 1], [q * (x + 2.2), v + 1.5, 1], [q * (x + 6.1), v + 0.1, 1], [q * 30, v + 0.5, 1]], 1)));
    l.echa('Andenes, juntas', BLANCA[4], lados.flatMap(([x, q, v], i) => [3.6, 8.4, 13.2, 18].map((u) => q * (x + u + (i % 3) * 0.7)).filter((u) => Math.abs(u) < 27).map((u) => bloque(u - 0.12, v + 2, u + 0.12, v + 3.5))));
    const d = alas(DEDOS), s = alas(SECUNDARIAS);
    l.talla('Dedos', d.map((q) => q.f), { p: NEGRA, cortes: [0.5], sombra: 0.8 }).canal('Cañones de los dedos', d.filter((_, i) => i % 7 > 1).map((q) => q.n), 0.5, NEGRA, 1);
    l.talla('Panel blanco', s.map((q) => q.f), { cortes: [0.5], sombra: 0.8 });
    // cola
    const cola = [-34, -20, -7, 7, 20, 34].map((g) => [g * 0.07, 5, -g, 9.6 - Math.abs(g) * 0.04, 2.3] as const);
    l.talla('Cola', cola.map(([x, y, g, a, b]) => figura(lleva(pluma(a, b), x, y, g), 2)), { p: NEGRA, cortes: [0.5], sombra: 0.8 });
    // brazo del ala: tres hileras de coberteras
    const brazo: Nodo[] = [[2, -9.6, 1], [6.4, -12.6], [11.2, -16], [15.4, -17.2], [17.8, -15.8], [17.4, -12.8], [14.8, -8.6], [10, -5.8], [5, -3.8, 1]];
    l.talla('Brazos', [-1, 1].map((q) => figura(lleva(brazo, 0, 0, 0, 1, q < 0), 5)), { p: NEGRA, cortes: [0.7, 0.5], sombra: 0.7, sobre: BLANCA[4] });
    l.canal('Coberteras', [-1, 1].flatMap((q) => [[5, -9], [7.7, -10.6], [10.4, -12.3], [13, -13.6], [15.3, -14.3]].flatMap(([x, y]) => [[0, 0], [-0.6, 3.4]].map(([u, v]): Nodo[] => [[q * (x + u - 1.3), y + v - 0.4], [q * (x + u - 0.5), y + v + 1], [q * (x + u + 0.9), y + v + 0.6], [q * (x + u + 1.4), y + v - 0.8]]))), 0.7, NEGRA, 2);
    l.talla('Cuerpo', [figura([[-3.4, -9.6], [0, -10.6], [3.4, -9.6], [4.9, -5], [4.5, 0.6], [2.6, 5], [0, 7], [-2.6, 5], [-4.5, 0.6], [-4.9, -5]], 5)], { p: NEGRA, cortes: [0.7, 0.8, 0.7], sombra: 0.7, sobre: NEGRA[4] });
    l.canal('Plumón del pecho', [[0, -5.4], [-1.9, -3], [1.9, -3], [0, -0.8], [-1.6, 1.4], [1.6, 1.4], [0, 3.4]].map(([x, y]): Nodo[] => [[x - 1, y - 0.5], [x - 0.4, y + 0.7], [x + 0.4, y + 0.7], [x + 1, y - 0.5]]), 0.6, NEGRA);
    // cabeza del macho adulto, vista en fotos: cuello rosado sin plumas, cara parda oscura con la mejilla anaranjada, ojo ámbar, pico de punta
    // marfil, y la cresta: una carnosidad gruesa y arrugada, gris parda, sin dientes, que va de la base del pico a la coronilla y termina redonda
    l.talla('Cuello', [figura([[-2.3, -9.6], [-2, -13], [0.2, -16], [2.8, -16.2], [3.5, -13.4], [3, -9.6]], 3)], { p: ROJA, cortes: [0.6], sombra: 0.5 });
    l.talla('Collar', [figura([[-5.1, -9.6], [-4.9, -11.2], [-3.4, -11.6], [-1.6, -10.9], [0.4, -10.5], [2.4, -10.9], [4.2, -11.6], [5.7, -11.2], [5.9, -9.6], [5, -8.7, 1], [4.4, -7.3], [2.9, -7.6, 1], [1.9, -6.4], [0.4, -7, 1], [-1.1, -6.4], [-2.1, -7.6, 1], [-3.6, -7.3], [-4.2, -8.7, 1]], 4)], { cortes: [0.5], sombra: 0.6, sobre: NEGRA[4] });
    // la cresta va detrás: nace de la frente, sin línea que la corte como gorra
    l.talla('Cresta', [figura([[-5.2, -15.8], [-7, -16.9], [-7.3, -18.4], [-6.2, -19.7], [-4.6, -20.2], [-3, -21.2], [-1, -21.5], [0.6, -21.9], [1.9, -21], [1.8, -19.4], [1, -17.6], [-2, -16]], 3)], { p: GRIS, cortes: [0.5], sombra: 0.5 });
    l.canal('Cresta, pliegues', [[[-5.8, -18.2], [-4.4, -18.9], [-3.2, -19.1]], [[-2.6, -20], [-1.2, -20.2], [0, -20.6]]], 0.55, NEGRA, 2);
    l.talla('Cabeza', [figura([[-4.2, -17.4, 1], [-2.4, -18.8], [0.6, -19], [3, -17.8], [3.5, -15.8], [2.2, -14.6], [0, -13.2], [-2, -12.9], [-3.2, -14], [-4.2, -14.7, 1]], 3)], { p: NEGRA, cortes: [0.45], sombra: false });
    l.echa('Mejilla', ROJA[1], [figura([[-0.6, -15], [1, -15.8], [2.2, -15.5], [1.4, -14.6], [-0.4, -13.8], [-1.2, -14.2]], 2)]);
    l.talla('Pico', [figura([[-4, -17.2, 1], [-6.2, -17.2], [-8.2, -15.8], [-8.6, -13.2, 1], [-7.2, -14.3], [-4, -14.5, 1]], 3)], { cortes: [0.45], sombra: false });
    l.echa('Ojo', OCRE[1], [figura([[-2.1, -16.5], [-1.3, -17.2], [-0.5, -16.5], [-1.3, -15.8]], 3)]); l.echa('Pupila', NEGRA[4], [figura([[-1.7, -16.5], [-1.3, -16.9], [-0.9, -16.5], [-1.3, -16.1]], 2)]);
    l.talla('Zócalo', [bloque(-30, 17.2, 30, 30)], { p: ROJA, cortes: [0.6], sombra: 0.5, sobre: BLANCA[4] });
    cartela(l, 'AREQUIPA', 3.8, 1.2, (x, y) => [x, 20.7 + y], BLANCA, ROJA[2]);
    return { bg: bg({ a: l.fondo }), layers: [...l.capas(), ...pie('Cóndor del Colca', NEGRA[4], { esquina: 'arriba-derecha', corre: -5.4, letra: { font: 'Fraunces Variable', weight: 700 } })] };
  } } satisfies Template;
