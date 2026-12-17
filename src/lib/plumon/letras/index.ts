// Fuentes de un solo trazo. Otra: un archivo que cumpla `Fuente` (a mano, o con tools/plumon-fuente.ts) y una línea aquí.
import type { Fuente } from '../fuente';
import hersheyScript from './hershey-script';
import rotulo from './rotulo';

export const FUENTES = { 'hershey-script': hersheyScript, rotulo } satisfies Record<string, Fuente>;
export type IdFuente = keyof typeof FUENTES;
