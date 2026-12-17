// París, flora: el castaño de Indias (Aesculus hippocastanum), el árbol de los bulevares. De Wikipedia: hoja opuesta y palmeada, de 5 a 7 hojuelas;
// flores en racimos derechos («candelas»), blancas con una mancha de amarillo a rosado en la base. Aquí, una hoja de siete hojuelas y una candela.
// En vitral: la rama es vidrio ámbar que se abre en dos, a la izquierda la hoja y a la derecha la candela. Cada hojuela es un pedazo verde con
// su plomo y el nervio pintado en grisalla; cada flor, un vidrio blanco con la mancha amarilla (amarillo de plata, el de la rosa) o roja, la que
// ya cambió. Sobre el enrejado rojo; el pie va arriba a la derecha, en un vidrio liso.
import { bg } from '../../../botones/templates/kit';
import { contorno, type Pt } from './_dibujo';
import { disco } from './_mate';
import { linea, obra, tallo, union, V } from './_vitral';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

/** Hojuela: angosta en la base, ancha cerca de la punta, que es aguda. Del punto `a`, hacia `g` grados (0 = arriba), de largo `k`. */
const hojuela = ([x, y]: Pt, g: number, k: number, w: number): Pt[] => {
  const a = (g * Math.PI) / 180, ux = Math.sin(a), uy = -Math.cos(a), vx = -uy, vy = ux, p = (t: number, s: number): Pt => [x + ux * k * t + vx * s * w, y + uy * k * t + vy * s * w];
  return contorno([[...p(0, 0), 1], p(0.3, 0.32), p(0.66, 0.5), p(0.88, 0.36), [...p(1, 0), 1], p(0.88, -0.36), p(0.66, -0.5), p(0.3, -0.32)] as never, false, 5);
};
/** Flor de cinco pétalos redondos. */
const flor = (x: number, y: number, r: number, g: number): Pt[] => Array.from({ length: 30 }, (_, i): Pt => { const t = (i / 30) * Math.PI * 2 + g, q = r * (0.8 + 0.2 * Math.cos(5 * t)); return [x + Math.cos(t) * q, y + Math.sin(t) * q]; });

export default enRedondo({ order: 32, id: 'lug-paris-castano', name: 'París, el castaño de Indias', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const o = obra(), cubo: Pt = [-6.2, -0.6];
    o.enrejado(V.azul);
    // la rama: sube desde abajo y se abre en dos
    o.vidrio('Rama', V.ambar, tallo([[1.4, 11.4], [1.6, 7.6], [0.4, 4.4], [-2.6, 1.8], cubo], 2.4, 1.1), tallo([[1.4, 6.4], [3.8, 3.6], [7.4, 1.6], [9.8, -0.6]], 1.8, 1.1));
    // la hoja: siete hojuelas en abanico, la del medio más larga
    const gs = [-124, -92, -60, -29, 2, 33, 64], ks = [8, 11.2, 14, 15.4, 14, 11.2, 8];
    const hs = gs.map((g, i) => hojuela(cubo, g, ks[i], ks[i] * 0.31));
    // de afuera hacia adentro: la del medio queda encima; los nervios, todos al final
    for (const i of [0, 6, 1, 5, 2, 4, 3]) o.vidrio('Hojuelas', V.verde, hs[i]);
    o.grisalla('Hojuelas, nervios', 0.36, ...gs.map((g, i) => { const a = (g * Math.PI) / 180, ux = Math.sin(a), uy = -Math.cos(a), k = ks[i];
      return linea([cubo[0] + ux * 1.4, cubo[1] + uy * 1.4], [cubo[0] + ux * k * 0.5, cubo[1] + uy * k * 0.5], [cubo[0] + ux * k * 0.86, cubo[1] + uy * k * 0.86]); }));
    o.chico('Cubo de la hoja', V.ambar, disco(cubo[0], cubo[1], 1.2, 14));
    // la candela: el eje y las flores, por pisos de abajo hacia la punta; en un piso las flores no se tocan, y cada piso cae entre las del de abajo
    const eje: Pt[] = [[9.8, -0.6], [10.5, -7], [10.6, -13.4], [10.3, -18.6]];
    o.vidrio('Candela, eje', V.ambar, tallo(eje, 1.3, 0.6));
    const flores: [number, number, number, number][] = [];
    for (let j = 0; j < 8; j++) { const y = -2.4 - j * 2.1, r = 1.75 - j * 0.09, hw = 5 * (1 - j / 8.2), n = Math.floor((hw * 2) / (2 * r + 0.2)) + 1, x0 = 10.5 + (j % 2 ? 0.45 : -0.3);
      for (let i = 0; i < n; i++) flores.push([x0 + (n === 1 ? 0 : -hw + (2 * hw * i) / (n - 1)), y, r, j]); }
    for (const [x, y, r, j] of flores) o.chico('Flores', V.blanco, flor(x, y, r, j + x));
    for (const [x, y, r, j] of flores) o.liso(j < 2 ? 'Flores, mancha roja' : 'Flores, mancha amarilla', j < 2 ? V.rojo : V.amarillo, disco(x, y + 0.1, r * 0.26, 10));
    return { bg: bg({ a: V.rojo }), layers: [...o.capas(), ...union(), ...pie('Marronnier', V.blanco, { esquina: 'arriba-derecha', cantonera: V.rojo, filo: V.plomo })] };
  } });
