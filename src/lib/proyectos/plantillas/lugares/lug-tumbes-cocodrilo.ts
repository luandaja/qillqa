// Tumbes, fauna: el cocodrilo de Tumbes (Crocodylus acutus), visto desde arriba, como se lo ve en el barro del estero. Hocico largo y angosto
// en V, dientes que asoman con la boca cerrada, cinco dedos adelante y cuatro atrás, cola de casi la mitad del largo, color pardo claro con
// escudos oscuros sueltos, nunca verde. Los escudos del lomo ya son un mosaico: cada uno, una plaquita.
import { bg } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { cinta, disco, enHileras, enPedazos, mosaico, orilla, RESINA, suave, UNION, union, VALVA as V, type Celda } from './_mullu';
import type { Pt } from './_dibujo';
import { enRedondo } from './_redondo';

export default enRedondo({ order: 22, id: 'lug-tumbes-cocodrilo', name: 'Tumbes, el cocodrilo', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const m = mosaico(7, 0.86, 13.4, 11.2, 1.3);
    const cuerpo = cinta([[-8.4, -9.9, 2.7], [-4.6, -8.8, 3.3], [1.2, -7, 4.7], [7.6, -4, 4.8], [13, 0.8, 3.7], [14.8, 6, 2.7], [11.4, 10.4, 2.1], [4.8, 11.6, 1.75], [-2, 9.4, 1.4], [-8, 7, 1.1], [-13.6, 7, 0.8], [-18, 9.4, 0.4]], 8);
    const cabeza = suave([[-21.9, -17.3], [-21.2, -18.4], [-19.6, -18.3], [-17.6, -16.9], [-14.6, -15.9], [-12.2, -15.6], [-9.8, -13.9], [-6.8, -12.4], [-6.6, -8], [-9.4, -7.7], [-12, -8.6], [-13.6, -10.6], [-15.6, -12.8], [-18.4, -15], [-21, -15.9]], 6);
    // patas: muslo, canilla y dedos; cinco adelante, cuatro atrás
    const pata = (a: Pt, b: Pt, c: Pt, dedos: number, gira: number, w: number) => { const g = Math.atan2(c[1] - b[1], c[0] - b[0]) + gira; return { tira: cinta([[a[0], a[1], w], [b[0], b[1], w * 0.86], [c[0], c[1], w * 0.72]], 6), dedos: Array.from({ length: dedos }, (_, i): Pt[] => { const t = g + (i - (dedos - 1) / 2) * 0.42, l = 2.9 - Math.abs(i - (dedos - 1) / 2) * 0.28, d: Pt = [Math.cos(t), Math.sin(t)], o: Pt = [c[0] + d[0] * 0.75, c[1] + d[1] * 0.75]; return [[o[0] - d[1] * 0.4, o[1] + d[0] * 0.4], [o[0] + d[0] * l - d[1] * 0.2, o[1] + d[1] * l + d[0] * 0.2], [o[0] + d[0] * (l + 0.5), o[1] + d[1] * (l + 0.5)], [o[0] + d[0] * l + d[1] * 0.2, o[1] + d[1] * l - d[0] * 0.2], [o[0] + d[1] * 0.4, o[1] - d[0] * 0.4]]; }) }; };
    const patas = [pata([-0.6, -10.6], [1, -15], [-2.6, -17.4], 5, 0.1, 1.5), pata([-3, -5], [-6.6, -1.6], [-10.6, -1.6], 5, -0.1, 1.5), pata([11.2, -4.6], [16, -5.6], [16.6, -10.2], 4, -0.35, 1.75), pata([8, 1], [5, 4.4], [0.8, 4.4], 4, -0.25, 1.7)];
    const siluetas = [cuerpo.silueta, cabeza, ...patas.map((p) => p.tira.silueta)];
    const reales = [...siluetas.map(m.mide), ...UNION];
    m.libre().nivel('Fondo').pega(enPedazos(-26, -26, 26, 12.6, 2.7, 11, reales.map((s) => orilla(s, 0.4))), (_, z) => z() < 0.04 ? V.coral : z() < 0.72 ? V.rojo : V.naranja, { tapa: reales }).encaja();
    const dientes: Pt[][] = [[-20.2, -18.2, -62], [-18.2, -17.1, -60], [-16.2, -16.3, -70], [-14.2, -15.8, -80], [-20.4, -15.7, 118], [-18.6, -15, 125], [-16.9, -13.8, 135], [-15.3, -12.3, 138]].map(([x, y, g]) => { const t = (g * Math.PI) / 180, d: Pt = [Math.cos(t), Math.sin(t)]; return [[x - d[1] * 0.42, y + d[0] * 0.42], [x + d[0] * 1.15, y + d[1] * 1.15], [x + d[1] * 0.42, y - d[0] * 0.42]]; });
    m.cama('Cama de resina', [...siluetas, ...patas.flatMap((p) => p.dedos), ...dientes], 0.42);
    m.nivel('Patas'); patas.forEach((p, i) => { m.pega(enHileras(p.tira.en, p.tira.largo, 2, 1.7, 21 + i), V.parda); m.suelta(p.dedos, [V.hueso[0]]); }); m.suelta(dientes, [V.nacar[0]]);
    m.cama('Cama del cuerpo', [cuerpo.silueta], 0.3);
    // el lomo: seis hileras de escudos, que bajan a dos en la cola
    const tono = (c: Celda, z: () => number) => { const barra = c.v > 0.46 && Math.floor(c.v * 27) % 3 === 0; return barra ? V.negra : Math.abs(c.u) > 0.6 ? V.parda : z() < 0.13 ? V.negra : V.hueso; };
    m.nivel('Cuerpo'); ([[0, 0.47, 6, 1.75], [0.47, 0.64, 4, 1.6], [0.64, 0.84, 3, 1.5], [0.84, 1, 2, 1.5]] as const).forEach(([v0, v1, k, l], i) => m.pega(enHileras(cuerpo.en, cuerpo.largo, k, l, 31 + i, { v0, v1 }), tono));
    // quillas de los escudos grandes
    m.nivel('Quillas').suelta(enHileras(cuerpo.en, cuerpo.largo, 6, 1.75, 31, { v0: 0, v1: 0.47 }).filter((c) => c.i > 0 && c.i < 5 && c.j % 2 === 0).map((c) => { const a = cuerpo.en(c.u, c.v - 0.009), b = cuerpo.en(c.u, c.v + 0.009), p = cuerpo.en(c.u - 0.07, c.v), q = cuerpo.en(c.u + 0.07, c.v); return [a, p, b, q]; }), [RESINA]);
    const eje = cinta([[-22.6, -18, 2.4], [-18.4, -15.8, 2.4], [-14, -13.2, 4], [-9, -10.6, 4.6], [-6, -9.4, 4.8]], 8);
    m.cama('Cama de la cabeza', [cabeza], 0.3).nivel('Cabeza').pega(enHileras(eje.en, eje.largo, 6, 1.75, 44), (c, z) => Math.abs(c.u) < 0.34 && c.v < 0.5 ? V.nacar : z() < 0.5 ? V.hueso : V.parda, { figura: cabeza });
    // ojos y narinas, arriba de la cabeza
    const ojos: Pt[] = [[-10.9, -13.8], [-12.5, -10.6]];
    m.cama('Ojos, resina', ojos.map(([x, y]) => disco(x, y, 1.35, 1.05, 14, 0.55)), 0); m.nivel('Ojos').suelta(ojos.map(([x, y]) => disco(x, y, 1.04, 0.76, 12, 0.55)), [V.naranja[1]]); m.cama('Pupilas y narinas', [...ojos.map(([x, y]) => disco(x, y, 0.8, 0.22, 8, 0.55)), disco(-20.9, -17.5, 0.34, 0.24, 7, 0.5), disco(-20.4, -16.6, 0.34, 0.24, 7, 0.5)], 0);
    return { bg: bg({ a: RESINA }), layers: [...m.capas(), ...union(), ...pie('Cocodrilo de Tumbes', RESINA, { esquina: 'arriba-derecha', corre: 1.6, cantonera: V.nacar[0], filo: RESINA })] };
  } });
