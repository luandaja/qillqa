// Lima, turismo: el balcón de cajón. El virreinal fue verde y se armaba siempre en el mismo orden: canes, antepecho de tableros,
// ventanas de celosía (listones a 45° en los dos sentidos, para ver sin ser visto), sobreluz de balaustres con arquillos y cornisa.
// Debajo, el portón y las ventanas de reja. En escorzo ingenuo, como los edificios que se pintaban en los paños.
import { bg } from '../../../botones/templates/kit';
import { bola, brocha, campo, corta, llena, pano, perfil, recta, union, VIDRIO as V, type Masa } from './_azulejo';
import { pie } from './_pie';
import type { Pt } from './_dibujo';
import { enRedondo } from './_redondo';

const OSCURO = '#17463f', X0 = -18, X1 = 10.2, VUELO = 6.4, CALLE = (X1 - X0) / 3;
// alturas, de la cornisa a la calle
const Y = { corona: -20.8, luz: -18.2, celo: -13.6, baranda: -4, tabla: -2.4, solera: 4, can: 5.4, muro: 8.4, calle: 15.4 };
/** El costado del cajón: se aleja, y todo baja hacia el ojo de quien mira desde la calle. */
const lado = (u: number, y: number): Pt => [X1 + u * VUELO, y + u * 0.17 * (14 - y)];
const frente = (a: number, b: number, c: number, d: number): Masa => recta([a, b], [c, b], [c, d], [a, d]);
const costado = (u: number, y0: number, v: number, y1: number): Masa => recta(lado(u, y0), lado(v, y0), lado(v, y1), lado(u, y1));
const filo = (m: Masa, w: number): Masa => perfil(m[0].map(([x, y]) => [x, y, 1] as const), w);
const celosia = (a: number, b: number, c: number, d: number, paso: number, w: number, lleva = (x: number, y: number): Pt => [x, y]): Masa[] => {
  const out: Masa[] = [], h = d - b, l = c - a;
  for (let t = -h + paso * 0.4; t < l; t += paso) for (const s of [0, 1]) { const q: Pt[] = s ? [[a + t, d], [a + t + w, d], [a + t + h + w, b], [a + t + h, b]] : [[a + t, b], [a + t + w, b], [a + t + h + w, d], [a + t + h, d]], r = corta(q, a, b, c, d); if (r.length > 2) out.push(recta(...r.map(([x, y]) => lleva(x, y)))); }
  return out;
};
const arquillo = (x: number, y0: number, y1: number, w: number): Masa => recta([x - w, y1], [x - w, y0 + w * 0.8], [x - w * 0.45, y0], [x + w * 0.45, y0], [x + w, y0 + w * 0.8], [x + w, y1]);
/** Can en «boca de vieja»: cabeza de viga cortada en dos labios. */
const can = (x: number): Masa => llena([[x - 0.85, Y.can, 1], [x + 0.85, Y.can, 1], [x + 0.9, Y.can + 1.1], [x + 0.55, Y.can + 1.5, 1], [x + 0.85, Y.can + 2], [x + 0.4, Y.can + 2.8], [x - 0.4, Y.can + 2.8], [x - 0.85, Y.can + 2], [x - 0.55, Y.can + 1.5, 1], [x - 0.9, Y.can + 1.1]], 2);

