// París, fauna: el gorrión común (Passer domesticus), el «moineau» de las plazas, que la ciudad cuida porque se le va: la LPO y el CORIF cuentan
// que entre 2003 y 2016 se perdieron tres de cada cuatro (paris.fr, «Faire revenir les moineaux à Paris, c’est possible», visto en el resumen de la búsqueda, no abierto). Es el macho, de
// Wikipedia: corona gris, babero negro, mejillas y vientre claros, lomo pardo cálido con rayas negras anchas y pico oscuro. La barra blanca del ala
// no la dice esa fuente; va porque la tiene.
// En vitral: posado en una rama de vidrio ámbar. Cada parte del plumaje es un pedazo con su plomo; las rayas negras del lomo y
// las plumas van pintadas en grisalla, y el babero es un vidrio cubierto de grisalla. Sobre el enrejado azul; el pie va arriba a la izquierda,
// en un vidrio liso.
import { bg } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { mueve } from './_mate';
import { linea, obra, tallo, union, V } from './_vitral';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const f = (...n: Nodo[]) => contorno(n, false, 5);

export default enRedondo({ order: 33, id: 'lug-paris-gorrion', name: 'París, el gorrión', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const o = obra(), G = -6, v = (p: readonly Pt[]) => mueve(p, 1.2, 0.6, G, 1.05);
    o.enrejado(V.rojo);
    // la rama: cruza bajo el ave y echa un brote a la derecha
    o.vidrio('Rama', V.ambar, tallo([[-17.4, 6.8], [-12, 9.2], [-4, 9.2], [4, 8.6], [10, 9.6], [14.6, 11.2]], 0.9, 1.7), tallo([[9, 9.2], [12.6, 6.2], [15, 2.6]], 1.3, 0.8));
    // cola, alas y cuerpo; el ave se dibuja derecha y se inclina entera
    o.vidrio('Cola', V.morado, v(f([4.6, 0.4, 1], [9, 2.6], [13.6, 5.2, 1], [13, 6.4, 1], [8.4, 5.2], [3.8, 3.6, 1])));
    o.grisalla('Cola, plumas', 0.34, v(contorno([[6.2, 2.4], [12.6, 5.6]], true)), v(contorno([[5.6, 3.6], [11.6, 5.9]], true)));
    o.vidrio('Vientre', V.blanco, v(f([-11.2, -2.4], [-10.4, 1.6], [-7.2, 4.8], [-2.6, 6.2], [2.4, 5.2], [5.4, 2.8], [4.6, -1.6], [-2, -4.2], [-8, -4.6])));
    o.vidrio('Lomo', V.ambar, v(f([-8.4, -7.2], [-3.6, -6.8], [1.6, -4.6], [5.4, -1.2, 1], [4.4, 1.2], [0.6, 1.4], [-4.4, -0.8], [-7.6, -3.6])));
    o.liso('Lomo, rayas', V.grisalla, ...[[-5.2, -6.2, -1.6, -4], [-2.6, -5.8, 1.6, -3], [-0.2, -4.6, 3.6, -1.6]].map(([a, b, c, d]) => v(tallo([[a, b], [(a + c) / 2 + 0.3, (b + d) / 2 - 0.3], [c, d]], 0.8, 0.2))));
    o.vidrio('Ala', V.ambar, v(f([-5.8, -2.6, 1], [-1.4, -3.4], [3.6, -1.8], [8.6, 1.6, 1], [5.2, 2.6], [0.4, 2.2], [-4.4, 0.6])));
    o.vidrio('Ala, barra blanca', V.blanco, v(f([-4.8, -1.4, 1], [-1.2, -2.2], [2.2, -1.4, 1], [-1, -0.8])));
    o.vidrio('Ala, plumas largas', V.morado, v(f([0.2, 0.6, 1], [4.4, -0.4], [8.6, 1.6, 1], [4.6, 2.4])));
    // cabeza: nuca castaña, corona gris, mejilla clara y babero negro
    o.vidrio('Nuca', V.ambar, v(f([-14.6, -9.4], [-11.6, -12.2], [-7.6, -11.6], [-5.4, -8.6], [-6.4, -5.2], [-9.4, -4.2], [-13.4, -5.4])));
    o.vidrio('Corona', V.gris, v(f([-15.8, -9.6, 1], [-13.4, -12.4], [-9.6, -12.8], [-7, -11.2, 1], [-9.8, -10.6], [-13, -9.4])));
    o.vidrio('Mejilla', V.blanco, v(f([-14.8, -7.4], [-11.8, -8.6], [-9, -7.6], [-8.6, -5.4], [-11.6, -4.6], [-14.2, -5.4])));
    o.vidrio('Babero', V.grisalla, v(f([-15.4, -5.6, 1], [-12.8, -4.6], [-10.2, -4.2], [-9.6, -2.2], [-11.4, 0.6, 1], [-13.6, -1.8])));
    o.vidrio('Pico', V.grisalla, v(f([-15.6, -9.2, 1], [-17.8, -7.8, 1], [-15.4, -6.6, 1], [-14.8, -7.9])));
    const [ox, oy] = v([[-13.2, -9.2]])[0]; o.ojo('Ojo', ox, oy, 1.05);
    // patas: dos tallitos que abrazan el tallo
    o.grisalla('Patas', 0.55, ...[[-3.6, 5.4], [-0.2, 5]].flatMap(([x, y]) => { const [a, b] = v([[x, y]])[0]; return [linea([a, b], [a - 0.1, 7.6], [a - 0.3, 8.4]), linea([a - 2, 8.3], [a - 0.3, 8.3], [a + 1.5, 8.8])]; }));

    return { bg: bg({ a: V.azul }), layers: [...o.capas(), ...union(), ...pie('Moineau', V.blanco, { esquina: 'arriba-izquierda', cantonera: V.azul, filo: V.plomo })] };
  } });
