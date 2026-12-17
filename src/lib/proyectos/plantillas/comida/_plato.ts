// Los platos de Perú, Arequipa y Cusco: cada uno visto desde arriba, en la vajilla en que se sirve de verdad.
// Reglas de la mano (que todos se vean de la misma):
// - Cenital y centrado en el origen, dentro de un radio de 24 mm (`R`), con su vajilla. Lo que se sirve se reconoce por su forma
//   y su color a 150 px, sin leer el nombre: el rocoto entero con su tapa, la causa en capas, el cuy con sus cuatro patas.
// - Masas planas de color. Cada ingrediente lleva su contorno fino (0,35 mm) en el tono hondo de su propia masa, no en negro;
//   una o dos sombras planas del lado de abajo a la derecha y, si hace falta, una luz plana. Nada de reflejos blancos,
//   degradados, opacidad ni volumen inflado de ícono.
// - Seis a diez colores por plato, de los ingredientes. Ninguno de los cinco de `TONOS[0]` (`_coleccion`): esos los cambia la
//   colección al pasar de un tono a otro, y el plato tiene que quedar igual.
// - Capas con nombre propio en español y sin repetir («Rocoto», «Rocoto, sombra», «Queso gratinado»). La vajilla, primero.
import type { Layer, ShapeLayer, TextLayer } from '../../../botones/model';
import { arc, bg, text, type AreaTemplate, type Template } from '../../../botones/templates/kit';
import type { Occasion } from '../../ocasiones';
import { boton } from '../_foto';
import { claro, cabeza, dato, tierra, cielo } from '../_coleccion';
import { ov, poly, pon, type Pt } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { ligero } from '../lugares/_retablo';

export const R = 24;
export type Region = 'Perú' | 'Arequipa' | 'Cusco';
export interface Plato {
  /** Corto y sin tildes: «rocoto-relleno». Da nombre a sus plantillas y a su recurso. */
  id: string;
  /** Como lo dice la gente: «Rocoto relleno». */
  nombre: string;
  region: Region;
  /** Lo que va debajo del nombre: «Arequipa», «Cusco», «Lima»… Se cambia en el editor. */
  de: string;
  /** Para buscarlo en «Elementos». */
  etiquetas: string;
  /** El plato con su vajilla, en mm, centrado y dentro de `R`. */
  dibujo: () => Layer[];
  /** Otras secciones donde de verdad se come (el chiriuchu en Corpus): su botón sale también ahí (uno por plato: con criterio). Ver `also` en `ocasiones.ts`. */
  tambien?: readonly Occasion[];
}
const tambien = (p: Plato) => (p.tambien?.length ? { also: p.tambien } : {});

/** Las mismas capas, agrandadas `k` veces y corridas. El grosor del trazo crece con ellas. */
export const escala = (capas: Layer[], k: number, dx = 0, dy = 0): Layer[] => capas.map((l): Layer => {
  const pos = { x: dx + l.x * k, y: dy + l.y * k };
  if (l.type === 'text') return { ...l, ...pos, size: l.size * k, ...(l.maxW ? { maxW: l.maxW * k } : {}) } as TextLayer;
  if (l.type === 'shape') return { ...l, ...pos, w: l.w * k, h: l.h * k, stroke: l.stroke * k } as ShapeLayer;
  return { ...l, ...pos } as Layer;
});

/* ---------- la vajilla ---------- */

const disco = (x: number, y: number, r: number) => ov(x, y, r);
/** Plato de loza blanca con su filete: el de la casa y el del restaurante. */
export const loza = (r = R, filete = '#2f5d9e'): Layer[] => [
  pon('Plato, sombra', '#cfc6b6', disco(0.5, 0.9, r)),
  pon('Loza', '#f6f2ea', disco(0, 0, r)),
  pon('Plato, fondo', '#ece6da', disco(0, 0, r * 0.72)),
  pon('Plato, filete', filete, disco(0, 0, r - 1.1) + ov(0, 0, r - 1.6), { holes: true }),
];
/** Plato hondo de barro, como la chua de las picanterías de Arequipa. */
export const barro = (r = R): Layer[] => [
  pon('Plato, sombra', '#6e2e17', disco(0.5, 0.9, r)),
  pon('Barro', '#b65a30', disco(0, 0, r)),
  pon('Plato, labio', '#9a4523', disco(0, 0, r - 0.4) + ov(0, 0, r - 2.2), { holes: true }),
  pon('Plato, fondo', '#c46c3e', disco(0, 0, r * 0.74)),
];
/** Plato de fierro enlozado, blanco con el borde azul y un desportillado. */
export const enlozado = (r = R): Layer[] => [
  pon('Plato, sombra', '#bdb7ab', disco(0.5, 0.9, r)),
  pon('Enlozado', '#f3f1ea', disco(0, 0, r)),
  pon('Plato, borde', '#22427c', disco(0, 0, r) + ov(0, 0, r - 1.3), { holes: true }),
  pon('Plato, fondo', '#e7e4da', disco(0, 0, r * 0.7)),
  pon('Plato, desportillado', '#3b3a38', `M${-r * 0.62} ${-r * 0.74}q1.1 -0.5 1.9 0.1q-0.3 0.9 -1.2 1.1q-0.7 -0.4 -0.7 -1.2Z`),
];
/** Fuente de barro, más ancha que alta: para el lechón, el adobo y lo que va en bandeja. */
export const fuente = (rx = R, ry = R * 0.8): Layer[] => [
  pon('Fuente, sombra', '#6e2e17', ov(0.5, 0.9, rx, ry)),
  pon('Fuente', '#b65a30', ov(0, 0, rx, ry)),
  pon('Fuente, labio', '#9a4523', ov(0, 0, rx - 0.4, ry - 0.4) + ov(0, 0, rx - 2.2, ry - 2.2), { holes: true }),
  pon('Fuente, fondo', '#c46c3e', ov(0, 0, rx * 0.78, ry * 0.74)),
];

