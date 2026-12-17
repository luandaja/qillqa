// Venecia, fauna: el gabbiano reale (Larus michahellis), parado en una bricola, el haz de pilotes de roble que marca los canales de la
// laguna. Del folleto de CORILA y Veritas «Il gabbiano reale a Venezia»: cabeza y cuerpo blancos, dorso y alas grises con puntas negras,
// patas amarillas y pico amarillo con una mancha roja; macho y hembra iguales. El anillo rojo del ojo y el iris claro se ven en fotos;
// el ojo es una murrina. Tres pilotes atados con una soga, dos patas de tres dedos con membrana, cuatro primarias negras con su espejo blanco.
import { bg } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { forno, occhio, union, VETRO as V } from './_murrina';
import { disco } from './_mate';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const curva = (...n: Nodo[]) => contorno(n, false, 5), raya = (...n: Nodo[]) => contorno(n, true, 5);

export default enRedondo({ order: 4, id: 'lug-venecia-gabbiano', name: 'Venecia, el gabbiano', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const o = forno(41);
    // la bricola: tres pilotes de roble, la cabeza cortada al sesgo, y la soga
    const PILOTES: [number, number, number][] = [[-7.6, 1.2, -4], [-2.6, -0.4, 0], [2.4, 1.4, 4]];
    o.camisa('Pilotes', V.rame, V.notte, 0.4, ...PILOTES.map(([x, y, g]) => { const a = (g * Math.PI) / 180, w = 2.3; return curva([x - w + Math.sin(a) * 1, y + 0.6, 1], [x + w, y - 0.6, 1], [x + w + Math.sin(a) * 13, 12.8, 1], [x - w + Math.sin(a) * 13, 12.8, 1]); }));
    o.filo('Vetas', V.notte, 0.35, ...PILOTES.flatMap(([x, y, g]) => { const s = Math.sin((g * Math.PI) / 180); return [raya([x - 0.8 + s * 3, y + 3], [x - 0.9 + s * 7, y + 7], [x - 0.7 + s * 11, 12.6]), raya([x + 0.9 + s * 5, y + 5], [x + 1 + s * 10, 12.6])]; }));
    o.camisa('Soga', V.giallo, V.notte, 0.3, curva([-10.4, 4.6, 1], [-2.6, 4.2], [5.4, 4.8, 1], [5.4, 6.4, 1], [-2.6, 5.8], [-10.4, 6.2, 1]));
    o.filo('Soga, vueltas', V.rame, 0.3, ...Array.from({ length: 9 }, (_, i): Pt[] => { const x = -9.6 + i * 1.8; return [[x, 4.7], [x + 0.8, 6.1]]; }));
    // patas amarillas con sus tres dedos y la membrana
    for (const [x, y] of [[-4.6, -0.4], [-0.4, -0.6]]) {
      o.camisa('Patas', V.giallo, V.notte, 0.3, curva([x - 0.45, -4.4, 1], [x + 0.45, -4.4, 1], [x + 0.5, y - 0.8, 1], [x + 2.6, y - 0.2], [x + 3.4, y + 0.2, 1], [x - 2.4, y + 0.2, 1], [x - 1.2, y - 0.4], [x - 0.5, y - 0.8, 1]));
      o.filo('Dedos', V.notte, 0.25, [[x - 0.1, y - 0.6], [x + 3.2, y + 0.1]], [[x - 0.1, y - 0.6], [x + 1.2, y + 0.15]]); }
    // el cuerpo blanco, el ala gris con las primarias negras y su espejo
    o.camisa('Cuerpo', V.lattimo, V.notte, 0.45, curva([-14.6, -9.2, 1], [-10.6, -11.8], [-4, -13.2], [1.4, -13.4], [4.6, -15], [6.2, -18.4], [9.4, -20.2], [12.4, -19], [13.2, -16.8, 1], [9.8, -15.4], [8.6, -12.6], [6.6, -7.6], [2.6, -4.4], [-3, -3.4], [-8.6, -4.6], [-12.6, -7]));
    o.camisa('Primarias', V.nero, V.notte, 0.35, curva([-8, -10.6, 1], [-12.6, -10.1], [-17.8, -9.2, 1], [-13.2, -7], [-8, -6.6]));
    o.camisa('Ala', V.fume, V.notte, 0.45, curva([-9.4, -10.6, 1], [-4, -12.4], [2.2, -12.1], [5.4, -10.4], [5.2, -8.4], [1, -6.6], [-4, -6.8], [-9.6, -8, 1]));
    o.filo('Terciarias', V.lattimo, 0.5, raya([-8.4, -10.2], [-3.6, -11.6], [1.8, -11.4]));
    o.filo('Cobertoras', V.lattimo, 0.4, raya([-6.6, -8], [-1.8, -7.6], [2.8, -8.4]));
    o.pasta('Espejos', V.lattimo, disco(-15.8, -9.05, 0.55, 10), disco(-13.3, -8.75, 0.5, 10));
    // el pico amarillo con la mancha roja, y el ojo de murrina
    o.camisa('Pico', V.giallo, V.notte, 0.3, curva([12.2, -19, 1], [15, -18.8], [17.4, -18.2], [18.2, -17.4, 1], [17.4, -17.2], [16.4, -16.6], [15.2, -16.4], [12.8, -16.8, 1]));
    o.pasta('Mancha del pico', V.rubino, curva([15.4, -17.7, 1], [16.6, -17.6], [16.5, -16.8], [15.4, -16.6, 1]));
    o.filo('Comisura', V.notte, 0.25, raya([13, -17.8], [15.6, -17.7], [17.6, -17.6]));
    occhio(o, 'Ojo', 9.7, -17.8, 0.95, V.giallo, V.rubino);
    return { bg: bg({ a: V.cobalto }), layers: [...o.capas(), ...union(), ...pie('Gabbiano reale', V.lattimo, { esquina: 'arriba-izquierda' })] };
  } }, { k: 0.9 });
