// Barcelona, flora: la rosa de Sant Jordi, la que se regala el 23 de abril, roja y a veces con una espiga de trigo que dice fertilidad
// (Ajuntament de Barcelona, Cultura Popular, «Rose of Sant Jordi»). Se dibuja de tres cuartos: dos pétalos de atrás, la copa con su
// espiral, tres pétalos de adelante y tres sépalos; el tallo con tres espinas; una hoja de cinco folíolos y otra de tres. La espiga, detrás,
// lleva siete espiguillas por lado y sus barbas. Cada pétalo es un puñado de trozos y la junta los separa, como en un banco de Jujol.
import { bg } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { E, enHoja, enPedazos, obra, orilla, redonda, reparte, siluetaHoja, suave, tira, UNION, union, ZOCALO, HALO, LECHADA } from './_trencadis';
import type { Pt } from './_dibujo';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 40, id: 'lug-barcelona-rosa', name: 'Barcelona, la rosa de Sant Jordi', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const m = obra(17);
    // pétalos
    const atrasI = suave([[-9.4, -12], [-9.6, -16.4], [-6.6, -19.2], [-2.8, -19.5], [-0.8, -17.4], [-3, -14], [-6, -11]], 5), atrasD = suave([[5.4, -12], [5.6, -16.6], [2.6, -19.5], [-1.2, -19.1], [-2.4, -16.8], [0.2, -14], [2.6, -11]], 5);
    const copa = redonda(-1.8, -15.4, 4.7, 2.5, 26), delI = suave([[-10.1, -13], [-10.3, -9.6], [-8, -6.6], [-4.2, -5.2], [-1.8, -6.6], [-2.6, -10], [-5.4, -13.4], [-8, -14.4]], 5), delD = suave([[6.1, -13.2], [6.3, -9.6], [4, -6.6], [0.4, -5.2], [-1.6, -6.6], [-1, -10], [1.8, -13.4], [4.2, -14.4]], 5);
    const frente = suave([[-6.6, -12.6], [-2, -13.9], [2.6, -12.6], [3.3, -9.6], [1.4, -6.2], [-2, -4.9], [-5.4, -6.2], [-7.3, -9.6]], 5);
    const espiral = Array.from({ length: 34 }, (_, i): Pt => { const t = 0.4 + i * 0.27, r = 0.25 + 0.36 * t; return [-1.8 + Math.cos(t) * r, -15.5 + Math.sin(t) * r * 0.5]; });
    // tallo, espinas, sépalos y hojas
    const tallo = reparte(suave([[-2, -5.6], [-1.6, 0], [-0.7, 6], [-0.2, 13]], 6), 2.1, false), espinas: Pt[][] = [[[-1.9, -1.4], [-3.3, -2.5], [-2, -0.4]], [[-0.9, 3.4], [0.6, 2.4], [-0.6, 4.6]], [[-0.8, 8.6], [-2.2, 7.7], [-0.6, 9.8]]];
    const sepalos = [[[-2.4, -5.6], [-7.6, -3.2]], [[-2, -5.2], [-2.8, -1.2]], [[-1.4, -5.6], [3.6, -3.2]]] as [Pt, Pt][];
    const hoja = (a: Pt, b: Pt, k: number, l: number, w: number) => { const pares = (k - 1) / 2, d: Pt = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...d), u: Pt = [d[0] / L, d[1] / L];
      return { eje: [a, b] as Pt[], fol: [[b, [b[0] + u[0] * l * 1.1, b[1] + u[1] * l * 1.1]] as [Pt, Pt], ...Array.from({ length: pares }, (_, i) => { const t = 0.45 + (0.5 * i) / Math.max(1, pares), p: Pt = [a[0] + d[0] * t, a[1] + d[1] * t]; return [-1, 1].map((s): [Pt, Pt] => { const g = Math.atan2(u[1], u[0]) + s * 0.95; return [p, [p[0] + Math.cos(g) * l, p[1] + Math.sin(g) * l]]; }); }).flat()].map(([p, q]) => ({ p, q, w })) }; };
    const hojas = [hoja([-1.6, -0.6], [-11, -3], 5, 4.2, 1.55), hoja([-0.6, 6.2], [-7, 8], 3, 3.8, 1.45)];
    // la espiga, detrás: tallo, siete espiguillas por lado y sus barbas
    const caña = reparte(suave([[0.6, 13], [3.4, 4], [7, -2.4], [9, -6.4]], 6), 2.4, false), raquis: [Pt, Pt] = [[9, -6.4], [12.6, -19.4]];
    const espiguillas = Array.from({ length: 14 }, (_, i) => { const s = i % 2 ? 1 : -1, t = 0.08 + Math.floor(i / 2) * 0.13 + (s > 0 ? 0.06 : 0), p: Pt = [raquis[0][0] + (raquis[1][0] - raquis[0][0]) * t, raquis[0][1] + (raquis[1][1] - raquis[0][1]) * t], g = Math.atan2(raquis[1][1] - raquis[0][1], raquis[1][0] - raquis[0][0]) + s * 0.62, k = 1 - t * 0.3, c: Pt = [p[0] + Math.cos(g) * 1.55 * k, p[1] + Math.sin(g) * 1.55 * k];
      return { f: redonda(c[0], c[1], 1.85 * k, 1.1 * k, 10, g), barba: [[c[0] + Math.cos(g) * 1.6 * k, c[1] + Math.sin(g) * 1.6 * k], [c[0] + Math.cos(g - s * 0.1) * 6 * k, c[1] + Math.sin(g - s * 0.1) * 6 * k]] as Pt[] }; });
    const flor = [atrasI, atrasD, copa, delI, delD, frente], siluetas = [...flor, ...tira(tallo, 1.3, 9, 1, 0), ...tira(caña, 0.8, 9, 1, 0), ...espiguillas.map((e) => e.f), ...hojas.flatMap((h) => h.fol.map(({ p, q, w }) => siluetaHoja(p, q, w))), ...sepalos.map(([a, b]) => siluetaHoja(a, b, 1.1))];
    m.libre().nivel('Fondo').pega(enPedazos(-27, -27, 27, 12.6, 6, 41, [...siluetas.map((s) => orilla(s, HALO)), ...UNION]), (_, z) => [z() < 0.7 ? E.turquesa[0] : E.turquesa[2]], { tapa: siluetas, rompe: 16 }).encaja().junta('Junta de las figuras', siluetas, HALO);
    // la espiga
    const barbas = espiguillas.map((e) => tira(e.barba, 0.42, 9, 1, 0)[0]), raq = tira(raquis, 0.55, 9, 1, 0)[0];
    m.junta('Junta de la espiga', [...tira(caña, 0.8, 9, 1, 0), raq, ...barbas, ...espiguillas.map((e) => e.f)], 0.3).nivel('Espiga').suelta(tira(caña, 0.8, 2.4, 3, 0.3), [E.ocre[0], E.amarillo[0]], 0).suelta([raq, ...barbas], [E.ocre[0]], 0).suelta(espiguillas.map((e) => e.f), [E.amarillo[0], E.amarillo[0], E.ocre[0]], 0.14);
    // tallo, espinas y hojas
    const fols = hojas.flatMap((h) => h.fol);
    m.junta('Junta del tallo', [...tira(tallo, 1.3, 9, 1, 0), ...espinas, ...hojas.flatMap((h) => tira(h.eje, 0.5, 9, 1, 0)), ...fols.map(({ p, q, w }) => siluetaHoja(p, q, w))], 0.38).nivel('Tallo')
      .suelta([...tira(tallo, 1.3, 2.1, 5, 0.32), ...hojas.flatMap((h, i) => tira(h.eje, 0.5, 2.4, 7 + i, 0.3))], [E.verde[2]], 0).suelta(espinas, [E.granate[0]], 0)
      .pega(fols.flatMap(({ p, q, w }) => enHoja(p, q, w, 1)), (c) => [c.u < 0 ? E.verde[0] : E.verde[1]], { junta: 0.3 });
    // sépalos y pétalos, de atrás hacia adelante
    m.junta('Junta de los sépalos', sepalos.map(([a, b]) => siluetaHoja(a, b, 1.1)), 0.3).nivel('Sépalos').pega(sepalos.flatMap(([a, b]) => enHoja(a, b, 1.1, 1)), [E.verde[2]], { junta: 0.25 });
    const petalo = (name: string, f: Pt[], t: readonly string[], s: number) => { const xs = f.map((p) => p[0]), ys = f.map((p) => p[1]); m.junta(`Junta, ${name}`, [f], 0.42).nivel(name).pega(enPedazos(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys), 2.3, s), t, { figura: f, rompe: 3.6, junta: 0.38 }); };
    petalo('Pétalos de atrás', atrasI, [E.granate[0], E.granate[1]], 51); petalo('Pétalo de atrás', atrasD, [E.granate[1], E.granate[0]], 52);
    m.junta('Junta de la copa', [copa], 0.4).nivel('Copa').suelta([copa], [E.granate[2]], 0).suelta(tira(espiral, 0.8, 1.6, 9, 0.3), [E.rojo[1]], 0);
    petalo('Pétalo izquierdo', delI, [E.rojo[0], E.rojo[2]], 53); petalo('Pétalo derecho', delD, [E.rojo[2], E.rojo[0]], 54); petalo('Pétalo del frente', frente, [E.rojo[0], E.rojo[1]], 55);
    return { bg: bg({ a: LECHADA.turquesa }), layers: [...m.capas(), ...union(), ...pie('Rosa de Sant Jordi', ZOCALO, { esquina: 'arriba-izquierda', corre: -0.6, cantonera: E.blanco[0], filo: ZOCALO })] };
  } }, { filo: E.amarillo[0] });
