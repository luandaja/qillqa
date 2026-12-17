// Barcelona, fauna: la cotorreta pitgrisa o cotorra argentina (Myiopsitta monachus), la más numerosa de las cotorras de la ciudad, que hace
// nidos de hasta dos metros en los árboles (Ajuntament de Barcelona, Benestar Animal, «Cotorres»). Según la Wikipedia en español es verde
// brillante, con frente, mejillas, garganta y pecho gris claro, cola larga y puntiaguda, alas verde azuladas y pico ocre; en la foto de
// Wikimedia Commons el pecho gris trae bordes más claros, la panza tira a verde amarillo, las primarias son azules y las patas grises. De
// perfil sobre una rama: dos dedos adelante y dos atrás en cada pata. El pecho va en hileras de gris y perla: así sale el escamado.
import { bg } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { cinta, E, enHileras, enPedazos, obra, orilla, redonda, suave, tira, UNION, union, ZOCALO, HALO, LECHADA } from './_trencadis';
import type { Pt } from './_dibujo';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 40, id: 'lug-barcelona-cotorra', name: 'Barcelona, la cotorra', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const m = obra(23);
    const cabeza = suave([[3, -16.4], [3.6, -19], [6, -20], [8.6, -19.4], [10.2, -17.4], [10.4, -14.8], [9.2, -12.6], [6.6, -11.6], [3.8, -12.4], [2.6, -14.4]], 6);
    const cara = suave([[6.4, -19.9], [8.6, -19.4], [10.2, -17.4], [10.4, -14.8], [9.2, -12.6], [6.8, -11.4], [5.6, -13.4], [6.4, -16.2], [5.6, -18.6]], 6);
    const pico = suave([[9.7, -16.9], [11.5, -16.7], [12.8, -15], [12.5, -12.7], [11.6, -13.4], [11.3, -12.1], [10.1, -12], [9.7, -13.6], [10.1, -15]], 5);
    const torso = suave([[3.4, -12.8], [7.2, -11.8], [8.8, -8.6], [8.6, -4.6], [6.8, -1], [3.8, 1.2], [0.6, 1.4], [-2, -0.6], [-2.6, -4.6], [-1, -9], [1.4, -12]], 6);
    const pecho = cinta([[6.6, -12.2, 2.2], [7.4, -9, 2.4], [7, -5.4, 2.3], [5.8, -2.6, 2]], 6), panza = suave([[7.5, -3.6], [6.8, -1], [3.8, 1.3], [1.2, 1.5], [2.8, -1.4], [5, -3.2]], 5);
    const ala = suave([[2.8, -11.4], [4.6, -9.2], [4.8, -4.6], [3.2, -0.4], [0.2, 3], [-3.8, 5.6], [-5.6, 4.8], [-3.2, 1.4], [-1, -3.6], [0.6, -8.6]], 6), eje = cinta([[2.4, -10.4, 2], [2.6, -4.6, 2.4], [-0.2, 0.8, 2.2], [-4.6, 4.8, 0.9]], 6);
    const cola = cinta([[-1.6, 0.2, 2.5], [-6, 4.4, 2.1], [-11, 8, 1.4], [-15.4, 10.8, 0.25]], 6), rama = cinta([[-18.2, 5.4, 1.3], [-8, 4.4, 1.25], [2, 3.5, 1.2], [10, 2.7, 1.1], [16.4, 1.8, 0.95]], 6);
    const patas = [2.2, 4.6].map((x) => { const y = 3.5 - (x - 2) * 0.1 - 1.2; return [[[x + 0.1, y - 1.5], [x, y]], [[x, y], [x + 1.3, y + 1.3]], [[x, y], [x + 0.5, y + 1.9]], [[x, y], [x - 1.2, y + 1.4]], [[x, y], [x - 0.5, y + 1.9]]] as Pt[][]; });
    const ojo = redonda(7.6, -16.4, 0.78, 0.78, 12), siluetas = [cabeza, pico, torso, ala, cola.silueta, rama.silueta];
    m.libre().nivel('Fondo').pega(enPedazos(-27, -27, 27, 12.6, 4.8, 61, [...siluetas.map((s) => orilla(s, HALO)), ...UNION]), (_, z) => [z() < 0.72 ? E.cobalto[0] : E.cobalto[2]], { tapa: siluetas, rompe: 10 }).encaja().junta('Junta de las figuras', siluetas, HALO);
    // la cola, detrás de la rama
    m.junta('Junta de la cola', [cola.silueta], 0.45).nivel('Cola').pega(enHileras(cola.en, cola.largo, 2, 2.4, 62), (c) => [c.i ? E.verde[2] : E.verde[0]], { junta: 0.32 });
    m.junta('Junta de la rama', [rama.silueta], 0.45).nivel('Rama').pega(enHileras(rama.en, rama.largo, 2, 2.6, 63), (c, z) => [c.i ? E.corteza[0] : z() < 0.6 ? E.tostado[0] : E.corteza[1]]);
    // el cuerpo: espalda verde, pecho escamado, panza verde amarilla
    m.junta('Junta del cuerpo', [torso, cabeza, pico], 0.45).nivel('Cuerpo').pega(enPedazos(-3, -20.5, 11, 2, 2.8, 64), [E.verde[0], E.verde[2]], { figura: torso, rompe: 5, junta: 0.3 }).pega(enPedazos(2, -20.5, 11, -11, 2.4, 65), [E.verde[0], E.verde[1]], { figura: cabeza, rompe: 4, junta: 0.3 });
    m.nivel('Pecho').pega(enHileras(pecho.en, pecho.largo, 2, 1.45, 66, { traba: true }), (c) => [c.j % 2 ? E.perla[0] : E.gris[0]], { figura: torso, junta: 0.3 }).pega([{ f: panza, u: 0, v: 0, i: 0, j: 0 }], [E.oliva[0]], { rompe: 2.8, junta: 0.3 });
    m.junta('Junta de la cara', [cara], 0.3).nivel('Cara').pega(enPedazos(5, -20.5, 11, -11, 1.9, 67), [E.perla[0], E.perla[2]], { figura: cara, rompe: 3.4, junta: 0.3 });
    // el ala plegada: cobertoras verdes, secundarias más oscuras y las primarias azules en la punta
    m.junta('Junta del ala', [ala], 0.42).nivel('Ala').pega(enHileras(eje.en, eje.largo, 3, 2, 68), (c) => [c.v < 0.42 ? E.verde[1] : c.v < 0.7 ? E.verde[2] : E.cobalto[1]], { figura: ala, junta: 0.3 });
    // pico, ojo y patas
    m.nivel('Pico').pega([{ f: pico, u: 0, v: 0, i: 0, j: 0 }], [E.miga[2]], { rompe: 2.2, junta: 0.3 });
    m.junta('Junta del ojo y las patas', [ojo, ...patas.flat().map((t) => tira(t, 0.7, 9, 1, 0)[0])], 0.3).nivel('Ojo y patas').suelta([ojo], [E.negro[0]], 0).suelta(patas.flat().map((t) => tira(t, 0.7, 9, 1, 0)[0]), [E.gris[2]], 0);
    return { bg: bg({ a: LECHADA.cobalto }), layers: [...m.capas(), ...union(), ...pie('Cotorreta pitgrisa', ZOCALO, { esquina: 'arriba-izquierda', corre: -0.4, cantonera: E.blanco[0], filo: ZOCALO })] };
  } }, { filo: E.amarillo[0] });
