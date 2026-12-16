// Ayacucho, flora: la tuna, pintada como hoja de puerta de un cajón de San Marcos: fondo blanco, filo rojo y todo abierto a los dos
// lados de un eje. Las pencas son pinceladas de verde que se abren en pelos; encima, la flor amarilla y los frutos; en las pencas,
// los copos blancos de la cochinilla, que se cría sobre la tuna y tiñe de rojo.
import { bg, type Template } from '../../../botones/templates/kit';
import { azar, type Nodo } from './_dibujo';
import { acanto, ANILINA as C, curva, espejo, filo, flor, gota, letras, lienzo, pelos, petalo, punto, zarcillo, type Lienzo } from './_retablo';
import { pie } from './_pie';

/** Una penca: `x`,`y` es el pie; crece en el ángulo `g`. */
const penca = (l: Lienzo, x: number, y: number, g: number, alto: number, ancho: number, sem: number) => {
  const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), en = (u: number, v: number): [number, number] => [x + (u * c - v * s * 1), y + (u * s + v * c)];
  const borde = (k: number, b = 0): Nodo[] => ([[0.02, 0.16], [0.22, 0.6], [0.5, 0.96], [0.76, 0.9], [0.95, 0.5], [1, 0], [0.95, -0.5], [0.76, -0.9], [0.5, -0.96], [0.22, -0.6], [0.02, -0.16]] as const).map(([u, v]) => { const [X, Y] = en((b + u * (1 - 2 * b)) * alto, (v * ancho * k) / 2); return [X, Y]; });
  l.pinta('Pencas, filo', C.bosque, curva(borde(1)));
  l.pinta('Pencas, verde', C.verde, curva(borde(0.86, 0.05)));
  // la luz entra desde el pie y se deshilacha
  l.pinta('Pencas, pelos', '#7dbb4c', ...[-0.42, 0, 0.42].map((v, i) => pelos(x, y, a + v, alto * 0.14, alto * (i === 1 ? 0.8 : 0.68), ancho * 0.36, 5, sem + i)));
  return en;
};
/** Las espinas salen de a tres de su botón. */
const espinas = (l: Lienzo, en: (u: number, v: number) => [number, number], g: number, pts: readonly (readonly [number, number])[]) => { for (const [u, v] of pts) { const [x, y] = en(u, v); for (const [d, r] of [[-46, 1.7], [4, 2.1], [40, 1.6]] as const) { const a = ((g + d) * Math.PI) / 180; l.pinta('Espinas', C.blanco, gota([x + Math.cos(a) * r, y + Math.sin(a) * r], [x, y], 0.3)); } l.pinta('Espinas, botón', C.amarillo, punto(x, y, 0.42)); } };
const fruto = (l: Lienzo, x: number, y: number, g: number, s = 1) => { const a = (g * Math.PI) / 180;
  l.pinta('Frutos', C.guinda, petalo(x, y, a, -0.3 * s, 4.1 * s, 3 * s, 'redondo')); l.pinta('Frutos, luz', C.rojo, petalo(x, y, a, 0.5 * s, 3.5 * s, 2 * s, 'redondo')); l.pinta('Frutos, corona', C.amarillo, petalo(x, y, a, 3.5 * s, 4.25 * s, 2.3 * s, 'redondo'));
  l.pinta('Frutos, pelos', C.rosa, pelos(x, y, a, 0.5 * s, 2.5 * s, 1.5 * s, 3, Math.round(90 + x * 3))); };

