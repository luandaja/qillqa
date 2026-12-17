// Barcelona, gastronomía: pa amb tomàquet. Pan de pagès tostado, frotado con tomate y con aceite de oliva y sal (Wikipedia, «Pa amb
// tomàquet»; Barcelona Turisme, «Les normes sacrées du pa amb tomàquet»). El tomate de colgar (tomàquet de penjar) es de piel gruesa y mucha
// pulpa. Aquí: la rebanada de una hogaza redonda, con su corteza en trozos de esmalte pardo y la miga tostada con el rojo frotado a manchas y
// unas gotas de aceite; medio tomate de cara, con su pared, tres celdas con semillas y el corazón; y otro entero con su cáliz de cinco
// sépalos. El fondo es un plato de loza blanca roto: algunos trozos traen el filete azul o verde del borde.
import { bg } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { corona, E, enPedazos, MORTERO, obra, orilla, redonda, reparte, suave, tira, UNION, union, ZOCALO } from './_trencadis';
import { dentro } from './_negativo';
import type { Pt } from './_dibujo';
import { enRedondo } from './_redondo';

const gira = (f: readonly Pt[], g: number, x: number, y: number, k = 1): Pt[] => { const c = Math.cos((g * Math.PI) / 180), s = Math.sin((g * Math.PI) / 180); return f.map(([u, v]): Pt => [x + (u * c - v * s) * k, y + (u * s + v * c) * k]); };

