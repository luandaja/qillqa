// Piura, turismo: la catedral de la plaza de Armas. Contada en foto (frente, desde la esquina izquierda): dos torres de ocho lados y tres
// cuerpos que se achican, con cornisas que sobresalen como aleros; reloj solo en el cuerpo alto de la izquierda; cúpulas color ladrillo.
// Fachada de dos pisos: cuatro columnas blancas en cada uno, tímpano de medio punto sobre la puerta, frontón partido, ventana de cuatro
// lóbulos, cuatro pináculos y cruz. El claro es lo reservado; puertas, vanos y cielo los hizo el humo.
import { bg, type Template } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { BARRO as B, bola, florPuntos, llena, nombre, pieza, raya, recta, trazo, type Masa } from './_negativo';
import type { Pt } from './_dibujo';

const caja = (a: number, b: number, c: number, d: number): Masa => recta([a, b], [c, b], [c, d], [a, d]);
/** Alero de una torre de ocho lados vista desde abajo: el frente arriba, los costados caen. */
const alero = (x: number, y: number, w: number, h: number, cae = 0.24): Masa => recta([x - w, y + w * cae], [x - w * 0.42, y], [x + w * 0.42, y], [x + w, y + w * cae], [x + w, y + w * cae + h], [x + w * 0.42, y + h], [x - w * 0.42, y + h], [x - w, y + w * cae + h]);
const arco = (x: number, y0: number, y1: number, w: number): Masa => [[[x - w, y1], [x - w, y0 + w], [x - w * 0.8, y0 + w * 0.4], [x - w * 0.4, y0 + w * 0.08], [x, y0], [x + w * 0.4, y0 + w * 0.08], [x + w * 0.8, y0 + w * 0.4], [x + w, y0 + w], [x + w, y1]]];
const cruz = (x: number, y: number, h: number, w: number): Masa[] => [caja(x - w / 2, y - h, x + w / 2, y), caja(x - h * 0.3, y - h * 0.74, x + h * 0.3, y - h * 0.74 + w)];

/** La iglesia está pintada en la panza de un cántaro: el piso se comba y las torres se inclinan apenas hacia la boca. */
const E = 0.94, curva = ([x, y]: Pt): Pt => [x * E * (1 + (y + 4) * 0.0028), y * E + 0.3 + 1.7 * (1 - (x / 21) ** 2)];
const parte = (f: readonly Pt[]): Pt[] => f.flatMap((a, i) => { const b = f[(i + 1) % f.length], k = Math.max(1, Math.round(Math.abs(b[0] - a[0]) / 3)); return Array.from({ length: k }, (_, j): Pt => [a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k]); });
const enPanza = (ms: readonly Masa[]): Masa[] => ms.map((m) => m.map((f) => parte(f).map(curva)));

type Torre = { x: number; s: number; pie: number; reloj?: boolean };
const torre = ({ x, s, pie, reloj }: Torre) => {
  // [alto, medio ancho] de cada cuerpo, de abajo a arriba
  const cuerpos = [[7.4, 4.1], [6, 3.6], [5, 3.15]] as const, muro: Masa[] = [], sombra: Masa[] = [], luz: Masa[] = [], cornisa: Masa[] = [], vano: Masa[] = [], pilastra: Masa[] = []; let y = pie;
  cuerpos.forEach(([h0, w0], i) => { const h = h0 * s, w = w0 * s, a = y - h, k = 0.42;
    muro.push(caja(x - w * k, a, x + w * k, y + 0.6 * s)); luz.push(recta([x - w, a + w * 0.2], [x - w * k, a], [x - w * k, y + 0.5], [x - w, y + w * 0.2 + 0.5])); sombra.push(recta([x + w * k, a], [x + w, a + w * 0.2], [x + w, y + w * 0.2 + 0.5], [x + w * k, y + 0.5]));
    pilastra.push(caja(x - w * k - 0.28 * s, a, x - w * k + 0.28 * s, y + 0.4), caja(x + w * k - 0.28 * s, a, x + w * k + 0.28 * s, y + 0.4));
    if (!(reloj && i === 2)) vano.push(arco(x, a + 1.5 * s, y - 0.9 * s, 0.72 * s)); vano.push(arco(x - w * 0.71, a + 1.9 * s, y - 0.5 * s, 0.42 * s), arco(x + w * 0.71, a + 1.9 * s, y - 0.5 * s, 0.42 * s));
    cornisa.push(alero(x, a - 0.75 * s, w + 1 * s, 1.1 * s)); y = a - 0.75 * s; });
  const w = 2.75 * s, cy = y, cupula = llena([[x - w, cy + 0.5 * s, 1], [x - w * 0.96, cy - 1.4 * s], [x - w * 0.6, cy - 3.1 * s], [x, cy - 4 * s], [x + w * 0.6, cy - 3.1 * s], [x + w * 0.96, cy - 1.4 * s], [x + w, cy + 0.5 * s, 1]], 5);
  const gajos = [trazo([[x, cy - 3.8 * s], [x - w * 0.38, cy - 2.6 * s], [x - w * 0.5, cy + 0.2]], 0.36 * s), trazo([[x, cy - 3.8 * s], [x + w * 0.38, cy - 2.6 * s], [x + w * 0.5, cy + 0.2]], 0.36 * s)];
  return { muro, sombra, luz, cornisa, vano, pilastra, cupula, gajos, remate: [bola(x, cy - 4.3 * s, 0.75 * s, 0.6 * s, 12), bola(x, cy - 5.2 * s, 0.42 * s, 0.5 * s, 10), ...cruz(x, cy - 5.4 * s, 2.5 * s, 0.4 * s)], reloj: reloj ? [x, pie - (7.4 + 6 + 5 * 0.5 + 1.5) * s] as Pt : null };
};

