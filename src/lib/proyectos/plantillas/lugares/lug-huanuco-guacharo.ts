// Huánuco, fauna: el guácharo (Steatornis caripensis) de la Cueva de las Lechuzas, en el Parque Nacional Tingo María. Va volando dentro de la cueva, visto
// desde el lomo, como en las fotos: alas muy largas con los dedos abiertos, cola larga en abanico y barrada, cabeza ancha vuelta de perfil, pico
// ganchudo rodeado de cerdas y ojo oscuro. Canela, con manchas blancas de filo negro en las cobijas.
// En el idioma de Kotosh: cada pluma es una figura de barro con su surco adentro; la mancha es el círculo con punto; las estalactitas, los triángulos
// seguidos, uno dentro de otro. La esquina de arriba a la derecha queda lisa.
import { bg, type Template } from '../../../botones/templates/kit';
import { curva, mueve, raya } from './_mate';
import { adentro, aro, BARRO as B, cierra, letras, losa, POLVO as P, recta } from './_kotosh';
import { pie } from './_pie';
import type { Pt } from './_dibujo';

const CANELA = '#a8572a', CLARO = '#c98d52';
/** Pluma de punta redonda, desde el origen hacia +x. */
const pluma = (k: number, a: number): Pt[] => curva([0, -a * 0.3, 1], [k * 0.4, -a * 0.46], [k * 0.82, -a * 0.46], [k, 0], [k * 0.82, a * 0.46], [k * 0.4, a * 0.46], [0, a * 0.3, 1]);

