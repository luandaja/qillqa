// París, turismo: la fachada oeste de Notre-Dame, en la Île de la Cité, armada como un panel de vitral. De abajo arriba: tres portadas de arco
// apuntado (la del medio más ancha y alta), la galería de los reyes en una fila de nichos, el piso de la rosa con dos ventanales gemelos a cada lado,
// la galería calada y las dos torres de remate plano, con dos vanos largos cada una; detrás, la aguja. La piedra es vidrio blanco cortado por pisos;
// los vanos, azul; la rosa, en rueda de doce rayos. Sobre el enrejado rojo; arriba a la izquierda queda lisa para el pie.
import { bg } from '../../../botones/templates/kit';
import type { Pt } from './_dibujo';
import { disco } from './_mate';
import { espejo, linea, obra, pieza, union, V } from './_vitral';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const ambos = (f: readonly Pt[]) => [f, espejo(f)];
const caja = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Arco apuntado: de `x0` a `x1`, con los arranques en `y` y la clave en `clave`; abajo llega a `piso`. */
const ojiva = (x0: number, x1: number, y: number, clave: number, piso: number): Pt[] => { const m = (x0 + x1) / 2, h = y - clave;
  return [[x0, piso], [x0, y], ...[0.3, 0.6, 0.85].map((t): Pt => [x0 + (m - x0) * t, y - h * Math.sin((t * Math.PI) / 2) ** 0.8]), [m, clave], ...[0.85, 0.6, 0.3].map((t): Pt => [x1 - (x1 - m) * t, y - h * Math.sin((t * Math.PI) / 2) ** 0.8]), [x1, y], [x1, piso]]; };

export default enRedondo({ order: 30, id: 'lug-paris-notre-dame', name: 'París, Notre-Dame', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const o = obra(), W = 10.6, T = 3.6;
    o.enrejado(V.azul);
    // la aguja, detrás
    o.vidrio('Aguja', V.morado, [[-1.2, -11], [1.2, -11], [0, -20.8]]);
    // la piedra, en pedazos: portadas, galería de los reyes, piso de la rosa, galería calada y torres
    o.vidrio('Piedra', V.blanco, caja(-W, 1, W, 11.4), caja(-W, -1.3, W, 1), caja(-T, -9.6, T, -1.3), ...ambos(caja(-W, -9.6, -T, -1.3)), caja(-W, -11.5, W, -9.6), ...ambos(caja(-W, -18.4, -T, -11.5)));
    // portadas
    o.vidrio('Portadas', V.azul, ojiva(-2.6, 2.6, 6, 2.6, 11.4), ...ambos(ojiva(-8.9, -5, 7, 4.2, 11.4)));
    o.grisalla('Portadas, tímpanos', 0.32, linea([-2.6, 6.6], [2.6, 6.6]), linea([0, 6.6], [0, 11.4]), ...ambos(linea([-8.9, 7.6], [-5, 7.6])));
    // galería de los reyes: un nicho por rey, diez a la vista
    o.chico('Galería de los reyes', V.azul, ...Array.from({ length: 10 }, (_, i) => { const x = -W + 1.06 + i * 2.06; return ojiva(x - 0.6, x + 0.6, 0.1, -0.8, 0.7); }));
    // la rosa: rueda de doce rayos con su ojo amarillo
    o.vidrio('Rosa', V.azul, disco(0, -5.4, 3.5, 36));
    o.chico('Rosa, pétalos', V.rojo, ...Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), p = (r: number, d: number): Pt => [c * r - s * d, -5.4 + s * r + c * d]; return pieza(p(1.2, 0, ), p(2.2, 0.55), p(3.1, 0), p(2.2, -0.55)); }));
    o.chico('Rosa, ojo', V.amarillo, disco(0, -5.4, 1, 16));
    // ventanales gemelos de las torres, en el piso de la rosa y arriba
    o.chico('Ventanales', V.azul, ...[-1, 1].flatMap((s) => [-8.5, -5.8].map((x) => ojiva(s * x - 0.8, s * x + 0.8, -6.6, -8.4, -2.3))));
    o.chico('Vanos de las torres', V.azul, ...[-1, 1].flatMap((s) => [-8.5, -5.8].map((x) => ojiva(s * x - 0.75, s * x + 0.75, -15.5, -17.3, -12.4))));
    // la galería calada: columnillas
    o.grisalla('Galería calada', 0.36, ...Array.from({ length: 15 }, (_, i) => { const x = -W + 0.7 + i * 1.37; return linea([x, -11.2], [x, -9.9]); }));
    return { bg: bg({ a: V.rojo }), layers: [...o.capas(), ...union(), ...pie('Notre-Dame', V.blanco, { esquina: 'arriba-izquierda', cantonera: V.rojo, filo: V.plomo })] };
  } });
