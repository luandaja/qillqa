// Lima, turismo: el balcón de cajón. El virreinal fue verde y se armaba siempre en el mismo orden: canes, antepecho de tableros,
// ventanas de celosía (listones a 45° en los dos sentidos, para ver sin ser visto), sobreluz de balaustres con arquillos y cornisa.
// Debajo, el portón y las ventanas de reja. En escorzo ingenuo, como los edificios que se pintaban en los paños, entre guías.
import { bg, type Template } from '../../../botones/templates/kit';
import { bola, brocha, cintillo, corta, cortes, letras, llena, losetas, pano, perfil, poner, recta, una, VIDRIO as V, type Masa } from './_azulejo';
import { pie } from './_pie';
import type { Pt } from './_dibujo';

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
const arquillo = (x: number, y0: number, y1: number, w: number): Masa => recta([x - w, y1], [x - w, y0 + w], [x - w * 0.6, y0 + w * 0.25], [x, y0], [x + w * 0.6, y0 + w * 0.25], [x + w, y0 + w], [x + w, y1]);
/** Can en «boca de vieja»: cabeza de viga cortada en dos labios. */
const can = (x: number): Masa => llena([[x - 0.85, Y.can, 1], [x + 0.85, Y.can, 1], [x + 0.9, Y.can + 1.1], [x + 0.55, Y.can + 1.5, 1], [x + 0.85, Y.can + 2], [x + 0.4, Y.can + 2.8], [x - 0.4, Y.can + 2.8], [x - 0.85, Y.can + 2], [x - 0.55, Y.can + 1.5, 1], [x - 0.9, Y.can + 1.1]], 2);

/** Guía de grutesco que trepa por el costado: tallo que ondea, hojas en pareja y una flor en cada vuelta. */
const guia = (x: number, s: number) => { const ys = [13, 8.2, 3.4, -1.4, -6.2], px = (i: number) => x + (i % 2 ? 0.9 : -0.9) * s;
  return { tallo: brocha(ys.map((y, i) => [px(i), y] as const), 0.75, 0.5, 4), hojas: ys.slice(0, 4).flatMap((y, i) => [1, -1].map((d) => poner(llena([[0, 0, 1], [0.8, -1.1], [2.3, -1.5, 1], [2, -0.3], [0.9, 0.3]], 3), px(i), y - 2.1, 0, 0.86, d < 0))), flor: ys.slice(1, 4).filter((_, i) => i % 2 === 0).map((y, i) => bola(px(i * 2 + 1), y, 1.25, 1.25, 8)), boton: ys.slice(1, 4).filter((_, i) => i % 2 === 0).map((y, i) => bola(px(i * 2 + 1), y, 0.5, 0.5, 6)) }; };

