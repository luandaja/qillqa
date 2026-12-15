// Serie «Mercado»: cada casera con su producto, como las cajas de fósforos. Tres tintas, filete y el producto grande.
import type { Layer } from '../../../botones/model';
import { arc, bg, dims, ring, text, type Maker } from '../../../botones/templates/kit';

/** `cosa` dibuja el producto centrado en (0, y), para un alto de unos 25 mm. */
export const fosforos = (fondo: string, tinta: string, producto: string, cosa: (y: number) => Layer[]): Maker => (s) => {
  const { round } = dims(s), letra = { font: 'Anton', color: tinta } as const, chica = { font: 'Archivo Black', color: tinta } as const;
  return {
    bg: bg({ a: fondo }),
    layers: [
      ring(round ? 'circle' : 'rounded', round ? 54 : 45.6, 0.8, tinta, { name: 'Filete' }),
      ...cosa(round ? 1 : 2),
      ...(round
        ? [arc(s, producto, 'top', { name: 'Producto', ...letra, size: 7.6, spacing: 0.8, inset: 8.4 }),
          arc(s, 'DE MI CASERITA', 'bottom', { name: 'Abajo', ...chica, size: 3.5, spacing: 0.4, inset: 6.2 })]
        : [text(producto, { name: 'Producto', ...letra, size: 7.6, spacing: 0.8, y: -15.4, maxW: 33 }),
          text('DE MI CASERITA', { name: 'Abajo', ...chica, size: 3.4, spacing: 0.3, y: 18.8, maxW: 40 })]),
    ],
  };
};
