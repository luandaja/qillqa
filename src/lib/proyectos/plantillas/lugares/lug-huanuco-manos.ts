// Huánuco, turismo: las Manos Cruzadas de Kotosh, relieve de barro del templo, debajo de un nicho. Dos antebrazos en X, solos, rotos arriba; pasa
// encima el que entra por arriba a la derecha, como en el relieve conservado. Cinco dedos cortos por mano, el pulgar hacia arriba.
// El templo es precerámico (fase Mito) y la técnica del dibujo es la de la cerámica que vino después en el mismo sitio: se juntan a sabiendas.
// Los cuatro vacíos de la X se llenan a la manera de los tazones: rectángulos y triángulos uno dentro de otro. Su lectura no se conoce.
import { bg, type Template } from '../../../botones/templates/kit';
import { curva, mueve } from './_mate';
import { adentro, BARRO as B, caja, cierra, letras, losa, nidos, POLVO as P, recta } from './_kotosh';
import { pie } from './_pie';
import type { Pt } from './_dibujo';

// brazo en su eje: entra roto por la izquierda (codo) y la mano abre a la derecha; el pulgar queda hacia -y
const BRAZO = curva([-20.6, -4.6, 1], [-19.2, -2.8, 1], [-20.4, -1.2, 1], [-18.8, 0.8, 1], [-19.8, 2.8, 1], [-18.4, 4.5, 1], [-11, 4.2], [-3, 3.3], [4, 2.9], [8, 3.9], [10.2, 5.4], [12.6, 7.4], [14.2, 7.5], [14.6, 6], [12.9, 4.3, 1], [15.8, 5], [17.3, 4.6], [17.2, 3.2], [13.9, 2.1, 1], [17, 1.8], [18.4, 1.1], [18, -0.3], [14, -0.3, 1], [16.6, -1.3], [17.6, -2.3], [16.7, -3.4], [12.7, -2.7, 1], [12.9, -4.7], [13, -6.6], [11.5, -7.3], [9.8, -5.8], [8, -4.2], [4, -3.1], [-3, -3.5], [-12, -4.4]);
const NUDOS: Pt[] = [[10.2, 3.9], [11, 2], [11.2, -0.1], [10.4, -2.2]];

export default { order: 20, id: 'lug-huanuco-manos', name: 'Huánuco, las Manos Cruzadas', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = losa(11), CY = -5.6, G = 41;
    // la pared: grecas de rectángulos a los costados y el nicho al medio, con el borde en escalón
    for (const k of [-1, 1]) { const [a, b] = k < 0 ? [-33, -13] : [13, 33];
      nidos(a, -25.4, b, -8, 5, 1.75).forEach((f, i) => l.surco(i % 2 ? 'Grecas amarillas' : 'Grecas rojas', i % 2 ? 'amarillo' : 'rojo', 0.85, f));
      nidos(a, -6, b, 11, 5, 1.7).forEach((f, i) => l.surco(i % 2 ? 'Grecas amarillas' : 'Grecas rojas', i % 2 ? 'amarillo' : 'rojo', 0.85, f)); }
    l.zona('Nicho, marco', P.rojo, [[-9.6, -29], [9.6, -29], [9.6, -19], [6.8, -19], [6.8, -15], [4, -15], [4, -11], [-4, -11], [-4, -15], [-6.8, -15], [-6.8, -19], [-9.6, -19]]);
    l.bulto('Nicho, hueco', B.negro, 'blanco', 0.75, caja(-3.9, -26, 3.9, -15.6).slice(0, -1)); l.surco('Nicho, fondo', 'amarillo', 0.7, [[-1.7, -23.6], [-1.7, -17.8], [1.7, -17.8], [1.7, -23.6], [-1.7, -23.6]]);
    // entre las manos, triángulos que se encierran
    [0, 1, 2, 3].forEach((i) => l.surco(i % 2 ? 'Triángulos amarillos' : 'Triángulos rojos', i % 2 ? 'amarillo' : 'rojo', 0.85, cierra(adentro([[0, -1], [9, 11], [-9, 11]], i * 1.35))));
    const brazo = (s: 1 | -1) => mueve(BRAZO, 0, CY, G).map(([x, y]): Pt => [s * x, y]);
    l.pon('Aire alrededor de los brazos', { fill: B.negro, linea: B.negro, w: 3 }, brazo(1), brazo(-1));
    for (const s of [1, -1] as const) { l.bulto('Brazos de barro', B.ante, 'blanco', 0.8, brazo(s)); l.puntos('Nudillos', 'rojo', 1, mueve(NUDOS, 0, CY, G).map(([x, y]): Pt => [s * x, y])); }
    // la muesca del codo roto y dos surcos a lo largo, como se modela el antebrazo
    for (const s of [1, -1] as const) l.surco('Antebrazo, surco', 'rojo', 0.7, ...[[[-16.6, 1.9], [-11, 1.7], [s < 0 ? -3.4 : -7.4, 1.1]], [[-16, -1.6], [-11, -1.7], [s < 0 ? -4 : -8, -1.2]]].map((g) => mueve(g as unknown as Pt[], 0, CY, G).map(([x, y]): Pt => [s * x, y])));
    l.zona('Campo del nombre', B.negro, caja(-29, 12.6, 29, 29).slice(0, -1)); l.surco('Raya blanca', 'blanco', 0.75, recta(12.6)); l.surco('Raya roja', 'rojo', 0.75, recta(14));
    const t = letras('HUÁNUCO', 0, 17.4, 4, 2.05); l.surco('Huánuco', 'blanco', 1.2, ...t.surcos); l.puntos('Huánuco, puntos', 'rojo', 1.45, t.puntos);
    return { bg: bg({ a: B.negro }), layers: [...l.gasto(B.negro, 46), ...pie('Manos Cruzadas', P.blanco, { cantonera: B.negro, filo: P.blanco, corre: -7 })] };
  } } satisfies Template;
