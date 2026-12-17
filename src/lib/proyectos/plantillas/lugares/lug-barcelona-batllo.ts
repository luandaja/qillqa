// Barcelona, turismo: lo alto de la fachada de la Casa Batlló (Gaudí, Passeig de Gràcia 43). Según la Wikipedia en español: el tejado es
// una bóveda revestida de escamas de cerámica vidriada roja, verde y azul que recuerda el lomo de un dragón; a la izquierda, una torre en
// forma de bulbo de ajo con la cruz de cuatro brazos; nueve balcones de hierro color marfil con forma de antifaz, salvo el del desván, que
// es un bulbo; y en el muro, vidrios de colores y unos 330 discos de cerámica de cuatro tamaños. Aquí se ven siete de los nueve balcones:
// el del desván, dos en el piso de arriba (con dos ventanas al medio) y cuatro en el de abajo, como en la foto de Wikimedia Commons. La
// fachada ya es trencadís: el muro es de loza blanca con vidrios sueltos y discos enteros.
import { bg } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { cinta, E, enHileras, enPedazos, obra, orilla, redonda, suave, tira, UNION, union, ZOCALO, HALO, LECHADA } from './_trencadis';
import type { Pt } from './_dibujo';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 40, id: 'lug-barcelona-batllo', name: 'Barcelona, la Casa Batlló', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const m = obra(3);
    // el tejado es el lomo: una cinta que sube y baja, gruesa al medio
    const lomo = cinta([[-8.8, -9.6, 1.6], [-7, -12.8, 3], [-3.6, -15.2, 4.2], [0.4, -15.4, 4.5], [4.6, -13.8, 4.3], [8.4, -10.8, 3.6], [11.4, -7.4, 2.5], [13.5, -4.8, 1.2]], 8), tejado = lomo.silueta;
    // el muro: de canto a canto; arriba se mete debajo del tejado
    const muro = suave([[-13.4, 12.8, 1], [-13.4, -6.6], [-10.6, -8], [-8.4, -9.2], [-5, -11.4], [0, -11.8], [5, -10.6], [9, -8.4], [11.8, -6], [13.4, -4.6], [13.4, 12.8, 1]], 6);
    // la torre: fuste, bulbo de ajo y la cruz de cuatro brazos (de frente se ven tres y el que mira hacia uno es un botón)
    const fuste = cinta([[-10.6, -5, 2.15], [-10.6, -9, 2.1], [-10.6, -12.6, 2]], 6), bulbo = suave([[-10.6, -12.4], [-8.2, -13.4], [-7.9, -15], [-8.9, -16.6], [-10.6, -18.1], [-12.3, -16.6], [-13.3, -15], [-13, -13.4]], 6);
    const cruz = [[[-10.6, -18], [-10.6, -21.9]], [[-12.35, -20.05], [-8.85, -20.05]]] as Pt[][], brazos = cruz.map((c) => tira(c, 1.15, 9, 1, 0)[0]);
    const siluetas = [muro, tejado, fuste.silueta, bulbo, ...brazos];
    // el cielo
    m.libre().nivel('Cielo').pega(enPedazos(-27, -27, 27, 12.6, 5.5, 21, [...siluetas.map((s) => orilla(s, HALO)), ...UNION]), (_, z) => (z() < 0.7 ? E.turquesa.slice(0, 1) : E.turquesa.slice(2, 3)), { tapa: siluetas, rompe: 11 }).encaja().junta('Junta de las figuras', siluetas, HALO);
    // el muro: loza blanca, con vidrios de colores
    m.junta('Junta del muro', [muro], 0.5).junta('Lechada del muro', [muro], 0, LECHADA.muro).nivel('Muro').pega(enPedazos(-14, -12, 14, 13, 3.2, 5), (_, z) => { const t = z(); return t < 0.62 ? E.blanco.slice(0, 1) : t < 0.8 ? E.celeste.slice(0, 1) : t < 0.92 ? E.verde.slice(1, 2) : E.cobalto.slice(0, 1); }, { figura: muro, rompe: 5.5 });
    // el tejado: escamas en tres hileras que siguen el lomo, de colores revueltos y algunas partidas
    m.junta('Junta del tejado', [tejado], 0.5).nivel('Escamas').pega(enHileras(lomo.en, lomo.largo, 3, 2.4, 41), (_, z) => { const t = z(); return [t < 0.36 ? E.cobalto[0] : t < 0.54 ? E.turquesa[2] : t < 0.8 ? E.verde[0] : t < 0.92 ? E.rosa[0] : E.ocre[0]]; }, { rompe: 4.2, junta: 0.32 });
    // la torre
    m.junta('Junta de la torre', [fuste.silueta, bulbo, ...brazos], 0.5).nivel('Torre').pega(enHileras(fuste.en, fuste.largo, 3, 1.9, 51), (_, z) => [z() < 0.8 ? E.marfil[2] : E.ocre[0]]).pega(enPedazos(-13.6, -18.4, -7.6, -12.2, 1.9, 52), (_, z) => [z() < 0.8 ? E.marfil[2] : E.ocre[0]], { figura: bulbo, rompe: 2.6 })
      .suelta(cruz.flatMap((c, i) => tira(c, 1.15, 1.3, 60 + i, 0.32)), [E.marfil[2]], 0);
    // las ventanas: vidrio oscuro; las dos del medio, con marco verde
    const ventana = (x: number, y: number, w: number, a: number): Pt[] => [[x - w / 2, y - a / 2], [x + w / 2, y - a / 2], [x + w / 2, y + a / 2], [x - w / 2, y + a / 2]];
    const ventanas = [ventana(-3.3, -1.6, 3, 4.6), ventana(3.3, -1.6, 3, 4.6), ...[-9.6, -3.3, 3.3, 9.6].map((x) => ventana(x, 5, 3, 4)), ventana(-9.6, -3.4, 3, 3), ventana(9.6, -3.4, 3, 3), ventana(0, -8.9, 2.2, 2.4)];
    m.junta('Junta de las ventanas', ventanas, 0.35).nivel('Ventanas').pega(ventanas.map((f, i) => ({ f, u: 0, v: 0, i, j: 0 })), E.negro.slice(0, 1), { rompe: 5, junta: 0.3 })
      .suelta(ventanas.slice(0, 2).flatMap((f, i) => tira(f, 0.55, 2.3, 70 + i, 0.28, true)), [E.verde[0]], 0);
    // los balcones: antifaces de marfil y, en el desván, un bulbo
    const antifaz = (x: number, y: number, a: number, b: number) => suave([[-1, -0.5], [-0.74, -0.92], [-0.34, -0.96], [0, -0.7], [0.34, -0.96], [0.74, -0.92], [1, -0.5], [1, 0], [0.82, 0.36], [0.5, 0.62], [0.18, 0.96], [0, 1.04], [-0.18, 0.96], [-0.5, 0.62], [-0.82, 0.36], [-1, 0]].map(([u, v]): [number, number] => [x + u * a, y + v * b]), 5);
    const balcones: [number, number, number, number][] = [[-9.6, -0.9, 2.9, 1.75], [9.6, -0.9, 2.9, 1.75], [-9.6, 7.6, 2.9, 1.8], [-3.3, 7.6, 2.35, 1.7], [3.3, 7.6, 2.35, 1.7], [9.6, 7.6, 2.9, 1.8]];
    const desvan = suave([[0, -10.2], [1.4, -8.6], [1.7, -7.2], [1.1, -6], [0, -5.4], [-1.1, -6], [-1.7, -7.2], [-1.4, -8.6]], 6), formas = [...balcones.map(([x, y, a, b]) => antifaz(x, y, a, b)), desvan];
    m.junta('Junta de los balcones', formas, 0.45).nivel('Balcones'); formas.forEach((f, i) => { const xs = f.map((p) => p[0]), ys = f.map((p) => p[1]); m.pega(enPedazos(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys), 2.1, 80 + i), (_, z) => [z() < 0.7 ? E.marfil[2] : E.marfil[0]], { figura: f, rompe: 3.8, junta: 0.36 }); });
    // las piezas redondas, cada una en su anillo: los discos del muro en cuatro tamaños, la cresta del lomo, el botón de la cruz y los ojos
    const discos = ([[-11.6, -3.6, 0.95], [-6.2, -6.6, 0.75], [-0.4, 1.8, 1.15], [6.2, -6.6, 0.95], [11.7, 2.6, 0.75], [6.4, 2.2, 0.55], [-6.4, 2.2, 0.75], [-11.8, 10.6, 1.15], [0, 10.8, 0.95], [-6.4, 10.9, 0.55], [6.6, 10.8, 0.75], [12, 10.4, 0.95], [3.4, -10.6, 0.55], [-3.6, -10.4, 0.75]] as const).map(([x, y, r]) => redonda(x, y, r, r, 10));
    const cresta = Array.from({ length: 12 }, (_, i) => { const [x, y] = lomo.en(-1.1, 0.07 + i * 0.077); return redonda(x, y, 0.75, 0.75, 9); }), boton = [redonda(-10.6, -20.05, 0.66, 0.66, 10)];
    const ojos = [...balcones.flatMap(([x, y, a, b]) => [-1, 1].map((s) => redonda(x + s * 0.42 * a, y - 0.2 * b, 0.22 * a, 0.3 * b, 12, s * 0.3))), redonda(0, -7.4, 0.55, 0.85, 10)];
    m.junta('Junta de las piezas redondas', [...discos, ...cresta, ...boton], 0.3).nivel('Piezas redondas').suelta(discos, [E.ocre[0], E.tostado[0]], 0).suelta(cresta, [E.amarillo[0], E.ocre[0]], 0).suelta(boton, [E.ocre[0]], 0).suelta(ojos, [E.negro[0]], 0);
    return { bg: bg({ a: LECHADA.turquesa }), layers: [...m.capas(), ...union(), ...pie('Casa Batlló', ZOCALO, { esquina: 'arriba-derecha', corre: 0.6, cantonera: E.blanco[0], filo: ZOCALO })] };
  } }, { filo: E.amarillo[0] });
