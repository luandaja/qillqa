// Tumbes, gastronomía: las conchas negras (Anadara tuberculosa), las del ceviche, que se sacan a mano del barro del manglar. Dos valvas muy
// abombadas, ovaladas y ladeadas, con costillas en abanico desde el pico; negras por fuera y gastadas a blanco junto al pico; por dentro,
// blancas hasta el filo, con las muescas de las costillas, y una charnela recta de dientecitos (contado en fotos de la especie). La carne va cruda
// en su valva: cuerpo crema, manto de borde oscuro y pie anaranjado (visto en foto de un ceviche de conchas negras). Con su limón y su ají. En los
// talleres de Tumbes también se trabajó Anadara.
import { bg } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { disco, enHileras, enPedazos, cinta, mosaico, orilla, RESINA, suave, UNION, union, VALVA as V, type Celda, type Curva } from './_mullu';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { enRedondo } from './_redondo';

const BORDE: Nodo[] = [[-5.4, -5.7], [-7.8, -2.8], [-8.1, 1], [-6.7, 4.7], [-3.4, 7.2], [1, 8], [5.4, 7], [8.4, 3.9], [9.1, 0.1], [7.9, -3.5], [5.2, -5.9]], PICO: Pt = [-1.2, -7.2];
/** Una valva: `u` recorre el borde de un lado al otro de la charnela; `v` va del pico al borde. */
const valva = (x: number, y: number, s: number, giro: number, espejo = false) => { const g = (giro * Math.PI) / 180, va = ([a, b]: Pt): Pt => { const c = (espejo ? -a : a) * s, d = b * s; return [x + c * Math.cos(g) - d * Math.sin(g), y + c * Math.sin(g) + d * Math.cos(g)]; };
  const c = contorno(BORDE, true, 10), l = [0]; c.forEach((p, i) => { if (i) l.push(l[i - 1] + Math.hypot(p[0] - c[i - 1][0], p[1] - c[i - 1][1])); });
  const en: Curva = (u, v) => { const d = ((u + 1) / 2) * l[l.length - 1]; let i = 0; while (i < c.length - 2 && l[i + 1] < d) i++; const f = (d - l[i]) / (l[i + 1] - l[i] || 1), px = c[i][0] + (c[i + 1][0] - c[i][0]) * f, py = c[i][1] + (c[i + 1][1] - c[i][1]) * f, k = v - 0.06 * Math.sin(v * Math.PI); return va([PICO[0] + (px - PICO[0]) * k, PICO[1] + (py - PICO[1]) * v]); };
  return { en, va, silueta: [...c.map(va), ...contorno([[5.2, -5.9], [2.6, -6.9], [-1.2, -7.9], [-4, -6.9], [-5.4, -5.7]], true, 4).map(va)] }; };
/** Celdas en abanico: una columna por costilla. */
const abanico = (en: Curva, costillas: number, vs: readonly number[]): Celda[] => Array.from({ length: costillas }, (_, i) => vs.slice(1).map((b, j): Celda => { const a = vs[j], u0 = -1 + (2 * i) / costillas, u1 = u0 + 2 / costillas, k = (i % 2 ? 0.025 : -0.025) * (j && j < vs.length - 2 ? 1 : 0), q = (i % 2 ? 0.025 : -0.025) * (j > 1 ? 1 : 0); return { f: [en(u0, a + q), en(u1, a + q), en(u1, b + k), en((u0 + u1) / 2, b + k + (j === vs.length - 2 ? 0.025 : 0)), en(u0, b + k)], u: (u0 + u1) / 2, v: (a + b) / 2, i, j }; })).flat();