export default enRedondo({ order: 1, id: 'lug-lima-balcon', name: 'Lima, el balcón de cajón', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const p = pano(campo(V.blanco, 'derecha'), 41, { tol: 0.08, talla: 0.885, dx: 0.9 });
    const calles = [0, 1, 2].map((i) => X0 + CALLE * i), hojas = calles.flatMap((x) => [[x + 0.85, x + CALLE / 2 - 0.25], [x + CALLE / 2 + 0.25, x + CALLE - 0.85]]), canes = [0, 1, 2, 3, 4, 5, 6].map((i) => X0 + 1.2 + ((X1 - X0 - 2.4) / 6) * i);
    p.pinta('Sombra en el muro', V.celeste, [recta([X0 + 0.6, Y.can], lado(0.96, Y.can), [X1 + VUELO, 9.6], [X0 + 2, 11]), frente(-9.8, 9.6, 2, 17)])
      .pinta('Debajo del cajón', V.manganeso, [recta([X0 + 0.4, Y.can], lado(0.92, Y.can), [X1 + 3, 7.8], [X0 + 0.8, 7.8])])
      .pinta('Portón', V.ocre, [frente(-8, 11, 0.2, 17)]).pinta('Portón, clavos', V.manganeso, [brocha([[-3.9, 11, 1], [-3.9, 17, 1]], 0.5, 1, 1), ...[-6.9, -5.1, -2.7, -0.9].flatMap((x) => [12.4, 14.2].map((y) => bola(x, y, 0.36, 0.36, 6))), filo(frente(-9.8, 9.6, 2, 18), 0.42), filo(frente(-8, 11, 0.2, 18), 0.42)])
      .pinta('Ventanas de reja', V.cobalto, [...[-16.6, 5.6].map((x) => frente(x, 11.2, x + 5, 17))]).pinta('Rejas', V.blanco, [-16.6, 5.6].flatMap((x) => [...[0.85, 1.95, 3.05, 4.15].map((d) => frente(x + d - 0.17, 11.2, x + d + 0.17, 17)), frente(x, 13.2, x + 5, 13.5)])).pinta('Marco de rejas', V.manganeso, [-16.6, 5.6].map((x) => filo(frente(x - 0.3, 10.9, x + 5.3, 18), 0.42)))
      .pinta('Canes', V.verde, canes.map(can), { hornada: true })
      .pinta('Cajón', V.verde, [frente(X0, Y.luz, X1, Y.solera), frente(X0 - 1.6, Y.corona, X1 + 0.8, Y.luz), frente(X0 - 0.7, Y.solera, X1 + 0.35, Y.can)], { hornada: true })
      .pinta('Costado en sombra', '#1f6757', [costado(0, Y.luz, 1, Y.solera), costado(0, Y.corona + 0.5, 1.13, Y.luz), costado(0.05, Y.solera, 1.06, Y.can)])
      .pinta('Vanos', OSCURO, [...hojas.map(([a, b]) => frente(a, Y.celo, b, Y.baranda)), costado(0.14, Y.celo, 0.86, Y.baranda), ...calles.flatMap((x) => Array.from({ length: 6 }, (_, i) => arquillo(x + 1.3 + i * 1.36, Y.luz + 1.1, Y.celo - 0.9, 0.46))), ...[0.2, 0.4, 0.6, 0.8].map((u) => costado(u - 0.06, Y.luz + 1.3, u + 0.06, Y.celo - 0.9))])
      .pinta('Celosías', V.agua, [...hojas.flatMap(([a, b]) => celosia(a, Y.celo, b, Y.baranda, 1.75, 0.52)), ...celosia(0.14 * VUELO, Y.celo, 0.86 * VUELO, Y.baranda, 1.6, 0.46, (x, y) => lado(x / VUELO, y))])
      .pinta('Tableros', V.agua, hojas.map(([a, b]) => llena([[a + 0.1, -1.7], [(a + b) / 2, -1.4], [b - 0.1, -1.7], [b - 0.3, 0.8], [b - 0.1, 3.3], [(a + b) / 2, 3], [a + 0.1, 3.3], [a + 0.3, 0.8]], 3)))
      .pinta('Tableros, flor', V.verde, hojas.flatMap(([a, b]) => [0, 1, 2, 3].map((i) => bola((a + b) / 2 + [0, 0.95, 0, -0.95][i], 0.8 + [-1.1, 0, 1.1, 0][i], i % 2 ? 0.75 : 0.5, i % 2 ? 0.5 : 0.8, 7))))
      .pinta('Luz de molduras', V.agua, [frente(X0 - 1.4, Y.corona + 0.3, X1 + 0.6, Y.corona + 0.9), frente(X0 + 0.3, Y.baranda + 0.85, X1 - 0.2, Y.baranda + 1.3), ...Array.from({ length: 17 }, (_, i) => frente(X0 - 0.6 + i * 1.6, Y.luz - 0.9, X0 + 0.15 + i * 1.6, Y.luz - 0.15))])
      .pinta('Contorno', V.manganeso, [filo(frente(X0, Y.luz, X1, Y.solera), 0.5), filo(costado(0, Y.luz, 1, Y.solera), 0.5), filo(frente(X0 - 1.6, Y.corona, X1 + 0.8, Y.luz), 0.5), filo(costado(0.11, Y.corona, 1.13, Y.luz), 0.5), filo(frente(X0 - 0.7, Y.solera, X1 + 0.35, Y.can), 0.45), filo(costado(0.05, Y.solera, 1.06, Y.can), 0.45),
        ...[Y.celo - 0.55, Y.baranda + 0.55, Y.tabla + 0.1].flatMap((y) => [brocha([[X0, y], [(X0 + X1) / 2, y + 0.06], [X1, y]], 0.4, 0.8, 2), brocha([lado(0, y), lado(1, y)].map(([x, w]) => [x, w] as const), 0.36, 0.8, 1)]), ...calles.slice(1).map((x) => brocha([[x, Y.luz], [x + 0.05, -6], [x, Y.solera]], 0.42, 0.8, 2)), ...hojas.map(([a, b]) => filo(frente(a, Y.celo, b, Y.baranda), 0.3)), filo(costado(0.14, Y.celo, 0.86, Y.baranda), 0.3), ...canes.map((x) => filo(can(x), 0.32))]);
    return { bg: bg({ a: V.junta }), layers: [...p.capas, ...union(), ...pie('Balcón de cajón', V.cobalto, { esquina: 'arriba-derecha', corre: 1, letra: { font: 'Fraunces Variable', weight: 700 } })] };
  } });
