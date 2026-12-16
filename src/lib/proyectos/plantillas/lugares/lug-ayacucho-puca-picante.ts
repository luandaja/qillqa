// Ayacucho, gastronomía: el puca picante («puka» es rojo en quechua) visto desde arriba. El plato se pinta como la flor grande de
// una puerta de retablo, en aros de pétalos, y la comida va al centro como figura de pasta: papas en su salsa roja de betarraga y
// maní, arroz blanco y chicharrón.
import { bg, type Template } from '../../../botones/templates/kit';
import { azar, hoja, n, type Nodo } from './_dibujo';
import { acanto, ANILINA as C, curva, espejo, flor, gota, letras, lienzo, petalo, punto } from './_retablo';
import { pie } from './_pie';

const SALSA = '#b3152a', PELLEJO = '#8f3d14';
/** Bulto a mano: redondo que no llega a ser círculo. */
const bulto = (x: number, y: number, rx: number, ry: number, g: number, sem: number, k = 9, m = 0.12): Nodo[] => { const r = azar(sem), c = Math.cos(g), s = Math.sin(g); return Array.from({ length: k }, (_, i): Nodo => { const t = (i / k) * 6.283, q = 1 + r(-m, m), u = Math.cos(t) * rx * q, v = Math.sin(t) * ry * q; return [x + u * c - v * s, y + u * s + v * c]; }); };