export default { order: 20, id: 'lug-huanuco-guacharo', name: 'Huánuco, el guácharo', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = losa(53);
    const diente = (x: number, w: number, y0: number, y1: number) => { const t: Pt[] = y0 < y1 ? [[x - w / 2, y0], [x + w / 2, y0], [x, y1]] : [[x, y1], [x + w / 2, y0], [x - w / 2, y0]]; l.zona('Estalactitas', P.rojo, t); l.zona('Estalactitas, hueco', B.negro, adentro(t, 0.8)); l.surco('Estalactitas, amarillo', 'amarillo', 0.55, cierra(adentro(t, 1.65))); };
    diente(-21.8, 8, -29, -15.4); diente(-4.4, 7.4, -29, -15); diente(3.4, 7, -29, -18.6); diente(-21.4, 8, 18, 5); diente(-14.2, 7, 18, 9.6); diente(13.2, 6.8, 18, 10.4); diente(21.4, 8.4, 18, 2.6);
    // el ave se dibuja derecha, con la cabeza arriba, y se inclina entera
    const G = 24, E = 0.94, v = (f: readonly Pt[]) => mueve(f, -1.8, 0.6, G, E);
    // cola en abanico, barrada
    for (const [g, k] of [[-25, 10.6], [25, 10.6], [-12.5, 12], [12.5, 12], [0, 12.8]] as const) { const en = (f: readonly Pt[]) => v(mueve(f, 0, 2.6, 90 + g)); l.bulto('Cola', B.pardo, 'blanco', 0.5, en(pluma(k, 3.4))); l.surco('Cola, barras', 'amarillo', 0.5, ...[0.6, 0.73, 0.86].map((t) => en(raya([k * t - 0.3, -0.75], [k * t + 0.25, 0], [k * t - 0.3, 0.75])))); }
    for (const s of [1, -1] as const) { const m = (f: readonly Pt[]) => v(f.map(([x, y]): Pt => [s * x, y]));
      // plumas, de adentro hacia la punta: primero las impares y encima las pares
      const F: [number, number, number, number, number][] = [[3.4, -1.6, 76, 7.2, 2.9], [5.4, -2.2, 68, 7.6, 2.9], [7.4, -3, 59, 7.9, 2.9], [9.2, -4, 48, 8.4, 2.9], [10.4, -5, 35, 9.2, 2.8], [11, -6, 21, 10, 2.7], [11.2, -7, 7, 10.4, 2.6], [11, -7.8, -8, 10.4, 2.5], [10.4, -8.4, -24, 9.8, 2.4]];
      for (const par of [1, 0]) F.forEach(([x, y, g, k, a], i) => { if (i % 2 === par) l.bulto('Plumas del ala', i > 3 ? B.pardo : CANELA, 'blanco', 0.5, m(mueve(pluma(k, a), x, y, g))); });
      F.forEach(([x, y, g, k], i) => { const c = (['rojo', 'amarillo'] as const)[i % 2]; l.surco(`Plumas, surco ${c}`, c, 0.55, m(mueve([[k * 0.46, 0], [k * 0.84, 0]], x, y, g))); });
      // brazo: cobijas en una sola figura con sus manchas
      l.bulto('Cobijas', CANELA, 'blanco', 0.6, m(curva([0.6, -5.4, 1], [4, -7.4], [8.4, -10], [11.8, -10.4], [13.4, -8.4], [12.8, -5.4], [10, -2.4], [6.4, -0.2], [2.4, 1.2], [0.4, 1.2, 1])));
      l.surco('Cobijas, surco', 'rojo', 0.55, m(raya([4, -5.6], [6.4, -7.1], [9, -8.6], [11.4, -8.7])));
      const ms = [[11, -6, 1], [8.4, -4.2, 1], [5.6, -2.5, 0.95], [7.6, -6.2, 0.75], [4.4, -4.1, 0.7]] as const; l.zona('Manchas, filo negro', B.negro, ...ms.map(([x, y, r]) => m(aro(x, y, r, 14).slice(0, -1)))); for (const [x, y, r] of ms) l.puntos('Manchas blancas', 'blanco', r > 0.8 ? 1.05 : 0.75, m([[x, y]])); }
    // cerdas: un abanico alrededor del pico
    l.surco('Cerdas', 'blanco', 0.36, ...[raya([-2, -13.2], [-2.8, -15.6], [-2.6, -18.2]), raya([-2.8, -12.6], [-4.5, -14.8], [-5.2, -17.4]), raya([2.6, -13.2], [4.2, -14.9], [6.4, -16]), raya([3, -12.4], [5.4, -13.4], [8, -13.6]), raya([3.2, -11.6], [5.4, -11.7], [7.8, -11])].map(v));
    l.bulto('Pico', CLARO, 'blanco', 0.42, v(curva([-1.7, -12.8, 1], [-1.4, -15.2], [0.2, -17], [2.4, -17.3], [4.2, -16, 1], [2.5, -15.6], [2, -14.4], [2.3, -12.8, 1])));
    // lomo y cabeza, de una pieza; la cabeza, ancha, de perfil
    l.bulto('Lomo y cabeza', CANELA, 'blanco', 0.65, v(curva([0.2, -13.9], [-2.6, -13.3], [-4.2, -11.2], [-4, -8.6], [-3.4, -6], [-3.4, -2.6], [-2.6, 1.6], [-1.3, 5.2], [0, 6.6], [1.3, 5.2], [2.6, 1.6], [3.4, -2.6], [3.4, -6], [4, -8.6], [4.1, -11.2], [2.8, -13.3])));
    l.surco('Pico, comisura', 'rojo', 0.45, v(raya([1.3, -15], [1.5, -13.4], [2.7, -11.6])));
    l.surco('Lomo, surcos', 'amarillo', 0.55, v(raya([-1.6, -3.6], [0, -2.4], [1.6, -3.6])), v(raya([-1.2, 1], [0, 2], [1.2, 1]))); l.surco('Lomo, surcos rojos', 'rojo', 0.55, v(raya([-1.5, -1.3], [0, -0.2], [1.5, -1.3])), v(raya([-1.2, -12.4], [-2.8, -10.8], [-2.6, -8.4])));
    l.puntos('Nuca, puntos', 'blanco', 0.65, v([[-1.6, -6.2], [0, -5.6], [1.6, -6.2], [-0.8, -7.6], [0.9, -7.6]]));
    l.bulto('Ojo', B.negro, 'amarillo', 0.5, v(aro(0.7, -10.6, 1.7, 22)).slice(0, -1));
    // nombre
    l.zona('Campo del nombre', B.negro, [[-29, 15.4], [29, 15.4], [29, 29], [-29, 29]]); l.surco('Raya blanca', 'blanco', 0.75, recta(15.4));
    const t = letras('HUÁNUCO', 0, 18.4, 3.8, 2); l.surco('Huánuco', 'blanco', 1.18, ...t.surcos); l.puntos('Huánuco, puntos', 'rojo', 1.4, t.puntos);
    return { bg: bg({ a: B.bruno }), layers: [...l.gasto(B.bruno, 30), ...pie('Guácharo', P.blanco, { esquina: 'arriba-derecha' })] };
  } } satisfies Template;
