// Para las plantillas de los proyectos: los botones se miden en la cara redonda de 58 mm y aquí pasan a la forma pedida.
import type { ShapeId } from '../../botones/config';
import { scaleMade } from '../../botones/templates/engine';
import { dims, type Made } from '../../botones/templates/kit';

/** Trazo y caja en mm: `drawing(...CORONA, { w, h, fill })`. */
export type Dibujo = [d: string, box: [number, number]];

/** Lo medido para la cara de 58 mm, a la escala de la cara de `s` (en el cuadrado, 50/58). */
export const enCara = (s: ShapeId, made: Made) => scaleMade(made, dims(s).F / 58);