export default { order: 11, id: 'lug-piura-catedral', name: 'Piura, la catedral', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const q = pieza(), I = torre({ x: -13.4, s: 1, pie: 3.4, reloj: true }), D = torre({ x: 15.2, s: 0.84, pie: 4 }), T = [I, D], X = 1.6;
    const p = { echa: (n: string, c: string, ms: readonly Masa[]) => { q.echa(n, c, enPanza(ms)); return p; }, reserva: (n: string, c: string, ms: readonly Masa[], f: number, h: string) => { q.reserva(n, c, enPanza(ms), f, h); return p; } };
    const juntas = T.flatMap((t) => [...t.muro, ...t.luz, ...t.sombra, ...t.cornisa, t.cupula, ...t.remate]);
    const bajos: Masa[] = [recta([-19.4, 4.6], [-17, 3.6], [-10, 3.6], [-8, 4.6], [10.6, 4.6], [12.2, 3.9], [18, 3.9], [20, 4.8], [20, 15], [-19.4, 15])];
    const alto = llena([[X - 9.6, 4.2, 1], [X - 9.2, 1.6], [X - 7.4, 0.2, 1], [X - 7.4, -5.4, 1], [X - 3.6, -5.4, 1], [X, -7.8, 1], [X + 3.6, -5.4, 1], [X + 7.4, -5.4, 1], [X + 7.4, 0.2, 1], [X + 9.2, 1.6], [X + 9.6, 4.2, 1]], 4);
    p.reserva('Cuerpo de la iglesia', B.ocre, [...juntas, ...bajos, alto], 0.34, B.siena);
    p.echa('Caras de luz', B.arena, [...T.flatMap((t) => t.luz), recta([-19.4, 4.6], [-17, 3.6], [-17, 15], [-19.4, 15]), recta([12.2, 3.9], [18, 3.9], [18, 15], [12.2, 15]), recta([-17, 3.6], [-10, 3.6], [-10, 15], [-17, 15])]);
    p.echa('Caras en sombra', B.terracota, [...T.flatMap((t) => t.sombra), recta([-10, 3.6], [-8, 4.6], [-8, 15], [-10, 15]), recta([18, 3.9], [20, 4.8], [20, 15], [18, 15])]);
    p.echa('Cúpulas', B.terracota, T.map((t) => t.cupula));
    // columnas, tímpano, frontón y ventana
    const cols = [-6.5, -4.4, 4.4, 6.5];
    p.echa('Claros', B.crema, [...T.flatMap((t) => [...t.pilastra, ...t.gajos, ...t.remate]), ...cols.flatMap((d) => [caja(X + d - 0.48, 5.6, X + d + 0.48, 14), caja(X + d - 0.8, 5, X + d + 0.8, 5.7), caja(X + d - 0.42, -4.4, X + d + 0.42, 2), caja(X + d - 0.72, -4.9, X + d + 0.72, -4.3), recta([X + d - 0.6, -6], [X + d + 0.6, -6], [X + d + 0.12, -8.2], [X + d - 0.12, -8.2])]), ...cruz(X, -8.4, 3.2, 0.5), arco(X, 6, 9.6, 3.3)]);
    // cornisas: negro de humo, con dentículos
    const cor: Masa[] = [...T.flatMap((t) => t.cornisa), alero(-13.5, 2.5, 6.5, 1.3, 0.16), recta([X - 8.6, 3.7], [X - 8.6, 2.9], [X - 1.6, 2.9], [X - 1.6, 3.7]), recta([X + 1.6, 3.7], [X + 1.6, 2.9], [X + 9, 2.9], [X + 9, 3.7]), caja(X - 9.5, 3.4, X + 9.6, 4.6), recta([X - 8, -5.1], [X - 8, -6], [X - 3.9, -6], [X, -8.7], [X + 3.9, -6], [X + 8, -6], [X + 8, -5.1], [X + 3.5, -5.1], [X, -7.5], [X - 3.5, -5.1]), alero(15.2, 3, 5.4, 1.5, 0.16)];
    p.echa('Cornisas', B.humo, cor);
    p.echa('Dentículos', B.arena, [...Array.from({ length: 12 }, (_, i) => caja(X - 8.6 + i * 1.56, 3.75, X - 7.9 + i * 1.56, 4.2)), ...[-16, -14.6, -13.2, -11.8].map((x) => caja(x + 0.2, 2.95, x + 0.85, 3.4)), ...[13.4, 14.8, 16.2].map((x) => caja(x - 0.1, 3.35, x + 0.5, 3.8))]);
    // frontón partido: dos alas que terminan en voluta
    p.echa('Frontón', B.humo, [trazo([[X - 8, 3, 1], [X - 3.2, 0.7, 1]], 1), trazo([[X + 8, 3, 1], [X + 3.2, 0.7, 1]], 1)]);
    p.echa('Volutas y rosca', B.crema, [bola(X - 3, 0.7, 1.05, 1.05, 14), bola(X + 3, 0.7, 1.05, 1.05, 14), trazo([[X - 7.4, 2.2, 1], [X - 4.2, 0.6, 1]], 0.34), trazo([[X + 7.4, 2.2, 1], [X + 4.2, 0.6, 1]], 0.34), bola(X, -1.9, 2.5, 2.5, 22)]).echa('Volutas, ojo', B.siena, [bola(X - 3, 0.7, 0.45), bola(X + 3, 0.7, 0.45)]);
    const lob = (r: number, d: number): Masa[] => [[0, -d], [d, 0], [0, d], [-d, 0]].map(([a, b]) => bola(X + a, -1.9 + b, r, r, 14)).concat([bola(X, -1.9, 0.6)]);
    p.echa('Vanos, humo', B.humo, [...T.flatMap((t) => t.vano), ...lob(0.95, 1.05), caja(X - 2.5, 9.7, X + 2.5, 15), arco(-13.5, 7, 10, 0.75), arco(15.1, 7.2, 10, 0.65)]);
    p.echa('Tímpano', B.siena, [arco(X, 6.8, 9.2, 2.6)]).echa('Escudo', B.crema, [bola(X, 8, 0.95, 0.85, 14), bola(X - 1.6, 8.45, 0.45, 0.55, 9), bola(X + 1.6, 8.45, 0.45, 0.55, 9)]);
    const r = I.reloj!; p.echa('Reloj', B.crema, [bola(r[0], r[1], 1.5, 1.5, 22)]).echa('Agujas', B.humo, [bola(r[0], r[1], 0.25), trazo([[r[0], r[1]], [r[0], r[1] - 1]], 0.26), trazo([[r[0], r[1]], [r[0] + 0.75, r[1] + 0.25]], 0.26)]);
    p.echa('Zócalo', B.terracota, [caja(-19.6, 13.6, X - 2.5, 15), caja(X + 2.5, 13.6, 20.2, 15)]);
    // la panza del cántaro: gradas y franjas que se comban, y arriba la red de lunares
    const comba = (y: number): Pt[] => Array.from({ length: 31 }, (_, i) => curva([-36 + i * 2.4, y]));
    q.echa('Gradas', B.ocre, [raya(comba(16), 0.42)]);
    q.reserva('Flores del cielo', B.arena, [...florPuntos(-2.6, -15.2, 2.2), ...florPuntos(6, -18.6, 1.7), ...florPuntos(4.6, -11.8, 1.25), ...florPuntos(-21.3, -7, 1.3)], 0.16);
    nombre(q, 21.2, { r: 2.9, paso: 6.7, alto: 3.9, arco: -0.22 });
    return { bg: bg({ a: B.humo }), layers: [...q.capas(), ...pie('Catedral de Piura', B.crema, { esquina: 'arriba-derecha' })] };
  } } satisfies Template;
