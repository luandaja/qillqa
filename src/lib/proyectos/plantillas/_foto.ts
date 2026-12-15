// Plantillas con foto: la foto manda y la acompaña una sola decisión de letra. Sin dibujos, sin fondos con trama.
// Todo se mide en la cara de 58 mm (el cuadrado usa la misma cuenta, con las esquinas libres).
import type { ShapeId } from '../../botones/config';
import type { Filter, ImageLayer, Layer, TextLayer } from '../../botones/model';
import { bg, dims, photo, shape, text, type Made } from '../../botones/templates/kit';
import { enCara } from './_cara';
import { look } from './_piezas';

/** Lado del corte a esta escala, con lo que se dobla. */
export const SANGRE = 70;
export const PAPEL = '#ffffff';
export const TINTA = '#161616';

/** La foto a sangre, hasta donde se dobla. */
export const plena = (filter: Partial<Filter> = {}, o: Partial<ImageLayer> = {}): ImageLayer => photo(SANGRE, { filter: look(filter), ...o });
/** Dos tintas: lo oscuro de la foto en `dark`, lo claro en `light`. */
export const duo = (dark: string, light: string, o: Partial<Filter> = {}): Partial<Filter> => ({ mode: 'duo', dark, light, contrast: 12, ...o });

/** Blanco y negro sin blancos puros, para que se lea la letra clara que va encima. */
export const gris = (o: Partial<Filter> = {}) => duo('#0c0c0c', '#b4b4b4', o);

/** Campo de color plano: de borde a borde, entre `top` y `bottom`. */
export const franja = (top: number, bottom: number, fill: string, name = 'Campo'): Layer =>
  shape('rect', SANGRE, { name, h: bottom - top, y: (top + bottom) / 2, fill });

/** Las tres voces de letra: titular, serif de imprenta y dato chico. */
export const titular = (t: string, size: number, y: number, o: Partial<TextLayer> = {}) => text(t, { font: 'Anton', size, y, color: '#ffffff', ...o });
export const serif = (t: string, size: number, y: number, o: Partial<TextLayer> = {}) => text(t, { font: 'Instrument Serif', size, y, color: '#ffffff', ...o });
export const dato = (t: string, y: number, o: Partial<TextLayer> = {}) =>
  text(t, { font: 'Space Grotesk Variable', weight: 700, size: 3.1, y, color: '#ffffff', ...o });

/** Botón con `color` de fondo. `layers` recibe si la cara es redonda, para acomodar lo que iría en las esquinas. */
export const boton = (s: ShapeId, color: string, layers: (round: boolean) => Layer[]): Made =>
  enCara(s, { bg: bg({ a: color }), layers: layers(dims(s).round) });
