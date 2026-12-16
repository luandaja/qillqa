// Huánuco, gastronomía: locro de gallina, la sopa de gallina de chacra con papa blanca y amarilla y ají. Servido en la vasija de boca triangular de la
// fase Wairajirca, una forma propia de Kotosh y Shillacoto, con su panel de óvalos y rectángulos uno dentro de otro (lám. 48-1 del informe).
// La presa va entera, hundida en el caldo; con ella, papas, un ají colorado y una ramita de orégano.
// Los ojos de grasa del caldo son el círculo con punto del mismo repertorio. Juntar la olla antigua con el plato de hoy es composición propia.
import { bg, type Template } from '../../../botones/templates/kit';
import { curva, mueve, raya } from './_mate';
import { aro, BARRO as B, letras, losa, POLVO as P, recta } from './_kotosh';
import { pie } from './_pie';
import type { Pt } from './_dibujo';

const CALDO = '#d98a1f', GALLINA = '#b8733c', PAPA = '#f3c650', BLANCA = '#f0dfb4';
// boca: triángulo de lados curvos visto desde arriba, con una punta hacia quien mira
const BOCA = curva([-20, -7.4], [-17.6, -9.4], [-8, -11.6], [0, -12.2], [8, -11.6], [17.6, -9.4], [20, -7.4], [18.6, -4.8], [10.4, -0.4], [2.6, 3.4], [0, 4], [-2.6, 3.4], [-10.4, -0.4], [-18.6, -4.8]);
const CUERPO = curva([-20, -7.4, 1], [-18.4, -1], [-16.8, 4], [-17, 9, 1], [-10, 12.1], [-3, 14], [0, 14.4], [3, 14], [10, 12.1], [17, 9, 1], [16.8, 4], [18.4, -1], [20, -7.4, 1], [0, 2, 1]);
/** Cara de la vasija: `u` de la esquina de afuera (0) a la arista del centro (1); `v` de la boca (0) a la base (1). */
const cara = (s: 1 | -1) => ([u, v]: Pt): Pt => { const t = 1 - u, arriba = 4.2 - 11 * t ** 1.12, abajo = 14.4 - 5.4 * t ** 1.25, w = 19.6 - 4.6 * Math.sin(Math.PI * Math.min(1, v * 0.62)) ; return [s * t * w, arriba + (abajo - arriba) * v]; };