/* ---------- las plantillas ---------- */

const NOMBRE = { font: 'Anton', spacing: 0.5 } as const, DE = { font: 'Space Grotesk Variable', weight: 700 } as const;

/** Botón o imán: el plato al centro, el nombre arriba y de dónde es abajo. */
export const botonPlato = (p: Plato, o: { order: number; fondo: string; tinta: string; nombre?: string; de?: string }): Template => ({
  order: o.order, id: `com-boton-${p.id}`, name: p.nombre, style: 'Ilustrado', occasion: 'Comida', ...tambien(p),
  make: (s) => boton(s, o.fondo, (round) => [
    ...escala(p.dibujo(), round ? 0.78 : 0.68, 0, round ? 1.2 : 0.4),
    ...(round
      ? [arc(s, o.nombre ?? p.nombre.toLocaleUpperCase('es'), 'top', { name: 'Plato', ...NOMBRE, size: 6.2, color: o.tinta, inset: 7.6 }),
        arc(s, o.de ?? p.de, 'bottom', { name: 'Dónde', ...DE, size: 3.4, spacing: 0.3, color: o.tinta, inset: 5.6 })]
      : [text(o.nombre ?? p.nombre.toLocaleUpperCase('es'), { name: 'Plato', ...NOMBRE, size: 5.6, color: o.tinta, y: -19.6, maxW: 42 }),
        text(o.de ?? p.de, { name: 'Dónde', ...DE, size: 3.2, color: o.tinta, y: 20.4, maxW: 40 })]),
  ]),
});

/** Sticker al contorno: el plato grande y su nombre en una cinta que lo cruza abajo. */
/** En sticker ningún trazo baja de 0,3 mm: lo más fino (antenas, hierbas) se engrosa lo justo para que se imprima. */
const grueso = (l: Layer): Layer => (l.type === 'shape' && l.stroke > 0 && l.stroke < 0.32 ? { ...l, stroke: 0.32 } : l);
export const stickerPlato = (p: Plato, o: { order: number; cinta: string; tinta: string; frase?: string }): AreaTemplate => ({
  order: o.order, id: `com-stk-${p.id}`, name: `${p.nombre}, sticker`, style: 'Ilustrado', occasion: 'Comida',
  product: 'sticker', zone: 'contorno', base: '#fffaf0', edge: 2.4,
  make: () => ({
    layers: [
      ...justas(escala(p.dibujo(), 0.86, 0, -3.2)).map(grueso), // cada capa con su caja justa: la revisión mide lo que se ve
      ...justas([pon('Cinta', o.cinta, 'M-23 12.6L23 12.6L21.2 16.8L23 21L-23 21L-21.2 16.8Z')]),
      text(o.frase ?? p.nombre.toLocaleUpperCase('es'), { name: 'Plato', ...NOMBRE, size: 5.2, color: o.tinta, y: 16.9, maxW: 38 }),
    ],
  }),
});

/** Polo (frente de 250 × 300 en la M): un título arriba, el plato grande y, abajo, una línea que se cambia (el menú, la nota). */
export const poloPlato = (id: string, name: string, p: Plato, o: { order: number; base: string; tinta: string; acento: string; titulo: string; lista: string }): AreaTemplate => ({
  order: o.order, id, name, style: 'Ilustrado', occasion: 'Comida', product: 'polo', zone: 'frente', base: o.base, tech: 'impreso',
  make: () => ({
    layers: [
      text(o.titulo, { name: 'Título', font: 'Instrument Serif', size: 40, color: o.tinta, y: -112, maxW: 230 }),
      ...justas(escala(p.dibujo(), 3.4, 0, -4)),
      text(o.lista, { name: 'Lista', ...DE, size: 12, color: o.acento, y: 108, maxW: 226 }),
    ],
  }),
});

