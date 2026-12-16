// Ayacucho, fauna: la vicuña de Pampa Galeras (Lucanas) como se arma un cajón: visto de frente, con fondo liso y dos pisos. Arriba,
// la pareja con su cría, figuras de pasta macizas, de patas cortas y ojo grande, con la lana hecha a puntadas de pincel; abajo, el
// chaccu: la gente con la soga de flecos que cierra el cerco. Las flores llenan los huecos.
import { bg, type Template } from '../../../botones/templates/kit';
import { n, type Nodo, type Pt } from './_dibujo';
import { ANILINA as C, cabeza, curva, espejo, flor, gota, hombre, letras, lienzo, mujer, petalo, PIEL, pincelada, punto, type Lienzo } from './_retablo';
import { pie } from './_pie';

const CANELA = '#cf7a2c', OSCURO = '#93461b', PUNTADA = '#efa653', CREMA = '#fff6e2';
const caja = (x: number, y: number, w: number, h: number) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
/** Lo mismo con las dos esquinas de arriba redondas: por ahí dobla el texto. */
const tapa = (x: number, y: number, w: number, h: number, r: number) => `M${n(x)} ${n(y + h)}V${n(y + r)}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(-r)}h${n(w - 2 * r)}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(r)}V${n(y + h)}Z`;
/** Vicuña de pasta. `x`, `y`: el centro entre las patas, en el piso; `k`: tamaño (1 = 18.7 mm con orejas); `s`: hacia dónde mira. */
const vicuna = (l: Lienzo, x: number, y: number, k: number, s: 1 | -1, cria = false) => {
  const e = (u: number, v: number): Pt => [x + u * k * s, y + v * k], c = (p: readonly Nodo[]) => curva(p.map(([u, v, q]): Nodo => q ? [...e(u, v), 1] : e(u, v))), g = (a: Pt, b: Pt, w: number, m = 0) => gota(e(...a), e(...b), w * k, m * s), p = (t: readonly (readonly [number, number, number])[]) => pincelada(t.map(([u, v, w]) => [...e(u, v), w * k] as const));
  const pata = (u: number) => c([[u - 0.95, -4.6], [u + 0.95, -4.6], [u + 0.85, -2], [u + 0.95, -0.1, 1], [u - 0.8, -0.1, 1], [u - 0.8, -2]]);
  l.pinta('Vicuñas, patas de atrás', OSCURO, pata(-2.5), pata(4.1));
  l.pinta('Vicuñas', CANELA, g([-6.7, -4.6], [-5.1, -7.2], 1.7, -0.4), pata(-4.3), pata(2.4), // cuerpo, cuello y cabeza, de una sola masa
    c([[-5.4, -3.8], [-6.1, -5.8], [-5, -7.8], [-1.6, -8.3], [1.4, -8.3], [2.9, -10], [3.3, -13], [3.3, -15.4], [4.4, -16.5], [6, -15.9], [7.5, -14.8], [7.6, -13.8], [6.6, -13.3], [5.7, -12.8], [5.5, -10], [6, -6.8], [5.3, -4.2], [3, -3.2], [-2, -3.1]]), g([2.9, -18.5], [3.7, -15.8], 1.05, 0.2), g([4.7, -18.7], [4.7, -15.8], 1.05, -0.12));
  l.pinta('Vicuñas, orejas y rubor', C.rosa, g([3.05, -18], [3.55, -16.4], 0.42, 0.1), g([4.68, -18.1], [4.65, -16.5], 0.42, -0.08), punto(...e(5.5, -13.9), 0.42 * k));
  // el blanco: panza y pechera en mechones, hocico y ojo
  l.pinta('Vicuñas, blanco', CREMA, p([[-4.6, -3.5, 0.3], [-1.6, -3.1, 1.3], [1.8, -3.3, 1.1], [3.4, -3.7, 0.3]]), ...([[4.3, -1.2, 4.7, -5.6], [5.4, -1.6, 5.3, -6.4], [6.4, -2.6, 5.7, -7.2]] as const).map(([a, b, u, v]) => g([a, b], [u, v], 1.7)), c([[6.4, -14.8], [7.4, -14.7], [7.7, -13.9], [6.7, -13.3], [5.9, -13.5]]), punto(...e(4.8, -15), 0.82 * k, 0.74 * k));
  l.pinta('Vicuñas, rasgos', C.marino, punto(...e(4.95, -14.95), 0.5 * k), p([[3.5, -15.1, 0.1], [4.1, -15.85, 0.34], [5.4, -15.95, 0.1]]), punto(...e(7.45, -14.4), 0.3 * k, 0.24 * k), p([[7.3, -13.85, 0.1], [6.8, -13.7, 0.2], [6.3, -13.8, 0.1]]), ...[-4.3, 2.4, -2.5, 4.1].map((u) => c([[u - 0.85, 0, 1], [u - 0.8, -0.75], [u + 0.9, -0.75], [u + 1.05, 0, 1]])));
  // lana: puntadas en hileras que siguen el lomo y el cuello
  const puntada = (u: number, v: number, a: number, b: number) => l.raya(cria ? 'Crías, puntadas' : 'Vicuñas, puntadas', PUNTADA, cria ? 0.26 : 0.36, `M${e(u, v).map(n).join(' ')}L${e(u + a, v + b).map(n).join(' ')}`);
  const paso = cria ? 1.5 : 1; (cria ? [[-4.2, 2.2, -7], [-3.8, 2.8, -5.2]] : [[-4.2, 1, -7.5], [-4.9, 2.6, -6.6], [-5.1, 3.6, -5.7], [-4.6, 3.6, -4.8]]).forEach(([a, b, v], f) => { for (let u = a + (f % 2) * paso * 0.5; u < b; u += paso) puntada(u, v, -0.55, 0.3); });
  for (let i = 0; i < (cria ? 3 : 6); i++) for (const u of cria ? [4.2] : [3.8, 4.8]) puntada(u + i * 0.05, -13.2 + i * (cria ? 1.7 : 1) + (u > 4 ? 0.4 : 0), -0.18, 0.55);
};

