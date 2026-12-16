// Huaraz, gastronomía: la papa nativa, hecha como el Obelisco Tello hace sus plantas. Visto en las fotos del obelisco: la planta sale de una
// cara; el tallo es una cinta; cada rama se abre en arco, con un ojo en el nudo, y termina en un manojo de hojas en punta; lo que cuelga
// abajo va rayado con bandas curvas. Acá la cara es la papa madre, con los ojos de la papa hechos ojos de Chavín; de las comisuras de su
// boca salen los estolones, y en la punta de cada uno hay una papa. En Pamparomás (Áncash) se cosechan 198 variedades nativas.
import { bg, type Template } from '../../../botones/templates/kit';
import { aligera, capa, colmillo, disco, espejo, losa, masa, MINERAL as Q, picado, PIEDRA as P, poly, pon, rotulo, trazo, trozo, type Nodo } from './_chavin';
import { pie } from './_pie';

const par = (f: readonly Nodo[]): Nodo[][] => [[...f], espejo(f)];
// ramas de la derecha: base gruesa en el tallo, punta fina; luego su nudo y hacia dónde abren las hojas
const RAMAS: Nodo[][] = [
  [[0, 0.2, 1], [2.4, -3.4], [6, -5.4], [10.6, -5.2], [13.4, -4, 1], [10.4, -3.4], [6.8, -3], [4, -1.4], [2, 0.2, 1]],
  [[0, -5.4, 1], [1.8, -9], [4.8, -11.4], [9, -12], [11.6, -11.4, 1], [8.8, -10.2], [5.8, -8.8], [3.6, -6.4], [2, -3.8, 1]]];
const NUDOS: [number, number, number][] = [[4.5, -2.8, -42], [3.6, -8.5, -48]];
const HOJAS: [x: number, y: number, g: number, l: number][] = [[12.8, -4.2, 22, 6.6], [13.2, -4.2, 70, 7.2], [12.6, -3.6, 118, 5.4], [8.6, -4.8, 8, 4.6], [10.8, -11.6, -6, 6.6], [11.2, -11.5, 42, 7.2], [10.8, -11, 92, 6.4], [6.6, -11.2, -22, 5]];
const hoja = (l: number): Nodo[] => [[-0.5, 0, 1], [-1.45, -l * 0.42], [0, -l, 1], [1.45, -l * 0.42], [0.5, 0, 1]];
const almendra: Nodo[] = [[-1.5, 0, 1], [0, -0.95], [1.5, 0, 1], [0, 0.95]];
const flor = (r: number, hondo: number) => poly(losa(Array.from({ length: 5 }, (_, i): Nodo[] => { const a = (i * 2 * Math.PI) / 5 - Math.PI / 2, q = (d: number, k: number): [number, number] => [Math.cos(a + d) * k, -16.6 + Math.sin(a + d) * k]; return [[...q(-0.34, r * 0.8)], [...q(0, r), 1], [...q(0.34, r * 0.8)], [...q(0.628, hondo), 1]]; }).flat(), 6));

// la papa madre y, a los lados, las hijas: cada una partida en bandas
const MADRE: Nodo[] = [[-8.5, 7.4], [-7.6, 3.8], [-4.2, 2.1], [0, 2.4], [4.4, 1.9], [7.9, 4], [8.4, 7.8], [8, 11.6], [5, 14.6], [0.6, 14.9], [-4.4, 14.4], [-7.9, 11.4]];
const OJO: Nodo[] = [[-2.1, 0.2], [-1.5, -1.35], [1.5, -1.35], [2.1, 0.2], [1.4, 1.25], [-1.4, 1.25]], HIJO: Nodo[] = [[10.4, 6.6], [12, 4], [15.2, 3.3], [18.6, 4.6], [21.4, 6.2], [22.8, 9.4], [22, 13], [19.2, 14.7], [16, 13.4], [12.8, 12], [10.4, 9.6]];
const BOCA: Nodo[] = [[-5, 9], [-4.4, 8.4], [-2, 8.9], [0, 9.1], [2, 8.9], [4.4, 8.4], [5, 9], [5, 11.4], [4.2, 12.2], [0, 12.3], [-4.2, 12.2], [-5, 11.4]];
const COLMILLOS = [-1, 1].flatMap((m) => [poly(colmillo(m * 2.9, 8.5, 1.15, 5, m * 0.25)), poly(colmillo(m * 4.1, 12.4, 1, -4.4, m * 0.1))]);
const YEMAS: [number, number, number][] = [[15, 6.9, 1.15], [19.2, 9.2, 0.95], [15.4, 11.3, 0.65]]; // los ojos de cada papa, con su ceja
const BANDAS: Nodo[][] = [[[11.9, 4.9, 1], [11.5, 7.2], [11.9, 10.2, 1]], [[22, 8.6, 1], [21.4, 11.2], [19.8, 13.8, 1]]];