export default { order: 14, id: 'lug-ayacucho-puca-picante', name: 'Ayacucho, puca picante', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = lienzo(), cy = -4.2;
    // mantel: ramos en las esquinas
    espejo((s) => {
      // la esquina de arriba a la izquierda queda libre para decir qué plato es
      if (s > 0) { const [o, c] = acanto([12.6 * s, -21.6], [23.2 * s, -12.4], 3, -4.6 * s, 4, 0); l.pinta('Ramos', C.marino, o); l.pinta('Ramos, luz', C.celeste, c); }
      const [p, q] = acanto([13 * s, 13.2], [24 * s, 2.6], 3, 2.6 * s, 4, 0); l.pinta('Ramos', C.marino, p); l.pinta('Ramos, luz', C.celeste, q);
      if (s > 0) flor(l, 'Botón', 20.6 * s, -20, [{ k: 5, r0: 0.3, r1: 3.2, w: 2.7, tipo: 'corazon', color: C.amarillo, pelo: C.naranja }], [[0.9, C.rojo]]);
    });
    // el plato
    l.pinta('Plato, canto', C.marino, punto(0, cy, 18.1)); l.pinta('Plato', C.blanco, punto(0, cy, 17.4));
    flor(l, 'Plato', 0, cy, [
      { k: 12, r0: 9, r1: 16.6, w: 6.2, tipo: 'corazon', color: C.azul, pelo: C.blanco },
      { k: 12, r0: 9, r1: 14.6, w: 3.4, tipo: 'punta', fase: 0.5, color: C.rojo, luz: C.rosa },
    ], [[11.3, C.blanco]], 8);
    // la salsa
    l.pinta('Salsa, filo', C.guinda, curva(bulto(-1.2, cy + 1.3, 10.4, 8.6, 0.1, 4, 13, 0.06))); l.pinta('Salsa', SALSA, curva(bulto(-1.3, cy + 1, 9.8, 8, 0.1, 4, 13, 0.06)));
    // todo lo que va servido se pinta como una flor de la puerta: color liso, pinceladas que se abren desde un borde y una fila de puntos
    const puntea = (nombre: string, color: string, x: number, y: number, rx: number, ry: number, g: number, a0: number, a1: number, k: number) => l.raya(nombre, color, 0.5, ...Array.from({ length: k }, (_, i) => { const t = a0 + ((a1 - a0) * i) / (k - 1), a = Math.cos(t) * rx, b = Math.sin(t) * ry; return `M${n(x + a * Math.cos(g) - b * Math.sin(g))} ${n(y + a * Math.sin(g) + b * Math.cos(g))}h0.01`; }));
    // arroz: blanco, con el grano en pinceladas celestes
    const arroz = bulto(4.8, cy - 4.2, 5.4, 4.6, -0.3, 5, 10, 0.04);
    l.pinta('Arroz', C.blanco, curva(arroz)); l.raya('Arroz, orilla', C.azul, 0.5, curva(arroz));
    for (let i = 1; i < 24; i++) { const a = i * 2.4, d = Math.sqrt(i / 24), x = 4.8 + Math.cos(a) * d * 4.3, y = cy - 4.2 + Math.sin(a) * d * 3.4; l.pinta('Arroz, grano', C.celeste, hoja([x - Math.cos(a) * 0.5, y - Math.sin(a) * 0.5], [x + Math.cos(a) * 0.5, y + Math.sin(a) * 0.5], 0.32)); }
    // chicharrón
    for (const [x, y, rx, ry, g, k] of [[-4.6, -6.6, 3.2, 2, -0.5, 31], [-0.9, -8.1, 2.4, 1.8, 0.5, 32], [-7.8, -3.4, 2.6, 1.9, -1.1, 33]] as const) { const q = bulto(x, cy + y, rx, ry, g, k, 8, 0.12); l.pinta('Chicharrón, orilla', PELLEJO, curva(bulto(x, cy + y, rx + 0.45, ry + 0.45, g, k, 8, 0.12))); l.pinta('Chicharrón', C.naranja, curva(q)); for (const t of [-0.55, 0, 0.55]) { const u = Math.cos(g), v = Math.sin(g), X = x + t * rx * u, Y = cy + y + t * rx * v, h = ry * (0.95 - Math.abs(t) * 0.3); l.pinta('Chicharrón, pinceladas', PELLEJO, gota([X + v * h * 0.25, Y - u * h * 0.25], [X - v * h, Y + u * h], 0.95, 0.1)); }
      puntea('Puntos amarillos', C.amarillo, x, cy + y, rx * 0.66, ry * 0.58, g, -2.6, -0.54, 4); }
    // papas
    for (const [x, y, rx, ry, g, k] of [[-6.8, 1.8, 2.7, 2.2, 0.4, 51], [-1.8, -1.2, 2.6, 2.2, -0.3, 52], [-3.2, 5.4, 2.7, 2.1, -0.2, 53], [2.5, 3, 2.6, 2.2, 0.5, 54], [7, 3.4, 1.9, 1.9, -0.6, 55], [2.6, 7.3, 2.1, 1.6, 0.1, 56]] as const) {
      const q = bulto(x, cy + y, rx, ry, g, k, 9, 0.08), d = 1.1 + (k % 3) * 0.4; l.pinta('Papas, orilla', '#6e0c22', curva(bulto(x, cy + y, rx + 0.42, ry + 0.42, g, k, 9, 0.08))); l.pinta('Papas', C.amarillo, curva(q)); for (const t of [-0.75, -0.38, 0, 0.38, 0.75]) { const a = d + t, X = x + Math.cos(a) * rx * 0.96, Y = cy + y + Math.sin(a) * ry * 0.96, largo = 0.95 - Math.abs(t) * 0.35; l.pinta('Papas, pinceladas', C.rojo, gota([X - Math.cos(d + t * 0.5) * rx * largo, Y - Math.sin(d + t * 0.5) * ry * largo], [X, Y], 0.85)); }
      puntea('Puntos blancos', C.blanco, x, cy + y, rx * 0.66, ry * 0.64, 0, d + Math.PI - 0.95, d + Math.PI + 0.95, 4); }
    // maní molido: puntos sueltos en la salsa
    for (let i = 0; i < 110; i++) { const a = i * 2.4 + 0.5, d = Math.sqrt((i + 2) / 112), x = -1.3 + Math.cos(a) * d * 8.8, y = cy + 1.3 + Math.sin(a) * d * 7; if ((x > 0 && y < cy + 1) || y < cy - 1.6 || [[-6.8, 1.8, 3.25], [-1.8, -1.2, 3.1], [-3.2, 5.4, 3.2], [2.5, 3, 3.15], [7, 3.4, 2.6], [2.6, 7.3, 2.6], [-7.8, -3.4, 3.2]].some(([u, v, r]) => Math.hypot(x - u, y - cy - v) < r)) continue; l.raya('Maní', '#f8d9a0', 0.5, `M${n(x)} ${n(y)}h0.01`); }
    for (const [x, y, g] of [[6.2, -5.8, -60], [5, -5.4, -140], [5.8, -4.6, 20]] as const) { const a = (g * Math.PI) / 180; for (const d of [-0.6, 0, 0.6]) l.pinta('Perejil', C.verde, petalo(x, cy + y, a + d, -0.1, 2.1 - Math.abs(d) * 0.5, 1, 'onda')); }
    l.pinta('Perejil, nervio', C.bosque, gota([7.2, cy - 7.4], [5.6, cy - 5.1], 0.3), gota([3.6, cy - 6.4], [5.6, cy - 5.1], 0.3), gota([7.6, cy - 4], [5.6, cy - 5.1], 0.3));
    l.pinta('AYACUCHO', C.blanco, letras('AYACUCHO', 0, 16.8, 4.4, 0.98, 4.6));
    return { bg: bg({ a: '#e2447f' }), layers: [...l.capas(), ...pie('Puca picante', C.blanco)] };
  } } satisfies Template;