export default { order: 20, id: 'lug-huanuco-locro', name: 'Huánuco, locro de gallina', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = losa(23);
    l.brunido('#9a3c26', 22);
    l.zona('Campo del nombre', B.negro, [[-29, 12.6], [29, 12.6], [29, 29], [-29, 29]]); l.surco('Raya amarilla', 'amarillo', 0.75, recta(12.6));
    // vasija: se dibuja en su sitio y se sube entera
    l.baja(-1.6);
    l.bulto('Vasija', B.negro, 'blanco', 0.7, CUERPO); l.bulto('Boca', B.bruno, 'blanco', 0.7, BOCA);
    const dentro = BOCA.map(([x, y]): Pt => [x * 0.9, -4.4 + (y + 4.4) * 0.84]);
    l.zona('Caldo', CALDO, dentro);
    for (const [x, y, r] of [[-14.6, -6, 1.15], [13.8, -7.6, 1], [14.2, -4.6, 0.8], [-6.6, -1.6, 0.8], [0.4, 1, 0.75], [-11.4, -3.6, 0.7]] as const) l.ojo('Ojos de grasa', 'amarillo', x, y, r, 0.45, 'blanco');
    // papas: una dentro de otra, del borde al corazón
    const TAJO = curva([-1, 0.1], [-0.82, -0.66], [-0.2, -0.98], [0.5, -0.9], [0.98, -0.3], [0.9, 0.5], [0.3, 0.96], [-0.52, 0.86]);
    const papa = (x: number, y: number, rx: number, ry: number, g: number, c: string, borde: string) => { const o = (k: number, dx = 0, dy = 0) => mueve(TAJO.map(([a, b]): Pt => [a * rx * k + dx, b * ry * k + dy]), x, y, g); l.bulto('Papas, canto', borde, 'blanco', 0.6, [...o(1, 0, 0.5)]); l.zona('Papas, corte', c, o(0.84, 0, -0.2)); l.pon('Papas, surco', { linea: borde, w: 0.5 }, mueve(raya([-rx * 0.56, ry * 0.34], [-rx * 0.6, -ry * 0.16], [-rx * 0.26, -ry * 0.58], [rx * 0.2, -ry * 0.62]), x, y, g)); };
    papa(-10.4, -9, 3.8, 2.8, -10, PAPA, '#c98a22'); papa(8.6, -10, 3.8, 2.7, 10, BLANCA, '#c9a86a');
    // presa entera (encuentro con pierna), de costado; el caldo le tapa la punta y la parte de abajo
    const q = (f: readonly Pt[]) => mueve(f, 0, -7, 0);
    l.bulto('Gallina', GALLINA, 'blanco', 0.65, q(curva([-8, 0.6], [-8.2, -3.4], [-5, -6.8], [-0.4, -7], [3.2, -5], [6.6, -3.6], [10.4, -1.6], [10.6, 1], [6, 1.8], [1.6, 3.4], [-3.4, 4.4])));
    l.surco('Gallina, surcos', 'rojo', 0.6, q(raya([8.4, -1], [4.4, -2.6], [0.8, -4.6], [-3.4, -4.6], [-6, -1.8], [-5.2, 0.8])), q(raya([2.6, -1], [-0.4, -2.4], [-3, -1.6], [-2.6, 0.2])));
    l.puntos('Gallina, piel', 'amarillo', 0.5, q([[-4.6, -3], [-2.4, -3.4], [-0.2, -3.6], [-4.4, -0.8], [0.4, -0.8], [5.4, -0.8], [7.4, 0.2], [3.4, 0.6]]));
    l.zona('Caldo, delante', CALDO, curva([-9.4, -5.6, 1], [-6, -4.2], [-1, -3.8], [4, -5], [8, -6.6], [11.6, -8.4], [12.4, -5, 1], [4, -0.4], [-3, 0], [-9, -2.6]));
    l.surco('Caldo, orilla', 'amarillo', 0.55, raya([-8.6, -5.3], [-6, -4.2], [-1, -3.8], [4, -5], [8, -6.6], [11, -8]));
    papa(-5.6, -2.8, 3.7, 2.7, 12, BLANCA, '#c9a86a'); papa(1.4, -1, 3.2, 2.4, -8, PAPA, '#c98a22');
    // ají colorado y orégano
    l.bulto('Ají', P.rojo, 'blanco', 0.5, curva([13.6, -7.6, 1], [12.6, -5], [9, -2.6], [4.6, -2.2, 1], [8, -4.4], [10.8, -7], [12, -8.6, 1])); l.surco('Ají, cabito', 'blanco', 0.7, raya([12.8, -8.2], [13.6, -9.6], [15, -10]));
    l.surco('Orégano, tallo', 'blanco', 0.5, raya([-15.4, -7.4], [-12.8, -6], [-10, -5]));
    l.bulto('Orégano', '#3d4a1c', 'blanco', 0.4, ...[[-14.4, -6.8, -70], [-14.2, -6.7, 110], [-12.2, -5.8, -66], [-12, -5.7, 114], [-10.2, -5, 22]].map(([x, y, g]) => mueve(curva([0, 0, 1], [1, -0.85], [2.2, -0.6], [2.7, 0, 1], [2.2, 0.6], [1, 0.85]), x, y, g, 0.9)));
    // caras con sus bandas
    for (const s of [-1, 1] as const) { const c = cara(s), rec = (u0: number, v0: number, u1: number, v1: number) => ([[u0, v0], [(u0 + u1) / 2, v0], [u1, v0], [u1, v1], [(u0 + u1) / 2, v1], [u0, v1], [u0, v0]] as Pt[]).map(c), lin = (v: number) => [0, 0.2, 0.4, 0.6, 0.8, 1].map((u) => c([u, v])), oval = (u: number, v: number, a: number, b: number) => aro(0, 0, 1, 20).map(([x, y]) => c([u + x * a, v + y * b]));
      l.surco('Vasija, rayas', 'blanco', 0.5, lin(0.2), lin(0.88)); l.surco('Vasija, raya roja', 'rojo', 0.5, lin(0.27));
      [0, 1, 2].forEach((i) => l.surco(i === 1 ? 'Vasija, amarillo' : 'Vasija, rojo', i === 1 ? 'amarillo' : 'rojo', 0.55, oval(0.2, 0.57, 0.15 - i * 0.045, 0.24 - i * 0.075), rec(0.42 + i * 0.05, 0.35 + i * 0.075, 0.95 - i * 0.05, 0.8 - i * 0.075)));
      l.puntos('Vasija, puntos', 'blanco', 0.7, [c([0.2, 0.57]), c([0.64, 0.57]), c([0.73, 0.57])]); }
    l.baja(0); const t = letras('HUÁNUCO', 0, 18.4, 3.8, 2); l.surco('Huánuco', 'blanco', 1.18, ...t.surcos); l.puntos('Huánuco, puntos', 'amarillo', 1.4, t.puntos);
    return { bg: bg({ a: B.rojo }), layers: [...l.gasto('#5d2014', 40), ...pie('Locro de gallina', P.blanco)] };
  } } satisfies Template;
