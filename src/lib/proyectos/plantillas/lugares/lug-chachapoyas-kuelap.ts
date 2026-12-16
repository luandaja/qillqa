// Chachapoyas, turismo: Kuélap, en Luya. Muralla de caliza de 10 a 20 m; la entrada es una ranura altísima que se angosta
// hasta dejar pasar a una persona. Arriba hubo más de cuatrocientas casas, casi todas redondas; algunos muros llevan friso de rombos o zigzag bajo
// una cornisa que los cuida de la lluvia. En el sitio se ve una casa rehecha con su techo cónico de paja; de las demás queda la base, como la de al lado.
import { bg, type Template } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { caja, cantera, curva, P } from './_lajas';
import type { Nodo, Pt } from './_dibujo';

export default { order: 26, id: 'lug-chachapoyas-kuelap', name: 'Chachapoyas, Kuélap', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = cantera(91).gasta('#e8d7b4', 14, -27, -26, 27, -6);
    // cerros de bosque, también en hiladas
    l.arma('Cerros', [curva([[-30, -3, 1], [-24, -6.4], [-17, -10.6], [-11, -8.6], [-5, -12.4], [1, -9], [5, -6], [5, 4, 1], [-30, 4, 1]], 5)], { tonos: P.musgo, alto: [1.2, 1.8], largo: [4, 8], giro: -6 });
    // la casa redonda: muro, friso entre cornisas y techo
    const CX = 12.6, R = 7.8, M = (x: number, y: number): Pt => [CX + R * Math.sin(x), y + 0.9 * Math.cos(x)], A = 1.5;
    const banda = (y0: number, y1: number): Pt[] => [...Array.from({ length: 17 }, (_, i) => M(-A + (i * A) / 8, y0)), ...Array.from({ length: 17 }, (_, i) => M(A - (i * A) / 8, y1))];
    l.arma('Casa', [banda(-13, -2)], { tonos: P.ocre, mapa: (u, v) => M(u, v), u: [-A, A], v: [-13, -2], alto: [1.1, 1.5], largo: [0.3, 0.5], junta: 0.03, tiembla: 0.008 });
    l.rombos('Rombos', -A, A, -11.4, -6.6, 6, { brazo: P.crema.slice(0, 2), ojo: P.rojo, M, grueso: 0.36, relleno: P.ocre.slice(0, 2) });
    const corn = (y: number) => ({ eje: Array.from({ length: 9 }, (_, i): Nodo => { const [x, v] = M(-1.57 + i * 0.3925, y); return [CX + (x - CX) * 1.05, v]; }), ancho: () => 0.42, paso: 2 });
    l.hilera('Cornisas', [corn(-12), corn(-6)], P.gris.slice(0, 2), 0.16, 0.4);
    // techo: capas de paja que caen desde la punta
    const capa = (t0: number, t1: number): Pt[] => { const w = (t: number) => 0.5 + 10.4 * Math.pow(t, 0.92), y = (t: number) => -21.8 + 10.4 * t, c = (t: number, s: number): Pt => [CX + s * w(t), y(t) + 1.3 * t * Math.sqrt(Math.max(0, 1 - s * s))]; return [...Array.from({ length: 9 }, (_, i) => c(t0, -1 + i / 4)), ...Array.from({ length: 9 }, (_, i) => c(t1, 1 - i / 4))]; };
    const techo = (t: number, s: number): Pt => [CX + s * (0.5 + 10.4 * Math.pow(t, 0.92)), -21.8 + 10.4 * t + 1.3 * t * Math.sqrt(Math.max(0, 1 - Math.min(1, s * s)))];
    l.arma('Techo de paja', [capa(0, 1)], { tonos: P.paja, mapa: (u, v) => techo(Math.max(0, v), u), u: [-1, 1], v: [0, 1], alto: [0.15, 0.19], largo: [0.07, 0.13], junta: 0.014, tiembla: 0.008 });
    // base de otra casa, en ruina
    l.arma('Base de casa', [curva([[-12.6, -6.4, 1], [-10, -7.2, 1], [-8.4, -6.2, 1], [-5.6, -6.8, 1], [-3.4, -5.8, 1], [-3.2, 0, 1], [-12.8, 0, 1]], 1)], { tonos: P.gris.slice(0, 2), alto: [1.1, 1.5], largo: [1.8, 3] });
    // la ranura: oscura, se angosta hacia adentro
    l.echa('Entrada', P.barro, [caja(-4, -4, 4, 18)]); l.arma('Pasadizo', [[[-2.2, 1], [1.5, 0.6], [0.8, 16.5], [-1.2, 16.5]]], { tonos: ['#5c4632', '#4b3828'], alto: [1.3, 1.8], largo: [1.2, 2.2], filo: 0 }); l.echa('Fondo de la ranura', P.barro, [[[-0.9, -2], [0.5, -2], [0.2, 17], [-0.5, 17]]]);
    // los dos lienzos de muralla, con las hiladas que se comban
    const izq = curva([[-30, -1.4, 1], [-25, -2.2, 1], [-21, -1.4, 1], [-15, -3.2, 1], [-9, -3.4, 1], [-5, -5, 1], [-2.6, -4.4, 1], [-2.1, 4], [-1.5, 17, 1], [-30, 17, 1]], 4), der = curva([[30, -1.8, 1], [24, -2.8, 1], [18, -2.6, 1], [10, -3.4, 1], [5.6, -4.4, 1], [2.4, -5.6, 1], [1.9, 4], [1.2, 17, 1], [30, 17, 1]], 4);
    l.arma('Muralla', [izq, der], (i) => ({ tonos: P.ocre, mapa: (u, v) => [u, v + (i ? 1 : 1) * 0.0042 * (u - (i ? 30 : -30)) ** 2 - 1.6], u: i ? [0, 30] : [-30, 0], v: [-8, 19], alto: [1.75, 2.5], largo: [3, 5.6], junta: 0.3 }));
    // matas sobre el muro
    const mata = (x: number, y: number, s: number): Pt[][] => [-64, -34, -8, 20, 48, 74].map((g) => { const a = ((g - 90) * Math.PI) / 180, w = 0.42 * s, L = s * (3 - Math.abs(g) / 60); return [[x - Math.sin(a) * w, y + Math.cos(a) * w], [x + Math.cos(a) * L, y + Math.sin(a) * L], [x + Math.sin(a) * w, y - Math.cos(a) * w]]; });
    const mm = [...mata(-24.4, -1.8, 1.1), ...mata(-16.4, -2.6, 0.9), ...mata(22.6, -2.4, 1.2), ...mata(5.2, -4, 0.8), ...mata(-5.4, -4.4, 0.8)]; l.echa('Achupallas, barro', P.barro, mm, 0.5); l.reparte('Achupallas', P.musgo.slice(2), mm);
    l.echa('Faja del nombre', P.rojo, [caja(-30, 16, 30, 30)]); l.hilera('Cornisa de la faja', [{ eje: [[-29, 16.2], [0, 16.2], [29, 16.2]], ancho: () => 0.5, paso: 4.6 }], P.crema, 0.22, 0.5);
    l.nombre(20.6, 4, P.enlucido, P.ocre[2]);
    return { bg: bg({ a: P.enlucido }), layers: [...l.capas, ...pie('Fortaleza de Kuélap', P.hondo, { corre: 2 })] };
  } } satisfies Template;