/** Tomatodo (frente de 76 × 110 en el de asa; en el recto se achica): va en vinil de corte, a una o dos tintas, así que el plato
 *  no es el dibujo de colores sino uno propio, hecho para cortarse: una silueta con lo de adentro calado (lo calado deja ver el
 *  color del vaso) y, si hace falta, un acento en la segunda tinta encima. Arriba la frase y abajo la firma, las dos se cambian.
 *  El dibujo va en mm, centrado en el origen, entre y = -31 y 37 y dentro de x = ±35. */
export const tomatodoPlato = (p: Plato, o: { order: number; base: string; tinta: string; frase: string; firma: string; dibujo: () => Layer[] }): AreaTemplate => ({
  order: o.order, id: `com-tomatodo-${p.id}`, name: `${p.nombre}, tomatodo`, style: 'Ilustrado', occasion: 'Comida', product: 'tomatodo', zone: 'frente', base: o.base,
  make: () => ({
    layers: [
      text(o.frase, { name: 'Frase', font: 'Instrument Serif', size: 12.6, color: o.tinta, y: o.frase.includes('\n') ? -39.4 : -44.5, maxW: 72 }),
      // escrito corto (relativo y en centésimas): el dibujo de corte lleva muchos puntos y el enlace de compartir tiene que ser liviano
      ...justas(o.dibujo().map((l) => (l.type === 'shape' && l.drawing ? { ...l, drawing: { ...l.drawing, d: ligero(l.drawing.d, 2) } } : l))),
      text(o.firma, { name: 'Firma', ...DE, size: 9, spacing: -0.4, color: o.tinta, y: 47.5, maxW: 74 }),
    ],
  }),
});
/** Losa de esquinas redondas (superelipse) girada `g` grados: el cubo de pescado, la tajada de queso, el grano de choclo. */
export const losa = (x: number, y: number, w: number, h: number, g = 0, p = 4, k = 32): string => {
  const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return poly(Array.from({ length: k }, (_, i): Pt => { const t = (i / k) * Math.PI * 2, u = Math.cos(t), v = Math.sin(t), X = (w / 2) * Math.sign(u) * Math.abs(u) ** (2 / p), Y = (h / 2) * Math.sign(v) * Math.abs(v) ** (2 / p); return [x + X * c - Y * s, y + X * s + Y * c]; }));
};
/** La rueda de choclo vista de costado, para cortar: un cilindro corto (2·`A` × 2·`B`) de granos grandes en hileras corridas, más
 *  angostas hacia los bordes porque la mazorca es redonda. Entre grano y grano queda casi un mm al aire. */
export const mazorca = (x0: number, y0: number, g: number, A: number, B: number, k = 4): string => {
  const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), cortes = [-1, -0.6, 0, 0.6, 1].map((t) => B * t);
  return cortes.slice(1).flatMap((v1, f) => {
    const v0 = cortes[f], cv = (v0 + v1) / 2, h = v1 - v0 - 0.9, w = (2 * A) / k, corre = f % 2 ? 0.5 : 0;
    return Array.from({ length: k + 1 }, (_, i) => {
      const cu = -A + (i + 0.5 - corre) * w, pts = Array.from({ length: 24 }, (_, j): Pt => { const t = (j / 24) * Math.PI * 2, X = Math.cos(t), Z = Math.sin(t);
        let u = cu + (w / 2 - 0.45) * Math.sign(X) * Math.abs(X) ** 0.55; const v = cv + (h / 2) * Math.sign(Z) * Math.abs(Z) ** 0.55;
        u = Math.max(-A, Math.min(A, u)) * (1 - 0.06 * (v / B) ** 2); return [x0 + u * c - v * s, y0 + u * s + v * c]; });
      return Math.min(A, cu + w / 2 - 0.45) - Math.max(-A, cu - w / 2 + 0.45) > 1.2 ? poly(pts) : '';
    });
  }).join('');
};

/** Molde de «Platos probados»: el imán de la colección, de la misma familia que los de viaje. */
export const probado = (p: Plato, order: number): Template => ({
  order, id: `col-plato-${p.id}`, name: `Plato probado: ${p.nombre}`, style: 'Colección', occasion: 'Comida', fits: ['square'],
  make: () => ({
    bg: bg({ a: cielo }),
    layers: [
      pon('Mantel', claro, ov(0, -2.6, 15.8)),
      ...escala(p.dibujo(), 0.56, 0, -2.6),
      pon('Mesa', tierra, 'M-32 14.6H32V32H-32Z'),
      text(p.nombre.toLocaleUpperCase('es'), { name: 'Plato', font: 'Anton', size: 5.4, spacing: 0.3, color: claro, y: 18.2, maxW: 44 }),
      dato(p.de, { name: 'Dónde', y: 22.4, maxW: 44, color: cielo }),
      ...cabeza('N.º 1', 'nov 2026'),
    ],
  }),
});
