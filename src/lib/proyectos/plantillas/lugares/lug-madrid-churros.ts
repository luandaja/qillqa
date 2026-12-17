// Madrid, gastronomía: chocolate con churros. El churro madrileño es el de lazo, estriado y crujiente (las porras son las gruesas); el chocolate,
// espeso, como para que el churro se quede parado (esMadrid y Hola, sobre San Ginés, 1894). Una taza de loza con su plato, dos lazos en el
// plato y otro parado en la taza, hundido hasta el cruce.
// En vidrio dorado: el churro es pan de oro y sus estrías se sacan con punta (tres por churro, siguiendo el lazo); donde un extremo cruza
// sobre el otro, el dorador deja una reserva. La loza y el chocolate son esmaltes con su filete. Fondo granate; «qué es» arriba a la derecha.
import { bg } from '../../../botones/templates/kit';
import { arco, liso, ovalo, paralela, pon, rotulo, tubo, union, VIDRIO as V, type Nodo, type Pt } from './_rotulo';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

/** El lazo: sale de una punta, cruza, da la vuelta y vuelve a cruzar por encima. En unidades. */
const LAZO: Nodo[] = [[-1.05, 0.95], [0, 0], [2.6, -1.75], [5.4, -2.35], [7.5, -1.4], [8.2, 0], [7.5, 1.4], [5.4, 2.35], [2.6, 1.75], [0, 0], [-1.05, -0.95]];
const ENCIMA: Nodo[] = [[2.6, 1.75], [0, 0], [-1.05, -0.95]];
const W = 2.3;
/** Un churro de lazo puesto en `x`, `y`, girado `g` y de largo `s`. */
const churro = (x: number, y: number, g: number, s: number) => {
  const en = (f: readonly Nodo[]): Nodo[] => pon(f.map(([a, b]): Pt => [a, b]), x, y, g, s);
  return { todo: tubo(en(LAZO), W, 8), encima: tubo(en(ENCIMA), W, 8), lados: [-1, 1].map((k) => paralela(en(ENCIMA), (k * W) / 2, 0.05, 1, 8)),
    estrias: [-0.62, 0, 0.62].map((d) => paralela(en(LAZO), d, 0.02, 0.98, 8)), estriasEncima: [-0.62, 0, 0.62].map((d) => paralela(en(ENCIMA), d, 0.25, 0.96, 8)) };
};

export default enRedondo({ order: 41, id: 'lug-madrid-churros', name: 'Madrid, chocolate con churros', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const r = rotulo(V.granate);
    const pinta = (name: string, c: ReturnType<typeof churro>) => {
      r.oro(name, [c.todo]).raya(`${name}, estrías`, 0.26, ...c.estrias);
      r.filete(`${name}, reserva`, 0.55, c.lados, V.granate).oro(`${name}, cruce`, [c.encima], { sombra: false }).raya(`${name}, estrías del cruce`, 0.26, ...c.estriasEncima);
    };
    // el plato, con su grosor y el asiento de la taza
    r.esmalte('Plato, canto', V.marfil, [ovalo(2, 7.1, 17, 4.5, 48)]).esmalte('Plato', V.marfil, [ovalo(2, 6.45, 17, 4.4, 48)]);
    r.filete('Plato, asiento', 0.3, [[...ovalo(3, 5.9, 10.4, 2.7, 40), ovalo(3, 5.9, 10.4, 2.7, 40)[0]]], V.mate);
    // dos lazos en el plato
    pinta('Churro de atrás', churro(-14.6, 2.6, -24, 1.4));
    pinta('Churro del plato', churro(-15.4, 7.9, -6, 1.45));
    // el asa y la taza
    r.esmalte('Asa', V.marfil, [tubo([[11.6, -4.6], [14.6, -4.4], [16.4, -2.4], [15.6, 0.2], [12.8, 1.4], [10.6, 1.6]], 1.7, 8)]);
    const CX = 3, CY = -6.6, RX = 9.6, RY = 2.8;
    const cuerpo: Pt[] = [...arco(CX, CY, RX, RY, 180, 360, 20), ...liso([[CX + RX, CY, 1], [CX + RX - 0.3, CY + 3.6], [CX + RX - 1.6, CY + 8.4], [CX + RX - 4, CY + 11.6], [CX + RX - 5.2, CY + 12.2, 1]], true, 6).slice(1),
      ...liso([[CX - RX + 5.2, CY + 12.2, 1], [CX - RX + 4, CY + 11.6], [CX - RX + 1.6, CY + 8.4], [CX - RX + 0.3, CY + 3.6], [CX - RX, CY, 1]], true, 6)];
    r.esmalte('Taza', V.marfil, [cuerpo], 0.45);
    r.filete('Taza, cenefa', 0.42, [arco(CX, CY + 1.7, RX - 0.25, RY, 8, 172, 20)]).filete('Taza, cenefa fina', 0.22, [arco(CX, CY + 2.5, RX - 0.45, RY, 10, 170, 20)]);
    r.filete('Taza, pie', 0.42, [arco(CX, CY + 11.2, 4.7, 1.0, 10, 170, 12)]);
    // el chocolate, espeso, y una gota que se sale por delante
    r.esmalte('Chocolate', V.chocolate, [ovalo(CX, CY + 0.15, RX - 0.7, RY - 0.55, 40)], 0.5);
    r.esmalte('Gota', V.chocolate, [liso([[CX - 3.6, CY + 2.2, 1], [CX - 3.3, CY + 3.6], [CX - 3.2, CY + 4.8], [CX - 2.6, CY + 5.4], [CX - 2.0, CY + 4.8], [CX - 1.9, CY + 3.6], [CX - 1.6, CY + 2.6, 1]])], 0.36);
    // el churro mojado: parado en el chocolate, hundido hasta el cruce
    const M = (f: readonly Nodo[]): Pt[] => pon(f.map(([a, b]): Pt => [a, b]), CX - 1.2, CY + 0.2, -116, 1.66), VUELTA = LAZO.slice(1, -1);
    r.oro('Churro mojado', [tubo(M(VUELTA), W, 8)]).raya('Churro mojado, estrías', 0.26, ...[-0.62, 0, 0.62].map((d) => paralela(M(VUELTA), d, 0.1, 0.9, 8)));
    r.mancha('Chocolate, donde entra', V.chocolate, ovalo(CX - 1.2, CY + 0.5, 2.5, 0.78, 20));
    return { bg: bg({ a: V.granate }), layers: [...r.capas(), ...union(), ...pie('Chocolate con churros', V.oro, { esquina: 'arriba-derecha', letra: { font: 'Fraunces Variable', weight: 700 } })] };
  } });
