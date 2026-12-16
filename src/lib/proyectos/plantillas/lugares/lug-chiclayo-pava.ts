// Chiclayo, fauna: la pava aliblanca (Penelope albipennis), del bosque seco; volvió a aparecer en Olmos en 1977, cuando se la daba por extinta
// (Wikipedia es). Visto en foto de campo con el ala abierta (Commons, White-winged Guan P1012481): plumaje negro, nueve plumas de vuelo
// blancas, cola larga en abanico, papada roja bajo el pico, pico gris azulado de punta negra, patas rosadas. Acá el ave entera es una
// lámina: ala y cola se abren en plumas como las de oro sicán, las nueve blancas son de concha y lo negro es lapislázuli.
import { bg, type Template } from '../../../botones/templates/kit';
import type { Nodo, Pt } from './_dibujo';
import { cinta, COBRE, CONCHA, hilera, LAPIS, mete, NOCHE, ORO, pluma, RESINA, rueda, SPONDYLUS, taller, TURQUESA } from './_orfebre';
import { pie } from './_pie';
import { disco, figura, lleva } from './_sillar';

const CUERPO: Nodo[] = [[-7.4, 3], [-3.4, -1.2], [2, -4], [6.8, -6.8], [9.4, -10.4], [10.2, -14], [11.4, -17], [13.8, -18.6], [16.4, -17.8], [17.4, -15.6], [16.6, -13.2], [15, -10.8], [14.8, -7], [13.8, -2], [10.8, 3], [6, 6], [0, 7.2], [-5, 6.4]];

