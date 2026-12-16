// Cajamarca, fauna: el cometa ventrigrís (Taphrolesbia griseiventris), colibrí que solo vive en el norte del Perú y que tiene en el valle del
// Chonta, a las puertas de la ciudad, su lugar más seguro. De las fotos (Commons, 195800882 y 195800737) y las fichas: pico largo y recto,
// manchita blanca detrás del ojo, garganta de color, vientre gris claro sin escamas y cola larguísima en horquilla con las puntas doradas.
// Visita las achupallas (Tillandsia), la flor más repetida de sus quebradas. El imán es el cuenco: rayitas y zigzag por el borde.
import { bg, type Template } from '../../../botones/templates/kit';
import { alfar, coma, en, enlazada, espiral, LOZA, mancha, pincel, punto, type Tinta } from './_cursivo';
import type { Nodo, Pt } from './_dibujo';
import { pie } from './_pie';

export default { order: 19, id: 'lug-cajamarca-cometa', name: 'Cajamarca, el cometa ventrigrís', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const c = alfar();
    c.labio(60, 'rojo', 'rojo', 0, [0.219, 0.074]);
    // el dibujo entero, recogido para que nada toque el zigzag
    const pinta = (n: string, t: Tinta, fs: Pt[][]) => c.pinta(n, t, fs.map((f) => f.map(([x, y]): Pt => [x * 0.88 - 0.1, y * 0.88 - 1.7])));
    // espirales enlazadas al fondo
    pinta('Espirales', 'marron', [pincel(enlazada(11, 1.5, 3, 18), 0.6, { sale: 0.5 }), pincel(espiral(-4.6, 10.6, 2.6, 2, 10, -1), 0.6)]);
    // achupalla: hojas de una pincelada y la espiga con sus brácteas en dos hileras
    const B: Pt = [-14.4, 13];
    pinta('Achupalla, hojas', 'negro', ([[-16.4, 6, -20.4, 3.4], [-17, 9, -20.8, 9.6], [-15.4, 5, -17, -0.4], [-12.4, 6.6, -9.4, 3.6], [-11.6, 9, -7, 8.6], [-12, 11, -8.2, 12.4], [-17, 11.4, -20.4, 13]] as const).map(([a, b, u, v]) => pincel([B, [a, b], [u, v]], 1.5, { entra: 0.6, sale: 0.06, panza: 0.25 })));
    pinta('Achupalla, tallo', 'negro', [pincel([[-14.2, 12], [-14.8, 4], [-15.2, -4], [-15.8, -10.4]], 0.85, { sale: 0.5 })]);
    pinta('Brácteas', 'rojo', Array.from({ length: 7 }, (_, i) => [coma(-14.9 - i * 0.13, 1.6 - i * 1.9, -38, 3.6 - i * 0.18, 1.5), coma(-15 - i * 0.13, 1 - i * 1.9, 215, 3.4 - i * 0.18, 1.4)]).flat());
    pinta('Flores', 'naranja', [pincel([[-12.9, -7.2], [-11.8, -8.2], [-10.6, -8.6]], 1), pincel([[-12.5, -3.4], [-11.2, -4.4], [-10, -4.7]], 0.9)]);
    // cola: cinco pares de plumas, las de afuera las más largas
    const cola = ([[[5.4, -1], [10.6, 3.4], [14.6, 9], [15.2, 15.2]], [[5.2, -0.6], [9.4, 4], [12, 8.8], [12.2, 13.6]], [[4.2, 0], [6.2, 5.4], [6.4, 10.4], [3.4, 15]], [[4.6, -0.2], [7.4, 5], [8, 9.4], [6.4, 13.2]]] as Nodo[][]);
    pinta('Cola', 'negro', cola.map((p, i) => pincel(p, i % 2 ? 1.7 : 2.3, { entra: 0.6, sale: 0.7, panza: 0.6 })));
    pinta('Cola, puntas', 'naranja', cola.map((p) => { const [a, b] = [p[2], p[3]]; return pincel([[a[0] * 0.35 + b[0] * 0.65, a[1] * 0.35 + b[1] * 0.65], [b[0], b[1]]], 1.5, { entra: 0.5, sale: 0.5 }); }));
    // alas: cada pluma, una pincelada que sale del hombro
    const ala = (x: number, y: number, g0: number, paso: number, k: number, l: number, w: number) => Array.from({ length: k }, (_, i) => pincel(en([[0, 0], [l * (0.45 - i * 0.02), -l * 0.09], [l * (1 - i * 0.07), l * 0.02]], x, y, g0 + i * paso), w, { entra: 0.4, sale: 0.16, panza: 0.5 }));
    pinta('Ala de atrás', 'marron', ala(-0.6, -8, -118, 13, 6, 12.4, 1.8));
    pinta('Ala', 'negro', ala(1.6, -6.6, -70, 12.5, 8, 15.6, 2));
    // cuerpo: lomo de una carga, vientre en blanco con comas claras
    pinta('Vientre', 'caolin', [mancha([-5.6, -8], [-5, -4], [-2, -0.4], [2.6, 1.4], [6, 1], [5, -3], [1, -7], [-3, -9.6])]);
    pinta('Vientre, comas', 'marron', [[-4.2, -4.8], [-3, -3.2], [-2.6, -5.2], [-1.2, -1.8], [-1, -3.8], [0.8, -0.6], [1, -2.4], [3, 0], [3, -1.6]].map(([x, y]) => coma(x, y, 48, 1.5, 0.6)));
    pinta('Lomo', 'negro', [pincel([[-5.4, -11.2], [-2.2, -9.8], [1.4, -6.4], [5, -1.8], [7, 1.6]], 4.6, { entra: 0.5, sale: 0.3, panza: 0.45, fino: 7 }), pincel([[-6, -7.4], [-5.2, -3.6], [-1.8, 0.2], [3, 2], [6.4, 1.6]], 0.9, { sale: 0.4 })]);
    pinta('Cabeza', 'negro', [mancha([-3, -11.6], [-4, -13], [-6, -13.4], [-7.8, -12.2], [-8.2, -10.6], [-6.4, -9.6], [-4, -9.2]), pincel([[-7.2, -11.6], [-11, -10.4], [-15.2, -9.5]], 0.95, { entra: 1, sale: 0.35, panza: 0.1 })]);
    pinta('Garganta', 'rojo', [mancha([-7.9, -10.5], [-6, -9.5], [-3.8, -9], [-3.4, -7], [-4.9, -5.6], [-6.8, -6.6], [-8, -8.6])]);
    pinta('Reservas', 'caolin', [punto(-6.1, -11.6, 0.8), punto(-4.3, -11.3, 0.5), ...[[-1.8, -9], [0, -7.5], [1.4, -5.8], [2.9, -4.2], [4.3, -2.4]].map(([x, y]) => coma(x, y, 52, 1.5, 0.55)), ...[[-6.6, -9], [-5.2, -8.4], [-6, -7.4], [-4.6, -6.9]].map(([x, y]) => punto(x, y, 0.3, 7))]);
    pinta('Pupila', 'negro', [punto(-6.1, -11.6, 0.4, 7)]);
    c.nombre('CAJAMARCA', 0, 17, 3.7, 0.72, 'negro');
    return { bg: bg({ a: LOZA.caolin }), layers: [...c.capas(), ...pie('Cometa ventrigrís', LOZA.negro, { esquina: 'arriba-derecha' })] };
  } } satisfies Template;