export default { order: 14, id: 'lug-ayacucho-tuna', name: 'Ayacucho, la tuna', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = lienzo();
    // follaje de la puerta, en espejo: hojas marinas abajo, flor de cuatro pétalos arriba y zarcillos que nacen de los tallos
    espejo((s) => {
      const [o, c] = acanto([5 * s, 13.4], [18.8 * s, 6], 3.7, -2.4 * s, 4); l.pinta('Follaje', C.marino, o); l.pinta('Follaje, luz', C.morado, c);
      const e = (g: number) => s > 0 ? g : 180 - g;
      l.pinta('Zarcillos', C.rojo, zarcillo(1.4 * s, 14.4, e(4), 19.7, 26 * s, -400 * s, 0.6, 0.62), zarcillo(15 * s, -14.2, e(80), 12.6, 20 * s, 330 * s, 0.5, 0.6), zarcillo(14.8 * s, -14.8, e(-150), 8.6, -10 * s, 400 * s, 0.5, 0.55));
      flor(l, 'Flor chica', 14.8 * s, -14.6, [{ k: 4, r0: 0.3, r1: 4.1, w: 3.3, tipo: 'punta', fase: 0.5, color: C.morado, luz: C.rosa }], [[1.1, C.amarillo], [0.45, C.rojo]]);
    });
    // pencas de los lados, pie y corona
    espejo((s) => { const g = s > 0 ? -38 : 218, en = penca(l, 4.2 * s, 5.4, g, 13.6, 9.2, 20 + s); espinas(l, en, g, [[6.4, -2.6 * s], [10, 0.6 * s], [6.6, 1.6 * s]]);
      for (const [u, v, d] of [[11, -3.3, -22], [13.1, 0, 0], [11, 3.3, 22]] as const) { const [x, y] = en(u, v * s); fruto(l, x, y, g + d * s, 0.92); } });
    const base = penca(l, 0, 16.6, -90, 17.6, 12.2, 40); espinas(l, base, -90, [[5.4, 0], [9.6, 3.2], [9.6, -3.2], [13.6, 0]]);
    const alta = penca(l, 0, 1.6, -90, 14, 10.6, 50); espinas(l, alta, -90, [[5, 0], [8.4, 2.6], [8.4, -2.6]]);
    espejo((s) => { fruto(l, 4 * s, -9, -90 + 42 * s, 0.95); });
    // la flor, de perfil
    for (const [a, k] of [[-62, 0.9], [62, 0.9], [-38, 1], [38, 1], [0, 1.04], [-17, 1.06], [17, 1.06]] as const) { const r = ((a - 90) * Math.PI) / 180; l.pinta('Flor, pétalos', C.naranja, petalo(0, -11.4, r, 0.6, 7.9 * k, 4.2, 'onda')); }
    for (const [a, k] of [[-62, 0.9], [62, 0.9], [-38, 1], [38, 1], [-17, 1.06], [17, 1.06], [0, 0.98]] as const) { const r = ((a - 90) * Math.PI) / 180; l.pinta('Flor, luz', C.amarillo, petalo(0, -11.4, r, 0.8, 7.2 * k, 3.2, 'redondo')); l.pinta('Flor, pelos', C.blanco, pelos(0, -11.4, r, 2.4, 5.6 * k, 1.7, 3, 70 + a)); }
    l.pinta('Flor, cáliz', C.bosque, curva([[-2.6, -12.6], [0, -11.8], [2.6, -12.6], [1.9, -9.6], [0, -8.4], [-1.9, -9.6]])); l.pinta('Flor, cáliz claro', C.verde, curva([[-1.5, -11.6], [0, -11], [1.5, -11.6], [1, -9.8], [0, -9.2], [-1, -9.8]]));
    // cochinilla: copos de algodón con su gota de rojo
    const pelusa = azar(5);
    for (const [x, y, r] of [[-2.5, 9.5, 1], [-1.7, 10.7, 0.65], [3.5, 3.3, 0.95], [-10, -2.6, 0.85], [-10, 0.5, 0.6], [10, -1.4, 0.85], [2.2, -1.7, 0.85]] as const) l.pinta('Cochinilla, copo', C.blanco, ...[0, 1, 2, 3, 4].map((i) => { const t = i * 1.2566 + x, k = r * pelusa(0.42, 0.62); return punto(x + Math.cos(t) * r * 0.62, y + Math.sin(t) * r * 0.42, k, k * 0.9); }), punto(x, y, r * 0.5));
    for (const [x, y] of [[-1.2, 8.4], [-3.2, 8.1], [-0.9, 12.7], [2, 2.2], [1.9, 4.6], [-8.4, 1.4], [-8.9, 2.3], [9.6, 0.5], [8.2, 3.4], [0.9, -1]] as const) l.pinta('Cochinilla, insecto', C.guinda, punto(x, y, 0.42, 0.3));
    l.pinta('Filo rojo', C.rojo, filo(-20.7, -20.6, 20.7, 15.4, 7));
    l.pinta('AYACUCHO', C.blanco, letras('AYACUCHO', 0, 17.1, 4.4, 0.95, 4.7));
    return { bg: bg({ a: C.blanco }), layers: [...l.capas(), ...pie('Tuna y cochinilla', C.blanco, { entra: 2.75 })] };
  } } satisfies Template;
