// Venecia, turismo: una góndola delante de un palacio gótico. La góndola es negra y asimétrica; Dario Camuffo («The Gondola: a boat to
// respond to the history, and the morpho-dynamics of the Venice Lagoon», Méditerranée, 2023) lee los decretos suntuarios: el de 1562 prohíbe
// dorar, pintar o tallar casco y cabina, así que va sin dorados. En la popa, el risso, y en la proa el fèrro (Wikipedia: contrapeso del
// gondolero): la hoja de arriba, el peine de seis dientes hacia adelante y uno hacia atrás; la leyenda de los sestieri y la Giudecca no se
// afirma, hay fotos viejas con cuatro o cinco dientes. El palacio sigue a John Ruskin (The Stones of Venice, vol. II, 1853, «Gothic
// Palaces»): ventanas del quinto orden, el arco gótico común de los palacios del Gran Canal, en arcada, y en el Palacio Ducal el
// cuadrifolio puesto entre los arcos y no encima. Todo en vidrio en pasta: el agua son hilos de lattimo y los cuadrifolios, murrine.
import { bg } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { caja, forno, lobi, mueve, onda, taglia, union, VETRO as V } from './_murrina';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const curva = (...n: Nodo[]) => contorno(n, false, 5), raya = (...n: Nodo[]) => contorno(n, true, 5);

export default enRedondo({ order: 1, id: 'lug-venecia-gondola', name: 'Venecia, la góndola', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    // achicado hacia la izquierda, para que el pie de arriba a la derecha tenga aire
    const o = forno(11, 0.9, -2, -1);
    // el palacio, como un bloque de vidrio rosa con su cornisa
    o.camisa('Muro', V.rosa, V.notte, 0.4, caja(-17.4, -20.6, 10.4, 2.6));
    o.camisa('Cornisa', V.lattimo, V.notte, 0.3, caja(-18.2, -21.4, 11.2, -20));
    // cuatro luces con arco conopial, sobre el balcón
    const luz = (x0: number, x1: number): Pt[] => { const c = (x0 + x1) / 2, w = x1 - x0; return curva([x0, -3.2, 1], [x0, -10.6], [x0 + w * 0.12, -12.4], [c - w * 0.22, -13.6], [c, -16.2, 1], [c + w * 0.22, -13.6], [x1 - w * 0.12, -12.4], [x1, -10.6], [x1, -3.2, 1]); };
    const xs = [-16.4, -10.4, -4.4, 1.6];
    o.pasta('Marco de las luces', V.lattimo, ...xs.map((x) => luz(x - 0.6, x + 4.8)));
    o.pasta('Luces', V.notte, ...xs.map((x) => luz(x, x + 4.2)));
    // el calado: cuadrifolios entre las puntas de los arcos
    for (const x of [-11.3, -5.3, 0.7]) o.murrina('Cuadrifolios', x, -16.9, [[V.lattimo, 1.95], [V.rubino, 1.45]]).pasta('Cuadrifolios, calado', V.notte, lobi(x, -16.9, 1.1));
    o.camisa('Balcón', V.lattimo, V.notte, 0.3, caja(-18.2, -3.6, 7.4, -1.9));
    o.pasta('Balaustres', V.rosa, ...Array.from({ length: 12 }, (_, i) => caja(-17.5 + i * 2.1, -3.1, -16.5 + i * 2.1, -2.4)));
    // el canal: una lastra de vidrio cobalto con dos hilos de lattimo
    const AGUA = curva([-19.6, 2.2, 1], [18.4, 2.2, 1], [18.4, 6.6], [16.8, 8.9], [0, 9.6], [-18, 8.9], [-19.6, 6.6]);
    o.camisa('Canal', V.cobalto, V.notte, 0.4, AGUA);
    o.filo('Agua', V.lattimo, 0.36, ...[5.6, 7.9].flatMap((y, i) => taglia(onda(y, -21, 21, 0.35, 5, i * 1.3), AGUA)));
    // la góndola: casco negro con camisa de lattimo, la popa más alta que la proa
    const G = (f: readonly Pt[]) => mueve(f, 0.6, 0.4, 0, 0.9);
    const CASCO = G(curva([-17.6, -4.6, 1], [-15.6, -1.2], [-11, 0.7], [-3, 1.5], [5, 1.3], [10.5, 0.3], [13.4, -1.4, 1], [12.2, 1.3], [9, 3.6], [0, 4.6], [-9, 4.2], [-14.4, 2], [-17.2, -2.2]));
    o.camisa('Góndola', V.nero, V.lattimo, 0.45, CASCO);
    // el asiento de terciopelo
    o.camisa('Asiento', V.rubino, V.nero, 0.3, G(curva([-4.6, 1.2, 1], [-4.2, -1.2], [-1, -1.7], [2.2, -1.2], [2.6, 1.1, 1])));
    // el risso de la popa y el fèrro de la proa: lámina de lattimo con camisa noche
    o.camisa('Fèrro y risso', V.lattimo, V.notte, 0.25, G(curva([-17.6, -4.4, 1], [-18.9, -6.4], [-17.9, -7.4], [-16.9, -6.6], [-17.5, -6], [-17.1, -5.2, 1])));
    const FERRO = G(curva([12.6, -1.2, 1], [12.2, -4.6], [12.5, -8.4], [11.9, -11.2], [12.2, -12.9], [13.7, -14.2], [16.4, -14.4], [17.4, -13.6, 1], [15.6, -13.1], [14.3, -12.2], [14.1, -11], [14.4, -8.6], [14.1, -4.6], [13.9, -1.2, 1]));
    o.camisa('Fèrro y risso', V.lattimo, V.notte, 0.25, FERRO);
    o.camisa('Fèrro, dientes', V.lattimo, V.notte, 0.25, ...[-10.3, -9, -7.7, -6.4, -5.1, -3.8].map((y) => G([[13.9, y - 0.4], [15.7, y - 0.3], [16.4, y], [15.7, y + 0.3], [13.9, y + 0.4]])), G([[12.4, -9.9], [11.2, -9.75], [10.6, -9.5], [11.2, -9.25], [12.4, -9.1]]));
    return { bg: bg({ a: V.acquamare }), layers: [...o.capas(), ...union(), ...pie('Góndola en el canal', V.notte, { esquina: 'arriba-derecha', corre: -1 })] };
  } }, { k: 0.9 });