export default { order: 17, id: 'lug-huaraz-papa', name: 'Huaraz, la papa nativa', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => { const hojas = HOJAS.flatMap(([x, y, g, l]) => par(pon(hoja(l), x, y, g))).map((h) => poly(losa(h))), hija = par(HIJO).map((h) => poly(losa(h))), ojo = (k: number) => par(pon(OJO, 3.5, 6, 0, k)).map((o) => poly(losa(o)));
    return { bg: bg({ a: Q.limonita }), layers: [...aligera([
      picado('Picado claro', '#e9b04a', 3, 90), picado('Picado oscuro', '#bf8320', 9, 80),
      // la tierra es una quijada: labio claro y dientes hacia abajo
      capa('Tierra', P.caliza, 'M-28 1.2H28V28H-28Z'), picado('Picado de la tierra', '#3a464d', 5, 90, (_, y) => y > 3), trazo('Labio de la tierra', P.granito, 0.8, 'M-29 1.2H29'), 
      capa('Dientes de la tierra', P.granito, ...Array.from({ length: 8 }, (_, i) => 9.6 + i * 2.3).flatMap((x) => [-1, 1].map((m) => poly([[m * (x - 0.85), 1.2], [m * (x + 0.85), 1.2], [m * x, 3]])))),
      // la planta
      capa('Hojas', Q.malaquita, ...hojas), trazo('Nervio de las hojas', Q.limonita, 0.36, ...HOJAS.flatMap(([x, y, g, l]) => par(pon([[0, -1.2, 1], [0, -l * 0.72, 1]], x, y, g))).map((v) => trozo(v))),
      trazo('Tallo y ramas, surco', Q.limonita, 0.8, ...RAMAS.flatMap(par).map((r) => poly(losa(r)))), capa('Tallo y ramas', Q.malaquita, masa(...RAMAS.flatMap(par).map((r) => losa(r)), losa([[-1.5, 3.4, 1], [-1.3, -8], [-0.9, -16, 1], [0.9, -16, 1], [1.3, -8], [1.5, 3.4, 1]]))),
      trazo('Cintas del tallo', Q.limonitaClara, 0.4, 'M0 1V-13', ...([[[5.9, -4.2], [9, -4.4], [12, -4.1]], [[5, -10.2], [7.6, -11], [10.2, -11.2]]] as Nodo[][]).flatMap(par).map((r) => trozo(r))),
      capa('Ojos de los nudos', P.granito, ...NUDOS.flatMap(([x, y, g]) => par(pon(almendra, x, y, g))).map((o) => poly(losa(o)))), capa('Pupilas de los nudos', P.caliza, ...NUDOS.flatMap(([x, y]) => [-1, 1].map((m) => disco(m * x, y - 0.2, 0.55)))),
      trazo('Flor, surco', Q.limonita, 0.8, flor(5.2, 3)), capa('Flor', P.granito, flor(5.2, 3)), trazo('Flor, incisión', Q.amatistaClara, 0.5, flor(3.7, 2)), capa('Flor, centro', P.caliza, disco(0, -16.6, 1.5)), capa('Anteras', Q.limonita, disco(0, -16.6, 1.1)), capa('Flor, pupila', P.caliza, disco(0, -17.1, 0.5)),
      // estolones: salen de la comisura y llegan a cada papa
      trazo('Estolones', Q.malaquitaClara, 1.1, ...par([[5, 10.6, 1], [8, 10.9], [9.6, 9.6], [11.4, 8.4]]).map((r) => trozo(r))),
      capa('Papas hijas', Q.limonitaClara, ...hija), trazo('Bandas de las papas', Q.amatista, 0.6, ...BANDAS.flatMap(par).map((b) => trozo(b)), ...YEMAS.flatMap(([x, y, k]) => par(([[-1.9, 0.4], [-1.5, -1.2], [0, -1.9], [1.5, -1.2], [1.9, 0.4]] as Nodo[]).map(([u, v]): Nodo => [x + u * k, y + v * k]))).map((c) => trozo(c))),
      capa('Ojos de las papas', Q.amatista, ...YEMAS.flatMap(([x, y, k]) => [-1, 1].map((m) => disco(m * x, y, k)))), capa('Ojos de las papas, claro', P.granito, ...YEMAS.flatMap(([x, y, k]) => [-1, 1].map((m) => disco(m * x, y + k * 0.3, k * 0.52)))),
      capa('Papa madre', Q.amatistaClara, poly(losa(MADRE))), trazo('Cejas', P.caliza, 0.5, ...par([[0.9, 5.2], [1.2, 3.8], [3.4, 3.3], [5.8, 3.9], [6.8, 5.6], [6.4, 6.8], [5.9, 6.2]]).map((r) => trozo(r))),
      capa('Ojos, filo', P.caliza, ...ojo(1.2)), capa('Ojos', P.granito, ...ojo(0.94)), capa('Pupilas', P.caliza, ...[-1, 1].map((m) => disco(m * 3.5, 5.4, 0.85))),
      trazo('Boca, filo', P.caliza, 1.7, poly(losa(BOCA))), trazo('Labio', P.granito, 0.7, poly(losa(BOCA))), capa('Boca', P.cinabrio, poly(losa(BOCA))),
      capa('Dientes', P.granito, ...[-1.65, -0.55, 0.55, 1.65].map((x) => poly([[x - 0.45, 9.3], [x + 0.45, 9.3], [x + 0.42, 11.9], [x - 0.42, 11.9]]))), trazo('Mordida', P.caliza, 0.34, 'M-2.2 10.6H2.2'),
      trazo('Colmillos, filo', P.caliza, 0.5, ...COLMILLOS), capa('Colmillos', P.granito, ...COLMILLOS), capa('Nariz', P.caliza, ...[-1, 1].map((m) => disco(m * 0.75, 7.5, 0.4))),
      ...rotulo('HUARAZ', 0, 18.1, 4.1, 1.5, P.granito, P.caliza, 5.7),
    ]), ...pie('Papa nativa', P.caliza)] }; } } satisfies Template;
