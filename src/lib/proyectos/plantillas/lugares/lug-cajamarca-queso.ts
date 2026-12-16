// Cajamarca, gastronomía: el queso. En las ferias de la región los más pedidos son el tipo suizo, el mantecoso y el andino (Andina, Salón del
// Queso 2023). Acá, un molde tipo suizo con sus ojos, abierto, y la cuña que le sacaron. La tapa se raya con el «motivo de radio» de los
// cuencos cajamarca, trazos que salen de un centro, y el plato lleva las rayitas del borde. Va sobre el engobe naranja de esa loza.
import { bg, type Template } from '../../../botones/templates/kit';
import { alfar, coma, espiral, LOZA, pincel, punto } from './_cursivo';
import type { Pt } from './_dibujo';
import { pie } from './_pie';

export default { order: 19, id: 'lug-cajamarca-queso', name: 'Cajamarca, el queso', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const c = alfar(), CX = 2.6, CY = -3.4, RX = 16.4, RY = 8, A = 7.6, R = Math.PI / 180;
    const e = (g: number, k = 1, dy = 0): Pt => [CX + Math.cos(g * R) * RX * k, CY + Math.sin(g * R) * RY * k + dy];
    const arco = (a: number, b: number, n: number, dy = 0): Pt[] => Array.from({ length: n + 1 }, (_, i) => e(a + ((b - a) * i) / n, 1, dy));
    const oval = (x: number, y: number, rx: number, ry: number, k = 44): Pt[] => Array.from({ length: k }, (_, i): Pt => { const t = (i / k) * 2 * Math.PI, m = 1 + 0.008 * Math.sin(t * 5); return [x + Math.cos(t) * rx * m, y + Math.sin(t) * ry * m]; });
    // plato: filo negro, borde claro con rayitas, fondo rojo
    const PY = 3.4, PX = 23, PH = 14.6;
    c.pinta('Plato, filo', 'negro', [oval(0.2, PY + 0.7, PX + 0.6, PH + 0.5)]); c.pinta('Plato, borde', 'caolin', [oval(0, PY, PX, PH)]);
    c.pinta('Plato, rayitas', 'rojo', Array.from({ length: 46 }, (_, i) => { const t = (i / 46) * 2 * Math.PI, u = Math.cos(t), v = Math.sin(t); return pincel([[u * (PX - 0.3), PY + v * (PH - 0.2)], [u * (PX - 2), PY + v * (PH - 1.4)]], 1.15, { entra: 0.9, sale: 0.35 }); }));
    c.pinta('Plato, fondo', 'rojo', [oval(0, PY, PX - 2.7, PH - 1.9)]);
    // molde: cortes, corteza y tapa
    const a0 = 40, a1 = 122, fondo: Pt = [CX, CY + A];
    c.pinta('Molde, sombra', 'negro', [[...arco(a1, 180, 8, A + 0.9), ...arco(180, a1, 8)], [...arco(0, a0, 6, A + 0.9), ...arco(a0, 0, 6)], [[CX, CY], e(a1), e(a1, 1, A + 0.9), [CX, CY + A + 0.9], e(a0, 1, A + 0.9), e(a0)]]);
    c.pinta('Molde, cortes', 'caolin', [[[CX, CY], e(a1), e(a1, 1, A), fondo], [[CX, CY], fondo, e(a0, 1, A), e(a0)]]);
    c.pinta('Molde, corteza', 'marron', [[...arco(a1, 180, 8, A), ...arco(180, a1, 8)], [...arco(0, a0, 6, A), ...arco(a0, 0, 6)]]);
    c.pinta('Molde, tapa', 'crudo', [[[CX, CY], ...arco(a1, 360 + a0, 34)]]);
    // motivo de radio en la tapa
    const rayos = [148, 180, 212, 244, 276, 308, 340, 372];
    c.pinta('Tapa, radio', 'rojo', rayos.map((g) => pincel([e(g, 0.16), e(g + 1.5, 0.55), e(g, 0.93)], 1.15, { entra: 0.6, sale: 0.6 })));
    c.pinta('Tapa, puntos', 'negro', rayos.slice(0, -1).flatMap((g, i) => [0.48, 0.66, 0.83].map((k, j) => { const [x, y] = e(g + 16, k); return i % 2 ? punto(x, y, 0.34 + j * 0.12) : coma(x - 0.8, y, 10, 1.3 + j * 0.3, 0.65); })));
    c.pinta('Corteza, comas', 'negro', [132, 143, 154, 165].flatMap((g) => [2.2, 4.6].map((d) => { const [x, y] = e(g, 1, d); return coma(x, y, 95, 1.5, 0.6); })).concat([10, 24].map((g) => { const [x, y] = e(g, 1, 3); return coma(x, y, 95, 1.6, 0.6); })));
    // filos del molde, trazo abierto
    c.pinta('Molde, filos', 'negro', [pincel(arco(a1, 360 + a0, 26), 0.75, { sale: 0.6 }), pincel([[CX, CY], e(a1, 0.5), e(a1)], 0.7, { sale: 0.6 }), pincel([[CX, CY], e(a0, 0.5), e(a0)], 0.7, { sale: 0.6 }), pincel([[CX, CY], fondo], 0.7), pincel([e(a1), e(a1, 1, A)], 0.65), pincel([e(a0), e(a0, 1, A)], 0.65)]);
    // ojos: en perspectiva de cada corte, con su sombra dentro
    const cara = (g: number, u: number, v: number, r: number): Pt[] => { const [x, y] = e(g); return Array.from({ length: 16 }, (_, i): Pt => { const t = (i / 16) * 2 * Math.PI, p = u + (Math.cos(t) * r) / Math.hypot(x - CX, y - CY), q = v + Math.sin(t) * r; return [CX + (x - CX) * p, CY + (y - CY) * p + q]; }); };
    const ojos: [number, number, number, number][] = [[a1, 0.28, 2.6, 0.95], [a1, 0.66, 2, 0.7], [a1, 0.6, 5.2, 1.15], [a0, 0.24, 4.8, 1.2], [a0, 0.46, 2, 0.85], [a0, 0.66, 4.9, 1.3], [a0, 0.86, 2.2, 0.8]];
    c.pinta('Ojos', 'marron', ojos.map((o) => cara(...o))); c.pinta('Ojos, hondo', 'negro', ojos.map(([g, u, v, r]) => cara(g, u - 0.02, v - r * 0.2, r * 0.62)));
    // la cuña, adelante
    const P: Pt = [-17.6, 6.4], Q: Pt = [-1.6, 10], S: Pt = [1.8, 5.6], h = 5.4, b = ([x, y]: Pt, d = h): Pt => [x, y + d];
    c.pinta('Cuña, filo', 'negro', [[[P[0] - 0.8, P[1] - 0.2], [-8, 5.1], [S[0] + 0.5, S[1] - 0.8], [S[0] + 0.6, S[1] + h + 0.2], [1.4, 8.4 + h], [Q[0] + 0.1, Q[1] + h + 0.8], [P[0] - 0.7, P[1] + h + 0.6]]]);
    c.pinta('Cuña, tapa', 'crudo', [[P, S, [0.9, 8.2], Q]]); c.pinta('Cuña, corteza', 'marron', [[Q, [0.9, 8.2], S, b(S), b([0.9, 8.2]), b(Q)]]); c.pinta('Cuña, corte', 'caolin', [[P, Q, b(Q), b(P)]]);
    c.pinta('Cuña, trazos', 'negro', [pincel([P, [-9.6, 8.1], Q], 0.6, { sale: 0.6 }), pincel([Q, b(Q)], 0.6)]); c.pinta('Cuña, radio', 'rojo', [pincel([[-13.4, 6.8], [-7, 7.1], [-0.6, 7.6]], 0.8)]);
    const ojo = (x: number, y: number, r: number): Pt[] => punto(x, y, r, 16);
    const W: [number, number, number][] = [[-14.2, 9.6, 0.95], [-10.8, 11.2, 1.35], [-8, 9.9, 0.75], [-5.2, 12.2, 1.3], [-3.4, 10.9, 0.6], [-13.6, 11.4, 0.5]];
    c.pinta('Cuña, ojos', 'marron', W.map((w) => ojo(...w))); c.pinta('Cuña, ojos hondos', 'negro', W.map(([x, y, r]) => ojo(x - r * 0.15, y - r * 0.18, r * 0.6)));
    // alrededor, el vocabulario del cuenco
    c.pinta('Espirales', 'negro', ([[-20.6, -11, 2.2, 1], [20.8, -11, 2.2, -1], [-19.4, 19.4, 2.1, -1]] as const).map(([x, y, s, m]) => pincel(espiral(x, y, s, 2, 60, m), 0.62)));
    c.nombre('CAJAMARCA', 0, -18.4, 4, 0.85, 'negro');
    return { bg: bg({ a: LOZA.naranja }), layers: [...c.capas(), ...pie('Queso tipo suizo', LOZA.negro, { esquina: 'abajo-derecha', corre: -2, entra: 2.7 })] };
  } } satisfies Template;