export default { order: 1, id: 'lug-lima-balcon', name: 'Lima, el balcón de cajón', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const c7 = cortes(-14.4, 7.2, 4), p = pano([...una(losetas(cortes(-28.5, 9.5, 6), [-32.1, ...cortes(-22.6, 9.5, 4)], V.blanco), 9.5, -32.1, 19, 28.5, V.blanco), ...losetas(cortes(-27, 6.8, 8), [15.4, 17], V.cobalto), ...losetas(c7, [17, 24.2], V.blanco), ...losetas([-28.8, -21.6, -14.4], [17, 24.2], V.amarillo), ...losetas([14.4, 21.6, 28.8], [17, 24.2], V.amarillo), ...losetas(cortes(-31, 7.2, 9), [24.2, 28], V.cobalto)], 41);
    const calles = [0, 1, 2].map((i) => X0 + CALLE * i), hojas = calles.flatMap((x) => [[x + 0.85, x + CALLE / 2 - 0.25], [x + CALLE / 2 + 0.25, x + CALLE - 0.85]]), C = cintillo([[-18, 20.6], [18, 20.6], [-25.2, 20.6], [25.2, 20.6]], 7.2);
    const G = [guia(22.2, 1), guia(-22.9, -1)], canes = [0, 1, 2, 3, 4, 5, 6].map((i) => X0 + 1.2 + ((X1 - X0 - 2.4) / 6) * i), campo = { solo: (l: { y: number }) => l.y < 15 };
    p.pinta('Guía, tallo', V.verde, G.map((q) => q.tallo), campo).pinta('Guía, hojas', V.cobalto, G.flatMap((q) => q.hojas), campo).pinta('Guía, flor', V.amarillo, G.flatMap((q) => q.flor), campo).pinta('Guía, botón', V.ocre, G.flatMap((q) => q.boton), campo)
      .pinta('Sombra en el muro', V.celeste, [recta([X0 + 0.6, Y.can], lado(0.96, Y.can), [X1 + VUELO, 9.6], [X0 + 2, 11]), frente(-9.8, 9.6, 2, 17)], campo)
      .pinta('Debajo del cajón', V.manganeso, [recta([X0 + 0.4, Y.can], lado(0.92, Y.can), [X1 + 3, 7.8], [X0 + 0.8, 7.8])])
      .pinta('Portón', V.ocre, [frente(-8, 11, 0.2, 17)], campo).pinta('Portón, clavos', V.manganeso, [brocha([[-3.9, 11, 1], [-3.9, 17, 1]], 0.5, 1, 1), ...[-6.9, -5.1, -2.7, -0.9].flatMap((x) => [12.4, 14.2].map((y) => bola(x, y, 0.36, 0.36, 6))), filo(frente(-9.8, 9.6, 2, 18), 0.42), filo(frente(-8, 11, 0.2, 18), 0.42)], campo)
      .pinta('Ventanas de reja', V.cobalto, [...[-16.6, 5.6].map((x) => frente(x, 11.2, x + 5, 17))], campo).pinta('Rejas', V.blanco, [-16.6, 5.6].flatMap((x) => [...[0.85, 1.95, 3.05, 4.15].map((d) => frente(x + d - 0.17, 11.2, x + d + 0.17, 17)), frente(x, 13.2, x + 5, 13.5)]), campo).pinta('Marco de rejas', V.manganeso, [-16.6, 5.6].map((x) => filo(frente(x - 0.3, 10.9, x + 5.3, 18), 0.42)), campo)
      .pinta('Canes', V.verde, canes.map(can), { hornada: true })
      .pinta('Cajón', V.verde, [frente(X0, Y.luz, X1, Y.solera), frente(X0 - 1.6, Y.corona, X1 + 0.8, Y.luz), frente(X0 - 0.7, Y.solera, X1 + 0.35, Y.can)], { hornada: true })
      .pinta('Costado en sombra', '#1f6757', [costado(0, Y.luz, 1, Y.solera), costado(0, Y.corona + 0.5, 1.13, Y.luz), costado(0.05, Y.solera, 1.06, Y.can)])
      .pinta('Vanos', OSCURO, [...hojas.map(([a, b]) => frente(a, Y.celo, b, Y.baranda)), costado(0.14, Y.celo, 0.86, Y.baranda), ...calles.flatMap((x) => Array.from({ length: 6 }, (_, i) => arquillo(x + 1.3 + i * 1.36, Y.luz + 1.1, Y.celo - 0.9, 0.46))), ...[0.2, 0.4, 0.6, 0.8].map((u) => costado(u - 0.06, Y.luz + 1.3, u + 0.06, Y.celo - 0.9))])
      .pinta('Celosías', V.agua, [...hojas.flatMap(([a, b]) => celosia(a, Y.celo, b, Y.baranda, 1.75, 0.52)), ...celosia(0.14 * VUELO, Y.celo, 0.86 * VUELO, Y.baranda, 1.6, 0.46, (x, y) => lado(x / VUELO, y))])
      .pinta('Tableros', V.agua, hojas.map(([a, b]) => llena([[a + 0.1, -1.7], [(a + b) / 2, -1.4], [b - 0.1, -1.7], [b - 0.3, 0.8], [b - 0.1, 3.3], [(a + b) / 2, 3], [a + 0.1, 3.3], [a + 0.3, 0.8]], 3)))
      .pinta('Tableros, flor', V.verde, hojas.flatMap(([a, b]) => [0, 1, 2, 3].map((i) => bola((a + b) / 2 + [0, 0.95, 0, -0.95][i], 0.8 + [-1.1, 0, 1.1, 0][i], i % 2 ? 0.75 : 0.5, i % 2 ? 0.5 : 0.8, 7))))
      .pinta('Luz de molduras', V.agua, [frente(X0 - 1.4, Y.corona + 0.3, X1 + 0.6, Y.corona + 0.9), frente(X0 + 0.3, Y.baranda + 0.85, X1 - 0.2, Y.baranda + 1.3), ...Array.from({ length: 17 }, (_, i) => frente(X0 - 0.6 + i * 1.6, Y.luz - 0.9, X0 + 0.15 + i * 1.6, Y.luz - 0.15))])
      .pinta('Contorno', V.manganeso, [filo(frente(X0, Y.luz, X1, Y.solera), 0.5), filo(costado(0, Y.luz, 1, Y.solera), 0.5), filo(frente(X0 - 1.6, Y.corona, X1 + 0.8, Y.luz), 0.5), filo(costado(0.11, Y.corona, 1.13, Y.luz), 0.5), filo(frente(X0 - 0.7, Y.solera, X1 + 0.35, Y.can), 0.45), filo(costado(0.05, Y.solera, 1.06, Y.can), 0.45),
        ...[Y.celo - 0.55, Y.baranda + 0.55, Y.tabla + 0.1].flatMap((y) => [brocha([[X0, y], [(X0 + X1) / 2, y + 0.06], [X1, y]], 0.4, 0.8, 2), brocha([lado(0, y), lado(1, y)].map(([x, w]) => [x, w] as const), 0.36, 0.8, 1)]), ...calles.slice(1).map((x) => brocha([[x, Y.luz], [x + 0.05, -6], [x, Y.solera]], 0.42, 0.8, 2)), ...hojas.map(([a, b]) => filo(frente(a, Y.celo, b, Y.baranda), 0.3)), filo(costado(0.14, Y.celo, 0.86, Y.baranda), 0.3), ...canes.map((x) => filo(can(x), 0.32))])
      .pinta('Cintillo, hojas', V.verde, C.hojas).pinta('Cintillo, flor', V.blanco, C.flor).pinta('Cintillo, pétalos', V.cobalto, C.petalos).pinta('Cintillo, botón', V.ocre, C.boton)
      .pinta('Lima', V.cobalto, letras('LIMA', [[-10.8, 20.6], [-3.6, 20.6], [3.6, 20.6], [10.8, 20.6]], 4.7));
    return { bg: bg({ a: V.junta }), layers: [...p.capas, ...pie('Balcón de cajón', V.cobalto, { esquina: 'arriba-derecha', corre: 1, letra: { font: 'Fraunces Variable', weight: 700 } })] };
  } } satisfies Template;
