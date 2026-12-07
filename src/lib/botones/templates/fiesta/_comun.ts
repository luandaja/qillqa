// Ayudantes compartidos por las plantillas de «fiesta».
import type { ShapeId } from '../../config';
import { newFilter, type Filter, type ImageLayer } from '../../model';
import { dims, photo } from '../kit';

/** Gira un punto local (x, y) `deg` grados: para mover piezas junto con un marco girado. */
export const turn = (x: number, y: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
export const look = (o: Partial<Filter>): Filter => ({ ...newFilter(), ...o });
/** Foto a sangre: cubre toda la pieza (corte incluido). */
export const fullPhoto = (s: ShapeId, o: Partial<ImageLayer> = {}) => photo(dims(s).side + 2, o);