export default { order: 10, id: 'lug-chiclayo-pava', name: 'Chiclayo, la pava aliblanca', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const t = taller(29), FONDO = '#1c6f70';
    // rama de cobre, derecha, con discos que penden
    t.penden([-3.4, 0.6, 11.8, 15.8, 19.8].map((x): Pt => [x, 12.4]), 0.95, 0.5);
    t.lamina([figura([[-7.4, 10.5, 1], [30, 10.1, 1], [30, 12.9, 1], [-7.4, 12.7, 1], [-8.4, 11.6]], 2)], 0.6, COBRE);
    // cola: siete plumas de lámina con lapislázuli
    const CX = -3.6, CY = 4.6, cola = Array.from({ length: 7 }, (_, i) => [184 - i * 7.6, 17.6 - Math.abs(i - 2.6) * 0.5] as const);
    const plumas = cola.map(([g, l]) => pluma(CX, CY, g, l, 2.5, { w0: 1 }));
    t.repuja('Plumas', plumas, { w: 0.36 }); t.echa('Cola, junta', RESINA, cola.map(([g, l]) => mete(pluma(CX, CY, g, l, 2.5, { w0: 1, a: 0.3 }), 0.42))); t.echa('Cola, lapislázuli', NOCHE[0], cola.map(([g, l]) => mete(pluma(CX, CY, g, l, 2.5, { w0: 1, a: 0.3 }), 0.54)));
    // ala abierta: nueve plumas de concha y tres oscuras, del mismo hombro
    const AX = 3.4, AY = -3.2, vuelo = Array.from({ length: 9 }, (_, i) => [279 - i * 8.7, 18.4 - Math.abs(i - 3.4) * 0.28] as const), oscuras = [200, 191.4, 183].map((g, i) => [g, 16 - i * 1.1] as const);
    t.repuja('Plumas', [...vuelo, ...oscuras].map(([g, l]) => pluma(AX, AY, g, l, 2.85, { w0: 0.8 })), { w: 0.36 });
    const dentro = (q: readonly (readonly [number, number])[], a: number, w: number) => q.map(([g, l]) => mete(pluma(AX, AY, g, l, 2.85, { w0: 0.8, a }), w));
    t.echa('Ala, junta', RESINA, [...dentro(vuelo, 0.52, 0.42), ...dentro(oscuras, 0.52, 0.42)]); t.echa('Nueve plumas blancas', CONCHA[2], dentro(vuelo, 0.52, 0.54)); t.echa('Plumas oscuras', NOCHE[0], dentro(oscuras, 0.52, 0.54));
    t.echa('Cañones', ORO[3], [...vuelo, ...oscuras].map(([g, l]) => { const c = Math.cos(g * 0.017453), s = Math.sin(g * 0.017453); return cinta([[AX + c * l * 0.58, AY + s * l * 0.58], [AX + c * l * 0.9, AY + s * l * 0.9]], 0.2, 0.12); }));
    // cobijas: dos hiladas de placas de lapislázuli sobre el arranque de las plumas
    const todas = [...vuelo, ...oscuras];
    t.engasta('Cobijas', todas.map(([g]) => pluma(AX, AY, g, 9, 1.16, { w0: 0.4, a: 0.66 })), LAPIS[0], { aro: 0.24 });
    t.engasta('Cobijas, turquesa', [276, 263, 250, 237, 224, 211, 198, 186].map((g) => pluma(AX, AY, g, 5.6, 0.95, { w0: 0.3, a: 0.5 })), TURQUESA[0], { aro: 0.22 });
    // patas: caña, tres dedos adelante que abrazan la rama y uno atrás
    const P: Pt[] = [[2.6, 9.9], [8.6, 9.9]], dedo = (e: number) => P.flatMap(([x, y]) => [cinta([[x + 0.2, y], [x + 2.2, y + 0.3], [x + 3.2, y + 1.3]], 0.85 + e, 0.5 + e), cinta([[x, y], [x + 1.1, y + 1.1], [x + 1.3, y + 2.5]], 0.85 + e, 0.5 + e), cinta([[x - 0.1, y], [x - 0.5, y + 1.2], [x - 0.5, y + 2.6]], 0.85 + e, 0.5 + e), cinta([[x, y], [x - 1.5, y + 0.1], [x - 2.3, y + 0.9]], 0.8 + e, 0.45 + e), cinta([[x + 0.5, y - 5.4], [x, y + 0.3]], 1.05 + e)]);
    t.echa('Patas, canto', RESINA, dedo(0.42)); t.echa('Patas', '#e58d78', dedo(0));
    // cuerpo, cuello y cabeza: una lámina; adentro, escamas de piedra
    const c = figura(CUERPO, 5), campo = figura([[-5.2, 3.2], [-2, 0], [3.4, -2.6], [8, -5.2], [10.8, -9], [11.6, -11.6, 1], [14, -11, 1], [13.2, -6.6], [12.2, -2], [9.6, 2.2], [5.6, 4.6], [0, 5.6], [-4, 5]], 4);
    t.lamina([c], 0.95); t.echa('Cuerpo, junta', RESINA, [campo]); t.echa('Cuerpo, lapislázuli', NOCHE[0], [mete(campo, 0.16)]);
    const ESCAMA: Nodo[] = [[-0.95, -0.7, 1], [0.95, -0.7, 1], [0.85, 0.3], [0, 1.05], [-0.85, 0.3]], S: [number, number, number][] = [[12.4, -9.8, 10], [11.4, -7.4, 24], [13, -7, 14], [9.8, -5, 40], [11.6, -4.6, 24], [7.4, -3.2, 52], [9.3, -2.5, 40], [11, -2, 26], [4.6, -1.5, 60], [6.6, -0.6, 52], [8.6, 0.1, 40], [1.6, -0.1, 64], [3.6, 0.9, 62], [5.8, 1.7, 52], [-1.2, 1.7, 68], [1, 2.5, 66], [3.4, 3.3, 62], [-3, 3.4, 70], [-0.8, 4.1, 70]];
    const esc = S.map(([x, y, g]) => figura(lleva(ESCAMA, x, y, g, 0.92), 2)); t.echa('Escamas, filo', CONCHA[0], esc); t.echa('Escamas', LAPIS[0], S.map(([x, y, g]) => figura(lleva(ESCAMA, x + Math.sin(g * 0.01745) * 0.3, y - Math.cos(g * 0.01745) * 0.3, g, 0.86), 2)));
    // hombro: de ahí salen todas las plumas
    t.lamina([disco(AX, AY, 2.5, 22)], 0.6); t.puntos(rueda(AX, AY, 1.5, 11), 0.2); t.engasta('Hombro', [disco(AX, AY, 0.75, 12)], SPONDYLUS[0], { aro: 0.22 });
    // cabeza: papada, pico y ojo
    t.engasta('Papada', [figura([[15.1, -13.1, 1], [16.9, -13.6], [17.7, -12.2], [17.5, -9.8], [16.4, -8.4], [15.3, -9.6], [14.9, -11.4]], 4)], SPONDYLUS[0], { aro: 0.26 });
    t.engasta('Pico', [figura([[16.8, -16.5, 1], [18.2, -16.4], [19.6, -15.8], [20.4, -14.9, 1], [18.9, -14.8], [16.9, -14.4, 1]], 3)], '#9db4c2', { aro: 0.22 }); t.echa('Punta del pico', RESINA, [figura([[19, -16.1, 1], [19.6, -15.8], [20.4, -14.9, 1], [18.9, -14.8, 1]], 3)]);
    t.ojo(14, -15.6, 0.95); t.puntos(hilera([[11.6, -13.2], [12.6, -12.7], [13.8, -12.6], [14.6, -12.9]], 0.95, true), 0.22);
    t.letrero('CHICLAYO', 0, 19.6, 3.9, 1, '#0a2c2d');
    return { bg: bg({ a: FONDO }), layers: [...t.capas(), ...pie('Pava aliblanca', ORO[0])] };
  } } satisfies Template;