export default enRedondo({ order: 40, id: 'lug-barcelona-pa-amb-tomaquet', name: 'Barcelona, pa amb tomàquet', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const m = obra(11);
    // la rebanada: abajo casi recta, arriba en cúpula, como sale de una hogaza
    const corte = gira(suave([[-15, 5], [-15.6, 0], [-13.6, -5.4], [-8, -9.4], [0, -10.8], [8, -9.4], [13.6, -5.4], [15.6, 0], [15, 5], [8, 6.6], [0, 7.1], [-8, 6.6]], 5), -9, -3.4, 0.4, 0.88);
    const corteza = orilla(corte, -0.85), miga = orilla(corte, -1.95);
    // el tomate partido y el entero
    const T = [10.6, -12.6] as const, R = 6.3, entero = suave([[12.4, -0.6], [15, -0.4], [16.7, 1.8], [16.6, 5], [14.4, 7.4], [11.2, 7.6], [8.6, 6], [8, 2.6], [9.4, 0], [11.2, -0.8]], 6);
    const siluetas = [corte, redonda(T[0], T[1], R, R, 32), entero];
    m.libre().nivel('Plato').pega(enPedazos(-27, -27, 27, 12.6, 4.4, 31, [...siluetas.map((s) => orilla(s, 0.45)), ...UNION]), (_, z) => [z() < 0.88 ? E.blanco[0] : E.celeste[0]], { tapa: siluetas, rompe: 10, pintada: [0.13, [E.cobalto[0], E.verde[0]]] }).encaja();
    // la rebanada: corteza en tira, miga en trozos; donde se frotó el tomate, rojo; aquí y allá, aceite
    const manchas = [suave([[-15, -1], [-11, -5.6], [-6, -5], [-6.4, 0.4], [-11.4, 2.6]], 4), suave([[-3, -7], [2.6, -8], [4, -3.4], [-0.6, -1.6], [-4.2, -3.6]], 4), suave([[-4.6, 1.4], [0.6, 0.4], [3.4, 3.6], [-1, 5.4], [-5, 4.4]], 4), suave([[5.6, -2.4], [9.4, -3], [9.6, 1.6], [6, 2]], 4)];
    m.junta('Junta del pan', [corte], 0.5).nivel('Pan').suelta(tira(reparte(corteza, 2.3), 1.75, 9, 12, 0.36, true), [E.corteza[0], E.corteza[1], E.tostado[0]], 0)
      .pega(enPedazos(-19, -13, 13, 9, 2.6, 13), (c, z) => { const p: Pt = [c.u, c.v], t = z(); return [manchas.some((f) => dentro(p, f)) ? (t < 0.75 ? E.rojo[0] : E.rojo[1]) : t < 0.08 ? E.oliva[0] : t < 0.62 ? E.miga[0] : E.tostado[1]]; }, { figura: miga, rompe: 3.6 });
    // el tomate entero, un poco achatado, y arriba el cáliz de cinco sépalos y el rabito
    const C: Pt = [12.4, 3.2], caliz = Array.from({ length: 5 }, (_, i) => { const t = -Math.PI / 2 + 0.3 + (i * Math.PI * 2) / 5, l = i % 2 ? 2.4 : 2.9, b0 = (g: number): Pt => [C[0] + Math.cos(t + g) * 0.55, C[1] - 4.1 + Math.sin(t + g) * 0.4]; return [b0(0.6), [C[0] + Math.cos(t) * l, C[1] - 4.1 + Math.sin(t) * l * 0.5], b0(-0.6)] as Pt[]; });
    const rabito: Pt[] = [[C[0] - 0.35, C[1] - 4.2], [C[0] + 0.35, C[1] - 4.2], [C[0] + 0.9, C[1] - 6.3], [C[0] + 0.25, C[1] - 6.4]], ombligo = redonda(C[0], C[1] - 4.1, 0.8, 0.55, 10);
    m.junta('Junta del tomate entero', [entero], 0.5).nivel('Tomate entero').pega(enPedazos(C[0] - 5, C[1] - 5, C[0] + 5, C[1] + 5, 2.4, 23), (_, z) => [z() < 0.7 ? E.rojo[0] : E.rojo[1]], { figura: entero, rompe: 3.6 })
      .junta('Junta del cáliz', [...caliz, ombligo, rabito], 0.32).nivel('Cáliz').suelta([...caliz, ombligo, rabito], [E.verde[0], E.verde[2]], 0);
    // medio tomate: pared roja en anillo, tres tabiques, las celdas con su gelatina y semillas, y el corazón
    const pared = corona(T[0], T[1], R - 1.3, R, 9, 21, 0.4), celdas = Array.from({ length: 3 }, (_, i) => { const a = 0.4 + (i * Math.PI * 2) / 3 + 0.32, b = a + (Math.PI * 2) / 3 - 0.64; return suave([[T[0] + Math.cos(a) * 1.9, T[1] + Math.sin(a) * 1.9], ...[0.12, 0.5, 0.88].map((t): Pt => [T[0] + Math.cos(a + (b - a) * t) * (R - 1.9), T[1] + Math.sin(a + (b - a) * t) * (R - 1.9)]), [T[0] + Math.cos(b) * 1.9, T[1] + Math.sin(b) * 1.9]], 4); });
    const semillas = celdas.flatMap((f, i) => { const [cx, cy] = [f.reduce((s, p) => s + p[0], 0) / f.length, f.reduce((s, p) => s + p[1], 0) / f.length]; return [[-0.9, -0.5], [0.8, -0.7], [0, 0.6], [-1.2, 0.9], [1.3, 0.8]].map(([u, v], j) => redonda(cx + u, cy + v, 0.42, 0.28, 8, i + j)); });
    m.junta('Junta del tomate partido', [redonda(T[0], T[1], R, R, 32)], 0.5).nivel('Tomate partido').pega(enPedazos(T[0] - R, T[1] - R, T[0] + R, T[1] + R, 2.6, 22), [E.rojo[1]], { figura: redonda(T[0], T[1], R - 0.9, R - 0.9, 28), rompe: 4 }).suelta(pared, [E.rojo[0], E.rojo[2]], 0.18)
      .junta('Junta de las celdas', celdas, 0.25).nivel('Celdas').pega(celdas.map((f, i) => ({ f, u: 0, v: 0, i, j: 0 })), [E.rosa[0], E.rosa[2]], { rompe: 3.2, junta: 0.3 }).suelta(semillas, [E.amarillo[0]], 0).suelta([redonda(T[0], T[1], 1.2, 1.2, 10)], [E.rojo[2]], 0);
    return { bg: bg({ a: MORTERO }), layers: [...m.capas(), ...union(), ...pie('Pa amb tomàquet', ZOCALO, { esquina: 'arriba-izquierda', corre: -0.4, cantonera: E.blanco[0], filo: ZOCALO })] };
  } }, { filo: E.amarillo[0] });