export default enRedondo({ order: 22, id: 'lug-tumbes-conchas', name: 'Tumbes, las conchas negras', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const m = mosaico(23, 0.84, 14.6, 11.1), A = valva(-8.2, -8.6, 1.36, -14), B = valva(9.2, 3.2, 1.2, 12, true), C = valva(-12.6, 8.4, 0.72, 10), lima: Pt = [12.3, -12.6], R = 4.6;
    const fig = [A.silueta, B.silueta, C.silueta, disco(...lima, R, R, 26)];
    const reales = [...fig.map(m.mide), ...UNION];
    m.libre().nivel('Fondo').pega(enPedazos(-26, -26, 26, 12.6, 2.7, 5, reales.map((s) => orilla(s, 0.4))), (_, z) => z() < 0.04 ? V.coral : z() < 0.72 ? V.rojo : V.naranja, { tapa: reales }).encaja();
    // limón: cáscara, hollejo y nueve gajos
    m.cama('Cama del limón', [fig[3]], 0.42);
    const anillo = (r0: number, r1: number, k: number, o = 0): Celda[] => Array.from({ length: k }, (_, i) => { const t = (j: number) => ((i + j) / k) * Math.PI * 2 + o, p = (r: number, j: number): Pt => [lima[0] + Math.cos(t(j)) * r, lima[1] + Math.sin(t(j)) * r]; return { f: r0 < 1 ? [p(r0, 0.5), p(r1 * 0.92, 0), p(r1, 0.28), p(r1, 0.72), p(r1 * 0.92, 1)] : [p(r0, 0), p(r1, 0), p(r1, 0.5), p(r1, 1), p(r0, 1), p(r0, 0.5)], u: 0, v: 0, i, j: 0 }; });
    m.nivel('Limón').pega(anillo(3.92, R, 18), V.verde).pega(anillo(3.38, 3.92, 14, 0.1), V.nacar, { junta: 0.14 }).pega(anillo(0.3, 3.33, 9, 0.2), V.agua, { junta: 0.26 });
    // valva cerrada: costillas negras, gastadas a blanco en el pico
    const cerrada = (v: typeof A, name: string, costillas: number, vs: readonly number[]) => { m.cama(`Cama, ${name}`, [v.silueta], 0.5); m.nivel(name).pega(abanico(v.en, costillas, vs), (c, z) => c.v < 0.3 ? V.nacar : c.v < 0.46 ? (z() < 0.55 ? V.hueso : V.coral) : c.v < 0.58 ? V.parda : c.j === vs.length - 2 ? V.parda : V.concha, { junta: 0.17 }); };
    cerrada(A, 'Concha grande', 22, [0.13, 0.36, 0.5, 0.63, 0.76, 0.9, 1]);
    cerrada(C, 'Concha chica', 14, [0.14, 0.4, 0.62, 0.84, 1]);
    // valva abierta: blanca hasta el filo, con las muescas de las costillas
    m.cama('Cama, valva abierta', [B.silueta], 0.5);
    m.nivel('Valva abierta').pega(abanico(B.en, 24, [0.92, 1]), V.concha, { junta: 0.17 }).pega(abanico(B.en, 24, [0.76, 0.92]), V.nacar.slice(0, 1), { junta: 0.3 }).pega(abanico(B.en, 11, [0.13, 0.76]), V.nacar.slice(0, 2), { junta: 0.14 });
    const ch = cinta([[-4.9, -5.9, 0.62], [0, -6.3, 0.72], [4.9, -6.05, 0.62]].map(([x, y, w]) => { const [a, b] = B.va([x, y]); return [a, b, w * 1.1] as const; }), 4);
    m.cama('Charnela, cama', [ch.silueta], 0.25).nivel('Charnela').pega(enHileras(ch.en, ch.largo, 1, 0.82, 9, { traba: false }), V.hueso, { junta: 0.24 });
    // la carne, como queda al abrirla: cuerpo crema, borde oscuro del manto y el pie anaranjado
    const enB = ([x, y, w]: readonly [number, number, number]) => { const [a, b] = B.va([x, y]); return [a, b, w] as const; };
    const cuerpo = suave(([[-4.9, -2.4], [-1.6, -4], [2.4, -3.9], [5, -1.8], [5, 1.2], [2.4, 3.2], [-1.8, 3.3], [-4.6, 1.2]] as const).map(([x, y]): Nodo => B.va([x, y])), 5);
    const manto = cinta(([[-5.6, -2.6, 0.1], [-5.6, 1.4, 1.1], [-2, 4.2, 1.35], [2.4, 4.2, 1.35], [5.7, 1.5, 1.1], [5.7, -2.4, 0.1]] as const).map(enB), 6), eje = cinta(([[4.6, -2, 2.4], [0.8, -0.8, 2.8], [-4.6, 3, 2.4]] as const).map(enB), 4), pie1 = suave(([[-3.9, 2.9], [-4, 1.5], [-2.6, -0.6], [0, -2.3], [2.4, -2.7], [3.8, -1.6], [3.4, 0.2], [1.4, 1.5], [-1, 1.8], [-2.8, 2.9]] as const).map(([x, y]): Nodo => B.va([x, y])), 5);
    m.cama('Manto, cama', [manto.silueta, cuerpo], 0.3).nivel('Manto').pega(enHileras(manto.en, manto.largo, 1, 2.2, 50, { traba: false }), V.negra.slice(0, 2));
    m.cama('Cuerpo, cama', [cuerpo], 0.1).nivel('Cuerpo de la concha').pega(enPedazos(0, -6, 19, 13, 3.4, 61), V.hueso.slice(0, 2), { figura: cuerpo });
    m.cama('Pie, cama', [pie1], 0.35).nivel('Pie de la concha').pega(enHileras(eje.en, eje.largo, 2, 3.4, 52), V.naranja.slice(0, 2), { figura: pie1 });
    // un ají entero
    const entero = cinta([[-5.4, 10.9, 0.5], [-3.8, 12.5, 1.05], [-0.6, 13.5, 1], [2.8, 13.6, 0.55], [5, 12.9, 0.12]], 6), rabo = cinta([[-5.2, 11.2, 0.5], [-5.9, 9.8, 0.3], [-5.4, 8.5, 0.36]], 4);
    m.cama('Ají, cama', [entero.silueta, rabo.silueta], 0.36).nivel('Ají').pega(enHileras(entero.en, entero.largo, 2, 1.7, 70), (c) => c.i ? V.naranja.slice(0, 1) : V.naranja.slice(1, 2)).pega(enHileras(rabo.en, rabo.largo, 1, 1.4, 71), V.verde);
    return { bg: bg({ a: RESINA }), layers: [...m.capas(), ...union(), ...pie('Conchas negras', RESINA, { esquina: 'arriba-derecha', cantonera: V.nacar[0], filo: RESINA })] };
  } });
