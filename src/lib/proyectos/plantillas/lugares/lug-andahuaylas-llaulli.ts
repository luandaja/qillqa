// Andahuaylas, flora: el llaulli (Barnadesia sp.), arbusto espinoso de flor rosada que una tesis registra en los cerros de
// Sóndor y Curamba. En las fotos de B. horrida se cuentan unas once lígulas rosadas con la punta deshilachada en flecos blancos, un
// cáliz largo de brácteas pardas montadas como trenza, hojas angostas y espinas largas. Las lígulas son trenzas que acaban en fleco.
import { bg, type Template } from '../../../botones/templates/kit';
import { LANA, telar, type Trenza } from './_waraka';
import type { Nodo, Pt } from './_dibujo';
import { pie } from './_pie';

const { rojo, guinda, fucsia, rosa, palo, cruda, amarillo, verde, castana, musgo, tierno, tostada, tierra } = LANA;

export default { order: 4, id: 'lug-andahuaylas-llaulli', name: 'Andahuaylas, la flor de llaulli', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const t = telar(), X = 4, Y = -5.6;
    // once lígulas, más juntas abajo, como cuelga la flor
    const G = [-100, -66, -30, 4, 34, 60, 86, 112, 140, 172, 218].map((g) => (g * Math.PI) / 180), L = [10.4, 10.6, 11, 11, 10.6, 10.6, 11, 10.6, 10.8, 11.4, 10.6];
    const punta = (i: number, l = L[i]): Pt => [X + Math.cos(G[i]) * l, Y + Math.sin(G[i]) * l];
    t.trenzas('Rama', [{ e: [[-13, 15], [-12, 9], [-8.6, 3], [-3, -2], [2, -5]], w: 2, c: [tierra, tostada, castana] }, { e: [[-12.6, 11], [-16, 5], [-17.4, 0]], w: 1.7, c: [tierra, castana] }], '#3b2018');
    t.masa('Espinas', guinda, ([[[-11.6, 8.4], [-5, 9.4]], [[-11.8, 8.6], [-18.6, 11.2]], [[-8.6, 2.2], [-13.6, -2.4]], [[-15.8, 5.6], [-21.4, 6.2]], [[-12.4, 11.6], [-5.6, 12.6]]] as Pt[][]).map(([[a, b], [u, v]]): Pt[] => { const l = Math.hypot(u - a, v - b), x = (-(v - b) / l) * 0.42, y = ((u - a) / l) * 0.42; return [[a + x, b + y], [u, v], [a - x, b - y]]; }));
    const hoja = (x: number, y: number, u: number, v: number, w = 2.6): Trenza => ({ e: [[x, y], [(x + u) / 2 + (v - y) * 0.1, (y + v) / 2 - (u - x) * 0.1], [u, v]] as Nodo[], w: (s) => 0.7 + (w - 0.4) * Math.sin(Math.pow(1 - s, 0.8) * 2.7), c: [verde, tierno] });
    t.trenzas('Hojas', [hoja(-11.4, 8, -5.4, 4.4, 2.4), hoja(-15.6, 6, -11.4, 1.4, 2.4), hoja(-16.4, 4.6, -21.6, 1.4, 2.4), hoja(-12.4, 11.4, -20, 13, 2.4), hoja(3, -4, -2.6, 12, 3), hoja(8, -2, 17.6, 10.6, 3), hoja(8, -8, 19.4, -14.6, 3)], musgo);
    // botón de perfil: brácteas y un mechón rosado
    t.trenzas('Cáliz del botón', [{ e: [[-17.2, 1], [-17.4, -3], [-16.6, -6.6]], w: (s) => 2.2 + 1.2 * Math.sin(s * 2.6), c: [castana, tierra, tostada] }], '#3b2018');
    t.flecos('Mechón del botón', fucsia, [[-16.6, -6.4, -1.5, 4, 0.55]], 8, 0.6);
    t.flecos('Puntas deshilachadas', rosa, G.map((g, i) => [...punta(i, L[i] - 0.5), g, 2.5, 0.62] as const), 7, 0.3);
    const lig = (is: number[]): Trenza[] => is.map((i) => ({ e: [[X + Math.cos(G[i]) * 1.4, Y + Math.sin(G[i]) * 1.4], [X + Math.cos(G[i] + 0.1) * L[i] * 0.55, Y + Math.sin(G[i] + 0.1) * L[i] * 0.55], punta(i)], w: (s) => 1.1 + 1.75 * Math.sin(Math.min(1, s * 1.2) * 1.8), c: i % 2 ? [fucsia, rosa, fucsia] : [fucsia, '#f0609a', fucsia] }));
    t.trenzas('Lígulas de atrás', lig([1, 3, 5, 7, 9]), guinda); t.trenzas('Lígulas de adelante', lig([0, 2, 4, 6, 8, 10]), guinda);
    t.flecos('Estambres', palo, [[X, Y, 1.2, 3.6, 1.1]], 9, 0.4);
    t.paychas('Corazón de la flor', [[X, Y, 1.9]], guinda, cruda);
    t.ruedo(13.6, rojo, [[fucsia, 0.55], [amarillo, 0.55], [verde, 0.55]]).nombre(16.7, cruda, guinda, false);
    return { bg: bg({ a: '#f6ead0' }), layers: [...t.capas(), ...pie('Flor de llaulli', guinda)] };
  } } satisfies Template;
