// Tumbes, turismo: el paseo en bote por el estero de Puerto Pizarro, entre dos paredes de mangle, hasta la Isla de los Pájaros, donde anida la
// fragata (Fregata magnificens; El Peruano, suplemento Lo Nuestro 251). Contado en fotos: bote de proa celeste y casco claro con rayas oscuras,
// paseantes con chaleco naranja; la fragata, negra, de alas largas en ángulo, cola en horquilla, pico largo y ganchudo y buche rojo en el macho.
import { bg } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { cinta, disco, enCampo, enHileras, enPedazos, juntoAUnion, mosaico, RESINA, suave, UNION, union, VALVA as V } from './_mullu';
import type { Nodo, Pt } from './_dibujo';
import { enRedondo } from './_redondo';

const AGUA = 4.4;
export default enRedondo({ order: 22, id: 'lug-tumbes-manglares', name: 'Tumbes, los manglares', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const m = mosaico(43, 0.86, 12.4, 10.8);
    // fragata, desde abajo
    const G = -0.14, vuela = (x: number, y: number): Pt => [1.6 + x * Math.cos(G) - y * Math.sin(G), -13.5 + x * Math.sin(G) + y * Math.cos(G)], tira = (e: readonly (readonly [number, number, number])[]) => cinta(e.map(([x, y, w]) => [...vuela(x, y), w] as const), 7);
    const alas = [-1, 1].map((s) => tira([[s * 0.6, 0.2, 2], [s * 4.6, -1.7, 1.9], [s * 8.6, -3, 1.7], [s * 13, -2, 1.35], [s * 17.6, 0.8, 0.85], [s * 21.4, 5, 0.22]])), cuerpo = tira([[0, -4, 0.8], [0, -2, 1.5], [0, 1.4, 1.7], [0, 4.4, 1]]), cola = [-1, 1].map((s) => tira([[s * 0.4, 3.6, 0.8], [s * 1.2, 6.6, 0.75], [s * 2.5, 10, 0.2]])), cuello = tira([[0, -2.6, 1.3], [0, -4.6, 1.1], [0.3, -6, 1.2]]), cabeza = suave(([[-0.9, -5.6], [-0.8, -7], [0.3, -7.9], [1.5, -7.7], [2.2, -6.9], [1.9, -5.9], [0.6, -5.2]] as const).map(([x, y]) => vuela(x, y)), 4);
    // la cabeza, de perfil: pico largo y gris con su gancho, y el buche rojo que cuelga debajo
    const pico = ([[1.9, -7.4], [4.6, -7.7], [6.6, -7.9], [7.3, -7.3], [7.2, -6.2], [6.6, -6.9], [4.6, -6.7], [1.9, -6.3]] as const).map(([x, y]) => vuela(x, y)), buche = suave(([[1.1, -6.2, 1], [2.7, -6, 1], [3.5, -4.8], [3.2, -3.2], [1.9, -2.2], [0.5, -2.5], [0, -4], [0.3, -5.4]] as const).map((p): Nodo => { const [a, b] = vuela(p[0], p[1]); return p.length > 2 ? [a, b, 1] : [a, b]; }), 4), ave = [...alas.map((a) => a.silueta), cuerpo.silueta, ...cola.map((c) => c.silueta), cuello.silueta, cabeza];
    // cielo, agua y las dos paredes de mangle
    const reales = [...ave.map(m.mide), ...UNION];
    m.libre().nivel('Cielo').pega(enPedazos(-26, -26, 26, 4, 3.4, 19, reales), (c, z) => c.v > -3 ? (z() < 0.6 ? V.naranja.slice(0, 1) : V.coral.slice(0, 2)) : z() < 0.8 || juntoAUnion(c) ? V.coral.slice(0, 2) : V.nacar.slice(0, 1), { tapa: reales }).encaja();
    const iz = suave([[-32, -8, 1], [-24, -9], [-20.4, -6.6], [-17, -6.4], [-14, -3.6], [-10.6, -3], [-8, -0.4], [-5.4, 0.6], [-4.4, 2.6], [-5, 5.2, 1], [-32, 5.6, 1]], 5), de = suave([[32, -8.6, 1], [25, -9.4], [21.6, -7], [18.4, -6.8], [15.4, -4], [12, -3.2], [9.6, -0.6], [7, 0.4], [5.6, 2.6], [6.2, 5.2, 1], [32, 5.6, 1]], 5);
    m.cama('Agua, resina', [[[-31, AGUA], [31, AGUA], [31, 30], [-30, 30]]], 0);
    m.nivel('Agua').pega(enCampo(-32, AGUA, 32, 15.2, 1.4, 4, 14, (x) => 0.25 * Math.sin(x * 0.6)), (c, z) => Math.abs(c.u - 0.6) < 2.4 + (c.v - AGUA) * 0.42 && z() < 0.8 ? V.coral.slice(0, 1) : c.v < 7.6 && Math.abs(c.u) > 7 ? V.verde.slice(0, 2) : z() < 0.72 ? V.agua.slice(0, 2) : V.verde.slice(0, 2));
    m.cama('Mangle, cama', [iz, de], 0.35).nivel('Mangle'); const hojas = enPedazos(-32, -11, 32, 6, 2.5, 77); for (const p of [iz, de]) m.pega(hojas, (c, z) => c.v > 3.4 ? V.parda.slice(0, 1) : z() < 0.74 ? V.verde : V.agua.slice(0, 1), { figura: p });
    const pies = [-23, -19.4, -15.8, -12.2, -8.8, 9.8, 13.2, 16.8, 20.4, 23.6].map((x, i) => cinta([[x - 1.9, 5.6, 0.36], [x - 1.2, 3, 0.4], [x, 1.8 + (i % 2) * 0.5, 0.44], [x + 1.2, 3, 0.4], [x + 1.9, 5.6, 0.36]], 5));
    m.cama('Raíces, cama', pies.map((p) => p.silueta), 0.3).nivel('Raíces'); pies.forEach((p, i) => m.pega(enHileras(p.en, p.largo, 1, 2, 100 + i, { traba: false }), V.rojo.slice(0, 1)));
    // ave
    m.cama('Fragata, cama', [...ave, pico], 0.5).nivel('Fragata'); [...alas].forEach((a, i) => m.pega(enHileras(a.en, a.largo, 3, 2.3, 120 + i), (c) => c.i === (i ? 2 : 0) && c.v > 0.1 ? V.concha : c.i === 1 ? V.concha : V.negra)); cola.forEach((c, i) => m.pega(enHileras(c.en, c.largo, 1, 1.7, 130 + i, { traba: false }), V.concha)); m.pega(enHileras(cuerpo.en, cuerpo.largo, 2, 1.8, 140), V.concha);
    m.nivel('Cabeza').pega(enHileras(cuello.en, cuello.largo, 1, 1.8, 141, { traba: false }), V.concha.slice(0, 1)).cama('Buche, cama', [buche, cabeza], 0.25).nivel('Buche y cabeza').suelta([cabeza], [V.concha[0]]).suelta([pico], [V.parda[1]]).suelta([buche], [V.rojo[0]]);
    // bote
    const casco: Pt[] = suave([[-11.6, 7.2, 1], [0, 8.4], [9, 7.6], [15.8, 4.6, 1], [13, 10.4], [10.4, 12.4, 1], [-9.8, 12.4, 1]], 5), eje = cinta([[-12.4, 9.8, 2.9], [0, 10.6, 2.6], [9, 9.9, 2.9], [16, 7.2, 3.2]], 6);
    const gente = [-7.4, -2.2, 3, 8].map((x, i) => ({ x, y: 7.7 + [-0.5, 0.2, -0.2, 0.3][i], i }));
    const torso = (x: number, y: number): Pt[] => suave([[x - 1.75, y + 1.6, 1], [x - 2, y - 0.9], [x - 1.1, y - 2.3], [x - 0.5, y - 2.5, 1], [x + 0.5, y - 2.5, 1], [x + 1.1, y - 2.3], [x + 2, y - 0.9], [x + 1.75, y + 1.6, 1]], 3);
    // de atrás a adelante: sombrero, pelo largo, gorra y pelo corto; todos miran a proa
    const pelo = ({ x, y, i }: { x: number; y: number; i: number }): Pt[] => ([
      [[x - 2.3, y - 4.5], [x - 1.2, y - 4.9], [x - 0.9, y - 6], [x + 0.9, y - 6], [x + 1.2, y - 4.9], [x + 2.3, y - 4.5], [x, y - 4.2]],
      suave([[x - 1.5, y - 1.9], [x - 1.7, y - 4.2], [x - 0.6, y - 5.4], [x + 0.9, y - 5.1], [x + 1.2, y - 4.2, 1], [x - 0.1, y - 4.1], [x - 0.5, y - 2]], 4),
      [[x - 1.3, y - 4.2], [x - 1.2, y - 5], [x - 0.3, y - 5.6], [x + 0.8, y - 5.2], [x + 1.1, y - 4.6], [x + 2.2, y - 4.3], [x + 2.1, y - 4]],
      suave([[x - 1.2, y - 3], [x - 1.5, y - 4.4], [x - 0.5, y - 5.4], [x + 0.9, y - 5.1], [x + 1.1, y - 4.3, 1], [x - 0.4, y - 4.1]], 4)] as Pt[][])[i];
    m.cama('Gente, cama', gente.flatMap((g) => [torso(g.x, g.y), disco(g.x, g.y - 3.7, 1.2, 1.4, 12), pelo(g)]), 0.32).nivel('Gente');
    gente.forEach(({ x, y }, i) => { const c = cinta([[x - 2.2, y - 0.4, 2.6], [x + 2.2, y - 0.4, 2.6]], 2); m.pega(enHileras(c.en, 4.4, 3, 2.2, 150 + i, { traba: false }), (q) => (q.i === 1 ? V.nacar : V.naranja).slice(0, 1), { figura: torso(x, y) }); m.suelta([disco(x, y - 3.7, 1.2, 1.4, 11)], [V.canela[i % 2]]); });
    m.cama('Pelo, junta', gente.map(pelo), 0.14).nivel('Pelo y sombrero'); gente.forEach((g, i) => m.suelta([pelo(g)], [[V.nacar[0], V.concha[0], V.rojo[0], V.concha[0]][i]]));
    m.cama('Bote, cama', [casco], 0.45).nivel('Bote').pega(enHileras(eje.en, eje.largo, 4, 2.4, 160), (c) => (c.i === 0 ? V.agua : c.i === 2 ? V.verde : V.nacar).slice(0, 2), { figura: casco });
    return { bg: bg({ a: RESINA }), layers: [...m.capas(), ...union(), ...pie('Manglares de Tumbes', RESINA, { corre: -1.8, cantonera: V.nacar[0], filo: RESINA })] };
  } });