export default { order: 14, id: 'lug-ayacucho-vicuna', name: 'Ayacucho, la vicuña y el chaccu', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = lienzo(), A = 3.2, B = 14.4; // A, B: los pisos
    l.pinta('Caja', C.rojo, tapa(-20.6, -20.7, 41.2, 36.5, 7.2)); l.pinta('Fondo de arriba', C.azul, tapa(-19.3, -19.4, 38.6, A + 19.4, 5.9)); l.pinta('Fondo de abajo', C.amarillo, caja(-19.3, A + 1.3, 38.6, B - A - 1.3));
    // canto de la caja, a puntos de pincel
    espejo((s) => { for (let i = 0; i < 9; i++) l.raya(i % 2 ? 'Canto, puntos rosados' : 'Canto, puntos amarillos', i % 2 ? C.rosa : C.amarillo, 1.2, `M${n(22.8 * s)} ${n(-7.6 + i * 2.5)}h0.01`); });
    l.pinta('Suelo', C.verde, caja(-19.3, A - 1.7, 38.6, 1.7));
    // flores entre figura y figura
    espejo((s) => { for (const a of [-0.6, -0.1]) l.pinta('Hojas', '#7dbb4c', petalo(3 * s, -15.2 + a * 2, s > 0 ? a : Math.PI - a, 0.8, 4, 1.3, 'punta')); });
    flor(l, 'Flor del medio', 0, -15.2, [{ k: 8, r0: 0.6, r1: 3.6, w: 2.6, tipo: 'corazon', color: C.rosa, pelo: C.guinda }], [[1.15, C.amarillo]]);
    espejo((s) => { flor(l, 'Flor chica', 15.4 * s, -15.6, [{ k: 5, r0: 0.3, r1: 2.5, w: 2.1, tipo: 'redondo', color: C.blanco }], [[0.75, C.rojo]]); flor(l, 'Flor chica', 16 * s, -10.4, [{ k: 5, r0: 0.2, r1: 1.7, w: 1.5, tipo: 'redondo', fase: 0.5, color: C.blanco }], [[0.55, C.rojo]]); });
    for (const [x, y] of [[11.6, -17.8], [7.6, -18], [18, -12.8], [18, -7.4], [0, -8.6], [12, -9.4], [11.2, -14.4], [17.6, -3.6]]) for (const s of [1, -1]) l.raya('Fondo, puntos', C.celeste, 0.84, `M${n(x * s)} ${n(y)}h0.01`);
    vicuna(l, -9.8, A, 0.96, 1); vicuna(l, 9.8, A, 0.96, -1); vicuna(l, -0.2, A, 0.42, 1, true);
    // abajo, el cerco
    l.pinta('Gente, piel', PIEL); for (const c of ['verde', 'rosa', 'azul', 'morado', 'rojo', 'blanco', 'marino'] as const) l.pinta(`Ropa ${c}`, C[c]);
    const S = B - 0.1;
    hombre(l, -16.6, S, 'morado'); cabeza(l, -16.6, S - 6.1, 'marino'); mujer(l, -11.2, S, 1, 'azul', 'rojo'); cabeza(l, -11.2, S - 6.1, 'blanco', true);
    mujer(l, 11.2, S, -1, 'verde', 'blanco'); cabeza(l, 11.2, S - 6.1, 'blanco', true); hombre(l, 16.6, S, 'rojo'); cabeza(l, 16.6, S - 6.1, 'marino');
    vicuna(l, -4.4, S, 0.46, 1, true); vicuna(l, 4.4, S, 0.46, -1, true);
    // la soga con sus flecos
    const soga = (x: number) => S - 2.9 + 1 - (x / 19.3) ** 2;
    for (let i = 0; i < 15; i++) { const x = -17.5 + i * 2.5, y = soga(x); l.pinta(['Flecos rojos', 'Flecos verdes', 'Flecos rosados'][i % 3], [C.rojo, C.verde, C.rosa][i % 3], gota([x + 0.25, y + 1.7], [x, y + 0.1], 0.75)); }
    l.raya('Soga', C.blanco, 0.42, curva([-19, -10, 0, 10, 19].map((x): Nodo => [x, soga(x)]), true));
    l.pinta('AYACUCHO', C.blanco, letras('AYACUCHO', 0, 17.6, 4.1, 0.95, 4.4));
    return { bg: bg({ a: C.bosque }), layers: [...l.capas(), ...pie('Vicuñas y chaccu', C.blanco, { entra: 2.75 })] };
  } } satisfies Template;
