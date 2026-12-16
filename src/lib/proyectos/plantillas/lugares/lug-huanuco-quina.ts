// Huánuco, flora: la quina o cascarilla (Cinchona), el género del árbol que va en el escudo del Perú (Cinchona officinalis). La expedición botánica de Ruiz y Pavón (siglo XVIII) la recogió en las montañas
// de Huánuco (Pillao). Dibujada como las plantas de los frascos de la cuenca (lám. 47-2): tallo recto, hojas enfrentadas y surcos en arco que caen del nervio
// a los dos lados. Flor en tubo, cinco lóbulos blancos con el borde lleno de pelitos, que acá son punzonado; siete pares de nervios por hoja.
import { bg, type Template } from '../../../botones/templates/kit';
import { curva, hojita, mueve, raya } from './_mate';
import { BARRO as B, letras, losa, POLVO as P, recta } from './_kotosh';
import { pie } from './_pie';
import type { Pt } from './_dibujo';

const LOBULO = curva([0.35, 0, 1], [0.7, -0.62], [1.7, -0.98], [2.75, -0.5], [3.05, 0], [2.75, 0.5], [1.7, 0.98], [0.7, 0.62]);

export default { order: 20, id: 'lug-huanuco-quina', name: 'Huánuco, la quina', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = losa(37);
    l.brunido('#c59a6a', 24);
    const tallo = (w: number, ...f: Pt[][]) => { l.pon('Tallos', { linea: B.negro, w }, ...f); };
    // hojas enfrentadas: barro negro bruñido con sus arcos
    const hoja = (x: number, y: number, g: number, s: number) => { const en = (f: readonly Pt[]) => mueve(f, x, y, g, s), W = 5; const medio = (t: number) => W * Math.sin(Math.PI * t ** 0.86) ** 0.9;
      l.bulto('Hojas', B.negro, 'blanco', 0.75, en(curva([0, 0, 1], [3, -3], [7.4, -4.9], [12.2, -4.3], [16.6, -1.8], [19, 0.2, 1], [16.4, 2], [12.2, 4.3], [7.4, 4.8], [3, 2.8])));
      for (let i = 0; i < 7; i++) { const t = 0.1 + i * 0.112, x0 = t * 19, c = (['amarillo', 'rojo'] as const)[i % 2]; for (const d of [-1, 1]) { const h = medio(Math.min(0.97, t + 0.16)) * 0.74; l.surco(`Nervios, ${c}`, c, 0.6, en(raya([x0, d * 0.75], [x0 + 1.3, d * h * 0.66], [x0 + 2.7, d * h]))); } }
      l.surco('Nervio central', 'blanco', 0.7, en([[1.2, 0], [9, 0.05], [17.4, 0]])); };
    tallo(1.5, raya([0, 15], [0, 0], [0, -10]));
    hoja(-0.5, 3, 207, 0.98); hoja(0.5, 3, -27, 0.98); hoja(-0.6, 9.2, 188, 1.04); hoja(0.6, 9.2, -8, 1.04);
    // panícula: ramitas enfrentadas, tubos hacia afuera
    const R: [number, number, number, number][] = [[0, -9.4, -90, 0.94], [0.4, -8, -47, 0.94], [-0.4, -8, -133, 0.94], [0.8, -4.8, -20, 0.98], [-0.8, -4.8, 200, 0.98]];
    tallo(1, ...R.map(([x, y, g]) => mueve([[-1, 0], [3, 0]], x, y, g)));
    for (const [x, y, g] of [[0.4, -9.4, -69], [-0.4, -9.4, -111], [0.8, -6.4, -33], [-0.8, -6.4, -147]] as const) { const q = (f: readonly Pt[]) => mueve(f, x, y, g); l.zona('Botones', P.rojo, q(curva([1.6, -0.5, 1], [5, -0.6], [6.4, -0.95], [7.4, 0], [6.4, 0.95], [5, 0.6], [1.6, 0.5, 1]))); l.zona('Cálices', B.negro, q(hojita([-0.4, 0], [3.2, 0], 1.7, 0, 0.6, 6))); }
    for (const [x, y, g, s] of R) { const q = (f: readonly Pt[]) => mueve(f, x, y, g, s); l.zona('Tubos', P.rojo, q([[2.4, -0.75], [8, -1], [8, 1], [2.4, 0.75]])); l.zona('Cálices', B.negro, q(curva([0, -0.3, 1], [2.2, -1], [4, -1.15, 1], [3.5, 0], [4, 1.15, 1], [2.2, 1], [0, 0.3, 1])));
      const [cx, cy] = q([[9, 0]])[0]; for (let i = 0; i < 5; i++) { const a = i * 72 - 90; l.bulto('Flores', P.blanco, 'rojo', 0.34, mueve(LOBULO, cx, cy, a, s * 1.02)); }
      l.puntos('Pelitos del borde', 'blanco', 0.42, Array.from({ length: 5 }, (_, i) => [-34, -18, 0, 18, 34].map((d): Pt => { const a = ((i * 72 - 90 + d * 0.86) * Math.PI) / 180, r = (d === 0 ? 3.62 : Math.abs(d) < 20 ? 3.45 : 2.6) * s; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; })).flat());
      l.puntos('Garganta', 'rojo', 1.5 * s, [[cx, cy]]); l.puntos('Estambres', 'amarillo', 0.6, [[cx, cy]]); }
    // banda del nombre
    l.zona('Campo del nombre', B.negro, [[-29, 14.8], [29, 14.8], [29, 29], [-29, 29]]); l.surco('Raya blanca', 'blanco', 0.75, recta(14.8)); l.surco('Raya roja', 'rojo', 0.7, recta(16));
    const t = letras('HUÁNUCO', 0, 18.7, 3.8, 2); l.surco('Huánuco', 'blanco', 1.18, ...t.surcos); l.puntos('Huánuco, puntos', 'amarillo', 1.4, t.puntos);
    return { bg: bg({ a: B.ante }), layers: [...l.gasto(B.ante, 36), ...pie('Flor de la quina', B.negro)] };
  } } satisfies Template;
